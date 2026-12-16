#!/usr/bin/env python3
"""
统一音色离线配音生成脚本
- 全站中文锁定唯一温柔讲故事女声：zh-CN-XiaoxiaoNeural（慢速 -12%，温柔自然）
- 全站英文锁定唯一清晰温暖女声：en-US-JennyNeural（慢速 -15%，适合 0-6 岁启蒙）
"""
import asyncio
import os
import re
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
ZH_VOICE = "zh-CN-XiaoxiaoNeural"
ZH_RATE = "-12%"
EN_VOICE = "en-US-JennyNeural"
EN_RATE = "-15%"

# 1. 绘本朗读任务
BOOK_TASKS = [
    # Book 1 (0-2岁)
    ("assets/audio/books/book1_p1.mp3", "小花猫在窗台晒太阳，轻轻地说：喵，喵。", ZH_VOICE, "-16%"),
    ("assets/audio/books/book1_p2.mp3", "小雨点落在绿叶上，轻轻地说：滴答，滴答。", ZH_VOICE, "-16%"),
    ("assets/audio/books/book1_p3.mp3", "小黄鸟站在枝头上，轻轻地说：叽叽，喳喳。", ZH_VOICE, "-16%"),
    ("assets/audio/books/book1_p4.mp3", "小鸭子游在小河里，轻轻地说：嘎嘎，噗通。", ZH_VOICE, "-16%"),
    ("assets/audio/books/book1_p5.mp3", "晚风吹过小风铃，轻轻地说：叮铃，叮铃。", ZH_VOICE, "-16%"),
    ("assets/audio/books/book1_p6.mp3", "弯弯的月亮出来了，轻轻地说：晚安，小宝贝。", ZH_VOICE, "-18%"),
    # Book 2 (2-4岁 主打)
    ("assets/audio/books/book2_p1.mp3", "天色慢慢变成温柔的橘粉色，小熊米米打了一个大大的哈欠，可是他还不困呢。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book2_p2.mp3", "我的晚安枕头去哪儿啦？米米穿着星月小睡衣，在温暖的木头房间里轻轻寻找。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book2_p3.mp3", "他问桌上的小台灯：你看见我的月亮枕头了吗？台灯眨眨暖黄的眼睛说：嘘，我先帮你把光调暗一点。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book2_p4.mp3", "他问窗边的小木马：你看见我的月亮枕头了吗？小木马轻轻摇了摇说：我也玩累啦，要闭上眼睛休息咯。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book2_p5.mp3", "米米推开窗帘，看见院子里的花朵都收起了花瓣，小萤火虫提着灯笼说：晚安，米米。", ZH_VOICE, "-15%"),
    ("assets/audio/books/book2_p6.mp3", "突然，米米听见被窝里传来软软的呼噜声。原来小猫正抱着他的月亮枕头打盹呢！", ZH_VOICE, "-14%"),
    ("assets/audio/books/book2_p7.mp3", "米米轻轻把小猫抱在怀里，一起靠在软乎乎的月亮枕头上，盖好奶油色的小棉被。", ZH_VOICE, "-16%"),
    ("assets/audio/books/book2_p8.mp3", "窗外星星一颗颗亮起来，小熊米米闭上眼睛，甜甜地进入了梦乡。晚安，宝贝。", ZH_VOICE, "-18%"),
    # Book 3 (4-6岁)
    ("assets/audio/books/book3_p1.mp3", "清晨的阳光洒在山坡上，小兔朵朵戴好天蓝色邮递员帽子，背上装满秘密信件的小邮包。", ZH_VOICE, "-12%"),
    ("assets/audio/books/book3_p2.mp3", "今天有一封特别的信，没有写地址，信封上只画着一朵笑眯眯的白云。", ZH_VOICE, "-12%"),
    ("assets/audio/books/book3_p3.mp3", "朵朵来到青青的山谷，问小鹿：这是寄给你的云朵信吗？小鹿笑着摇摇头：我收到的，是春风带来的青草香。", ZH_VOICE, "-12%"),
    ("assets/audio/books/book3_p4.mp3", "朵朵路过叮咚作响的小溪，问小鱼：这是寄给你的云朵信吗？小鱼吐出一个泡泡说：你看，云朵正倒映在水里和我捉迷藏呢！", ZH_VOICE, "-12%"),
    ("assets/audio/books/book3_p5.mp3", "朵朵爬上开满野花的山顶，发现一棵孤单的小树正垂着叶子，原来它太久没下雨，有点口渴啦。", ZH_VOICE, "-12%"),
    ("assets/audio/books/book3_p6.mp3", "朵朵轻轻拆开云朵信封，里面飞出一朵蓬松软绵的小白云，飘到小树头顶，沙沙地下起了一场温柔的太阳雨。", ZH_VOICE, "-12%"),
    ("assets/audio/books/book3_p7.mp3", "小树喝饱了雨水，开出了一朵朵淡粉色的小花，天空还架起了一座弯弯的七色彩虹桥。", ZH_VOICE, "-12%"),
    ("assets/audio/books/book3_p8.mp3", "原来最珍贵的信，总是寄给最需要温暖的朋友。朵朵背起空邮包，哼着歌向下一站出发啦。", ZH_VOICE, "-12%"),
    # Book 4 (2-4岁 友谊分享暖心绘本)
    ("assets/audio/books/book4_p1.mp3", "暖暖的阳光照在青青草地上，小熊米米提着野餐篮，远远向蹦蹦跳跳的小兔朵朵挥挥手。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book4_p2.mp3", "大橡树下开满了白色小雏菊，米米和朵朵一起把红白格子野餐垫铺得平平整整。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book4_p3.mp3", "米米拿出又红又脆的大苹果和甜甜的蜂蜜蛋糕，笑眯眯地递给朵朵：好朋友，我们一起分享吧！", ZH_VOICE, "-14%"),
    ("assets/audio/books/book4_p4.mp3", "滴答、滴答！天空忽然下起一场亮晶晶的太阳雨，两个好朋友赶紧撑开鹅黄色的小雨伞，挤在一起咯咯笑。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book4_p5.mp3", "太阳雨停啦！天边架起了一座弯弯的七色彩虹桥，米米和朵朵手拉着手，开心地指着彩虹和小蝴蝶欢呼。", ZH_VOICE, "-14%"),
    ("assets/audio/books/book4_p6.mp3", "夕阳洒下金色的余晖，米米和朵朵一起拎着野餐篮回家，有好朋友陪伴的每一天，都像彩虹一样甜。", ZH_VOICE, "-15%"),
]

# 2. 鼓励语音
PRAISE_TASKS = [
    ("assets/audio/praise/praise_1.mp3", "真棒呀，宝宝读得真好听！", ZH_VOICE, "-8%"),
    ("assets/audio/praise/praise_2.mp3", "哇，跟读得太准啦，送你一朵小红花！", ZH_VOICE, "-8%"),
    ("assets/audio/praise/praise_3.mp3", "太厉害啦，声音又甜又清楚！", ZH_VOICE, "-8%"),
    ("assets/audio/praise/praise_4.mp3", "真是个爱学习的小宝贝！", ZH_VOICE, "-8%"),
]

# 3. 认图、认字、字母、拼音、简单英语、古诗词（直接从 js/data/learning.js 解析，保证 100% 一致）
def parse_learning_tasks():
    text = (ROOT / "js/data/learning.js").read_text(encoding="utf-8")
    tasks = []

    # 匹配带有 speakText 和 audio 的条目（兼容单引号 JS 对象与双引号 JSON 对象）
    pattern = re.compile(
        r"""["']?id["']?:\s*['"]([^'"]+)['"][^}]*?["']?speakText["']?:\s*(?:'([^']+)'|"([^"]+)")[^}]*?["']?audio["']?:\s*['"]([^'"]+)['"]""",
        re.S
    )
    for m in pattern.finditer(text):
        item_id = m.group(1)
        speak_text = m.group(2) or m.group(3)
        audio_path = m.group(4)
        is_en = item_id.startswith("alpha_") or item_id.startswith("en_")
        voice = EN_VOICE if is_en else ZH_VOICE
        rate = EN_RATE if is_en else ZH_RATE
        tasks.append((audio_path, speak_text, voice, rate))

    # 匹配古诗单句（兼容单引号与双引号）
    line_pattern = re.compile(
        r"""["']?id["']?:\s*['"](poem_[^'"]+)['"][^}]*?["']?text["']?:\s*['"]([^'"]+)['"][^}]*?["']?audio["']?:\s*['"]([^'"]+)['"]""",
        re.S
    )
    for m in line_pattern.finditer(text):
        tasks.append((m.group(3), m.group(2), ZH_VOICE, "-15%"))

    # 古诗整首朗诵
    poems_full = [
        ("assets/audio/learning/poem_yong_e_full.mp3", "咏鹅，唐，骆宾王。鹅，鹅，鹅，曲项向天歌。白毛浮绿水，红掌拨清波。"),
        ("assets/audio/learning/poem_jing_ye_si_full.mp3", "静夜思，唐，李白。床前明月光，疑是地上霜。举头望明月，低头思故乡。"),
        ("assets/audio/learning/poem_chun_xiao_full.mp3", "春晓，唐，孟浩然。春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。"),
        ("assets/audio/learning/poem_min_nong_full.mp3", "悯农，唐，李绅。锄禾日当午，汗滴禾下土。谁知盘中餐，粒粒皆辛苦。"),
        ("assets/audio/learning/poem_hua_full.mp3", "画，唐，王维。远看山有色，近听水无声。春去花还在，人来鸟不惊。"),
        ("assets/audio/learning/poem_deng_guan_que_lou_full.mp3", "登鹳雀楼，唐，王之涣。白日依山尽，黄河入海流。欲穷千里目，更上一层楼。"),
        ("assets/audio/learning/poem_feng_full.mp3", "风，唐，李峤。解落三秋叶，能开二月花。过江千尺浪，入竹万竿斜。"),
        ("assets/audio/learning/poem_jiang_nan_full.mp3", "江南，汉乐府。江南可采莲，莲叶何田田。鱼戏莲叶间，鱼戏莲叶东，鱼戏莲叶西，鱼戏莲叶南，鱼戏莲叶北。"),
        ("assets/audio/learning/poem_chi_shang_full.mp3", "池上，唐，白居易。小娃撑小艇，偷采白莲回。不解藏踪迹，浮萍一道开。"),
    ]
    for path, content in poems_full:
        tasks.append((path, content, ZH_VOICE, "-15%"))

    # 单韵母独立四声调
    tone_map = {
        "a": ["阿", "啊", "啊", "啊"],
        "o": ["喔", "哦", "嚄", "哦"],
        "e": ["阿", "鹅", "恶", "饿"],
        "i": ["衣", "移", "椅", "意"],
        "u": ["乌", "无", "五", "物"],
        "v": ["迂", "鱼", "雨", "玉"],
    }
    for key, chars in tone_map.items():
        for idx, ch in enumerate(chars, 1):
            tasks.append((f"assets/audio/learning/py_{key}_t{idx}.mp3", ch, ZH_VOICE, "-18%"))

    return tasks


async def synth_one(sem, rel_path, text, voice, rate):
    out_path = ROOT / rel_path
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.exists() and out_path.stat().st_size > 1000:
        return True
    async with sem:
        for attempt in range(3):
            try:
                communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
                await communicate.save(str(out_path))
                return True
            except Exception as e:
                if attempt == 2:
                    print(f"FAILED {rel_path}: {e}")
                    return False
                await asyncio.sleep(1.0)


async def main():
    all_tasks = BOOK_TASKS + PRAISE_TASKS + parse_learning_tasks()
    print(f"Total audio clips to generate: {len(all_tasks)}")
    sem = asyncio.Semaphore(8)
    results = await asyncio.gather(*(synth_one(sem, *t) for t in all_tasks))
    ok = sum(1 for r in results if r)
    print(f"Completed: {ok}/{len(all_tasks)}")


if __name__ == "__main__":
    asyncio.run(main())
