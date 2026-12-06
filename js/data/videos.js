// 🎬 英语小动画剧场数据（暖水彩动态微剧场 · 只追加不覆盖）
// 主角严格延续绘本馆「小熊米米 & 小兔朵朵」，偶尔客串可爱小黄鸭

export const VIDEO_EPISODES = [
  {
    id: 'ep1',
    episodeNo: 'EP 01',
    title: 'Where Is My Hat?',
    zhTitle: '我的帽子去哪儿了？',
    ageGroup: '2-4',
    ageLabel: '2–6 岁',
    duration: '约 45 秒',
    addedDate: '2026-12-05',
    issue: '第 2 期',
    cover: 'assets/images/book2/page2.jpg',
    accentColor: '#6D95BA',
    summary: '小熊米米满屋子找他的小黄帽，小兔朵朵憋着笑指了指他头顶——原来帽子一直倒扣在自己头上呢！',
    keyPhrases: [
      { id: 'vid_ep1_k1', en: 'Where is my hat?', zh: '我的帽子在哪里？', audio: 'assets/audio/videos/ep1_s1.mp3' },
      { id: 'vid_ep1_k2', en: 'Look on your head!', zh: '快看你的头顶！', audio: 'assets/audio/videos/ep1_s5.mp3' }
    ],
    scenes: [
      {
        id: 'ep1_s1',
        image: 'assets/images/book2/page1.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Oh no! Where is my yellow hat?',
        zh: '哎呀！我的小黄帽去哪儿了？',
        motion: 'pan-right',
        propBadge: '👒❓',
        sfx: 'pop',
        audio: 'assets/audio/videos/ep1_s1.mp3'
      },
      {
        id: 'ep1_s2',
        image: 'assets/images/book2/page2.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Is it under the bed? Nope!',
        zh: '在床底下吗？不在呀！',
        motion: 'zoom-in',
        propBadge: '🛏️🔍',
        sfx: 'rustle',
        audio: 'assets/audio/videos/ep1_s2.mp3'
      },
      {
        id: 'ep1_s3',
        image: 'assets/images/book2/page4.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Is it in the toy box? Nope!',
        zh: '在玩具箱里吗？也没有！',
        motion: 'wobble',
        propBadge: '🧸❓',
        sfx: 'wood',
        audio: 'assets/audio/videos/ep1_s3.mp3'
      },
      {
        id: 'ep1_s4',
        image: 'assets/images/book3/page2.jpg',
        speaker: 'duoduo',
        speakerName: '小兔朵朵',
        en: 'Hehehe... Mimi, stop and look!',
        zh: '嘻嘻嘻……米米，停下来看一看！',
        motion: 'bounce',
        propBadge: '🤭✨',
        sfx: 'giggle',
        audio: 'assets/audio/videos/ep1_s4.mp3'
      },
      {
        id: 'ep1_s5',
        image: 'assets/images/book2/page3.jpg',
        speaker: 'duoduo',
        speakerName: '小兔朵朵',
        en: 'Look on your head! Silly bear!',
        zh: '快看你的头顶！小糊涂熊！',
        motion: 'zoom-in',
        propBadge: '👒⬆️😄',
        sfx: 'sparkle',
        audio: 'assets/audio/videos/ep1_s5.mp3'
      },
      {
        id: 'ep1_s6',
        image: 'assets/images/book2/cover.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Hahaha! My hat was right here!',
        zh: '哈哈哈！我的帽子一直就在这儿呀！',
        motion: 'bounce',
        propBadge: '👒🎉',
        sfx: 'chime',
        audio: 'assets/audio/videos/ep1_s6.mp3'
      }
    ]
  },
  {
    id: 'ep2',
    episodeNo: 'EP 02',
    title: 'A Big, Big Sneeze!',
    zhTitle: '啊嚏！超级大喷嚏！',
    ageGroup: '2-4',
    ageLabel: '2–6 岁',
    duration: '约 45 秒',
    addedDate: '2026-12-05',
    issue: '第 2 期',
    cover: 'assets/images/book1/page4.jpg',
    accentColor: '#D98A5C',
    summary: '米米闻了闻小野花，打出一个超级大喷嚏把红苹果吹进了池塘，没想到小黄鸭顶着苹果游回来还给他们！',
    keyPhrases: [
      { id: 'vid_ep2_k1', en: 'Bless you!', zh: '保佑你！（打喷嚏后的礼貌回应）', audio: 'assets/audio/videos/ep2_s4.mp3' },
      { id: 'vid_ep2_k2', en: 'Thank you, little duck!', zh: '谢谢你，小鸭子！', audio: 'assets/audio/videos/ep2_s6.mp3' }
    ],
    scenes: [
      {
        id: 'ep2_s1',
        image: 'assets/images/book3/cover.jpg',
        speaker: 'duoduo',
        speakerName: '小兔朵朵',
        en: 'Yummy! A big red apple!',
        zh: '好香呀！一个大红苹果！',
        motion: 'zoom-in',
        propBadge: '🍎✨',
        sfx: 'sparkle',
        audio: 'assets/audio/videos/ep2_s1.mp3'
      },
      {
        id: 'ep2_s2',
        image: 'assets/images/book2/page5.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Sniff, sniff... Oh, my nose is tickly!',
        zh: '闻一闻……哎呀，我的鼻子好痒呀！',
        motion: 'wobble',
        propBadge: '🌼👃',
        sfx: 'rustle',
        audio: 'assets/audio/videos/ep2_s2.mp3'
      },
      {
        id: 'ep2_s3',
        image: 'assets/images/book1/page5.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Ah... Ah... ACHOO!!',
        zh: '啊……啊……啊嚏！！',
        motion: 'shake',
        propBadge: '💨🌼🍎',
        sfx: 'pop',
        audio: 'assets/audio/videos/ep2_s3.mp3'
      },
      {
        id: 'ep2_s4',
        image: 'assets/images/book3/page4.jpg',
        speaker: 'duoduo',
        speakerName: '小兔朵朵',
        en: 'Bless you! Whoa, our apple rolled away!',
        zh: '保佑你！哇，我们的苹果滚走啦！',
        motion: 'pan-right',
        propBadge: '🍎💦',
        sfx: 'drop',
        audio: 'assets/audio/videos/ep2_s4.mp3'
      },
      {
        id: 'ep2_s5',
        image: 'assets/images/book1/page4.jpg',
        speaker: 'duck',
        speakerName: '小黄鸭',
        en: 'Quack, quack! Here is your apple!',
        zh: '嘎嘎！你的苹果在这里哦！',
        motion: 'bounce',
        propBadge: '🦆🍎',
        sfx: 'quack',
        audio: 'assets/audio/videos/ep2_s5.mp3'
      },
      {
        id: 'ep2_s6',
        image: 'assets/images/book3/page7.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Thank you, little duck! Let us share!',
        zh: '谢谢你，小鸭子！我们一起分享吧！',
        motion: 'zoom-out',
        propBadge: '🍎💛🌈',
        sfx: 'chime',
        audio: 'assets/audio/videos/ep2_s6.mp3'
      }
    ]
  },
  {
    id: 'ep3',
    episodeNo: 'EP 03',
    title: 'Oops! Wrong Shoes!',
    zhTitle: '哎呀！穿错鞋啦！',
    ageGroup: '2-4',
    ageLabel: '2–6 岁',
    duration: '约 45 秒',
    addedDate: '2026-12-05',
    issue: '第 2 期',
    cover: 'assets/images/book3/page8.jpg',
    accentColor: '#6FA085',
    summary: '米米和朵朵开开心心出门玩，却走得一高一低摇摇晃晃，低头一看原来两人把一蓝一黄两只鞋穿混啦！',
    keyPhrases: [
      { id: 'vid_ep3_k1', en: 'Put on your shoes!', zh: '穿上你的鞋子！', audio: 'assets/audio/videos/ep3_s1.mp3' },
      { id: 'vid_ep3_k2', en: "Now we're ready! Let's go!", zh: '现在准备好啦！出发吧！', audio: 'assets/audio/videos/ep3_s6.mp3' }
    ],
    scenes: [
      {
        id: 'ep3_s1',
        image: 'assets/images/book3/page1.jpg',
        speaker: 'duoduo',
        speakerName: '小兔朵朵',
        en: 'Time to play! Put on your shoes!',
        zh: '出去玩咯！快穿上你的鞋子！',
        motion: 'bounce',
        propBadge: '👟🌤️',
        sfx: 'chime',
        audio: 'assets/audio/videos/ep3_s1.mp3'
      },
      {
        id: 'ep3_s2',
        image: 'assets/images/book2/page2.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'One, two! Why am I so wobbly?',
        zh: '一、二！为什么我走得摇摇晃晃的？',
        motion: 'wobble',
        propBadge: '👟❓',
        sfx: 'wood',
        audio: 'assets/audio/videos/ep3_s2.mp3'
      },
      {
        id: 'ep3_s3',
        image: 'assets/images/book3/page3.jpg',
        speaker: 'duoduo',
        speakerName: '小兔朵朵',
        en: 'Hey! One big shoe, one small shoe!',
        zh: '咦！一只大鞋子，一只小鞋子！',
        motion: 'zoom-in',
        propBadge: '💙💛',
        sfx: 'pop',
        audio: 'assets/audio/videos/ep3_s3.mp3'
      },
      {
        id: 'ep3_s4',
        image: 'assets/images/book2/page6.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: 'Oops! Blue shoe, yellow shoe! So funny!',
        zh: '哎呀！一只蓝鞋，一只黄鞋！太搞笑啦！',
        motion: 'shake',
        propBadge: '🤣👟',
        sfx: 'giggle',
        audio: 'assets/audio/videos/ep3_s4.mp3'
      },
      {
        id: 'ep3_s5',
        image: 'assets/images/book3/page6.jpg',
        speaker: 'duoduo',
        speakerName: '小兔朵朵',
        en: 'Let us swap! Your shoe, my shoe!',
        zh: '我们来换回来！你的鞋，我的鞋！',
        motion: 'pan-right',
        propBadge: '🔄✨',
        sfx: 'sparkle',
        audio: 'assets/audio/videos/ep3_s5.mp3'
      },
      {
        id: 'ep3_s6',
        image: 'assets/images/book3/page8.jpg',
        speaker: 'mimi',
        speakerName: '小熊米米',
        en: "Now we're ready! Let's go play!",
        zh: '现在准备好啦！我们出发去玩吧！',
        motion: 'bounce',
        propBadge: '🎉🌈',
        sfx: 'windchime',
        audio: 'assets/audio/videos/ep3_s6.mp3'
      }
    ]
  }
];
