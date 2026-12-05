#!/usr/bin/env python3
"""
并发拉取 24 张「认图」模块高清真实摄影照片，离线保存至 assets/images/pictures/
"""
import concurrent.futures
import subprocess
import urllib.parse
from pathlib import Path

OUT_DIR = Path("/Volumes/wenjian/AI/Gemini/warm-picture-book/assets/images/pictures")
OUT_DIR.mkdir(parents=True, exist_ok=True)

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

QUERIES = {
    "pic_cat": "cute orange tabby kitten sunlit real photo",
    "pic_dog": "cute golden retriever puppy on green grass real photo",
    "pic_rabbit": "cute fluffy white bunny rabbit on grass real photo",
    "pic_bear": "cute brown bear cub sitting in forest real photo",
    "pic_duck": "cute yellow duckling swimming on pond real photo",
    "pic_bird": "cute colorful songbird perched on branch real photo",
    "pic_apple": "fresh shiny red apple with leaf studio photo",
    "pic_banana": "fresh ripe yellow bananas bunch studio photo",
    "pic_strawberry": "fresh bright red strawberries closeup photo",
    "pic_watermelon": "fresh sliced red watermelon wedge photo",
    "pic_orange": "fresh bright orange tangerine fruit leaf photo",
    "pic_grape": "fresh purple grapes bunch closeup photo",
    "pic_sun": "warm golden sunrise sun in clear blue sky photo",
    "pic_moon": "bright glowing full moon night sky real photo",
    "pic_star": "clear sparkling starry night sky milky way photo",
    "pic_cloud": "fluffy white cumulus clouds in blue sky real photo",
    "pic_rainbow": "bright colorful rainbow over green meadow photo",
    "pic_flower": "fresh blooming pink cherry blossom flowers sunlight photo",
    "pic_car": "cute red compact car on sunny road real photo",
    "pic_bus": "clean modern city bus on sunny street real photo",
    "pic_train": "classic passenger train green countryside railway photo",
    "pic_plane": "white passenger airplane flying in clear blue sky photo",
    "pic_ship": "white sailboat sailing on calm blue ocean photo",
    "pic_bike": "sky blue bicycle with basket sunny park path photo",
}


def fetch_one(item):
    item_id, query = item
    dest = OUT_DIR / f"{item_id}.jpg"
    # 如果已有高质量大图（>15KB）直接保留
    if dest.exists() and dest.stat().st_size > 15000:
        return (item_id, True, dest.stat().st_size // 1024)
    q = urllib.parse.quote(query)
    url = f"https://tse1.mm.bing.net/th?q={q}&w=640&h=480&c=7&rs=1&p=0"
    try:
        subprocess.check_call(
            ["/usr/bin/curl", "-sSLf", "--max-time", "15", "-A", UA, "-o", str(dest), url],
            timeout=18,
        )
        size_kb = dest.stat().st_size // 1024
        if size_kb < 5:
            dest.unlink(missing_ok=True)
            return (item_id, False, "too small")
        return (item_id, True, size_kb)
    except Exception as e:
        return (item_id, False, str(e))


def main():
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        results = list(ex.map(fetch_one, QUERIES.items()))
    ok = [r for r in results if r[1]]
    bad = [r for r in results if not r[1]]
    for item_id, _, info in ok:
        print(f"OK {item_id} -> {info} KB")
    for item_id, _, err in bad:
        print(f"FAIL {item_id}: {err}")
    print(f"Summary: {len(ok)}/{len(QUERIES)} real photos ready.")


if __name__ == "__main__":
    main()
