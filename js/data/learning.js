// 六大启蒙点读模块数据（认图、认字、字母、拼音、简单英语、古诗词）
// 统一由固定温柔中文女声（zh-CN-XiaoxiaoNeural）与固定温柔英文女声（en-US-JennyNeural）预生成静态音频

export const PRAISE_LIST = [
  { id: 'praise_1', text: '真棒呀，宝宝读得真好听！', audio: 'assets/audio/praise/praise_1.mp3' },
  { id: 'praise_2', text: '哇，跟读得太准啦，送你一朵小红花！', audio: 'assets/audio/praise/praise_2.mp3' },
  { id: 'praise_3', text: '太厉害啦，声音又甜又清楚！', audio: 'assets/audio/praise/praise_3.mp3' },
  { id: 'praise_4', text: '真是个爱学习的小宝贝！', audio: 'assets/audio/praise/praise_4.mp3' }
];

export const LEARNING_MODULES = [
  {
    id: 'pictures',
    title: '认图',
    subtitle: '生活与动物水彩卡',
    ageGroups: ['0-2', '2-4', '4-6'],
    recommendedAges: ['0-2', '2-4'],
    color: '#F3D5B5',
    accent: '#C97B4B',
    icon: '🐾',
    badge: '0–4 岁推荐',
    description: '32 张柔和认知卡，点一下听标准名称与趣味短句'
  },
  {
    id: 'characters',
    title: '认字',
    subtitle: '高频象形与生活汉字',
    ageGroups: ['2-4', '4-6'],
    recommendedAges: ['2-4', '4-6'],
    color: '#F6E2B3',
    accent: '#B88435',
    icon: '字',
    badge: '2–6 岁推荐',
    description: '32 个启蒙大汉字，带拼音、组词与实景联想小图'
  },
  {
    id: 'alphabet',
    title: '字母',
    subtitle: 'A–Z 26 个英文字母',
    ageGroups: ['2-4', '4-6'],
    recommendedAges: ['4-6'],
    color: '#D4E6F1',
    accent: '#4F7FA3',
    icon: 'Aa',
    badge: '3–6 岁推荐',
    description: '大小写字母 + 温柔英文发音 + 代表启蒙单词'
  },
  {
    id: 'pinyin',
    title: '拼音',
    subtitle: '声母 · 韵母 · 四声调',
    ageGroups: ['4-6'],
    recommendedAges: ['4-6'],
    color: '#D8ECD9',
    accent: '#4D8B5B',
    icon: 'ā á',
    badge: '4–6 岁推荐',
    description: '标准轻柔拼音示范，支持单韵母四声调切换点读'
  },
  {
    id: 'english',
    title: '简单英语',
    subtitle: '高频词与亲子日常句',
    ageGroups: ['2-4', '4-6'],
    recommendedAges: ['2-4', '4-6'],
    color: '#E5DCF4',
    accent: '#7A5FA8',
    icon: 'Hi',
    badge: '2–6 岁推荐',
    description: '6 组情景卡通对话 + 26 个生活词卡，温和语音跟读'
  },
  {
    id: 'poetry',
    title: '古诗词',
    subtitle: '经典启蒙水彩唐诗',
    ageGroups: ['2-4', '4-6'],
    recommendedAges: ['4-6'],
    color: '#F5D5D8',
    accent: '#B55B67',
    icon: '诗',
    badge: '3–6 岁推荐',
    description: '8 首经典启蒙唐诗，配水彩意境画，支持逐句点读'
  }
];

// 1. 认图模块（24张，分4类，配备高清真实实物照片）
export const PICTURE_CARDS = [
  // 动物
  { id: 'pic_cat', category: '小动物', name: '小猫', pinyin: 'xiǎo māo', emoji: '🐱', image: 'assets/images/pictures/pic_cat.jpg', color: '#FDEBD0', speakText: '小猫，喵喵喵', audio: 'assets/audio/learning/pic_cat.mp3', soundType: 'meow' },
  { id: 'pic_dog', category: '小动物', name: '小狗', pinyin: 'xiǎo gǒu', emoji: '🐶', image: 'assets/images/pictures/pic_dog.jpg', color: '#F6DDCC', speakText: '小狗，汪汪汪', audio: 'assets/audio/learning/pic_dog.mp3', soundType: 'pop' },
  { id: 'pic_rabbit', category: '小动物', name: '小兔', pinyin: 'xiǎo tù', emoji: '🐰', image: 'assets/images/pictures/pic_rabbit.jpg', color: '#FADBD8', speakText: '小兔，蹦蹦跳跳', audio: 'assets/audio/learning/pic_rabbit.mp3', soundType: 'sparkle' },
  { id: 'pic_bear', category: '小动物', name: '小熊', pinyin: 'xiǎo xióng', emoji: '🐻', image: 'assets/images/pictures/pic_bear.jpg', color: '#EDBB99', speakText: '小熊，暖暖的抱抱', audio: 'assets/audio/learning/pic_bear.mp3', soundType: 'giggle' },
  { id: 'pic_duck', category: '小动物', name: '小鸭', pinyin: 'xiǎo yā', emoji: '🦆', image: 'assets/images/pictures/pic_duck.jpg', color: '#FCF3CF', speakText: '小鸭，嘎嘎嘎', audio: 'assets/audio/learning/pic_duck.mp3', soundType: 'quack' },
  { id: 'pic_bird', category: '小动物', name: '小鸟', pinyin: 'xiǎo niǎo', emoji: '🐤', image: 'assets/images/pictures/pic_bird.jpg', color: '#D4EFDF', speakText: '小鸟，叽叽喳喳', audio: 'assets/audio/learning/pic_bird.mp3', soundType: 'chirp' },
  // 水果
  { id: 'pic_apple', category: '水果', name: '苹果', pinyin: 'píng guǒ', emoji: '🍎', image: 'assets/images/pictures/pic_apple.jpg', color: '#FADBD8', speakText: '苹果，红彤彤的苹果', audio: 'assets/audio/learning/pic_apple.mp3', soundType: 'pop' },
  { id: 'pic_banana', category: '水果', name: '香蕉', pinyin: 'xiāng jiāo', emoji: '🍌', image: 'assets/images/pictures/pic_banana.jpg', color: '#FCF3CF', speakText: '香蕉，弯弯的香蕉', audio: 'assets/audio/learning/pic_banana.mp3', soundType: 'pop' },
  { id: 'pic_strawberry', category: '水果', name: '草莓', pinyin: 'cǎo méi', emoji: '🍓', image: 'assets/images/pictures/pic_strawberry.jpg', color: '#F9EBEA', speakText: '草莓，甜甜的草莓', audio: 'assets/audio/learning/pic_strawberry.mp3', soundType: 'sparkle' },
  { id: 'pic_watermelon', category: '水果', name: '西瓜', pinyin: 'xī guā', emoji: '🍉', image: 'assets/images/pictures/pic_watermelon.jpg', color: '#D5F5E3', speakText: '西瓜，大大的西瓜', audio: 'assets/audio/learning/pic_watermelon.mp3', soundType: 'pop' },
  { id: 'pic_orange', category: '水果', name: '橘子', pinyin: 'jú zi', emoji: '🍊', image: 'assets/images/pictures/pic_orange.jpg', color: '#FDEBD0', speakText: '橘子，圆圆的橘子', audio: 'assets/audio/learning/pic_orange.mp3', soundType: 'pop' },
  { id: 'pic_grape', category: '水果', name: '葡萄', pinyin: 'pú tao', emoji: '🍇', image: 'assets/images/pictures/pic_grape.jpg', color: '#EBDEF0', speakText: '葡萄，紫色的葡萄', audio: 'assets/audio/learning/pic_grape.mp3', soundType: 'sparkle' },
  // 自然
  { id: 'pic_sun', category: '大自然', name: '太阳', pinyin: 'tài yáng', emoji: '☀️', image: 'assets/images/pictures/pic_sun.jpg', color: '#FEF9E7', speakText: '太阳，暖洋洋的太阳', audio: 'assets/audio/learning/pic_sun.mp3', soundType: 'chime' },
  { id: 'pic_moon', category: '大自然', name: '月亮', pinyin: 'yuè liang', emoji: '🌙', image: 'assets/images/pictures/pic_moon.jpg', color: '#EBF5FB', speakText: '月亮，弯弯的月亮', audio: 'assets/audio/learning/pic_moon.mp3', soundType: 'lullaby' },
  { id: 'pic_star', category: '大自然', name: '星星', pinyin: 'xīng xing', emoji: '⭐', image: 'assets/images/pictures/pic_star.jpg', color: '#FEF9E7', speakText: '星星，一闪一闪亮晶晶', audio: 'assets/audio/learning/pic_star.mp3', soundType: 'sparkle' },
  { id: 'pic_cloud', category: '大自然', name: '白云', pinyin: 'bái yún', emoji: '☁️', image: 'assets/images/pictures/pic_cloud.jpg', color: '#EBF5FB', speakText: '白云，软绵绵的白云', audio: 'assets/audio/learning/pic_cloud.mp3', soundType: 'rustle' },
  { id: 'pic_rainbow', category: '大自然', name: '彩虹', pinyin: 'cǎi hóng', emoji: '🌈', image: 'assets/images/pictures/pic_rainbow.jpg', color: '#FDEDEC', speakText: '彩虹，七彩的彩虹桥', audio: 'assets/audio/learning/pic_rainbow.mp3', soundType: 'windchime' },
  { id: 'pic_flower', category: '大自然', name: '花朵', pinyin: 'huā duǒ', emoji: '🌸', image: 'assets/images/pictures/pic_flower.jpg', color: '#FDEDEC', speakText: '花朵，香香的小花朵', audio: 'assets/audio/learning/pic_flower.mp3', soundType: 'chime' },
  // 交通
  { id: 'pic_car', category: '交通工具', name: '小汽车', pinyin: 'xiǎo qì chē', emoji: '🚗', image: 'assets/images/pictures/pic_car.jpg', color: '#D6EAF8', speakText: '小汽车，嘀嘀嘀', audio: 'assets/audio/learning/pic_car.mp3', soundType: 'pop' },
  { id: 'pic_bus', category: '交通工具', name: '公交车', pinyin: 'gōng jiāo chē', emoji: '🚌', image: 'assets/images/pictures/pic_bus.jpg', color: '#FCF3CF', speakText: '公交车，大家一起坐', audio: 'assets/audio/learning/pic_bus.mp3', soundType: 'pop' },
  { id: 'pic_train', category: '交通工具', name: '小火车', pinyin: 'xiǎo huǒ chē', emoji: '🚂', image: 'assets/images/pictures/pic_train.jpg', color: '#D4EFDF', speakText: '小火车，呜呜呜，咔嚓咔嚓', audio: 'assets/audio/learning/pic_train.mp3', soundType: 'wood' },
  { id: 'pic_plane', category: '交通工具', name: '飞机', pinyin: 'fēi jī', emoji: '✈️', image: 'assets/images/pictures/pic_plane.jpg', color: '#EBF5FB', speakText: '飞机，飞上蓝天啦', audio: 'assets/audio/learning/pic_plane.mp3', soundType: 'sparkle' },
  { id: 'pic_ship', category: '交通工具', name: '轮船', pinyin: 'lún chuán', emoji: '⛵', image: 'assets/images/pictures/pic_ship.jpg', color: '#D1F2EB', speakText: '轮船，在大海上航行', audio: 'assets/audio/learning/pic_ship.mp3', soundType: 'drop' },
  { id: 'pic_bike', category: '交通工具', name: '自行车', pinyin: 'zì xíng chē', emoji: '🚲', image: 'assets/images/pictures/pic_bike.jpg', color: '#FDEBD0', speakText: '自行车，叮铃铃', audio: 'assets/audio/learning/pic_bike.mp3', soundType: 'windchime' },
  // 第 2 期新增（2026-12-08）
  { id: 'pic_elephant', category: '小动物', name: '大象', pinyin: 'dà xiàng', emoji: '🐘', image: 'assets/images/cards/alpha_e.jpg', color: '#E8EEF5', speakText: '大象，长长的鼻子喷水啦', audio: 'assets/audio/learning/pic_elephant.mp3', soundType: 'pop', addedDate: '2026-12-08', issue: '第 2 期' },
  { id: 'pic_panda', category: '小动物', name: '熊猫', pinyin: 'xióng māo', emoji: '🐼', image: 'assets/images/cards/alpha_p.jpg', color: '#EAF4EC', speakText: '熊猫，圆滚滚爱吃竹子', audio: 'assets/audio/learning/pic_panda.mp3', soundType: 'giggle', addedDate: '2026-12-08', issue: '第 2 期' },
  { id: 'pic_lion', category: '小动物', name: '狮子', pinyin: 'shī zi', emoji: '🦁', image: 'assets/images/cards/alpha_l.jpg', color: '#FEF5E7', speakText: '狮子，威风的大狮子', audio: 'assets/audio/learning/pic_lion.mp3', soundType: 'pop', addedDate: '2026-12-08', issue: '第 2 期' },
  { id: 'pic_zebra', category: '小动物', name: '斑马', pinyin: 'bān mǎ', emoji: '🦓', image: 'assets/images/cards/alpha_z.jpg', color: '#F4F6F7', speakText: '斑马，黑白条纹跑得快', audio: 'assets/audio/learning/pic_zebra.mp3', soundType: 'sparkle', addedDate: '2026-12-08', issue: '第 2 期' },
  {"id": "pic_hat", "category": "日常生活", "name": "帽子", "pinyin": "mào zi", "emoji": "👒", "image": "assets/images/cards/alpha_h.jpg", "color": "#FEF5E7", "speakText": "帽子，戴上漂亮的小帽子", "audio": "assets/audio/learning/pic_hat.mp3", "soundType": "pop", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "pic_kite", "category": "日常生活", "name": "风筝", "pinyin": "fēng zheng", "emoji": "🪁", "image": "assets/images/cards/alpha_k.jpg", "color": "#EBF5FB", "speakText": "风筝，风筝飞高高", "audio": "assets/audio/learning/pic_kite.mp3", "soundType": "windchime", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "pic_umbrella", "category": "日常生活", "name": "雨伞", "pinyin": "yǔ sǎn", "emoji": "☂️", "image": "assets/images/cards/alpha_u.jpg", "color": "#F5EEF8", "speakText": "雨伞，下雨啦撑开小雨伞", "audio": "assets/audio/learning/pic_umbrella.mp3", "soundType": "drop", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "pic_icecream", "category": "水果", "name": "冰淇淋", "pinyin": "bīng qí lín", "emoji": "🍦", "image": "assets/images/cards/alpha_i.jpg", "color": "#FDEDEC", "speakText": "冰淇淋，凉凉甜甜的冰淇淋", "audio": "assets/audio/learning/pic_icecream.mp3", "soundType": "sparkle", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "pic_violin", "category": "日常生活", "name": "小提琴", "pinyin": "xiǎo tí qín", "emoji": "🎻", "image": "assets/images/cards/alpha_v.jpg", "color": "#FDEBD0", "speakText": "小提琴，拉出好听的音乐", "audio": "assets/audio/learning/pic_violin.mp3", "soundType": "chime", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "pic_xylophone", "category": "日常生活", "name": "彩虹木琴", "pinyin": "mù qín", "emoji": "🎵", "image": "assets/images/cards/alpha_x.jpg", "color": "#FEF9E7", "speakText": "彩虹木琴，叮叮咚咚真好听", "audio": "assets/audio/learning/pic_xylophone.mp3", "soundType": "windchime", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "pic_yoyo", "category": "日常生活", "name": "悠悠球", "pinyin": "yōu yōu qiú", "emoji": "🪀", "image": "assets/images/cards/alpha_y.jpg", "color": "#FDEDEC", "speakText": "悠悠球，上上下下转圈圈", "audio": "assets/audio/learning/pic_yoyo.mp3", "soundType": "pop", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "pic_tree", "category": "大自然", "name": "大树", "pinyin": "dà shù", "emoji": "🌳", "image": "assets/images/cards/alpha_t.jpg", "color": "#D4EFDF", "speakText": "大树，绿油油的大树乘凉啦", "audio": "assets/audio/learning/pic_tree.mp3", "soundType": "rustle", "addedDate": "2026-12-17", "issue": "第 5 期"}
];

// 2. 认字模块（24个高频启蒙汉字，搭配真实关联事物实景小图帮助联想理解）
export const CHARACTER_CARDS = [
  { id: 'char_ri', char: '日', pinyin: 'rì', emoji: '☀️', image: 'assets/images/pictures/pic_sun.jpg', words: '太阳 · 日出', hint: '像圆圆的太阳', speakText: '日，太阳的日，日出', audio: 'assets/audio/learning/char_ri.mp3' },
  { id: 'char_yue', char: '月', pinyin: 'yuè', emoji: '🌙', image: 'assets/images/pictures/pic_moon.jpg', words: '月亮 · 月光', hint: '像弯弯的月牙', speakText: '月，月亮的月，月光', audio: 'assets/audio/learning/char_yue.mp3' },
  { id: 'char_shui', char: '水', pinyin: 'shuǐ', emoji: '💧', image: 'assets/images/chars/char_shui.jpg', words: '清水 · 喝水', hint: '像流淌的小溪', speakText: '水，清水的水，喝水', audio: 'assets/audio/learning/char_shui.mp3' },
  { id: 'char_huo', char: '火', pinyin: 'huǒ', emoji: '🔥', image: 'assets/images/chars/char_huo.jpg', words: '火苗 · 暖和', hint: '像跳跃的小火苗', speakText: '火，火苗的火，小火车', audio: 'assets/audio/learning/char_huo.mp3' },
  { id: 'char_shan', char: '山', pinyin: 'shān', emoji: '⛰️', image: 'assets/images/chars/char_shan.jpg', words: '高山 · 山坡', hint: '像三座连绵的山峰', speakText: '山，高山的山，山坡', audio: 'assets/audio/learning/char_shan.mp3' },
  { id: 'char_mu', char: '木', pinyin: 'mù', emoji: '🌳', image: 'assets/images/cards/alpha_t.jpg', words: '树木 · 木马', hint: '像舒展枝干的小树', speakText: '木，树木的木，小木马', audio: 'assets/audio/learning/char_mu.mp3' },
  { id: 'char_ren', char: '人', pinyin: 'rén', emoji: '🚶', image: 'assets/images/chars/char_ren.jpg', words: '大人 · 好人', hint: '像稳稳站立的人', speakText: '人，大人的人，小朋友', audio: 'assets/audio/learning/char_ren.mp3' },
  { id: 'char_kou', char: '口', pinyin: 'kǒu', emoji: '👄', image: 'assets/images/chars/char_kou.jpg', words: '张口 · 一口', hint: '像张开的小嘴巴', speakText: '口，小口的口，张开嘴巴', audio: 'assets/audio/learning/char_kou.mp3' },
  { id: 'char_shou', char: '手', pinyin: 'shǒu', emoji: '🖐️', image: 'assets/images/chars/char_shou.jpg', words: '小手 · 拍手', hint: '像张开的五根手指', speakText: '手，小手的手，拍拍手', audio: 'assets/audio/learning/char_shou.mp3' },
  { id: 'char_da', char: '大', pinyin: 'dà', emoji: '🐘', image: 'assets/images/cards/alpha_e.jpg', words: '大大 · 大象', hint: '像大大的大象', speakText: '大，大大的大，大象', audio: 'assets/audio/learning/char_da.mp3' },
  { id: 'char_xiao', char: '小', pinyin: 'xiǎo', emoji: '🐤', image: 'assets/images/cards/py_j.jpg', words: '小小 · 小鸡', hint: '小小的、可爱的', speakText: '小，小小的小，小鸟', audio: 'assets/audio/learning/char_xiao.mp3' },
  { id: 'char_tian', char: '天', pinyin: 'tiān', emoji: '🌤️', image: 'assets/images/pictures/pic_rainbow.jpg', words: '蓝天 · 白天', hint: '头顶高高的天空', speakText: '天，蓝天的天，晴天', audio: 'assets/audio/learning/char_tian.mp3' },
  { id: 'char_yun', char: '云', pinyin: 'yún', emoji: '☁️', image: 'assets/images/pictures/pic_cloud.jpg', words: '白云 · 云朵', hint: '天上飘着的云朵', speakText: '云，白云的云，云朵', audio: 'assets/audio/learning/char_yun.mp3' },
  { id: 'char_yu', char: '雨', pinyin: 'yǔ', emoji: '🌧️', image: 'assets/images/chars/char_yu.jpg', words: '小雨 · 下雨', hint: '像天空落下的雨点', speakText: '雨，小雨的雨，下雨啦', audio: 'assets/audio/learning/char_yu.mp3' },
  { id: 'char_hua', char: '花', pinyin: 'huā', emoji: '🌸', image: 'assets/images/pictures/pic_flower.jpg', words: '花朵 · 开花', hint: '春天开出的花朵', speakText: '花，花朵的花，小红花', audio: 'assets/audio/learning/char_hua.mp3' },
  { id: 'char_cao', char: '草', pinyin: 'cǎo', emoji: '🌿', image: 'assets/images/cards/py_ie.jpg', words: '小草 · 青草', hint: '地上长出的嫩绿草叶', speakText: '草，小草的草，青青草地', audio: 'assets/audio/learning/char_cao.mp3' },
  { id: 'char_niao', char: '鸟', pinyin: 'niǎo', emoji: '🐦', image: 'assets/images/pictures/pic_bird.jpg', words: '小鸟 · 飞鸟', hint: '枝头唱歌的小鸟', speakText: '鸟，小鸟的鸟，小黄鸟', audio: 'assets/audio/learning/char_niao.mp3' },
  { id: 'char_fish', char: '鱼', pinyin: 'yú', emoji: '🐟', image: 'assets/images/cards/alpha_f.jpg', words: '小鱼 · 金鱼', hint: '水里摇尾巴的小鱼', speakText: '鱼，小鱼的鱼，游呀游', audio: 'assets/audio/learning/char_fish.mp3' },
  { id: 'char_mao', char: '猫', pinyin: 'māo', emoji: '🐱', image: 'assets/images/pictures/pic_cat.jpg', words: '小猫 · 花猫', hint: '喵喵叫的小花猫', speakText: '猫，小猫的猫，小花猫', audio: 'assets/audio/learning/char_mao.mp3' },
  { id: 'char_gou', char: '狗', pinyin: 'gǒu', emoji: '🐶', image: 'assets/images/pictures/pic_dog.jpg', words: '小狗 · 狗狗', hint: '摇尾巴的小狗', speakText: '狗，小狗的狗，好朋友', audio: 'assets/audio/learning/char_gou.mp3' },
  { id: 'char_ba', char: '爸', pinyin: 'bà', emoji: '👨', image: 'assets/images/cards/py_b.jpg', words: '爸爸', hint: '温暖强壮的爸爸', speakText: '爸，爸爸的爸', audio: 'assets/audio/learning/char_ba.mp3' },
  { id: 'char_ma', char: '妈', pinyin: 'mā', emoji: '👩', image: 'assets/images/cards/py_m.jpg', words: '妈妈', hint: '温柔爱你的妈妈', speakText: '妈，妈妈的妈', audio: 'assets/audio/learning/char_ma.mp3' },
  { id: 'char_ai', char: '爱', pinyin: 'ài', emoji: '❤️', image: 'assets/images/cards/py_ai.jpg', words: '爱心 · 我爱你', hint: '满满的温暖和爱', speakText: '爱，爱心的爱，我爱你', audio: 'assets/audio/learning/char_ai.mp3' },
  { id: 'char_jia', char: '家', pinyin: 'jiā', emoji: '🏠', image: 'assets/images/chars/char_jia.jpg', words: '回家 · 温暖的家', hint: '有屋顶的温暖小家', speakText: '家，回家的家，温暖的家', audio: 'assets/audio/learning/char_jia.mp3' },
  // 第 2 期新增（2026-12-08）
  { id: 'char_er', char: '耳', pinyin: 'ěr', emoji: '👂', image: 'assets/images/cards/py_er.jpg', words: '耳朵 · 听一听', hint: '像弯弯的小耳朵', speakText: '耳，耳朵的耳，听一听', audio: 'assets/audio/learning/char_er.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
  { id: 'char_feng', char: '风', pinyin: 'fēng', emoji: '🪁', image: 'assets/images/cards/alpha_k.jpg', words: '微风 · 风筝', hint: '吹起风筝的温柔微风', speakText: '风，微风的风，放风筝', audio: 'assets/audio/learning/char_feng.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
  { id: 'char_shu', char: '树', pinyin: 'shù', emoji: '🌳', image: 'assets/images/cards/alpha_t.jpg', words: '大树 · 树叶', hint: '绿油油的大树', speakText: '树，大树的树，绿树叶', audio: 'assets/audio/learning/char_shu.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
  { id: 'char_san', char: '伞', pinyin: 'sǎn', emoji: '☂️', image: 'assets/images/cards/alpha_u.jpg', words: '雨伞 · 小花伞', hint: '像撑开的圆圆雨伞', speakText: '伞，雨伞的伞，打小花伞', audio: 'assets/audio/learning/char_san.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
  {"id": "char_mao2", "char": "帽", "pinyin": "mào", "emoji": "👒", "image": "assets/images/cards/alpha_h.jpg", "words": "帽子 · 草帽", "hint": "戴在头上的小帽子", "speakText": "帽，帽子的帽，戴帽子", "audio": "assets/audio/learning/char_mao2.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "char_gua", "char": "瓜", "pinyin": "guā", "emoji": "🍉", "image": "assets/images/pictures/pic_watermelon.jpg", "words": "西瓜 · 甜瓜", "hint": "圆滚滚的大西瓜", "speakText": "瓜，西瓜的瓜，大西瓜", "audio": "assets/audio/learning/char_gua.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "char_ye", "char": "叶", "pinyin": "yè", "emoji": "🍃", "image": "assets/images/cards/py_ie.jpg", "words": "树叶 · 绿叶", "hint": "树枝上绿绿的小叶子", "speakText": "叶，树叶的叶，绿叶子", "audio": "assets/audio/learning/char_ye.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "char_niu", "char": "牛", "pinyin": "niú", "emoji": "🐮", "image": "assets/images/cards/py_iu.jpg", "words": "小牛 · 牛奶", "hint": "头上有两只弯弯小角", "speakText": "牛，小牛的牛，喝牛奶", "audio": "assets/audio/learning/char_niu.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "char_guo", "char": "果", "pinyin": "guǒ", "emoji": "🍎", "image": "assets/images/pictures/pic_apple.jpg", "words": "水果 · 苹果", "hint": "挂在树上的甜甜果子", "speakText": "果，水果的果，吃苹果", "audio": "assets/audio/learning/char_guo.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "char_xing", "char": "星", "pinyin": "xīng", "emoji": "⭐", "image": "assets/images/pictures/pic_star.jpg", "words": "星星 · 星空", "hint": "夜空一闪一闪的小星星", "speakText": "星，星星的星，亮晶晶", "audio": "assets/audio/learning/char_xing.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "char_che", "char": "车", "pinyin": "chē", "emoji": "🚗", "image": "assets/images/pictures/pic_car.jpg", "words": "小车 · 汽车", "hint": "有圆圆轮子的小汽车", "speakText": "车，汽车的车，嘀嘀嘀", "audio": "assets/audio/learning/char_che.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "char_chuan", "char": "船", "pinyin": "chuán", "emoji": "⛵", "image": "assets/images/pictures/pic_ship.jpg", "words": "小船 · 轮船", "hint": "在水面上飘呀飘的小船", "speakText": "船，小船的船，划小船", "audio": "assets/audio/learning/char_chuan.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"}
];

// 3. 字母模块（完整 A-Z 26 个英文字母，高清真实生活照片 + 绘本同款温柔女声「A, apple」格式）
export const ALPHABET_CARDS = [
  { id: 'alpha_a', upper: 'A', lower: 'a', word: 'Apple', zh: '苹果', emoji: '🍎', image: 'assets/images/pictures/pic_apple.jpg', speakText: 'A，apple', audio: 'assets/audio/learning/alpha_a.mp3' },
  { id: 'alpha_b', upper: 'B', lower: 'b', word: 'Bear', zh: '小熊', emoji: '🐻', image: 'assets/images/pictures/pic_bear.jpg', speakText: 'B，bear', audio: 'assets/audio/learning/alpha_b.mp3' },
  { id: 'alpha_c', upper: 'C', lower: 'c', word: 'Cat', zh: '小猫', emoji: '🐱', image: 'assets/images/pictures/pic_cat.jpg', speakText: 'C，cat', audio: 'assets/audio/learning/alpha_c.mp3' },
  { id: 'alpha_d', upper: 'D', lower: 'd', word: 'Duck', zh: '小鸭', emoji: '🦆', image: 'assets/images/pictures/pic_duck.jpg', speakText: 'D，duck', audio: 'assets/audio/learning/alpha_d.mp3' },
  { id: 'alpha_e', upper: 'E', lower: 'e', word: 'Elephant', zh: '大象', emoji: '🐘', image: 'assets/images/cards/alpha_e.jpg', speakText: 'E，elephant', audio: 'assets/audio/learning/alpha_e.mp3' },
  { id: 'alpha_f', upper: 'F', lower: 'f', word: 'Fish', zh: '小鱼', emoji: '🐟', image: 'assets/images/cards/alpha_f.jpg', speakText: 'F，fish', audio: 'assets/audio/learning/alpha_f.mp3' },
  { id: 'alpha_g', upper: 'G', lower: 'g', word: 'Grape', zh: '葡萄', emoji: '🍇', image: 'assets/images/pictures/pic_grape.jpg', speakText: 'G，grape', audio: 'assets/audio/learning/alpha_g.mp3' },
  { id: 'alpha_h', upper: 'H', lower: 'h', word: 'Hat', zh: '帽子', emoji: '👒', image: 'assets/images/cards/alpha_h.jpg', speakText: 'H，hat', audio: 'assets/audio/learning/alpha_h.mp3' },
  { id: 'alpha_i', upper: 'I', lower: 'i', word: 'Ice cream', zh: '冰淇淋', emoji: '🍦', image: 'assets/images/cards/alpha_i.jpg', speakText: 'I，ice cream', audio: 'assets/audio/learning/alpha_i.mp3' },
  { id: 'alpha_j', upper: 'J', lower: 'j', word: 'Juice', zh: '果汁', emoji: '🧃', image: 'assets/images/cards/alpha_j.jpg', speakText: 'J，juice', audio: 'assets/audio/learning/alpha_j.mp3' },
  { id: 'alpha_k', upper: 'K', lower: 'k', word: 'Kite', zh: '风筝', emoji: '🪁', image: 'assets/images/cards/alpha_k.jpg', speakText: 'K，kite', audio: 'assets/audio/learning/alpha_k.mp3' },
  { id: 'alpha_l', upper: 'L', lower: 'l', word: 'Lion', zh: '狮子', emoji: '🦁', image: 'assets/images/cards/alpha_l.jpg', speakText: 'L，lion', audio: 'assets/audio/learning/alpha_l.mp3' },
  { id: 'alpha_m', upper: 'M', lower: 'm', word: 'Moon', zh: '月亮', emoji: '🌙', image: 'assets/images/pictures/pic_moon.jpg', speakText: 'M，moon', audio: 'assets/audio/learning/alpha_m.mp3' },
  { id: 'alpha_n', upper: 'N', lower: 'n', word: 'Nest', zh: '鸟窝', emoji: '🪺', image: 'assets/images/cards/alpha_n.jpg', speakText: 'N，nest', audio: 'assets/audio/learning/alpha_n.mp3' },
  { id: 'alpha_o', upper: 'O', lower: 'o', word: 'Orange', zh: '橘子', emoji: '🍊', image: 'assets/images/pictures/pic_orange.jpg', speakText: 'O，orange', audio: 'assets/audio/learning/alpha_o.mp3' },
  { id: 'alpha_p', upper: 'P', lower: 'p', word: 'Panda', zh: '熊猫', emoji: '🐼', image: 'assets/images/cards/alpha_p.jpg', speakText: 'P，panda', audio: 'assets/audio/learning/alpha_p.mp3' },
  { id: 'alpha_q', upper: 'Q', lower: 'q', word: 'Queen', zh: '王后', emoji: '👑', image: 'assets/images/cards/alpha_q.jpg', speakText: 'Q，queen', audio: 'assets/audio/learning/alpha_q.mp3' },
  { id: 'alpha_r', upper: 'R', lower: 'r', word: 'Rabbit', zh: '小兔', emoji: '🐰', image: 'assets/images/pictures/pic_rabbit.jpg', speakText: 'R，rabbit', audio: 'assets/audio/learning/alpha_r.mp3' },
  { id: 'alpha_s', upper: 'S', lower: 's', word: 'Sun', zh: '太阳', emoji: '☀️', image: 'assets/images/pictures/pic_sun.jpg', speakText: 'S，sun', audio: 'assets/audio/learning/alpha_s.mp3' },
  { id: 'alpha_t', upper: 'T', lower: 't', word: 'Tree', zh: '大树', emoji: '🌳', image: 'assets/images/cards/alpha_t.jpg', speakText: 'T，tree', audio: 'assets/audio/learning/alpha_t.mp3' },
  { id: 'alpha_u', upper: 'U', lower: 'u', word: 'Umbrella', zh: '雨伞', emoji: '☂️', image: 'assets/images/cards/alpha_u.jpg', speakText: 'U，umbrella', audio: 'assets/audio/learning/alpha_u.mp3' },
  { id: 'alpha_v', upper: 'V', lower: 'v', word: 'Violin', zh: '小提琴', emoji: '🎻', image: 'assets/images/cards/alpha_v.jpg', speakText: 'V，violin', audio: 'assets/audio/learning/alpha_v.mp3' },
  { id: 'alpha_w', upper: 'W', lower: 'w', word: 'Whale', zh: '鲸鱼', emoji: '🐳', image: 'assets/images/cards/alpha_w.jpg', speakText: 'W，whale', audio: 'assets/audio/learning/alpha_w.mp3' },
  { id: 'alpha_x', upper: 'X', lower: 'x', word: 'Xylophone', zh: '木琴', emoji: '🎵', image: 'assets/images/cards/alpha_x.jpg', speakText: 'X，xylophone', audio: 'assets/audio/learning/alpha_x.mp3' },
  { id: 'alpha_y', upper: 'Y', lower: 'y', word: 'Yellow', zh: '黄色', emoji: '💛', image: 'assets/images/cards/alpha_y.jpg', speakText: 'Y，yellow', audio: 'assets/audio/learning/alpha_y.mp3' },
  { id: 'alpha_z', upper: 'Z', lower: 'z', word: 'Zebra', zh: '斑马', emoji: '🦓', image: 'assets/images/cards/alpha_z.jpg', speakText: 'Z，zebra', audio: 'assets/audio/learning/alpha_z.mp3' }
];

// 4. 拼音模块（单韵母支持四声调点读 + 23个声母 + 常用复韵母，全部配真实形象实景照片）
export const PINYIN_GROUPS = {
  finals_single: {
    label: '单韵母（可切换四声）',
    items: [
      { id: 'py_a', symbol: 'a', tones: ['ā', 'á', 'ǎ', 'à'], example: '阿姨', emoji: '😮', image: 'assets/images/cards/py_a.jpg', speakText: '啊，阿姨的啊，ā，á，ǎ，à', audio: 'assets/audio/learning/py_a.mp3' },
      { id: 'py_o', symbol: 'o', tones: ['ō', 'ó', 'ǒ', 'ò'], example: '公鸡喔喔', emoji: '🐓', image: 'assets/images/cards/py_o.jpg', speakText: '喔，公鸡喔喔叫，ō，ó，ǒ，ò', audio: 'assets/audio/learning/py_o.mp3' },
      { id: 'py_e', symbol: 'e', tones: ['ē', 'é', 'ě', 'è'], example: '白鹅', emoji: '🦢', image: 'assets/images/cards/py_e.jpg', speakText: '鹅，白鹅的鹅，ē，é，ě，è', audio: 'assets/audio/learning/py_e.mp3' },
      { id: 'py_i', symbol: 'i', tones: ['ī', 'í', 'ǐ', 'ì'], example: '衣服', emoji: '👕', image: 'assets/images/cards/py_i.jpg', speakText: '衣，衣服的衣，ī，í，ǐ，ì', audio: 'assets/audio/learning/py_i.mp3' },
      { id: 'py_u', symbol: 'u', tones: ['ū', 'ú', 'ǔ', 'ù'], example: '乌龟', emoji: '🐢', image: 'assets/images/cards/py_u.jpg', speakText: '乌，乌龟的乌，ū，ú，ǔ，ù', audio: 'assets/audio/learning/py_u.mp3' },
      { id: 'py_v', symbol: 'ü', tones: ['ǖ', 'ǘ', 'ǚ', 'ǜ'], example: '小鱼', emoji: '🐟', image: 'assets/images/cards/alpha_f.jpg', speakText: '迂，小鱼的鱼，ǖ，ǘ，ǚ，ǜ', audio: 'assets/audio/learning/py_v.mp3' }
    ]
  },
  initials: {
    label: '声母（23 个）',
    items: [
      { id: 'py_b', symbol: 'b', example: '爸爸 bàba', emoji: '👨', image: 'assets/images/cards/py_b.jpg', speakText: '波，爸爸的波', audio: 'assets/audio/learning/py_b.mp3' },
      { id: 'py_p', symbol: 'p', example: '苹果 píngguǒ', emoji: '🍎', image: 'assets/images/pictures/pic_apple.jpg', speakText: '泼，苹果的泼', audio: 'assets/audio/learning/py_p.mp3' },
      { id: 'py_m', symbol: 'm', example: '妈妈 māma', emoji: '👩', image: 'assets/images/cards/py_m.jpg', speakText: '摸，妈妈的摸', audio: 'assets/audio/learning/py_m.mp3' },
      { id: 'py_f', symbol: 'f', example: '飞机 fēijī', emoji: '✈️', image: 'assets/images/pictures/pic_plane.jpg', speakText: '佛，飞机的佛', audio: 'assets/audio/learning/py_f.mp3' },
      { id: 'py_d', symbol: 'd', example: '大象 dàxiàng', emoji: '🐘', image: 'assets/images/cards/alpha_e.jpg', speakText: '得，大象的得', audio: 'assets/audio/learning/py_d.mp3' },
      { id: 'py_t', symbol: 't', example: '太阳 tàiyáng', emoji: '☀️', image: 'assets/images/pictures/pic_sun.jpg', speakText: '特，太阳的特', audio: 'assets/audio/learning/py_t.mp3' },
      { id: 'py_n', symbol: 'n', example: '小鸟 xiǎoniǎo', emoji: '🐤', image: 'assets/images/pictures/pic_bird.jpg', speakText: '讷，小鸟的讷', audio: 'assets/audio/learning/py_n.mp3' },
      { id: 'py_l', symbol: 'l', example: '快乐 kuàilè', emoji: '😊', image: 'assets/images/cards/py_l.jpg', speakText: '勒，快乐的勒', audio: 'assets/audio/learning/py_l.mp3' },
      { id: 'py_g', symbol: 'g', example: '鸽子 gēzi', emoji: '🕊️', image: 'assets/images/cards/py_g.jpg', speakText: '哥，鸽子的哥', audio: 'assets/audio/learning/py_g.mp3' },
      { id: 'py_k', symbol: 'k', example: '蝌蚪 kēdǒu', emoji: '🐸', image: 'assets/images/cards/py_k.jpg', speakText: '科，蝌蚪的科', audio: 'assets/audio/learning/py_k.mp3' },
      { id: 'py_h', symbol: 'h', example: '花朵 huāduǒ', emoji: '🌸', image: 'assets/images/pictures/pic_flower.jpg', speakText: '喝，花朵的喝', audio: 'assets/audio/learning/py_h.mp3' },
      { id: 'py_j', symbol: 'j', example: '小鸡 xiǎojī', emoji: '🐥', image: 'assets/images/cards/py_j.jpg', speakText: '基，小鸡的基', audio: 'assets/audio/learning/py_j.mp3' },
      { id: 'py_q', symbol: 'q', example: '气球 qìqiú', emoji: '🎈', image: 'assets/images/cards/py_q.jpg', speakText: '欺，气球的欺', audio: 'assets/audio/learning/py_q.mp3' },
      { id: 'py_x', symbol: 'x', example: '西瓜 xīguā', emoji: '🍉', image: 'assets/images/pictures/pic_watermelon.jpg', speakText: '希，西瓜的希', audio: 'assets/audio/learning/py_x.mp3' },
      { id: 'py_zh', symbol: 'zh', example: '竹子 zhúzi', emoji: '🎋', image: 'assets/images/cards/py_zh.jpg', speakText: '知，竹子的知', audio: 'assets/audio/learning/py_zh.mp3' },
      { id: 'py_ch', symbol: 'ch', example: '吃饭 chīfàn', emoji: '🍚', image: 'assets/images/cards/py_ch.jpg', speakText: '吃，吃饭的吃', audio: 'assets/audio/learning/py_ch.mp3' },
      { id: 'py_sh', symbol: 'sh', example: '狮子 shīzi', emoji: '🦁', image: 'assets/images/cards/alpha_l.jpg', speakText: '诗，狮子的诗', audio: 'assets/audio/learning/py_sh.mp3' },
      { id: 'py_r', symbol: 'r', example: '日出 rìchū', emoji: '🌅', image: 'assets/images/pictures/pic_sun.jpg', speakText: '日，日出的日', audio: 'assets/audio/learning/py_r.mp3' },
      { id: 'py_z', symbol: 'z', example: '写字 xiězì', emoji: '✏️', image: 'assets/images/cards/py_z.jpg', speakText: '资，写字的资', audio: 'assets/audio/learning/py_z.mp3' },
      { id: 'py_c', symbol: 'c', example: '刺猬 cìwei', emoji: '🦔', image: 'assets/images/cards/py_c.jpg', speakText: '雌，刺猬的雌', audio: 'assets/audio/learning/py_c.mp3' },
      { id: 'py_s', symbol: 's', example: '松鼠 sōngshǔ', emoji: '🐿️', image: 'assets/images/cards/py_s.jpg', speakText: '思，松鼠的思', audio: 'assets/audio/learning/py_s.mp3' },
      { id: 'py_y', symbol: 'y', example: '月亮 yuèliang', emoji: '🌙', image: 'assets/images/pictures/pic_moon.jpg', speakText: '医，月亮的医', audio: 'assets/audio/learning/py_y.mp3' },
      { id: 'py_w', symbol: 'w', example: '乌云 wūyún', emoji: '☁️', image: 'assets/images/pictures/pic_cloud.jpg', speakText: '屋，乌云的屋', audio: 'assets/audio/learning/py_w.mp3' }
    ]
  },
  finals_compound: {
    label: '常用复韵母',
    items: [
      { id: 'py_ai', symbol: 'ai', example: '爱心 àixīn', emoji: '❤️', image: 'assets/images/cards/py_ai.jpg', speakText: '爱，爱心的爱', audio: 'assets/audio/learning/py_ai.mp3' },
      { id: 'py_ei', symbol: 'ei', example: '杯子 bēizi', emoji: '🥤', image: 'assets/images/cards/py_ei.jpg', speakText: '诶，杯子的诶', audio: 'assets/audio/learning/py_ei.mp3' },
      { id: 'py_ui', symbol: 'ui', example: '围巾 wéijīn', emoji: '🧣', image: 'assets/images/cards/py_ui.jpg', speakText: '威，围巾的威', audio: 'assets/audio/learning/py_ui.mp3' },
      { id: 'py_ao', symbol: 'ao', example: '棉袄 miánǎo', emoji: '🧥', image: 'assets/images/cards/py_ao.jpg', speakText: '熬，棉袄的熬', audio: 'assets/audio/learning/py_ao.mp3' },
      { id: 'py_ou', symbol: 'ou', example: '海鸥 hǎiōu', emoji: '🕊️', image: 'assets/images/cards/py_ou.jpg', speakText: '欧，海鸥的欧', audio: 'assets/audio/learning/py_ou.mp3' },
      { id: 'py_iu', symbol: 'iu', example: '皮球 píqiú', emoji: '⚽', image: 'assets/images/cards/py_iu.jpg', speakText: '优，皮球的优', audio: 'assets/audio/learning/py_iu.mp3' },
      { id: 'py_ie', symbol: 'ie', example: '树叶 shùyè', emoji: '🍃', image: 'assets/images/cards/py_ie.jpg', speakText: '耶，树叶的耶', audio: 'assets/audio/learning/py_ie.mp3' },
      { id: 'py_ue', symbol: 'üe', example: '月亮 yuèliang', emoji: '🌙', image: 'assets/images/pictures/pic_moon.jpg', speakText: '约，月亮的约', audio: 'assets/audio/learning/py_ue.mp3' },
      { id: 'py_er', symbol: 'er', example: '耳朵 ěrduo', emoji: '👂', image: 'assets/images/cards/py_er.jpg', speakText: '儿，耳朵的儿', audio: 'assets/audio/learning/py_er.mp3' }
    ]
  }
};

// 5. 简单英语模块（4大真实情景卡通对话剧场 + 18个高清实景/水彩高频启蒙词）
export const ENGLISH_DATA = {
  scenes: [
    {
      id: 'scene_morning',
      title: '🌅 清晨问好 · 阳光花园',
      bgGradient: 'linear-gradient(135deg, #FFF6E3 0%, #EAF4EC 100%)',
      accent: '#D98A5C',
      turns: [
        {
          id: 'en_p_morning',
          speaker: 'mimi',
          speakerName: '小熊米米',
          en: 'Good morning!',
          zh: '早上好！',
          audio: 'assets/audio/learning/en_p_morning.mp3'
        },
        {
          id: 'en_p_play',
          speaker: 'duoduo',
          speakerName: '小兔朵朵',
          en: "Good morning! Let's play together!",
          zh: '早上好！我们一起玩吧！',
          audio: 'assets/audio/learning/en_p_play.mp3'
        }
      ]
    },
    {
      id: 'scene_share',
      title: '🍎 礼貌分享 · 暖暖野餐垫',
      bgGradient: 'linear-gradient(135deg, #FDF0E6 0%, #F8E8EC 100%)',
      accent: '#C47A85',
      turns: [
        {
          id: 'en_p_thank',
          speaker: 'mimi',
          speakerName: '小熊米米',
          en: 'Thank you!',
          zh: '谢谢你！',
          audio: 'assets/audio/learning/en_p_thank.mp3'
        },
        {
          id: 'en_p_welcome',
          speaker: 'duoduo',
          speakerName: '小兔朵朵',
          en: "You're welcome!",
          zh: '不客气！',
          audio: 'assets/audio/learning/en_p_welcome.mp3'
        }
      ]
    },
    {
      id: 'scene_praise',
      title: '🌟 开心鼓励 · 彩虹积木屋',
      bgGradient: 'linear-gradient(135deg, #EFF5FB 0%, #F5EEFA 100%)',
      accent: '#7A5FA8',
      turns: [
        {
          id: 'en_p_job',
          speaker: 'duoduo',
          speakerName: '小兔朵朵',
          en: 'Good job!',
          zh: '做得真棒！',
          audio: 'assets/audio/learning/en_p_job.mp3'
        },
        {
          id: 'en_p_love',
          speaker: 'mimi',
          speakerName: '小熊米米',
          en: 'I love you!',
          zh: '我爱你！',
          audio: 'assets/audio/learning/en_p_love.mp3'
        }
      ]
    },
    {
      id: 'scene_night',
      title: '🌙 睡前道别 · 星空小卧室',
      bgGradient: 'linear-gradient(135deg, #E8EEF7 0%, #F4EFE6 100%)',
      accent: '#5C7CA6',
      turns: [
        {
          id: 'en_p_night',
          speaker: 'mimi',
          speakerName: '小熊米米',
          en: 'Good night, sweet dreams!',
          zh: '晚安，做个好梦！',
          audio: 'assets/audio/learning/en_p_night.mp3'
        },
        {
          id: 'en_p_bye',
          speaker: 'duoduo',
          speakerName: '小兔朵朵',
          en: 'See you tomorrow!',
          zh: '明天见！',
          audio: 'assets/audio/learning/en_p_bye.mp3'
        }
      ]
    },
    {
      id: 'scene_picnic',
      title: '🍓 森林野餐 · 甜甜水果盘（第 2 期上新）',
      bgGradient: 'linear-gradient(135deg, #FFF3E8 0%, #F4F9EC 100%)',
      accent: '#C97B4B',
      addedDate: '2026-12-08',
      issue: '第 2 期',
      turns: [
        {
          id: 'en_p_like_apple',
          speaker: 'mimi',
          speakerName: '小熊米米',
          en: 'I like apples!',
          zh: '我喜欢吃苹果！',
          audio: 'assets/audio/learning/en_p_like_apple.mp3'
        },
        {
          id: 'en_p_here_you_are',
          speaker: 'duoduo',
          speakerName: '小兔朵朵',
          en: 'Yummy! Here you are!',
          zh: '真好吃！给你一个！',
          audio: 'assets/audio/learning/en_p_here_you_are.mp3'
        }
      ]
    },
  {"id": "scene_rainy", "title": "☔ 雨天撑伞 · 暖暖小路（第 3 期上新）", "bgGradient": "linear-gradient(135deg, #EAF3FA 0%, #F5F1FA 100%)", "accent": "#5C7CA6", "turns": [{"id": "en_p_rainy", "speaker": "mimi", "speakerName": "小熊米米", "en": "Oh! It is raining!", "zh": "呀！下雨啦！", "audio": "assets/audio/learning/en_p_rainy.mp3"}, {"id": "en_p_umbrella", "speaker": "duoduo", "speakerName": "小兔朵朵", "en": "Share my umbrella!", "zh": "我们一起撑伞吧！", "audio": "assets/audio/learning/en_p_umbrella.mp3"}], "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "scene_music", "title": "🎵 音乐小派对 · 森林舞台（第 4 期上新）", "bgGradient": "linear-gradient(135deg, #FEF6E4 0%, #F4ECFB 100%)", "accent": "#7A5FA8", "turns": [{"id": "en_p_sing", "speaker": "mimi", "speakerName": "小熊米米", "en": "Let's sing a happy song!", "zh": "我们一起唱首快乐的歌吧！", "audio": "assets/audio/learning/en_p_sing.mp3"}, {"id": "en_p_great", "speaker": "duoduo", "speakerName": "小兔朵朵", "en": "Great! One, two, three!", "zh": "太棒了！一、二、三！", "audio": "assets/audio/learning/en_p_great.mp3"}], "addedDate": "2026-12-17", "issue": "第 5 期"}
  ],
  words: [
    { id: 'en_red', category: '颜色', en: 'Red', zh: '红色', emoji: '❤️', swatch: '#E26A6A', speakText: 'Red', audio: 'assets/audio/learning/en_red.mp3' },
    { id: 'en_blue', category: '颜色', en: 'Blue', zh: '蓝色', emoji: '💙', swatch: '#5B95C9', speakText: 'Blue', audio: 'assets/audio/learning/en_blue.mp3' },
    { id: 'en_yellow', category: '颜色', en: 'Yellow', zh: '黄色', emoji: '💛', swatch: '#F0C95A', speakText: 'Yellow', audio: 'assets/audio/learning/en_yellow.mp3' },
    { id: 'en_green', category: '颜色', en: 'Green', zh: '绿色', emoji: '💚', swatch: '#6FB07F', speakText: 'Green', audio: 'assets/audio/learning/en_green.mp3' },
    { id: 'en_pink', category: '颜色', en: 'Pink', zh: '粉色', emoji: '🩷', swatch: '#E89EB0', speakText: 'Pink', audio: 'assets/audio/learning/en_pink.mp3' },
    { id: 'en_orange', category: '颜色', en: 'Orange', zh: '橙色', emoji: '🧡', swatch: '#E89756', speakText: 'Orange', audio: 'assets/audio/learning/en_orange.mp3' },
    { id: 'en_cat', category: '动物', en: 'Cat', zh: '小猫', emoji: '🐱', image: 'assets/images/pictures/pic_cat.jpg', speakText: 'Cat', audio: 'assets/audio/learning/en_cat.mp3' },
    { id: 'en_dog', category: '动物', en: 'Dog', zh: '小狗', emoji: '🐶', image: 'assets/images/pictures/pic_dog.jpg', speakText: 'Dog', audio: 'assets/audio/learning/en_dog.mp3' },
    { id: 'en_bear', category: '动物', en: 'Bear', zh: '小熊', emoji: '🐻', image: 'assets/images/pictures/pic_bear.jpg', speakText: 'Bear', audio: 'assets/audio/learning/en_bear.mp3' },
    { id: 'en_rabbit', category: '动物', en: 'Rabbit', zh: '小兔', emoji: '🐰', image: 'assets/images/pictures/pic_rabbit.jpg', speakText: 'Rabbit', audio: 'assets/audio/learning/en_rabbit.mp3' },
    { id: 'en_duck', category: '动物', en: 'Duck', zh: '小鸭', emoji: '🦆', image: 'assets/images/pictures/pic_duck.jpg', speakText: 'Duck', audio: 'assets/audio/learning/en_duck.mp3' },
    { id: 'en_bird', category: '动物', en: 'Bird', zh: '小鸟', emoji: '🐤', image: 'assets/images/pictures/pic_bird.jpg', speakText: 'Bird', audio: 'assets/audio/learning/en_bird.mp3' },
    { id: 'en_apple', category: '食物', en: 'Apple', zh: '苹果', emoji: '🍎', image: 'assets/images/pictures/pic_apple.jpg', speakText: 'Apple', audio: 'assets/audio/learning/en_apple.mp3' },
    { id: 'en_milk', category: '食物', en: 'Milk', zh: '牛奶', emoji: '🥛', image: 'assets/images/cards/py_ei.jpg', speakText: 'Milk', audio: 'assets/audio/learning/en_milk.mp3' },
    { id: 'en_banana', category: '食物', en: 'Banana', zh: '香蕉', emoji: '🍌', image: 'assets/images/pictures/pic_banana.jpg', speakText: 'Banana', audio: 'assets/audio/learning/en_banana.mp3' },
    { id: 'en_water', category: '食物', en: 'Water', zh: '水', emoji: '💧', image: 'assets/images/cards/alpha_f.jpg', speakText: 'Water', audio: 'assets/audio/learning/en_water.mp3' },
    { id: 'en_sun', category: '自然', en: 'Sun', zh: '太阳', emoji: '☀️', image: 'assets/images/pictures/pic_sun.jpg', speakText: 'Sun', audio: 'assets/audio/learning/en_sun.mp3' },
    { id: 'en_moon', category: '自然', en: 'Moon', zh: '月亮', emoji: '🌙', image: 'assets/images/pictures/pic_moon.jpg', speakText: 'Moon', audio: 'assets/audio/learning/en_moon.mp3' },
    // 第 2 期新增（2026-12-08）
    { id: 'en_panda', category: '动物', en: 'Panda', zh: '熊猫', emoji: '🐼', image: 'assets/images/cards/alpha_p.jpg', speakText: 'Panda', audio: 'assets/audio/learning/en_panda.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
    { id: 'en_elephant', category: '动物', en: 'Elephant', zh: '大象', emoji: '🐘', image: 'assets/images/cards/alpha_e.jpg', speakText: 'Elephant', audio: 'assets/audio/learning/en_elephant.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
    { id: 'en_tree', category: '自然', en: 'Tree', zh: '大树', emoji: '🌳', image: 'assets/images/cards/alpha_t.jpg', speakText: 'Tree', audio: 'assets/audio/learning/en_tree.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
    { id: 'en_umbrella', category: '生活', en: 'Umbrella', zh: '雨伞', emoji: '☂️', image: 'assets/images/cards/alpha_u.jpg', speakText: 'Umbrella', audio: 'assets/audio/learning/en_umbrella.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
  {"id": "en_hat", "category": "生活", "en": "Hat", "zh": "帽子", "emoji": "👒", "image": "assets/images/cards/alpha_h.jpg", "speakText": "Hat", "audio": "assets/audio/learning/en_hat.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "en_kite", "category": "生活", "en": "Kite", "zh": "风筝", "emoji": "🪁", "image": "assets/images/cards/alpha_k.jpg", "speakText": "Kite", "audio": "assets/audio/learning/en_kite.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "en_juice", "category": "食物", "en": "Juice", "zh": "果汁", "emoji": "🧃", "image": "assets/images/cards/alpha_j.jpg", "speakText": "Juice", "audio": "assets/audio/learning/en_juice.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "en_lion", "category": "动物", "en": "Lion", "zh": "狮子", "emoji": "🦁", "image": "assets/images/cards/alpha_l.jpg", "speakText": "Lion", "audio": "assets/audio/learning/en_lion.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "en_star", "category": "自然", "en": "Star", "zh": "星星", "emoji": "⭐", "image": "assets/images/pictures/pic_star.jpg", "speakText": "Star", "audio": "assets/audio/learning/en_star.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "en_flower", "category": "自然", "en": "Flower", "zh": "花朵", "emoji": "🌸", "image": "assets/images/pictures/pic_flower.jpg", "speakText": "Flower", "audio": "assets/audio/learning/en_flower.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "en_rainbow", "category": "自然", "en": "Rainbow", "zh": "彩虹", "emoji": "🌈", "image": "assets/images/pictures/pic_rainbow.jpg", "speakText": "Rainbow", "audio": "assets/audio/learning/en_rainbow.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "en_zebra", "category": "动物", "en": "Zebra", "zh": "斑马", "emoji": "🦓", "image": "assets/images/cards/alpha_z.jpg", "speakText": "Zebra", "audio": "assets/audio/learning/en_zebra.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"}
  ],
  phrases: [
    { id: 'en_p_morning', en: 'Good morning!', zh: '早上好！', emoji: '🌅', speakText: 'Good morning!', audio: 'assets/audio/learning/en_p_morning.mp3' },
    { id: 'en_p_night', en: 'Good night, sweet dreams!', zh: '晚安，做个好梦！', emoji: '🌙', speakText: 'Good night, sweet dreams!', audio: 'assets/audio/learning/en_p_night.mp3' },
    { id: 'en_p_thank', en: 'Thank you!', zh: '谢谢你！', emoji: '🙏', speakText: 'Thank you!', audio: 'assets/audio/learning/en_p_thank.mp3' },
    { id: 'en_p_welcome', en: "You're welcome!", zh: '不客气！', emoji: '😊', speakText: "You're welcome!", audio: 'assets/audio/learning/en_p_welcome.mp3' },
    { id: 'en_p_love', en: 'I love you!', zh: '我爱你！', emoji: '❤️', speakText: 'I love you!', audio: 'assets/audio/learning/en_p_love.mp3' },
    { id: 'en_p_bye', en: 'See you tomorrow!', zh: '明天见！', emoji: '👋', speakText: 'See you tomorrow!', audio: 'assets/audio/learning/en_p_bye.mp3' },
    { id: 'en_p_play', en: "Good morning! Let's play together!", zh: '早上好！我们一起玩吧！', emoji: '🧸', speakText: "Good morning! Let's play together!", audio: 'assets/audio/learning/en_p_play.mp3' },
    { id: 'en_p_job', en: 'Good job!', zh: '做得真棒！', emoji: '🌟', speakText: 'Good job!', audio: 'assets/audio/learning/en_p_job.mp3' },
    { id: 'en_p_like_apple', en: 'I like apples!', zh: '我喜欢吃苹果！', emoji: '🍎', speakText: 'I like apples!', audio: 'assets/audio/learning/en_p_like_apple.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
    { id: 'en_p_here_you_are', en: 'Yummy! Here you are!', zh: '真好吃！给你一个！', emoji: '🍓', speakText: 'Yummy! Here you are!', audio: 'assets/audio/learning/en_p_here_you_are.mp3', addedDate: '2026-12-08', issue: '第 2 期' },
    {"id": "en_p_rainy", "en": "Oh! It is raining!", "zh": "呀！下雨啦！", "emoji": "🌧️", "speakText": "Oh! It is raining!", "audio": "assets/audio/learning/en_p_rainy.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
    {"id": "en_p_umbrella", "en": "Share my umbrella!", "zh": "我们一起撑伞吧！", "emoji": "☔", "speakText": "Share my umbrella!", "audio": "assets/audio/learning/en_p_umbrella.mp3", "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "en_p_sing", "en": "Let's sing a happy song!", "zh": "我们一起唱首快乐的歌吧！", "emoji": "🎤", "speakText": "Let's sing a happy song!", "audio": "assets/audio/learning/en_p_sing.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"},
  {"id": "en_p_great", "en": "Great! One, two, three!", "zh": "太棒了！一、二、三！", "emoji": "🎶", "speakText": "Great! One, two, three!", "audio": "assets/audio/learning/en_p_great.mp3", "addedDate": "2026-12-17", "issue": "第 5 期"}
  ]
};

// 6. 古诗词模块（6首经典启蒙唐诗，支持逐句点读 + 整首朗诵）
export const POETRY_LIST = [
  {
    id: 'poem_yong_e',
    title: '咏鹅',
    dynasty: '唐',
    author: '骆宾王',
    image: 'assets/images/poems/poem_yong_e.jpg',
    fullAudio: 'assets/audio/learning/poem_yong_e_full.mp3',
    story: '白白的大鹅弯着长长的脖子对着蓝天唱歌，雪白的羽毛浮在碧绿的水面上，红红的小脚掌轻轻拨动着清清的河水。',
    lines: [
      { id: 'poem_yong_e_1', text: '鹅，鹅，鹅，', pinyin: 'é，é，é，', audio: 'assets/audio/learning/poem_yong_e_1.mp3' },
      { id: 'poem_yong_e_2', text: '曲项向天歌。', pinyin: 'qū xiàng xiàng tiān gē。', audio: 'assets/audio/learning/poem_yong_e_2.mp3' },
      { id: 'poem_yong_e_3', text: '白毛浮绿水，', pinyin: 'bái máo fú lǜ shuǐ，', audio: 'assets/audio/learning/poem_yong_e_3.mp3' },
      { id: 'poem_yong_e_4', text: '红掌拨清波。', pinyin: 'hóng zhǎng bō qīng bō。', audio: 'assets/audio/learning/poem_yong_e_4.mp3' }
    ]
  },
  {
    id: 'poem_jing_ye_si',
    title: '静夜思',
    dynasty: '唐',
    author: '李白',
    image: 'assets/images/poems/poem_jing_ye_si.jpg',
    fullAudio: 'assets/audio/learning/poem_jing_ye_si_full.mp3',
    story: '安静的夜晚，明亮的月光照在床前，白茫茫的像地上铺了一层霜。抬头看看圆圆的月亮，低头就想起了温暖的家乡。',
    lines: [
      { id: 'poem_jing_ye_si_1', text: '床前明月光，', pinyin: 'chuáng qián míng yuè guāng，', audio: 'assets/audio/learning/poem_jing_ye_si_1.mp3' },
      { id: 'poem_jing_ye_si_2', text: '疑是地上霜。', pinyin: 'yí shì dì shàng shuāng。', audio: 'assets/audio/learning/poem_jing_ye_si_2.mp3' },
      { id: 'poem_jing_ye_si_3', text: '举头望明月，', pinyin: 'jǔ tóu wàng míng yuè，', audio: 'assets/audio/learning/poem_jing_ye_si_3.mp3' },
      { id: 'poem_jing_ye_si_4', text: '低头思故乡。', pinyin: 'dī tóu sī gù xiāng。', audio: 'assets/audio/learning/poem_jing_ye_si_4.mp3' }
    ]
  },
  {
    id: 'poem_chun_xiao',
    title: '春晓',
    dynasty: '唐',
    author: '孟浩然',
    image: 'assets/images/poems/poem_chun_xiao.jpg',
    fullAudio: 'assets/audio/learning/poem_chun_xiao_full.mp3',
    story: '春天的早晨睡得太香甜啦，不知不觉天都亮了，到处都是小鸟清脆的歌声。昨晚听见风声和雨声，不知道院子里落了多少花瓣呢。',
    lines: [
      { id: 'poem_chun_xiao_1', text: '春眠不觉晓，', pinyin: 'chūn mián bù jué xiǎo，', audio: 'assets/audio/learning/poem_chun_xiao_1.mp3' },
      { id: 'poem_chun_xiao_2', text: '处处闻啼鸟。', pinyin: 'chù chù wén tí niǎo。', audio: 'assets/audio/learning/poem_chun_xiao_2.mp3' },
      { id: 'poem_chun_xiao_3', text: '夜来风雨声，', pinyin: 'yè lái fēng yǔ shēng，', audio: 'assets/audio/learning/poem_chun_xiao_3.mp3' },
      { id: 'poem_chun_xiao_4', text: '花落知多少。', pinyin: 'huā luò zhī duō shǎo。', audio: 'assets/audio/learning/poem_chun_xiao_4.mp3' }
    ]
  },
  {
    id: 'poem_min_nong',
    title: '悯农',
    dynasty: '唐',
    author: '李绅',
    image: 'assets/images/poems/poem_min_nong.jpg',
    fullAudio: 'assets/audio/learning/poem_min_nong_full.mp3',
    story: '太阳高高挂在头顶，农民伯伯在田里辛勤地耕作，汗珠一滴滴落进泥土里。我们碗里香喷喷的每一粒米饭，都来之不易，要好好珍惜哦。',
    lines: [
      { id: 'poem_min_nong_1', text: '锄禾日当午，', pinyin: 'chú hé rì dāng wǔ，', audio: 'assets/audio/learning/poem_min_nong_1.mp3' },
      { id: 'poem_min_nong_2', text: '汗滴禾下土。', pinyin: 'hàn dī hé xià tǔ。', audio: 'assets/audio/learning/poem_min_nong_2.mp3' },
      { id: 'poem_min_nong_3', text: '谁知盘中餐，', pinyin: 'shuí zhī pán zhōng cān，', audio: 'assets/audio/learning/poem_min_nong_3.mp3' },
      { id: 'poem_min_nong_4', text: '粒粒皆辛苦。', pinyin: 'lì lì jiē xīn kǔ。', audio: 'assets/audio/learning/poem_min_nong_4.mp3' }
    ]
  },
  {
    id: 'poem_hua',
    title: '画',
    dynasty: '唐',
    author: '王维',
    image: 'assets/images/poems/poem_hua.jpg',
    fullAudio: 'assets/audio/learning/poem_hua_full.mp3',
    story: '这是一首有趣的谜语诗：远远看山有漂亮的颜色，走近听小溪却没有水声；春天过去了花儿还在开着，人走近了小鸟也不害怕——原来是一幅画呀！',
    lines: [
      { id: 'poem_hua_1', text: '远看山有色，', pinyin: 'yuǎn kàn shān yǒu sè，', audio: 'assets/audio/learning/poem_hua_1.mp3' },
      { id: 'poem_hua_2', text: '近听水无声。', pinyin: 'jìn tīng shuǐ wú shēng。', audio: 'assets/audio/learning/poem_hua_2.mp3' },
      { id: 'poem_hua_3', text: '春去花还在，', pinyin: 'chūn qù huā hái zài，', audio: 'assets/audio/learning/poem_hua_3.mp3' },
      { id: 'poem_hua_4', text: '人来鸟不惊。', pinyin: 'rén lái niǎo bù jīng。', audio: 'assets/audio/learning/poem_hua_4.mp3' }
    ]
  },
  {
    id: 'poem_deng_guan_que_lou',
    title: '登鹳雀楼',
    dynasty: '唐',
    author: '王之涣',
    image: 'assets/images/poems/poem_deng_guan_que_lou.jpg',
    fullAudio: 'assets/audio/learning/poem_deng_guan_que_lou_full.mp3',
    story: '夕阳慢慢顺着青山落下去，长长的黄河奔向大海。想要看到更远更美的风景，就勇敢地再往上一层楼吧！',
    lines: [
      { id: 'poem_deng_guan_que_lou_1', text: '白日依山尽，', pinyin: 'bái rì yī shān jìn，', audio: 'assets/audio/learning/poem_deng_guan_que_lou_1.mp3' },
      { id: 'poem_deng_guan_que_lou_2', text: '黄河入海流。', pinyin: 'huáng hé rù hǎi liú。', audio: 'assets/audio/learning/poem_deng_guan_que_lou_2.mp3' },
      { id: 'poem_deng_guan_que_lou_3', text: '欲穷千里目，', pinyin: 'yù qióng qiān lǐ mù，', audio: 'assets/audio/learning/poem_deng_guan_que_lou_3.mp3' },
      { id: 'poem_deng_guan_que_lou_4', text: '更上一层楼。', pinyin: 'gèng shàng yī céng lóu。', audio: 'assets/audio/learning/poem_deng_guan_que_lou_4.mp3' }
    ]
  },
  {
    id: 'poem_feng',
    title: '风',
    dynasty: '唐',
    author: '李峤',
    image: 'assets/images/book3/page6.jpg',
    fullAudio: 'assets/audio/learning/poem_feng_full.mp3',
    addedDate: '2026-12-08',
    issue: '第 2 期',
    story: '风儿看不见也摸不着，可它本领可大啦！秋天吹落金黄的树叶，春天吹开漂亮的花朵，吹过江面掀起高高的浪花，吹进竹林把竹子都吹得弯弯点头呢！',
    lines: [
      { id: 'poem_feng_1', text: '解落三秋叶，', pinyin: 'jiě luò sān qiū yè，', audio: 'assets/audio/learning/poem_feng_1.mp3' },
      { id: 'poem_feng_2', text: '能开二月花。', pinyin: 'néng kāi èr yuè huā。', audio: 'assets/audio/learning/poem_feng_2.mp3' },
      { id: 'poem_feng_3', text: '过江千尺浪，', pinyin: 'guò jiāng qiān chǐ làng，', audio: 'assets/audio/learning/poem_feng_3.mp3' },
      { id: 'poem_feng_4', text: '入竹万竿斜。', pinyin: 'rù zhú wàn gān xié。', audio: 'assets/audio/learning/poem_feng_4.mp3' }
    ]
  },
  {"id": "poem_jiang_nan", "title": "江南", "dynasty": "汉", "author": "汉乐府", "image": "assets/images/book3/page4.jpg", "fullAudio": "assets/audio/learning/poem_jiang_nan_full.mp3", "story": "夏天的江南池塘里，绿油油的荷叶圆圆的挨在一起，好多调皮的小鱼在荷叶下面东游游、西游游、南游游、北游游，开心极啦！", "lines": [{"id": "poem_jiang_nan_1", "text": "江南可采莲，", "pinyin": "jiāng nán kě cǎi lián，", "audio": "assets/audio/learning/poem_jiang_nan_1.mp3"}, {"id": "poem_jiang_nan_2", "text": "莲叶何田田。", "pinyin": "lián yè hé tián tián。", "audio": "assets/audio/learning/poem_jiang_nan_2.mp3"}, {"id": "poem_jiang_nan_3", "text": "鱼戏莲叶间，", "pinyin": "yú xì lián yè jiān，", "audio": "assets/audio/learning/poem_jiang_nan_3.mp3"}, {"id": "poem_jiang_nan_4", "text": "鱼戏莲叶东，鱼戏莲叶西。", "pinyin": "yú xì lián yè dōng，yú xì lián yè xī。", "audio": "assets/audio/learning/poem_jiang_nan_4.mp3"}], "addedDate": "2026-12-09", "issue": "第 3 期"},
  {"id": "poem_chi_shang", "title": "池上", "dynasty": "唐", "author": "白居易", "image": "assets/images/book3/page7.jpg", "fullAudio": "assets/audio/learning/poem_chi_shang_full.mp3", "story": "一个可爱的小朋友悄悄划着小木船去池塘里采了一朵大白莲，他以为没人发现呢，可小船划过水面，把绿绿的浮萍分开了一条长长的小路，大家都笑啦！", "lines": [{"id": "poem_chi_shang_1", "text": "小娃撑小艇，", "pinyin": "xiǎo wá chēng xiǎo tǐng，", "audio": "assets/audio/learning/poem_chi_shang_1.mp3"}, {"id": "poem_chi_shang_2", "text": "偷采白莲回。", "pinyin": "tōu cǎi bái lián huí。", "audio": "assets/audio/learning/poem_chi_shang_2.mp3"}, {"id": "poem_chi_shang_3", "text": "不解藏踪迹，", "pinyin": "bù jiě cáng zōng jì，", "audio": "assets/audio/learning/poem_chi_shang_3.mp3"}, {"id": "poem_chi_shang_4", "text": "浮萍一道开。", "pinyin": "fú píng yī dào kāi。", "audio": "assets/audio/learning/poem_chi_shang_4.mp3"}], "addedDate": "2026-12-17", "issue": "第 5 期"}
];
