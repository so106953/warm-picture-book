#!/usr/bin/env python3
"""
暖暖水彩启蒙乐园 · 一键周更自动化发布流水线（$0 免费方案）
功能：
  1. 自动调用 edge-tts（锁定绘本同款温柔女声 zh-CN-XiaoxiaoNeural）补齐所有新增/缺失 MP3；
  2. 全量校验 books.js 与 learning.js 引用的所有图片与音频（0 破图、0 缺音才放行）；
  3. 自动递增全站模块缓存版本号（?v=N 与 sw.js CACHE_NAME）；
  4. 更新 content/releases.json 的发布日期；
  5. 可选传入 --push 自动执行 git add / commit / push，触发 Netlify 30 秒自动发布上线。

用法：
  python3 scripts/weekly_publish.py --check-only   # 仅执行全量校验（不改版本号、不推送）
  python3 scripts/weekly_publish.py                # 补齐配音 + 校验 + 递增版本号（本地预览确认）
  python3 scripts/weekly_publish.py --push         # 补齐配音 + 校验 + 递增版本号 + 自动推送 GitHub 触发上线
"""
import argparse
import datetime
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VENV_PYTHON = Path("/Volumes/wenjian/AI/Gemini/daily-english/.venv/bin/python")


def step_synth_audio():
    print("🎙️  [1/4] 检查并补齐统一音色离线配音...")
    py = str(VENV_PYTHON) if VENV_PYTHON.exists() else sys.executable
    subprocess.check_call([py, str(ROOT / "scripts/generate_audio.py")])


def step_verify_assets():
    print("🔍 [2/4] 执行全站图片与音频完整性校验...")
    urls = []
    for rel in ["js/data/books.js", "js/data/learning.js", "js/data/videos.js"]:
        p_data = ROOT / rel
        if p_data.exists():
            txt = p_data.read_text(encoding="utf-8")
            urls.extend(re.findall(r"assets/(?:images|audio)/[^'\"]+", txt))
    # 拼音四声调与头像
    for k in ["a", "o", "e", "i", "u", "v"]:
        for t in range(1, 5):
            urls.append(f"assets/audio/learning/py_{k}_t{t}.mp3")
    urls.extend([
        "assets/images/avatars/mimi.jpg",
        "assets/images/avatars/duoduo.jpg",
        "assets/images/sprites/mimi_stand.png",
        "assets/images/sprites/mimi_walk.png",
        "assets/images/sprites/mimi_happy.png",
        "assets/images/sprites/duoduo_stand.png",
        "assets/images/sprites/duoduo_walk.png",
        "assets/images/sprites/duoduo_happy.png",
    ])

    urls = sorted(set(urls))
    errors = []
    for rel in urls:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size < 100:
            errors.append(f"缺失或空文件: {rel}")
            continue
        if rel.endswith(".jpg"):
            head = p.read_bytes()[:2]
            if head != b"\xff\xd8":
                errors.append(f"损坏 JPEG: {rel}")
        elif rel.endswith(".png"):
            head = p.read_bytes()[:4]
            if head != b"\x89PNG":
                errors.append(f"损坏 PNG: {rel}")
    if errors:
        print(f"❌ 校验未通过（共 {len(errors)} 项问题）：")
        for e in errors[:20]:
            print("   -", e)
        sys.exit(1)
    print(f"✅ 校验通过：{len(urls)}/{len(urls)} 项图片与音频全部完好！")


def step_bump_version():
    print("🔄 [3/4] 自动递增前端缓存版本号...")
    idx_path = ROOT / "index.html"
    idx_txt = idx_path.read_text(encoding="utf-8")
    m = re.search(r"\?v=(\d+)", idx_txt)
    old_v = int(m.group(1)) if m else 1
    new_v = old_v + 1

    for rel in ["index.html", "js/app.js", "js/learning.js", "js/parent.js", "js/reader.js", "js/audio.js", "js/video.js", "js/cartoon-stage.js"]:
        p = ROOT / rel
        if p.exists():
            p.write_text(p.read_text(encoding="utf-8").replace(f"?v={old_v}", f"?v={new_v}"), encoding="utf-8")

    sw_path = ROOT / "sw.js"
    sw_txt = sw_path.read_text(encoding="utf-8")
    sw_txt = re.sub(r"warm-picture-book-v\d+", f"warm-picture-book-v{new_v}", sw_txt)
    sw_path.write_text(sw_txt, encoding="utf-8")

    rel_path = ROOT / "content/releases.json"
    if rel_path.exists():
        data = json.loads(rel_path.read_text(encoding="utf-8"))
        data["updatedAt"] = datetime.date.today().isoformat()
        rel_path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    print(f"✅ 版本号已更新：v{old_v} -> v{new_v}")
    return new_v


def step_git_push(new_v: int, message: str):
    print("🚀 [4/4] 提交并推送至 GitHub（将自动触发 Netlify 部署）...")
    subprocess.check_call(["git", "-C", str(ROOT), "add", "-A"])
    status = subprocess.check_output(["git", "-C", str(ROOT), "status", "--porcelain"]).decode().strip()
    if not status:
        print("ℹ️  工作区无新变更，无需重复提交。")
        return
    commit_msg = message or f"chore(weekly): 每周内容更新 v{new_v} ({datetime.date.today().isoformat()})"
    subprocess.check_call(["git", "-C", str(ROOT), "commit", "-m", commit_msg])
    remotes = subprocess.check_output(["git", "-C", str(ROOT), "remote"]).decode().strip()
    if remotes:
        subprocess.check_call(["git", "-C", str(ROOT), "push"])
        print("🎉 已推送至 GitHub，Netlify 将在 30 秒内自动完成线上发布！")
    else:
        print("⚠️  已完成本地 Git 提交，但尚未绑定 GitHub 远程仓库（git remote add origin <你的仓库地址> 后即可自动推送）。")


def main():
    parser = argparse.ArgumentParser(description="暖暖水彩启蒙乐园一键周更发布脚本")
    parser.add_argument("--check-only", action="store_true", help="仅做资源完整性校验")
    parser.add_argument("--skip-audio", action="store_true", help="跳过语音合成步骤")
    parser.add_argument("--push", action="store_true", help="校验通过后自动 git commit & push")
    parser.add_argument("-m", "--message", default="", help="自定义 Git 提交说明")
    args = parser.parse_args()

    if args.check_only:
        step_verify_assets()
        return

    if not args.skip_audio:
        step_synth_audio()
    step_verify_assets()
    new_v = step_bump_version()
    if args.push:
        step_git_push(new_v, args.message)
    else:
        print("✨ 本地周更构建已完成！在 http://localhost:8765 预览满意后，运行 `python3 scripts/weekly_publish.py --skip-audio --push` 即可推送上线。")


if __name__ == "__main__":
    main()
