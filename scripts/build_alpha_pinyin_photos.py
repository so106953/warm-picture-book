#!/usr/bin/env python3
"""
1. 精准裁切 3 组已生成的 DSLR 实景摄影图集（共 18 张高清照片）
2. 并发带重试拉取其余 5 张字母实景图（V-Z）与 19 张拼音实景图
全部离线保存至 /Volumes/wenjian/AI/Gemini/warm-picture-book/assets/images/cards/
"""
import concurrent.futures
import re
import subprocess
import time
import urllib.parse
from pathlib import Path

BRAIN = Path("/Users/chuck/.gemini/antigravity/brain/c7e40e7b-b3c9-4021-be7b-055add45d18a")
OUT = Path("/Volumes/wenjian/AI/Gemini/warm-picture-book/assets/images/cards")
OUT.mkdir(parents=True, exist_ok=True)

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"


def get_size(path: Path):
    info = subprocess.check_output(["/usr/bin/sips", "-g", "pixelWidth", "-g", "pixelHeight", str(path)]).decode()
    w = int(re.search(r"pixelWidth:\s*(\d+)", info).group(1))
    h = int(re.search(r"pixelHeight:\s*(\d+)", info).group(1))
    return w, h


def crop_box(src: Path, dest: Path, x, y, w, h):
    subprocess.check_call(
        ["/usr/bin/sips", "-c", str(h), str(w), "--cropOffset", str(y), str(x), str(src), "--out", str(dest)],
        stdout=subprocess.DEVNULL,
    )


def slice_uniform_3x2(src: Path, names):
    w, h = get_size(src)
    cw, ch = w // 3, h // 2
    mx, my = int(cw * 0.025), int(ch * 0.025)
    for idx, name in enumerate(names):
        r, c = divmod(idx, 3)
        crop_box(src, OUT / f"{name}.jpg", c * cw + mx, r * ch + my, cw - 2 * mx, ch - 2 * my)
    print(f"Sliced {src.name} -> {len(names)} cards")


def slice_masonry_grid2():
    # flashcard_photo_grid_3x2_1796309187643.jpg 精确区域裁切（避开白线）
    src = BRAIN / "flashcard_photo_grid_3x2_1796309187643.jpg"
    w, h = get_size(src)
    boxes = {
        "alpha_l": (0.005, 0.005, 0.322, 0.320),   # Lion
        "alpha_q": (0.005, 0.675, 0.322, 0.318),   # Crown (Queen)
        "alpha_n": (0.340, 0.005, 0.320, 0.485),   # Bird nest
        "alpha_t": (0.340, 0.508, 0.320, 0.485),   # Lush green tree
        "alpha_p": (0.675, 0.005, 0.320, 0.652),   # Giant panda
        "alpha_u": (0.675, 0.675, 0.320, 0.318),   # Rainbow umbrella
    }
    for name, (rx, ry, rw, rh) in boxes.items():
        crop_box(src, OUT / f"{name}.jpg", int(w * rx), int(h * ry), int(w * rw), int(h * rh))
    print(f"Sliced masonry {src.name} -> 6 cards")


DOWNLOAD_QUERIES = {
    # 字母 V-Z
    "alpha_v": "wooden violin with bow studio photo",
    "alpha_w": "blue whale swimming ocean wildlife photo",
    "alpha_x": "colorful wooden toy xylophone kids photo",
    "alpha_y": "bright yellow sunflower sunlit nature photo",
    "alpha_z": "zebra standing green grass wildlife photo",
    # 拼音剩余 19 张
    "py_b": "smiling asian father portrait warm sunlight photo",
    "py_m": "smiling asian mother portrait warm sunlight photo",
    "py_l": "happy laughing toddler child playing park photo",
    "py_k": "tadpoles swimming in clear shallow pond water photo",
    "py_j": "cute fluffy yellow baby chick on grass photo",
    "py_q": "colorful balloons floating in clear blue sky photo",
    "py_zh": "fresh green bamboo forest sunlight photo",
    "py_ch": "bowl of steamed white rice wooden chopsticks photo",
    "py_z": "child hand writing with pencil on paper closeup photo",
    "py_c": "cute real hedgehog walking on green grass photo",
    "py_s": "cute squirrel holding acorn tree branch photo",
    "py_ai": "hands making heart shape warm sunset sunlight photo",
    "py_ei": "warm ceramic coffee mug cup wooden table photo",
    "py_ui": "cozy knitted wool scarf warm cream table photo",
    "py_ao": "warm kids winter puffer jacket studio photo",
    "py_ou": "white seagull flying over blue sea ocean photo",
    "py_iu": "colorful beach play ball on green grass photo",
    "py_ie": "fresh green tree leaf morning sunlight macro photo",
    "py_er": "cute baby toddler side profile ear portrait photo",
}


def fetch_one(item):
    name, query = item
    dest = OUT / f"{name}.jpg"
    if dest.exists() and dest.stat().st_size > 10000:
        return (name, True, dest.stat().st_size // 1024)
    q = urllib.parse.quote(query)
    url = f"https://tse1.mm.bing.net/th?q={q}&w=640&h=480&c=7&rs=1&p=0"
    for attempt in range(4):
        try:
            subprocess.check_call(
                ["/usr/bin/curl", "-sSLf", "--max-time", "15", "-A", UA, "-o", str(dest), url],
                timeout=18,
            )
            if dest.exists() and dest.stat().st_size > 8000:
                return (name, True, dest.stat().st_size // 1024)
        except Exception:
            time.sleep(0.8 * (attempt + 1))
    return (name, False, "failed after 4 retries")


def main():
    slice_uniform_3x2(
        BRAIN / "flashcard_grid_3x2_1796309180824.jpg",
        ["alpha_e", "alpha_f", "alpha_h", "alpha_i", "alpha_j", "alpha_k"],
    )
    slice_masonry_grid2()
    slice_uniform_3x2(
        BRAIN / "pinyin_flashcards_grid_1_1796309186970.jpg",
        ["py_a", "py_o", "py_e", "py_i", "py_u", "py_g"],
    )

    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        results = list(ex.map(fetch_one, DOWNLOAD_QUERIES.items()))
    ok = [r for r in results if r[1]]
    bad = [r for r in results if not r[1]]
    print(f"Downloaded: {len(ok)}/{len(DOWNLOAD_QUERIES)}. Failed: {[b[0] for b in bad]}")


if __name__ == "__main__":
    main()
