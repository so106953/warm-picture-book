#!/usr/bin/env python3
"""
GitHub Actions 云端定时发布脚本（跨平台，零外部付费依赖）
每次在每周一/三/五 20:00（或手动触发）运行时执行：
  1. 检查 content/queue/*.json 中到期的内容包（publishDate <= 今日）；
  2. 若有新内容包，自动更新 content/releases.json 并归档到 content/published/；
  3. 自动调用 scripts/generate_audio.py 补齐任何缺失的同音色离线 MP3；
  4. 执行全量图片与音频完整性校验（0 破图、0 缺音才放行）；
  5. 若有内容变更，自动递增缓存版本号以便 GitHub Actions 提交并触发 Cloudflare Pages 发布。
"""
import datetime
import json
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
QUEUE_DIR = ROOT / "content/queue"
PUBLISHED_DIR = ROOT / "content/published"
RELEASES_PATH = ROOT / "content/releases.json"


def process_due_packs() -> bool:
    today = datetime.date.today().isoformat()
    packs = sorted(QUEUE_DIR.glob("*.json"))
    due = []
    for p in packs:
        try:
            data = json.loads(p.read_text(encoding="utf-8"))
        except Exception as e:
            print(f"⚠️ 跳过无法解析的队列文件 {p.name}: {e}")
            continue
        pub_date = data.get("publishDate", today)
        if pub_date <= today:
            due.append((p, data))

    if not due:
        print(f"ℹ️ 今日（{today}）队列中暂无待解锁的新内容包，将仅执行全站资源健康巡检。")
        return False

    PUBLISHED_DIR.mkdir(parents=True, exist_ok=True)
    releases = json.loads(RELEASES_PATH.read_text(encoding="utf-8"))
    for p, data in due:
        week_label = data.get("week") or datetime.date.today().strftime("%Y-W%V")
        next_issue_num = len(releases.get("history", [])) + 1
        issue_label = data.get("issue") or f"第 {next_issue_num} 期"
        releases["latestDate"] = today
        releases["latestIssue"] = issue_label
        releases["currentWeek"] = week_label
        releases["updatedAt"] = today
        if data.get("headline"):
            releases["headline"] = data["headline"]
        if data.get("newBookIds"):
            releases["newBookIds"] = data["newBookIds"]
        if data.get("newModuleIds"):
            releases["newModuleIds"] = data["newModuleIds"]
        if data.get("items"):
            releases["latestItems"] = data["items"]
        # 严格只追加到 history 归档，永不覆盖或删除往期内容
        releases.setdefault("history", []).insert(
            0,
            {
                "issue": issue_label,
                "week": week_label,
                "date": today,
                "headline": data.get("headline") or f"{issue_label} 内容上新",
                "notes": data.get("notes") or data.get("headline") or f"云端定时发布 {p.name}",
                "items": data.get("items") or [],
            },
        )
        shutil.move(str(p), str(PUBLISHED_DIR / p.name))
        print(f"📦 已解锁并归档内容包：{p.name} -> {issue_label} ({today})")

    RELEASES_PATH.write_text(json.dumps(releases, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return True


def main():
    has_new_pack = process_due_packs()

    # 1. 自动补齐任何缺失的同音色离线 MP3
    subprocess.check_call([sys.executable, str(ROOT / "scripts/generate_audio.py")])

    # 2. 全量校验所有图片与音频（0 破图、0 缺音）
    if has_new_pack:
        subprocess.check_call([sys.executable, str(ROOT / "scripts/weekly_publish.py"), "--skip-audio"])
    else:
        subprocess.check_call([sys.executable, str(ROOT / "scripts/weekly_publish.py"), "--check-only"])

    print("✅ 云端定时发布检查与校验全部完成！")


if __name__ == "__main__":
    main()
