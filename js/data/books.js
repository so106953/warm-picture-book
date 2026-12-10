// 3 本分龄精品绘本数据（支持后续平滑扩展新绘本或接入 AI 生成）
// 统一使用暖色调水彩手绘风格，每本主角严格遵循定妆参考图保持一致性

export const BOOKS = [
  {
    id: 'book1',
    title: '谁在轻轻说话？',
    subtitle: '感官拟声启蒙绘本',
    ageGroup: '0-2',
    ageLabel: '0–2 岁',
    addedDate: '2026-12-05',
    issue: '第 1 期',
    theme: '感官拟声 · 认识声音',
    cover: 'assets/images/book1/cover.jpg',
    accentColor: '#E8A87C',
    bgTint: '#FDF6EC',
    featured: false,
    description: '听一听，小花猫、小雨点、小黄鸟和弯月亮都在轻轻说些什么？用最温柔的拟声词陪伴宝宝认识世界。',
    parentTips: [
      '0–2 岁宝宝喜欢重复和有节奏的声音，家长可以指着画面里的动物，放慢语速拉长拟声词（如“喵——”）。',
      '读到“滴答”“叮铃”时，可以轻轻点一点宝宝的小手心或小鼻子，增加触觉互动与安全感。',
      '不需要一次读完所有页面，哪怕宝宝只盯着小花猫看很久，也是非常棒的专注力发展。'
    ],
    discussionQuestions: [
      '宝宝指一指，小花猫在哪里呀？',
      '小雨点落下来是什么声音呢？'
    ],
    pages: [
      {
        pageNumber: 1,
        image: 'assets/images/book1/page1.jpg',
        audio: 'assets/audio/books/book1_p1.mp3',
        sentences: [
          '小花猫在窗台晒太阳，',
          '轻轻地说：“喵——喵——”'
        ],
        hotspots: [
          { x: 52, y: 54, label: '小花猫', soundType: 'meow', reaction: '喵~ 暖洋洋的！', emoji: '🐱' },
          { x: 78, y: 24, label: '暖太阳', soundType: 'sparkle', reaction: '太阳公公微笑啦', emoji: '☀️' }
        ]
      },
      {
        pageNumber: 2,
        image: 'assets/images/book1/page2.jpg',
        audio: 'assets/audio/books/book1_p2.mp3',
        sentences: [
          '小雨点落在绿叶上，',
          '轻轻地说：“滴答——滴答——”'
        ],
        hotspots: [
          { x: 48, y: 45, label: '小雨点', soundType: 'drop', reaction: '滴答、滴答~', emoji: '💧' },
          { x: 55, y: 68, label: '绿叶子', soundType: 'rustle', reaction: '绿叶轻轻点点头', emoji: '🌿' }
        ]
      },
      {
        pageNumber: 3,
        image: 'assets/images/book1/page3.jpg',
        audio: 'assets/audio/books/book1_p3.mp3',
        sentences: [
          '小黄鸟站在枝头上，',
          '轻轻地说：“叽叽——喳喳——”'
        ],
        hotspots: [
          { x: 50, y: 44, label: '小黄鸟', soundType: 'chirp', reaction: '叽叽喳喳唱歌啦', emoji: '🐤' },
          { x: 72, y: 35, label: '小花朵', soundType: 'chime', reaction: '花瓣轻轻飘落', emoji: '🌸' }
        ]
      },
      {
        pageNumber: 4,
        image: 'assets/images/book1/page4.jpg',
        audio: 'assets/audio/books/book1_p4.mp3',
        sentences: [
          '小鸭子游在小河里，',
          '轻轻地说：“嘎嘎——噗通——”'
        ],
        hotspots: [
          { x: 50, y: 55, label: '小鸭子', soundType: 'quack', reaction: '嘎嘎~ 游呀游', emoji: '🦆' },
          { x: 30, y: 72, label: '小水波', soundType: 'drop', reaction: '水波一圈圈荡开', emoji: '🌊' }
        ]
      },
      {
        pageNumber: 5,
        image: 'assets/images/book1/page5.jpg',
        audio: 'assets/audio/books/book1_p5.mp3',
        sentences: [
          '晚风吹过小风铃，',
          '轻轻地说：“叮铃——叮铃——”'
        ],
        hotspots: [
          { x: 50, y: 40, label: '小风铃', soundType: 'windchime', reaction: '叮铃铃~ 好清脆', emoji: '🎐' },
          { x: 28, y: 58, label: '蒲公英', soundType: 'sparkle', reaction: '随晚风轻轻飘', emoji: '🌼' }
        ]
      },
      {
        pageNumber: 6,
        image: 'assets/images/book1/page6.jpg',
        audio: 'assets/audio/books/book1_p6.mp3',
        sentences: [
          '弯弯的月亮出来了，',
          '轻轻地说：“晚安，小宝贝。”'
        ],
        hotspots: [
          { x: 52, y: 38, label: '弯月亮', soundType: 'lullaby', reaction: '晚安，做个好梦', emoji: '🌙' },
          { x: 74, y: 28, label: '小星星', soundType: 'sparkle', reaction: '一闪一闪眨眼睛', emoji: '✨' }
        ]
      }
    ]
  },
  {
    id: 'book2',
    title: '小熊的晚安枕头',
    subtitle: '睡前安抚主打绘本',
    ageGroup: '2-4',
    ageLabel: '2–4 岁',
    addedDate: '2026-12-05',
    issue: '第 1 期',
    theme: '睡前安抚 · 晚安仪式',
    cover: 'assets/images/book2/cover.jpg',
    accentColor: '#7B9ACC',
    bgTint: '#F6F3EC',
    featured: true,
    description: '天色慢慢暗下来，穿星月睡衣的小熊米米到处寻找他的月亮枕头，在温柔的道晚安仪式中，甜甜进入梦乡。',
    parentTips: [
      '本书特别适合作为每晚固定的「睡前仪式绘本」，建议在阅读前将房间灯光调暗，并开启应用右上角家长角的「夜间暖光模式」。',
      '读到小台灯、小木马和小花朵都要休息时，可以轻声和宝宝一起挥挥手说“晚安，小台灯”，帮助孩子平和过渡到睡眠状态。',
      '最后一页可以放慢语速，轻轻拍拍宝宝的后背，把“晚安，米米”换成宝宝的小名。'
    ],
    discussionQuestions: [
      '小熊米米的月亮枕头最后是在哪里找到的呀？',
      '我们房间里有哪些小东西现在也要睡觉了？一起和它们说晚安吧！'
    ],
    pages: [
      {
        pageNumber: 1,
        image: 'assets/images/book2/page1.jpg',
        audio: 'assets/audio/books/book2_p1.mp3',
        sentences: [
          '天色慢慢变成温柔的橘粉色，',
          '小熊米米打了一个大大的哈欠，可是他还不困呢。'
        ],
        hotspots: [
          { x: 52, y: 58, label: '小熊米米', soundType: 'giggle', reaction: '啊呜——我还不困呢！', emoji: '🐻' },
          { x: 24, y: 28, label: '晚霞窗户', soundType: 'chime', reaction: '太阳公公要下班啦', emoji: '🌇' }
        ]
      },
      {
        pageNumber: 2,
        image: 'assets/images/book2/page2.jpg',
        audio: 'assets/audio/books/book2_p2.mp3',
        sentences: [
          '“我的晚安枕头去哪儿啦？”',
          '米米穿着星月小睡衣，在温暖的木头房间里轻轻寻找。'
        ],
        hotspots: [
          { x: 48, y: 55, label: '星月睡衣', soundType: 'sparkle', reaction: '小星星亮晶晶的', emoji: '⭐' },
          { x: 76, y: 68, label: '小积木', soundType: 'pop', reaction: '积木也收整齐啦', emoji: '🧸' }
        ]
      },
      {
        pageNumber: 3,
        image: 'assets/images/book2/page3.jpg',
        audio: 'assets/audio/books/book2_p3.mp3',
        sentences: [
          '他问桌上的小台灯：“你看见我的月亮枕头了吗？”',
          '台灯眨眨暖黄的眼睛说：“嘘，我先帮你把光调暗一点。”'
        ],
        hotspots: [
          { x: 64, y: 42, label: '暖黄台灯', soundType: 'chime', reaction: '灯光变得更柔和啦', emoji: '💡' },
          { x: 38, y: 58, label: '小熊米米', soundType: 'giggle', reaction: '谢谢你，小台灯', emoji: '🐻' }
        ]
      },
      {
        pageNumber: 4,
        image: 'assets/images/book2/page4.jpg',
        audio: 'assets/audio/books/book2_p4.mp3',
        sentences: [
          '他问窗边的小木马：“你看见我的月亮枕头了吗？”',
          '小木马轻轻摇了摇说：“我也玩累啦，要闭上眼睛休息咯。”'
        ],
        hotspots: [
          { x: 65, y: 60, label: '小木马', soundType: 'wood', reaction: '摇呀摇，晚安小木马', emoji: '🐴' },
          { x: 35, y: 56, label: '小熊米米', soundType: 'chime', reaction: '米米摸摸小木马', emoji: '🐻' }
        ]
      },
      {
        pageNumber: 5,
        image: 'assets/images/book2/page5.jpg',
        audio: 'assets/audio/books/book2_p5.mp3',
        sentences: [
          '米米推开窗帘，看见院子里的花朵都收起了花瓣，',
          '小萤火虫提着灯笼说：“晚安，米米。”'
        ],
        hotspots: [
          { x: 68, y: 38, label: '小萤火虫', soundType: 'sparkle', reaction: '提着小灯笼飞呀飞', emoji: '✨' },
          { x: 32, y: 66, label: '晚安花朵', soundType: 'rustle', reaction: '花瓣轻轻合上啦', emoji: '🌷' }
        ]
      },
      {
        pageNumber: 6,
        image: 'assets/images/book2/page6.jpg',
        audio: 'assets/audio/books/book2_p6.mp3',
        sentences: [
          '突然，米米听见被窝里传来软软的“呼噜”声——',
          '原来小猫正抱着他的月亮枕头打盹呢！'
        ],
        hotspots: [
          { x: 62, y: 56, label: '小猫和枕头', soundType: 'purr', reaction: '呼噜呼噜~ 真暖和', emoji: '🐱' },
          { x: 34, y: 50, label: '小熊米米', soundType: 'giggle', reaction: '找到月亮枕头啦！', emoji: '🌙' }
        ]
      },
      {
        pageNumber: 7,
        image: 'assets/images/book2/page7.jpg',
        audio: 'assets/audio/books/book2_p7.mp3',
        sentences: [
          '米米轻轻把小猫抱在怀里，',
          '一起靠在软乎乎的月亮枕头上，盖好奶油色的小棉被。'
        ],
        hotspots: [
          { x: 50, y: 56, label: '月亮枕头', soundType: 'lullaby', reaction: '软绵绵、香喷喷', emoji: '🌙' },
          { x: 62, y: 64, label: '奶油棉被', soundType: 'rustle', reaction: '盖好被子不着凉', emoji: '🛏️' }
        ]
      },
      {
        pageNumber: 8,
        image: 'assets/images/book2/page8.jpg',
        audio: 'assets/audio/books/book2_p8.mp3',
        sentences: [
          '窗外星星一颗颗亮起来，',
          '小熊米米闭上眼睛，甜甜地进入了梦乡。“晚安，宝贝。”'
        ],
        hotspots: [
          { x: 26, y: 26, label: '夜空星星', soundType: 'lullaby', reaction: '星星守护着好梦', emoji: '🌟' },
          { x: 56, y: 62, label: '熟睡米米', soundType: 'purr', reaction: '晚安，小宝贝', emoji: '💤' }
        ]
      }
    ]
  },
  {
    id: 'book3',
    title: '云朵邮递员',
    subtitle: '奇幻想象与友谊绘本',
    ageGroup: '4-6',
    ageLabel: '4–6 岁',
    addedDate: '2026-12-05',
    issue: '第 1 期',
    theme: '想象力 · 温暖与分享',
    cover: 'assets/images/book3/cover.jpg',
    accentColor: '#76B39D',
    bgTint: '#F2F7F4',
    featured: false,
    description: '小兔朵朵收到一封没有写地址的神秘云朵信，一路翻过山谷、路过小溪，终于找到了最需要它的朋友。',
    parentTips: [
      '4–6 岁孩子正处于想象力爆发期，读到第 2 页时可以先暂停，让孩子猜猜看：“这封画着云朵的信会是寄给谁的呀？”',
      '可以结合故事聊聊自然现象：云朵变成温柔的小雨、雨后天晴出现彩虹，悄悄种下科学启蒙的种子。',
      '读完后可以和孩子一起用纸折一封“秘密信件”，画一幅小画送给家人或好朋友。'
    ],
    discussionQuestions: [
      '如果你也能寄出一封神奇的云朵信，你想寄给谁？里面装着什么礼物？',
      '小树喝饱雨水后发生了什么变化呀？'
    ],
    pages: [
      {
        pageNumber: 1,
        image: 'assets/images/book3/page1.jpg',
        audio: 'assets/audio/books/book3_p1.mp3',
        sentences: [
          '清晨的阳光洒在山坡上，',
          '小兔朵朵戴好天蓝色邮递员帽子，背上装满秘密信件的小邮包。'
        ],
        hotspots: [
          { x: 50, y: 54, label: '小兔朵朵', soundType: 'giggle', reaction: '出发送信去咯！', emoji: '🐰' },
          { x: 74, y: 24, label: '清晨阳光', soundType: 'sparkle', reaction: '早安，山坡！', emoji: '🌤️' }
        ]
      },
      {
        pageNumber: 2,
        image: 'assets/images/book3/page2.jpg',
        audio: 'assets/audio/books/book3_p2.mp3',
        sentences: [
          '今天有一封特别的信，没有写地址，',
          '信封上只画着一朵笑眯眯的白云。'
        ],
        hotspots: [
          { x: 54, y: 52, label: '云朵信封', soundType: 'chime', reaction: '信封轻飘飘的真神奇', emoji: '✉️' },
          { x: 34, y: 36, label: '小兔耳朵', soundType: 'pop', reaction: '会是寄给谁的呢？', emoji: '🐰' }
        ]
      },
      {
        pageNumber: 3,
        image: 'assets/images/book3/page3.jpg',
        audio: 'assets/audio/books/book3_p3.mp3',
        sentences: [
          '朵朵来到青青的山谷，问小鹿：“这是寄给你的云朵信吗？”',
          '小鹿笑着摇摇头：“我收到的，是春风带来的青草香。”'
        ],
        hotspots: [
          { x: 64, y: 54, label: '森林小鹿', soundType: 'chime', reaction: '青草香香的！', emoji: '🦌' },
          { x: 26, y: 36, label: '蒲公英', soundType: 'rustle', reaction: '春风吹过山谷', emoji: '🌿' }
        ]
      },
      {
        pageNumber: 4,
        image: 'assets/images/book3/page4.jpg',
        audio: 'assets/audio/books/book3_p4.mp3',
        sentences: [
          '朵朵路过叮咚作响的小溪，问小鱼：“这是寄给你的云朵信吗？”',
          '小鱼吐出一个泡泡说：“你看，云朵正倒映在水里和我捉迷藏呢！”'
        ],
        hotspots: [
          { x: 62, y: 66, label: '溪水小鱼', soundType: 'drop', reaction: '咕噜噜~ 吐个泡泡', emoji: '🐟' },
          { x: 40, y: 74, label: '清澈小溪', soundType: 'windchime', reaction: '溪水叮咚唱着歌', emoji: '💧' }
        ]
      },
      {
        pageNumber: 5,
        image: 'assets/images/book3/page5.jpg',
        audio: 'assets/audio/books/book3_p5.mp3',
        sentences: [
          '朵朵爬上开满野花的山顶，发现一棵孤单的小树正垂着叶子，',
          '原来它太久没下雨，有点口渴啦。'
        ],
        hotspots: [
          { x: 64, y: 48, label: '口渴的小树', soundType: 'rustle', reaction: '好想喝一口甜甜的雨水呀', emoji: '🌱' },
          { x: 36, y: 60, label: '小兔朵朵', soundType: 'chime', reaction: '别担心，我有礼物给你！', emoji: '🐰' }
        ]
      },
      {
        pageNumber: 6,
        image: 'assets/images/book3/page6.jpg',
        audio: 'assets/audio/books/book3_p6.mp3',
        sentences: [
          '朵朵轻轻拆开云朵信封，里面飞出一朵蓬松软绵的小白云，',
          '飘到小树头顶，沙沙地下起了一场温柔的太阳雨。'
        ],
        hotspots: [
          { x: 58, y: 28, label: '魔法小白云', soundType: 'drop', reaction: '沙沙沙~ 温柔太阳雨', emoji: '☁️' },
          { x: 62, y: 60, label: '小树', soundType: 'sparkle', reaction: '咕咚咕咚喝饱水！', emoji: '🌳' }
        ]
      },
      {
        pageNumber: 7,
        image: 'assets/images/book3/page7.jpg',
        audio: 'assets/audio/books/book3_p7.mp3',
        sentences: [
          '小树喝饱了雨水，开出了一朵朵淡粉色的小花，',
          '天空还架起了一座弯弯的七色彩虹桥。'
        ],
        hotspots: [
          { x: 50, y: 26, label: '七色彩虹', soundType: 'windchime', reaction: '哇！弯弯的彩虹桥', emoji: '🌈' },
          { x: 66, y: 54, label: '粉色小花', soundType: 'sparkle', reaction: '谢谢你，云朵邮递员！', emoji: '🌸' }
        ]
      },
      {
        pageNumber: 8,
        image: 'assets/images/book3/page8.jpg',
        audio: 'assets/audio/books/book3_p8.mp3',
        sentences: [
          '原来最珍贵的信，总是寄给最需要温暖的朋友。',
          '朵朵背起空邮包，哼着歌向下一站出发啦。'
        ],
        hotspots: [
          { x: 48, y: 56, label: '小兔朵朵', soundType: 'lullaby', reaction: '把温暖送到更多地方吧！', emoji: '🐰' },
          { x: 72, y: 30, label: '白云朵朵', soundType: 'sparkle', reaction: '下次再见哦', emoji: '☁️' }
        ]
      }
    ]
  },
  {
    id: 'book4',
    title: '小熊的彩虹野餐日',
    subtitle: '友谊分享暖心绘本',
    ageGroup: '2-4',
    ageLabel: '2–4 岁',
    addedDate: '2026-12-10',
    issue: '第 4 期',
    theme: '友谊分享 · 乐观陪伴',
    cover: 'assets/images/book4/cover.jpg',
    accentColor: '#E59866',
    bgTint: '#FEF7EC',
    featured: true,
    description: '阳光暖暖的早晨，小熊米米提着野餐篮和小兔朵朵去草地野餐。一场俏皮的太阳雨突然落下，躲在小黄伞下的好朋友竟然遇见了最美的七色彩虹！',
    parentTips: [
      '共读到分享红苹果和蜂蜜蛋糕时，可以鼓励宝宝模仿说“给你吃”“谢谢你”，练习社交礼貌。',
      '太阳雨这一页非常合适引导情绪转念：遇到计划被打乱的小意外，只要和好朋友在一起，也会变成惊喜。',
      '最后一页可以和宝宝一起数一数彩虹的颜色，延伸到“简单英语”模块认读颜色词。'
    ],
    discussionQuestions: [
      '米米和朵朵带了什么好吃的去野餐呀？',
      '下太阳雨的时候他们躲在哪里，后来天空中出现了什么？'
    ],
    pages: [
      {
        pageNumber: 1,
        image: 'assets/images/book4/page1.jpg',
        audio: 'assets/audio/books/book4_p1.mp3',
        sentences: [
          '暖暖的阳光照在青青草地上，',
          '小熊米米提着野餐篮，远远向蹦蹦跳跳的小兔朵朵挥挥手。'
        ],
        hotspots: []
      },
      {
        pageNumber: 2,
        image: 'assets/images/book4/page2.jpg',
        audio: 'assets/audio/books/book4_p2.mp3',
        sentences: [
          '大橡树下开满了白色小雏菊，',
          '米米和朵朵一起把红白格子野餐垫铺得平平整整。'
        ],
        hotspots: []
      },
      {
        pageNumber: 3,
        image: 'assets/images/book4/page3.jpg',
        audio: 'assets/audio/books/book4_p3.mp3',
        sentences: [
          '米米拿出又红又脆的大苹果和甜甜的蜂蜜蛋糕，',
          '笑眯眯地递给朵朵：“好朋友，我们一起分享吧！”'
        ],
        hotspots: []
      },
      {
        pageNumber: 4,
        image: 'assets/images/book4/page4.jpg',
        audio: 'assets/audio/books/book4_p4.mp3',
        sentences: [
          '滴答、滴答！天空忽然下起一场亮晶晶的太阳雨，',
          '两个好朋友赶紧撑开鹅黄色的小雨伞，挤在一起咯咯笑。'
        ],
        hotspots: []
      },
      {
        pageNumber: 5,
        image: 'assets/images/book4/page5.jpg',
        audio: 'assets/audio/books/book4_p5.mp3',
        sentences: [
          '太阳雨停啦！天边架起了一座弯弯的七色彩虹桥，',
          '米米和朵朵手拉着手，开心地指着彩虹和小蝴蝶欢呼。'
        ],
        hotspots: []
      },
      {
        pageNumber: 6,
        image: 'assets/images/book4/page6.jpg',
        audio: 'assets/audio/books/book4_p6.mp3',
        sentences: [
          '夕阳洒下金色的余晖，米米和朵朵一起拎着野餐篮回家，',
          '有好朋友陪伴的每一天，都像彩虹一样甜。'
        ],
        hotspots: []
      }
    ]
  }
];
