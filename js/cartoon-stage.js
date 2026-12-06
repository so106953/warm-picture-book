// 🎬 60fps 原生 2D 暖水彩卡通动画舞台引擎
// 角色具备真实关节动画：眨眼、说话时实时张合嘴巴、垂耳晃动、走路摆臂、打喷嚏、抛物线滚苹果、划水波纹、鞋子空中交换

function bgRoom() {
  return `
    <rect width="800" height="520" fill="#FBF2E1"/>
    <!-- 窗外蓝天与飘动白云 -->
    <rect x="285" y="45" width="230" height="170" rx="16" fill="#CBE5F5" stroke="#DEC5A3" stroke-width="10"/>
    <g class="anim-cloud-drift" opacity="0.9">
      <ellipse cx="360" cy="110" rx="34" ry="15" fill="#FFFDF8"/>
      <circle cx="348" cy="103" r="14" fill="#FFFDF8"/><circle cx="372" cy="102" r="16" fill="#FFFDF8"/>
    </g>
    <line x1="400" y1="45" x2="400" y2="215" stroke="#DEC5A3" stroke-width="5"/>
    <line x1="285" y1="130" x2="515" y2="130" stroke="#DEC5A3" stroke-width="5"/>
    <!-- 暖木地板与地毯 -->
    <rect x="0" y="345" width="800" height="175" fill="#E8CFAF"/>
    <ellipse cx="400" cy="430" rx="280" ry="52" fill="#F7EAD6" stroke="#DFC4A0" stroke-width="3"/>
    <!-- 左侧小木床 -->
    <rect x="42" y="255" width="175" height="105" rx="14" fill="#C9986A"/>
    <rect x="52" y="275" width="155" height="68" rx="10" fill="#FFF8EA"/>
    <rect x="60" y="262" width="52" height="26" rx="10" fill="#F8DF8C"/>
    <!-- 右侧玩具箱 -->
    <rect x="615" y="295" width="130" height="82" rx="12" fill="#D4A373" stroke="#B58354" stroke-width="3"/>
    <rect x="632" y="275" width="28" height="24" rx="5" fill="#9BBFD8"/>
    <rect x="668" y="270" width="26" height="28" rx="5" fill="#E8A298"/>
    <polygon points="702,295 718,266 734,295" fill="#A8CCA3"/>
  `;
}

function bgMeadowPond() {
  return `
    <rect width="800" height="520" fill="#D5EAF5"/>
    <!-- 暖太阳 -->
    <circle cx="690" cy="86" r="46" fill="#FCE596" class="anim-sun-pulse"/>
    <!-- 飘动白云 -->
    <g class="anim-cloud-drift">
      <ellipse cx="180" cy="95" rx="58" ry="24" fill="#FFFDF8"/>
      <circle cx="155" cy="84" r="22" fill="#FFFDF8"/><circle cx="195" cy="82" r="25" fill="#FFFDF8"/>
      <ellipse cx="470" cy="78" rx="46" ry="20" fill="#FFFDF8" opacity="0.9"/>
      <circle cx="452" cy="70" r="18" fill="#FFFDF8"/><circle cx="482" cy="68" r="20" fill="#FFFDF8"/>
    </g>
    <!-- 远山与阳光草坡 -->
    <path d="M0,295 Q220,235 450,285 T800,265 L800,520 L0,520 Z" fill="#C2DCBA"/>
    <path d="M0,340 Q260,305 520,350 L520,520 L0,520 Z" fill="#A8CE9F"/>
    <!-- 右下清澈小池塘 -->
    <ellipse cx="645" cy="430" rx="195" ry="76" fill="#8EC5E0"/>
    <ellipse cx="645" cy="432" rx="165" ry="56" fill="#A3D3EA" class="anim-pond-ripple"/>
    <!-- 野餐垫 -->
    <path d="M90,395 L380,385 L415,470 L65,480 Z" fill="#FFF4E4" stroke="#E5B299" stroke-width="4"/>
    <line x1="150" y1="393" x2="135" y2="478" stroke="#F4D3C2" stroke-width="3"/>
    <line x1="230" y1="390" x2="225" y2="475" stroke="#F4D3C2" stroke-width="3"/>
    <line x1="310" y1="388" x2="320" y2="472" stroke="#F4D3C2" stroke-width="3"/>
  `;
}

function bgPorchGarden() {
  return `
    <rect width="800" height="520" fill="#D7ECF7"/>
    <circle cx="130" cy="85" r="42" fill="#FCE596" class="anim-sun-pulse"/>
    <g class="anim-cloud-drift">
      <ellipse cx="340" cy="88" rx="52" ry="22" fill="#FFFDF8"/>
      <circle cx="320" cy="78" r="20" fill="#FFFDF8"/><circle cx="355" cy="76" r="22" fill="#FFFDF8"/>
      <ellipse cx="630" cy="102" rx="44" ry="18" fill="#FFFDF8"/>
    </g>
    <!-- 阳光草地与花园小径 -->
    <path d="M0,315 Q380,270 800,310 L800,520 L0,520 Z" fill="#B5D4AB"/>
    <path d="M230,520 Q360,415 440,335 L525,335 Q490,425 600,520 Z" fill="#F4E4C8"/>
    <!-- 左侧小屋门廊 -->
    <rect x="35" y="155" width="165" height="190" rx="10" fill="#F8E9D2" stroke="#DEC5A3" stroke-width="4"/>
    <polygon points="18,162 118,86 218,162" fill="#D99873"/>
    <rect x="85" y="232" width="66" height="112" rx="30" fill="#C49266"/>
    <!-- 花朵与飞舞蝴蝶 -->
    <g fill="#F8C2CA">
      <circle cx="670" cy="390" r="10"/><circle cx="710" cy="425" r="9"/><circle cx="130" cy="445" r="10"/>
    </g>
    <g class="anim-butterfly">
      <ellipse cx="620" cy="215" rx="12" ry="8" transform="rotate(-25 620 215)" fill="#F7C59F"/>
      <ellipse cx="636" cy="215" rx="12" ry="8" transform="rotate(25 636 215)" fill="#F7C59F"/>
    </g>
  `;
}

// 可动关节主角 1：小熊米米（浅蓝星月睡衣 + 眨眼 + 说话张嘴 + 可选头顶黄帽/左右错鞋）
function rigBearMimi({
  x = 280,
  y = 335,
  scale = 1,
  talking = false,
  mood = 'happy', // happy | puzzled | surprised | sneeze | laugh
  hatOnHead = false,
  hatInHand = false,
  leftShoe = null,
  rightShoe = null,
  extraClass = ''
} = {}) {
  const eyes =
    mood === 'laugh'
      ? `<path d="M-24,-10 Q-17,-18 -10,-10" stroke="#4A372B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
         <path d="M10,-10 Q17,-18 24,-10" stroke="#4A372B" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
      : mood === 'sneeze'
        ? `<path d="M-24,-14 L-12,-8 L-24,-3" stroke="#4A372B" stroke-width="3.2" fill="none" stroke-linecap="round"/>
           <path d="M24,-14 L12,-8 L24,-3" stroke="#4A372B" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
        : mood === 'surprised'
          ? `<circle cx="-17" cy="-12" r="6.5" fill="#4A372B"/><circle cx="-15" cy="-14" r="2" fill="#FFF"/>
             <circle cx="17" cy="-12" r="6.5" fill="#4A372B"/><circle cx="19" cy="-14" r="2" fill="#FFF"/>`
          : `<g class="anim-blink">
               <circle cx="-17" cy="-10" r="4.8" fill="#4A372B"/><circle cx="-15.5" cy="-11.5" r="1.5" fill="#FFF"/>
               <circle cx="17" cy="-10" r="4.8" fill="#4A372B"/><circle cx="18.5" cy="-11.5" r="1.5" fill="#FFF"/>
             </g>`;

  const mouth = talking
    ? `<ellipse cx="0" cy="14" rx="8" ry="6.5" fill="#A85D54" class="anim-talk-mouth"/>`
    : mood === 'surprised'
      ? `<circle cx="0" cy="15" r="6" fill="#A85D54"/>`
      : mood === 'puzzled'
        ? `<path d="M-7,15 Q0,11 7,15" stroke="#7D5E49" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
        : `<path d="M-8,12 Q0,19 8,12" stroke="#7D5E49" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;

  const yellowHat = `
    <g transform="translate(0,-66) rotate(-6)">
      <ellipse cx="0" cy="14" rx="46" ry="12" fill="#F4CC5E" stroke="#D4A63B" stroke-width="2.5"/>
      <path d="M-28,12 Q0,-26 28,12 Z" fill="#F8DB7B" stroke="#D4A63B" stroke-width="2.5"/>
      <path d="M-26,6 Q0,14 26,6" stroke="#E28B6B" stroke-width="5" fill="none"/>
    </g>`;

  const shoeSvg = (color, cx, big = false) => {
    if (!color) return `<ellipse cx="${cx}" cy="120" rx="17" ry="11" fill="#F2DEC6" stroke="#D4BA9B" stroke-width="2"/>`;
    const fill = color === 'blue' ? '#6D9CC4' : '#F4CA5E';
    const rx = big ? 24 : 16;
    const ry = big ? 13 : 10;
    return `<ellipse cx="${cx}" cy="121" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#5A4537" stroke-width="2"/>`;
  };

  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <g class="rig-character ${extraClass} ${talking ? 'is-talking' : ''}">
        <!-- 腿与鞋子 -->
        ${shoeSvg(leftShoe, -22, leftShoe === 'blue')}
        ${shoeSvg(rightShoe, 22, rightShoe === 'blue')}
        <!-- 浅蓝星月睡衣身体 -->
        <ellipse cx="0" cy="64" rx="52" ry="58" fill="#B6D4E8" stroke="#8FB4CF" stroke-width="2.5"/>
        <circle cx="-20" cy="48" r="3.8" fill="#F8E29B"/><circle cx="22" cy="64" r="3.5" fill="#F8E29B"/>
        <path d="M-3,80 A7,7 0 1,1 5,88 A5,5 0 1,0 -3,80 Z" fill="#F8E29B"/>
        <!-- 可动双手 -->
        <g class="anim-arm-left">
          <path d="M-42,42 Q-66,58 -52,82" stroke="#B6D4E8" stroke-width="22" stroke-linecap="round" fill="none"/>
          <circle cx="-54" cy="84" r="13" fill="#F4E2CC"/>
        </g>
        <g class="anim-arm-right">
          <path d="M42,42 Q66,54 56,78" stroke="#B6D4E8" stroke-width="22" stroke-linecap="round" fill="none"/>
          <circle cx="57" cy="80" r="13" fill="#F4E2CC"/>
          ${hatInHand ? `<g transform="translate(66,56) scale(0.72) rotate(18)">${yellowHat}</g>` : ''}
        </g>
        <!-- 头部 -->
        <g class="anim-head-bob">
          <circle cx="-38" cy="-42" r="18" fill="#EBD3B7" stroke="#D2B799" stroke-width="2"/>
          <circle cx="-38" cy="-42" r="9" fill="#F6DFC9"/>
          <circle cx="38" cy="-42" r="18" fill="#EBD3B7" stroke="#D2B799" stroke-width="2"/>
          <circle cx="38" cy="-42" r="9" fill="#F6DFC9"/>
          <ellipse cx="0" cy="-6" rx="52" ry="46" fill="#F4E2CC" stroke="#D9C1A5" stroke-width="2.5"/>
          <ellipse cx="0" cy="10" rx="20" ry="15" fill="#FCF4E8"/>
          <ellipse cx="0" cy="3" rx="6.5" ry="4.5" fill="#7D5E49"/>
          <circle cx="-30" cy="6" r="9.5" fill="#F4B6A8" opacity="0.55"/>
          <circle cx="30" cy="6" r="9.5" fill="#F4B6A8" opacity="0.55"/>
          ${eyes}
          ${mouth}
          ${hatOnHead ? yellowHat : ''}
        </g>
      </g>
    </g>`;
}

// 可动关节主角 2：小兔朵朵（蓝帽垂耳 + 燕麦针织衫 + 眨眼 + 甩耳 + 说话张嘴）
function rigRabbitDuoduo({
  x = 520,
  y = 335,
  scale = 1,
  talking = false,
  mood = 'happy', // happy | giggle | surprised | point
  holdingApple = false,
  leftShoe = null,
  rightShoe = null,
  extraClass = ''
} = {}) {
  const eyes =
    mood === 'giggle'
      ? `<path d="M-20,-10 Q-14,-17 -8,-10" stroke="#4A3B31" stroke-width="3.2" fill="none" stroke-linecap="round"/>
         <path d="M8,-10 Q14,-17 20,-10" stroke="#4A3B31" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
      : mood === 'surprised'
        ? `<circle cx="-15" cy="-11" r="6" fill="#4A3B31"/><circle cx="-13" cy="-13" r="2" fill="#FFF"/>
           <circle cx="15" cy="-11" r="6" fill="#4A3B31"/><circle cx="17" cy="-13" r="2" fill="#FFF"/>`
        : `<g class="anim-blink">
             <circle cx="-15" cy="-10" r="4.5" fill="#4A3B31"/><circle cx="-13.5" cy="-11.5" r="1.4" fill="#FFF"/>
             <circle cx="15" cy="-10" r="4.5" fill="#4A3B31"/><circle cx="16.5" cy="-11.5" r="1.4" fill="#FFF"/>
           </g>`;

  const mouth = talking
    ? `<ellipse cx="0" cy="12" rx="7" ry="6" fill="#C46B6E" class="anim-talk-mouth"/>`
    : mood === 'surprised'
      ? `<circle cx="0" cy="13" r="5.5" fill="#C46B6E"/>`
      : `<path d="M-7,10 Q0,16 7,10" stroke="#7D6456" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;

  const shoeSvg = (color, cx, big = false) => {
    if (!color) return `<ellipse cx="${cx}" cy="120" rx="15" ry="10" fill="#FFFDF8" stroke="#DCD0C0" stroke-width="2"/>`;
    const fill = color === 'blue' ? '#6D9CC4' : '#F4CA5E';
    const rx = big ? 23 : 15;
    const ry = big ? 12 : 9.5;
    return `<ellipse cx="${cx}" cy="121" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#5A4537" stroke-width="2"/>`;
  };

  return `
    <g transform="translate(${x},${y}) scale(${scale})">
      <g class="rig-character ${extraClass} ${talking ? 'is-talking' : ''}">
        ${shoeSvg(leftShoe, -19, leftShoe === 'blue')}
        ${shoeSvg(rightShoe, 19, rightShoe === 'blue')}
        <!-- 燕麦色针织开衫 -->
        <path d="M-38,28 Q0,18 38,28 L46,112 Q0,122 -46,112 Z" fill="#E8DCC8" stroke="#CEBEA4" stroke-width="2.5"/>
        <line x1="0" y1="28" x2="0" y2="114" stroke="#CBB99F" stroke-width="2"/>
        <circle cx="-6" cy="52" r="3.5" fill="#9E7652"/><circle cx="-6" cy="74" r="3.5" fill="#9E7652"/>
        <!-- 焦糖色小邮包 -->
        <line x1="-22" y1="30" x2="28" y2="82" stroke="#B57B4C" stroke-width="6" stroke-linecap="round"/>
        <rect x="14" y="68" width="38" height="28" rx="7" fill="#C48653" stroke="#9B6439" stroke-width="2"/>
        <!-- 手臂（指向或拿苹果） -->
        <g class="${mood === 'point' ? 'anim-point-arm' : 'anim-arm-left'}">
          <path d="M-36,44 Q-64,28 -74,10" stroke="#E8DCC8" stroke-width="18" stroke-linecap="round" fill="none"/>
          <circle cx="-75" cy="8" r="11" fill="#FFFDF8"/>
          ${holdingApple ? `<circle cx="-78" cy="-8" r="18" fill="#E35D5B" stroke="#B83E3C" stroke-width="2"/><path d="M-78,-26 Q-72,-36 -66,-28" stroke="#5A9466" stroke-width="4" fill="none"/>` : ''}
        </g>
        <!-- 头部与晃动垂耳 -->
        <g class="anim-head-bob">
          <g class="anim-ear-left">
            <ellipse cx="-32" cy="-16" rx="13" ry="40" transform="rotate(20 -32 -16)" fill="#FFFDF8" stroke="#E2D6C5" stroke-width="2"/>
            <ellipse cx="-31" cy="-13" rx="5.5" ry="26" transform="rotate(20 -31 -13)" fill="#F7D3CE" opacity="0.7"/>
          </g>
          <g class="anim-ear-right">
            <ellipse cx="32" cy="-16" rx="13" ry="40" transform="rotate(-20 32 -16)" fill="#FFFDF8" stroke="#E2D6C5" stroke-width="2"/>
            <ellipse cx="31" cy="-13" rx="5.5" ry="26" transform="rotate(-20 31 -13)" fill="#F7D3CE" opacity="0.7"/>
          </g>
          <ellipse cx="0" cy="-6" rx="43" ry="38" fill="#FFFDF8" stroke="#E5DACB" stroke-width="2.5"/>
          <polygon points="-4,0 4,0 0,5" fill="#E8A2A2"/>
          <circle cx="-25" cy="4" r="8.5" fill="#F5B8B8" opacity="0.5"/>
          <circle cx="25" cy="4" r="8.5" fill="#F5B8B8" opacity="0.5"/>
          ${eyes}
          ${mouth}
          <!-- 天蓝色邮递员帽 -->
          <path d="M-34,-32 Q0,-62 34,-32 Z" fill="#7FAFD0" stroke="#5E8EB0" stroke-width="2"/>
          <ellipse cx="6" cy="-31" rx="32" ry="7.5" fill="#6B9BBE"/>
          <circle cx="0" cy="-42" r="5" fill="#F8E29B"/>
        </g>
      </g>
    </g>`;
}

// 可动配角：可爱小黄鸭（可顶红苹果游泳）
function rigDuckling({ x = 620, y = 410, talking = false, appleOnHead = false, extraClass = '' } = {}) {
  return `
    <g transform="translate(${x},${y})">
      <g class="rig-character ${extraClass} ${talking ? 'is-talking' : ''}">
        <ellipse cx="0" cy="34" rx="54" ry="12" fill="#D5EEF8" opacity="0.75" class="anim-pond-ripple"/>
        <ellipse cx="0" cy="12" rx="42" ry="28" fill="#FCE07A" stroke="#DFB94E" stroke-width="2.5"/>
        <circle cx="-24" cy="-16" r="24" fill="#FCE07A" stroke="#DFB94E" stroke-width="2.5"/>
        <circle cx="-30" cy="-20" r="3.8" fill="#4A3B31"/>
        <circle cx="-22" cy="-12" r="6" fill="#F5B29A" opacity="0.55"/>
        <ellipse cx="-48" cy="-14" rx="12" ry="6.5" fill="#ED9358" class="${talking ? 'anim-talk-mouth' : ''}"/>
        ${
          appleOnHead
            ? `<g transform="translate(-24,-54)" class="anim-prop-bob">
                 <circle cx="0" cy="0" r="18" fill="#E35D5B" stroke="#B83E3C" stroke-width="2"/>
                 <ellipse cx="-5" cy="-5" rx="4" ry="7" fill="#F6A2A0" opacity="0.55"/>
                 <path d="M0,-18 Q6,-28 14,-20" stroke="#5A9466" stroke-width="4" fill="none" stroke-linecap="round"/>
               </g>`
            : ''
        }
      </g>
    </g>`;
}

export function renderCartoonStageSVG(episodeId, sceneIndex, isPlaying) {
  const playCls = isPlaying ? 'stage-playing' : 'stage-paused';
  let body = '';

  // ===== EP01: Where Is My Hat? =====
  if (episodeId === 'ep1') {
    body = bgRoom();
    if (sceneIndex === 0) {
      body += rigBearMimi({ x: 370, y: 330, talking: isPlaying, mood: 'puzzled', hatOnHead: true, extraClass: 'anim-walk-search' });
      body += `<text x="450" y="210" font-size="34" class="anim-float-mark">❓</text>`;
    } else if (sceneIndex === 1) {
      body += rigBearMimi({ x: 245, y: 345, talking: isPlaying, mood: 'puzzled', hatOnHead: true, extraClass: 'anim-peek-bend' });
      body += `<text x="160" y="235" font-size="30" class="anim-float-mark">🔍</text>`;
    } else if (sceneIndex === 2) {
      body += rigBearMimi({ x: 545, y: 340, talking: isPlaying, mood: 'puzzled', hatOnHead: true, extraClass: 'anim-wobble-body' });
      body += `<text x="640" y="230" font-size="32" class="anim-float-mark">❓</text>`;
    } else if (sceneIndex === 3) {
      body += rigBearMimi({ x: 290, y: 335, talking: false, mood: 'puzzled', hatOnHead: true, extraClass: 'anim-idle-breathe' });
      body += rigRabbitDuoduo({ x: 525, y: 335, talking: isPlaying, mood: 'giggle', extraClass: 'anim-hop-in' });
      body += `<text x="580" y="210" font-size="30" class="anim-float-mark">🎵</text>`;
    } else if (sceneIndex === 4) {
      body += rigBearMimi({ x: 295, y: 335, talking: false, mood: 'surprised', hatOnHead: true, extraClass: 'anim-jump-surprise' });
      body += rigRabbitDuoduo({ x: 515, y: 335, talking: isPlaying, mood: 'point', extraClass: 'anim-hop-happy' });
      body += `<circle cx="295" cy="245" r="48" fill="none" stroke="#F8D264" stroke-width="5" stroke-dasharray="10 8" class="anim-sparkle-ring"/>`;
    } else {
      body += rigBearMimi({ x: 300, y: 335, talking: isPlaying, mood: 'laugh', hatInHand: true, extraClass: 'anim-hop-happy' });
      body += rigRabbitDuoduo({ x: 515, y: 335, talking: false, mood: 'giggle', extraClass: 'anim-hop-happy' });
      body += `<text x="395" y="185" font-size="36" class="anim-float-mark">✨🎉✨</text>`;
    }
  }

  // ===== EP02: A Big, Big Sneeze! =====
  if (episodeId === 'ep2') {
    body = bgMeadowPond();
    if (sceneIndex === 0) {
      body += rigBearMimi({ x: 215, y: 335, talking: false, mood: 'happy', extraClass: 'anim-idle-breathe' });
      body += rigRabbitDuoduo({ x: 390, y: 335, talking: isPlaying, mood: 'happy', holdingApple: true, extraClass: 'anim-hop-happy' });
    } else if (sceneIndex === 1) {
      body += rigBearMimi({ x: 240, y: 335, talking: isPlaying, mood: 'puzzled', extraClass: 'anim-sniff-lean' });
      body += rigRabbitDuoduo({ x: 425, y: 335, talking: false, mood: 'happy', extraClass: 'anim-idle-breathe' });
      // 蒲公英与痒痒小花
      body += `<g transform="translate(330,395)"><line x1="0" y1="35" x2="0" y2="0" stroke="#6FA085" stroke-width="4"/><circle cx="0" cy="-6" r="14" fill="#FFFDF8" stroke="#E5DEC9" stroke-width="2" class="anim-prop-bob"/></g>`;
      body += `<circle cx="370" cy="410" r="18" fill="#E35D5B"/>`;
    } else if (sceneIndex === 2) {
      // 超级大喷嚏！苹果飞出！
      body += rigBearMimi({ x: 235, y: 335, talking: isPlaying, mood: 'sneeze', extraClass: 'anim-sneeze-blast' });
      body += rigRabbitDuoduo({ x: 425, y: 335, talking: false, mood: 'surprised', extraClass: 'anim-jump-surprise' });
      body += `<g class="anim-wind-gust" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity="0.9">
                 <path d="M295,335 Q360,315 430,330" fill="none"/><path d="M305,355 Q375,345 450,358" fill="none"/>
               </g>`;
      body += `<g class="anim-apple-fly"><circle cx="380" cy="390" r="18" fill="#E35D5B" stroke="#B83E3C" stroke-width="2"/></g>`;
    } else if (sceneIndex === 3) {
      body += rigBearMimi({ x: 220, y: 335, talking: false, mood: 'surprised', extraClass: 'anim-idle-breathe' });
      body += rigRabbitDuoduo({ x: 390, y: 335, talking: isPlaying, mood: 'surprised', extraClass: 'anim-wobble-body' });
      // 苹果落水溅起水花
      body += `<g class="anim-splash">
                 <circle cx="620" cy="415" r="18" fill="#E35D5B"/>
                 <path d="M585,415 Q570,380 595,392 M655,415 Q672,380 645,392 M620,390 L620,362" stroke="#DDF2FC" stroke-width="6" stroke-linecap="round" fill="none"/>
               </g>`;
    } else if (sceneIndex === 4) {
      body += rigBearMimi({ x: 210, y: 335, talking: false, mood: 'happy', extraClass: 'anim-idle-breathe' });
      body += rigRabbitDuoduo({ x: 370, y: 335, talking: false, mood: 'happy', extraClass: 'anim-idle-breathe' });
      body += rigDuckling({ x: 615, y: 410, talking: isPlaying, appleOnHead: true, extraClass: 'anim-duck-swim' });
    } else {
      // 彩虹下一起分享苹果
      body += `<path d="M120,260 A280,220 0 0,1 680,260" fill="none" stroke="#F4B2A6" stroke-width="10" opacity="0.55"/>
               <path d="M132,260 A268,208 0 0,1 668,260" fill="none" stroke="#F8E29B" stroke-width="10" opacity="0.55"/>
               <path d="M144,260 A256,196 0 0,1 656,260" fill="none" stroke="#A6CEE8" stroke-width="10" opacity="0.55"/>`;
      body += rigBearMimi({ x: 220, y: 335, talking: isPlaying, mood: 'laugh', extraClass: 'anim-hop-happy' });
      body += rigRabbitDuoduo({ x: 385, y: 335, talking: false, mood: 'giggle', holdingApple: true, extraClass: 'anim-hop-happy' });
      body += rigDuckling({ x: 565, y: 405, talking: false, appleOnHead: false, extraClass: 'anim-hop-happy' });
    }
  }

  // ===== EP03: Oops! Wrong Shoes! =====
  if (episodeId === 'ep3') {
    body = bgPorchGarden();
    if (sceneIndex === 0) {
      body += rigBearMimi({ x: 280, y: 335, talking: false, mood: 'happy', extraClass: 'anim-hop-happy' });
      body += rigRabbitDuoduo({ x: 495, y: 335, talking: isPlaying, mood: 'happy', extraClass: 'anim-hop-happy' });
      // 门口两双鞋
      body += `<ellipse cx="365" cy="448" rx="22" ry="11" fill="#6D9CC4"/><ellipse cx="412" cy="448" rx="22" ry="11" fill="#6D9CC4"/>`;
      body += `<ellipse cx="372" cy="472" rx="16" ry="9" fill="#F4CA5E"/><ellipse cx="410" cy="472" rx="16" ry="9" fill="#F4CA5E"/>`;
    } else if (sceneIndex === 1) {
      body += rigBearMimi({ x: 330, y: 335, talking: isPlaying, mood: 'puzzled', leftShoe: 'blue', rightShoe: 'yellow', extraClass: 'anim-wobble-walk' });
      body += rigRabbitDuoduo({ x: 535, y: 335, talking: false, mood: 'happy', leftShoe: 'yellow', rightShoe: 'blue', extraClass: 'anim-idle-breathe' });
    } else if (sceneIndex === 2) {
      body += rigBearMimi({ x: 285, y: 335, talking: false, mood: 'puzzled', leftShoe: 'blue', rightShoe: 'yellow', extraClass: 'anim-idle-breathe' });
      body += rigRabbitDuoduo({ x: 500, y: 335, talking: isPlaying, mood: 'surprised', leftShoe: 'yellow', rightShoe: 'blue', extraClass: 'anim-wobble-walk' });
    } else if (sceneIndex === 3) {
      body += rigBearMimi({ x: 295, y: 340, talking: isPlaying, mood: 'laugh', leftShoe: 'blue', rightShoe: 'yellow', extraClass: 'anim-laugh-kick' });
      body += rigRabbitDuoduo({ x: 495, y: 340, talking: false, mood: 'giggle', leftShoe: 'yellow', rightShoe: 'blue', extraClass: 'anim-laugh-kick' });
      body += `<text x="378" y="210" font-size="36" class="anim-float-mark">🤣🤣</text>`;
    } else if (sceneIndex === 4) {
      // 两只鞋在空中划弧线交换！
      body += rigBearMimi({ x: 280, y: 335, talking: false, mood: 'happy', leftShoe: 'blue', rightShoe: null, extraClass: 'anim-hop-happy' });
      body += rigRabbitDuoduo({ x: 515, y: 335, talking: isPlaying, mood: 'happy', leftShoe: 'yellow', rightShoe: null, extraClass: 'anim-hop-happy' });
      body += `<ellipse cx="395" cy="270" rx="22" ry="12" fill="#6D9CC4" stroke="#5A4537" stroke-width="2" class="anim-shoe-swap-left"/>`;
      body += `<ellipse cx="400" cy="315" rx="17" ry="10" fill="#F4CA5E" stroke="#5A4537" stroke-width="2" class="anim-shoe-swap-right"/>`;
    } else {
      body += rigBearMimi({ x: 310, y: 335, talking: isPlaying, mood: 'laugh', leftShoe: 'blue', rightShoe: 'blue', extraClass: 'anim-skip-forward' });
      body += rigRabbitDuoduo({ x: 485, y: 335, talking: false, mood: 'giggle', leftShoe: 'yellow', rightShoe: 'yellow', extraClass: 'anim-skip-forward' });
      body += `<text x="380" y="195" font-size="34" class="anim-float-mark">✨🌈✨</text>`;
    }
  }

  return `
    <svg class="cartoon-stage-svg ${playCls}" viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="暖水彩 2D 卡通动画舞台">
      ${body}
    </svg>
  `;
}
