#!/usr/bin/env python3
"""
GitHub Actions 云端定时发布脚本（跨平台，零外部付费依赖）
每次在每周一/三/五 20:00（北京时间 / UTC 12:00）自动运行时执行：
  1. 检查 content/queue/*.json 中到期的内容包（publishDate <= 今日 UTC+8）；
  2. 严格只增不删地把内容包里的认图、认字、简单英语对话/词卡、古诗词增量追加写入 js/data/learning.js；
  3. 自动更新 content/releases.json（标明最新更新日期、期数、内容，并完整保留往期归档）并把已发布包移入 content/published/；
  4. 自动调用 scripts/generate_audio.py 补齐全部新增条目的同音色离线 MP3；
  5. 执行全量图片与音频完整性校验（0 破图、0 缺音才放行），递增前端版本号以便自动发布到 Cloudflare Pages。
"""
import datetime
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
QUEUE_DIR = ROOT / "content/queue"
PUBLISHED_DIR = ROOT / "content/published"
RELEASES_PATH = ROOT / "content/releases.json"
LEARNING_JS = ROOT / "js/data/learning.js"
GEN_AUDIO_PY = ROOT / "scripts/generate_audio.py"


def today_beijing() -> str:
    tz_bj = datetime.timezone(datetime.timedelta(hours=8))
    return datetime.datetime.now(tz_bj).date().isoformat()


def js_obj(d: dict) -> str:
    return json.dumps(d, ensure_ascii=False)


def append_to_js_array(text: str, marker_regex: str, new_entries: list[str]) -> str:
    if not new_entries:
        return text
    m = re.search(marker_regex, text, re.S)
    if not m:
        raise RuntimeError(f"未在 learning.js 中找到目标数组定位标记: {marker_regex}")
    block = ",\n  " + ",\n  ".join(new_entries)
    return text[: m.start(1)] + block + text[m.start(1) :]


def inject_pack_into_learning_js(data: dict, issue_label: str, today: str):
    payload = data.get("payload") or {}
    if not payload:
        return
    txt = LEARNING_JS.read_text(encoding="utf-8")

    # 1. 认图追加
    pics = payload.get("pictures") or []
    pic_entries = []
    for item in pics:
        if f"id: '{item['id']}'" in txt or f'"id": "{item["id"]}"' in txt:
            continue
        item.setdefault("addedDate", today)
        item.setdefault("issue", issue_label)
        pic_entries.append(js_obj(item))
    if pic_entries:
        txt = append_to_js_array(
            txt,
            r"export const PICTURE_CARDS = \[.*?(\n\];)",
            pic_entries,
        )

    # 2. 认字追加
    chars = payload.get("characters") or []
    char_entries = []
    for item in chars:
        if f"id: '{item['id']}'" in txt or f'"id": "{item["id"]}"' in txt:
            continue
        item.setdefault("addedDate", today)
        item.setdefault("issue", issue_label)
        char_entries.append(js_obj(item))
    if char_entries:
        txt = append_to_js_array(
            txt,
            r"export const CHARACTER_CARDS = \[.*?(\n\];)",
            char_entries,
        )

    # 3. 简单英语情景对话追加
    scenes = payload.get("englishScenes") or []
    scene_entries = []
    for item in scenes:
        if f"id: '{item['id']}'" in txt or f'"id": "{item["id"]}"' in txt:
            continue
        item.setdefault("addedDate", today)
        item.setdefault("issue", issue_label)
        scene_entries.append(js_obj(item))
    if scene_entries:
        txt = append_to_js_array(
            txt,
            r"export const ENGLISH_DATA = \{\s*scenes:\s*\[.*?(\n  \],)",
            scene_entries,
        )

    # 4. 简单英语词卡追加
    words = payload.get("englishWords") or []
    word_entries = []
    for item in words:
        if f"id: '{item['id']}'" in txt or f'"id": "{item["id"]}"' in txt:
            continue
        item.setdefault("addedDate", today)
        item.setdefault("issue", issue_label)
        word_entries.append(js_obj(item))
    if word_entries:
        txt = append_to_js_array(
            txt,
            r"words:\s*\[.*?(\n  \],)",
            word_entries,
        )

    # 5. 简单英语日常句追加（仅在 phrases 区块内判重，避免被 scenes.turns 里的同 ID 误判）
    phrases = payload.get("englishPhrases") or []
    phrases_block_m = re.search(r"phrases:\s*\[.*?(\n  \]\n\};)", txt, re.S)
    phrases_block = phrases_block_m.group(0) if phrases_block_m else ""
    phrase_entries = []
    for item in phrases:
        if f"id: '{item['id']}'" in phrases_block or f'"id": "{item["id"]}"' in phrases_block:
            continue
        item.setdefault("addedDate", today)
        item.setdefault("issue", issue_label)
        phrase_entries.append(js_obj(item))
    if phrase_entries:
        txt = append_to_js_array(
            txt,
            r"phrases:\s*\[.*?(\n  \]\n\};)",
            phrase_entries,
        )

    # 6. 古诗词追加 + 整首朗诵注册到 generate_audio.py
    poems = payload.get("poems") or []
    poem_entries = []
    gen_txt = GEN_AUDIO_PY.read_text(encoding="utf-8")
    gen_changed = False
    for item in poems:
        if f"id: '{item['id']}'" in txt or f'"id": "{item["id"]}"' in txt:
            continue
        item.setdefault("addedDate", today)
        item.setdefault("issue", issue_label)
        full_text = item.pop("fullSpeakText", "")
        poem_entries.append(js_obj(item))
        if full_text and item["fullAudio"] not in gen_txt:
            anchor = '    ]\n    for path, content in poems_full:'
            addition = f'        ("{item["fullAudio"]}", "{full_text}"),\n'
            if anchor in gen_txt:
                gen_txt = gen_txt.replace(anchor, addition + anchor, 1)
                gen_changed = True
    if poem_entries:
        txt = append_to_js_array(
            txt,
            r"export const POETRY_LIST = \[.*?(\n\];)",
            poem_entries,
        )
    if gen_changed:
        GEN_AUDIO_PY.write_text(gen_txt, encoding="utf-8")

    LEARNING_JS.write_text(txt, encoding="utf-8")


def process_due_packs() -> bool:
    today = today_beijing()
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
        week_label = data.get("week") or datetime.date.fromisoformat(today).strftime("%Y-W%V")
        next_issue_num = len(releases.get("history", [])) + 1
        issue_label = data.get("issue") or f"第 {next_issue_num} 期"

        # 1) 增量写入 learning.js（只增不删）
        inject_pack_into_learning_js(data, issue_label, today)

        # 2) 更新 releases.json 并完整保留往期归档
        releases["latestDate"] = today
        releases["latestIssue"] = issue_label
        releases["currentWeek"] = week_label
        releases["updatedAt"] = today
        if data.get("headline"):
            releases["headline"] = data["headline"]
        releases["newBookIds"] = data.get("newBookIds") or []
        releases["newModuleIds"] = data.get("newModuleIds") or []
        if data.get("items"):
            releases["latestItems"] = data["items"]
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
