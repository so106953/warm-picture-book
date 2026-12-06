// 🎬 60fps 绘本原画「水彩纸偶动画片」舞台引擎
// 使用从绘本定妆卡抠出的透明底原画水彩角色（小熊米米 & 小兔朵朵）+ 柔焦水彩实景背景 + 弹性纸偶动作与动态剧情道具

function puppetHTML({
  src,
  alt,
  left,
  bottom = 8,
  heightPct = 56,
  flip = false,
  talking = false,
  animClass = 'anim-idle-breathe',
  hatOnHead = false,
  extraOverlay = ''
}) {
  return `
    <div class="puppet-anchor" style="left:${left}%;bottom:${bottom}%;height:${heightPct}%;">
      <div class="puppet-rig ${animClass} ${talking ? 'is-talking-puppet' : ''}">
        <div class="puppet-flip ${flip ? 'is-flipped' : ''}">
          <img class="puppet-img" src="${src}" alt="${alt}" />
          ${
            hatOnHead
              ? `<div class="puppet-hat-prop" aria-hidden="true">
                   <svg viewBox="0 0 110 64" xmlns="http://www.w3.org/2000/svg">
                     <ellipse cx="55" cy="48" rx="48" ry="12" fill="#F4CC5E" stroke="#C99B35" stroke-width="3"/>
                     <path d="M24,46 Q55,4 86,46 Z" fill="#F9DF85" stroke="#C99B35" stroke-width="3"/>
                     <path d="M26,39 Q55,48 84,39" stroke="#E08768" stroke-width="6" fill="none" stroke-linecap="round"/>
                   </svg>
                 </div>`
              : ''
          }
          ${extraOverlay}
        </div>
        <div class="puppet-shadow"></div>
      </div>
    </div>
  `;
}

export function renderCartoonStageSVG(episodeId, sceneIndex, isPlaying) {
  const playCls = isPlaying ? 'stage-playing' : 'stage-paused';
  let bgSrc = 'assets/images/book2/page2.jpg';
  let puppets = '';
  let fxLayer = '';

  // ===== EP01: Where Is My Hat?（我的帽子去哪儿了？）=====
  if (episodeId === 'ep1') {
    const bgs = [
      'assets/images/book2/page1.jpg',
      'assets/images/book2/page2.jpg',
      'assets/images/book2/page4.jpg',
      'assets/images/book2/page2.jpg',
      'assets/images/book2/page3.jpg',
      'assets/images/book2/cover.jpg'
    ];
    bgSrc = bgs[sceneIndex] || bgs[0];

    if (sceneIndex === 0) {
      puppets = puppetHTML({
        src: 'assets/images/sprites/mimi_walk.png',
        alt: '小熊米米',
        left: 48,
        heightPct: 58,
        talking: isPlaying,
        animClass: 'anim-walk-search',
        hatOnHead: true
      });
      fxLayer = `<div class="fx-float-emoji" style="left:58%;top:16%;">❓</div>`;
    } else if (sceneIndex === 1) {
      puppets = puppetHTML({
        src: 'assets/images/sprites/mimi_walk.png',
        alt: '小熊米米',
        left: 38,
        heightPct: 56,
        flip: true,
        talking: isPlaying,
        animClass: 'anim-peek-bend',
        hatOnHead: true
      });
      fxLayer = `<div class="fx-float-emoji" style="left:24%;top:32%;">🔍</div>`;
    } else if (sceneIndex === 2) {
      puppets = puppetHTML({
        src: 'assets/images/sprites/mimi_stand.png',
        alt: '小熊米米',
        left: 60,
        heightPct: 58,
        talking: isPlaying,
        animClass: 'anim-wobble-body',
        hatOnHead: true
      });
      fxLayer = `<div class="fx-float-emoji" style="left:72%;top:18%;">🧸❓</div>`;
    } else if (sceneIndex === 3) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_stand.png',
          alt: '小熊米米',
          left: 32,
          heightPct: 56,
          talking: false,
          animClass: 'anim-idle-breathe',
          hatOnHead: true
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_walk.png',
          alt: '小兔朵朵',
          left: 68,
          heightPct: 54,
          flip: true,
          talking: isPlaying,
          animClass: 'anim-hop-in'
        });
      fxLayer = `<div class="fx-float-emoji" style="left:75%;top:16%;">🤭✨</div>`;
    } else if (sceneIndex === 4) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_stand.png',
          alt: '小熊米米',
          left: 34,
          heightPct: 56,
          talking: false,
          animClass: 'anim-jump-surprise',
          hatOnHead: true
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_happy.png',
          alt: '小兔朵朵',
          left: 68,
          heightPct: 52,
          talking: isPlaying,
          animClass: 'anim-hop-happy'
        });
      fxLayer = `<div class="fx-sparkle-burst" style="left:34%;top:18%;">✨👒✨</div>`;
    } else {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_happy.png',
          alt: '小熊米米',
          left: 35,
          heightPct: 54,
          talking: isPlaying,
          animClass: 'anim-hop-happy',
          hatOnHead: true
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_happy.png',
          alt: '小兔朵朵',
          left: 67,
          heightPct: 54,
          talking: false,
          animClass: 'anim-hop-happy'
        });
      fxLayer = `<div class="fx-float-emoji" style="left:50%;top:12%;">🎉✨🌟</div>`;
    }
  }

  // ===== EP02: A Big, Big Sneeze!（啊嚏！超级大喷嚏！）=====
  if (episodeId === 'ep2') {
    const bgs = [
      'assets/images/book3/cover.jpg',
      'assets/images/book3/page3.jpg',
      'assets/images/book1/page5.jpg',
      'assets/images/book3/page4.jpg',
      'assets/images/book1/page4.jpg',
      'assets/images/book3/page7.jpg'
    ];
    bgSrc = bgs[sceneIndex] || bgs[0];

    if (sceneIndex === 0) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_stand.png',
          alt: '小熊米米',
          left: 32,
          heightPct: 56,
          talking: false,
          animClass: 'anim-idle-breathe'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_stand.png',
          alt: '小兔朵朵',
          left: 66,
          heightPct: 54,
          talking: isPlaying,
          animClass: 'anim-hop-happy'
        });
      fxLayer = `<div class="fx-float-emoji" style="left:50%;top:42%;font-size:44px;">🍎</div>`;
    } else if (sceneIndex === 1) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_walk.png',
          alt: '小熊米米',
          left: 38,
          heightPct: 56,
          talking: isPlaying,
          animClass: 'anim-sniff-lean'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_stand.png',
          alt: '小兔朵朵',
          left: 70,
          heightPct: 52,
          talking: false,
          animClass: 'anim-idle-breathe'
        });
      fxLayer = `<div class="fx-float-emoji" style="left:54%;top:50%;font-size:36px;">🌼✨</div>`;
    } else if (sceneIndex === 2) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_walk.png',
          alt: '小熊米米',
          left: 30,
          heightPct: 58,
          talking: isPlaying,
          animClass: 'anim-sneeze-blast'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_stand.png',
          alt: '小兔朵朵',
          left: 72,
          heightPct: 52,
          talking: false,
          animClass: 'anim-jump-surprise'
        });
      fxLayer = `
        <div class="fx-wind-blast" style="left:42%;top:36%;">💨🌼💨</div>
        <div class="fx-apple-arc" style="left:45%;top:52%;">🍎</div>
      `;
    } else if (sceneIndex === 3) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_stand.png',
          alt: '小熊米米',
          left: 26,
          heightPct: 52,
          talking: false,
          animClass: 'anim-idle-breathe'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_walk.png',
          alt: '小兔朵朵',
          left: 52,
          heightPct: 54,
          talking: isPlaying,
          animClass: 'anim-wobble-body'
        });
      fxLayer = `<div class="fx-splash-emoji" style="left:76%;top:54%;">💦🍎💦</div>`;
    } else if (sceneIndex === 4) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_happy.png',
          alt: '小熊米米',
          left: 24,
          heightPct: 48,
          talking: false,
          animClass: 'anim-idle-breathe'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_happy.png',
          alt: '小兔朵朵',
          left: 44,
          heightPct: 48,
          talking: false,
          animClass: 'anim-idle-breathe'
        });
      // 背景本身就是绘本原画小黄鸭池塘，加上游动顶苹果的动态特效！
      fxLayer = `<div class="fx-duck-apple" style="left:66%;top:42%;">🍎</div><div class="fx-float-emoji" style="left:75%;top:22%;">🎵🦆</div>`;
    } else {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_happy.png',
          alt: '小熊米米',
          left: 34,
          heightPct: 54,
          talking: isPlaying,
          animClass: 'anim-hop-happy'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_happy.png',
          alt: '小兔朵朵',
          left: 66,
          heightPct: 54,
          talking: false,
          animClass: 'anim-hop-happy'
        });
      fxLayer = `<div class="fx-float-emoji" style="left:50%;top:16%;">🌈🍎💛</div>`;
    }
  }

  // ===== EP03: Oops! Wrong Shoes!（哎呀！穿错鞋啦！）=====
  if (episodeId === 'ep3') {
    const bgs = [
      'assets/images/book3/page1.jpg',
      'assets/images/book2/page2.jpg',
      'assets/images/book3/page3.jpg',
      'assets/images/book3/page5.jpg',
      'assets/images/book3/page6.jpg',
      'assets/images/book3/page8.jpg'
    ];
    bgSrc = bgs[sceneIndex] || bgs[0];

    const shoeBadge = (leftCol, rightCol) => `
      <div class="puppet-shoes-pair">
        <span class="shoe-pill" style="background:${leftCol};"></span>
        <span class="shoe-pill" style="background:${rightCol};"></span>
      </div>`;

    if (sceneIndex === 0) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_stand.png',
          alt: '小熊米米',
          left: 34,
          heightPct: 56,
          talking: false,
          animClass: 'anim-hop-happy'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_walk.png',
          alt: '小兔朵朵',
          left: 66,
          heightPct: 54,
          flip: true,
          talking: isPlaying,
          animClass: 'anim-hop-happy'
        });
      fxLayer = `<div class="fx-float-emoji" style="left:50%;top:68%;font-size:34px;">👟💛💙</div>`;
    } else if (sceneIndex === 1) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_walk.png',
          alt: '小熊米米',
          left: 42,
          heightPct: 58,
          talking: isPlaying,
          animClass: 'anim-wobble-walk',
          extraOverlay: shoeBadge('#6D9CC4', '#F4CA5E')
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_stand.png',
          alt: '小兔朵朵',
          left: 72,
          heightPct: 52,
          talking: false,
          animClass: 'anim-idle-breathe',
          extraOverlay: shoeBadge('#F4CA5E', '#6D9CC4')
        });
    } else if (sceneIndex === 2) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_stand.png',
          alt: '小熊米米',
          left: 32,
          heightPct: 54,
          talking: false,
          animClass: 'anim-idle-breathe',
          extraOverlay: shoeBadge('#6D9CC4', '#F4CA5E')
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_walk.png',
          alt: '小兔朵朵',
          left: 64,
          heightPct: 56,
          flip: true,
          talking: isPlaying,
          animClass: 'anim-wobble-walk',
          extraOverlay: shoeBadge('#F4CA5E', '#6D9CC4')
        });
      fxLayer = `<div class="fx-float-emoji" style="left:50%;top:18%;">❓👟</div>`;
    } else if (sceneIndex === 3) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_happy.png',
          alt: '小熊米米',
          left: 34,
          heightPct: 54,
          talking: isPlaying,
          animClass: 'anim-laugh-kick',
          extraOverlay: shoeBadge('#6D9CC4', '#F4CA5E')
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_happy.png',
          alt: '小兔朵朵',
          left: 66,
          heightPct: 54,
          talking: false,
          animClass: 'anim-laugh-kick',
          extraOverlay: shoeBadge('#F4CA5E', '#6D9CC4')
        });
      fxLayer = `<div class="fx-float-emoji" style="left:50%;top:14%;">🤣✨</div>`;
    } else if (sceneIndex === 4) {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_stand.png',
          alt: '小熊米米',
          left: 30,
          heightPct: 54,
          talking: false,
          animClass: 'anim-hop-happy'
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_stand.png',
          alt: '小兔朵朵',
          left: 70,
          heightPct: 54,
          talking: isPlaying,
          animClass: 'anim-hop-happy'
        });
      fxLayer = `
        <div class="fx-swap-left" style="left:48%;top:40%;">💙👟</div>
        <div class="fx-swap-right" style="left:48%;top:54%;">💛👟</div>
      `;
    } else {
      puppets =
        puppetHTML({
          src: 'assets/images/sprites/mimi_walk.png',
          alt: '小熊米米',
          left: 36,
          heightPct: 56,
          talking: isPlaying,
          animClass: 'anim-hop-happy',
          extraOverlay: shoeBadge('#6D9CC4', '#6D9CC4')
        }) +
        puppetHTML({
          src: 'assets/images/sprites/duoduo_walk.png',
          alt: '小兔朵朵',
          left: 64,
          heightPct: 56,
          talking: false,
          animClass: 'anim-hop-happy',
          extraOverlay: shoeBadge('#F4CA5E', '#F4CA5E')
        });
      fxLayer = `<div class="fx-float-emoji" style="left:50%;top:14%;">🌈✨🎉</div>`;
    }
  }

  return `
    <div class="puppet-stage ${playCls}">
      <img class="puppet-stage-bg" src="${bgSrc}" alt="暖水彩动画背景" />
      <div class="puppet-stage-veil"></div>
      <div class="puppet-layer">${puppets}</div>
      <div class="fx-layer">${fxLayer}</div>
    </div>
  `;
}
