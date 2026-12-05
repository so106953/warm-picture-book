#!/usr/bin/env python3
"""
为剩余绘本分页与 6 首古诗词生成统一暖色调水彩滤镜矢量插画（4:3 横版）
严格复用同一主角特征：
- 小熊米米：奶油色圆脸小熊 + 浅天蓝星月睡衣 + 奶油黄月亮枕头
- 小兔朵朵：白色垂耳小兔 + 天蓝色邮递员帽 + 燕麦色针织开衫 + 焦糖色斜挎邮包
"""
from pathlib import Path

ROOT = Path("/Volumes/wenjian/AI/Gemini/warm-picture-book/assets/images")

DEFS_COMMON = """
  <defs>
    <filter id="wc" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="12" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <radialGradient id="paperWash" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#FFFDF8"/>
      <stop offset="100%" stop-color="#F5ECDC"/>
    </radialGradient>
    <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6B7FA3"/>
      <stop offset="55%" stop-color="#8FA4C4"/>
      <stop offset="100%" stop-color="#D7C8B8"/>
    </linearGradient>
    <linearGradient id="warmRoom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F8E9D2"/>
      <stop offset="65%" stop-color="#F1DCC0"/>
      <stop offset="100%" stop-color="#E2C49F"/>
    </linearGradient>
    <linearGradient id="morningSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#C8E1EE"/>
      <stop offset="60%" stop-color="#EAF2E9"/>
      <stop offset="100%" stop-color="#FBF3E2"/>
    </linearGradient>
    <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E8B89A"/>
      <stop offset="50%" stop-color="#F6D7B2"/>
      <stop offset="100%" stop-color="#FBF0D9"/>
    </linearGradient>
  </defs>
"""

def wrap_svg(body: str) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
{DEFS_COMMON}
  <rect width="800" height="600" fill="url(#paperWash)"/>
{body}
  <!-- 柔和奶油水彩画框晕边 -->
  <rect x="8" y="8" width="784" height="584" rx="18" fill="none" stroke="#F8F0E3" stroke-width="16" opacity="0.65"/>
</svg>"""


def draw_bear_mimi(cx=400, cy=360, scale=1.0, sleeping=False, holding_pillow=False):
    eyes = (
        '<path d="M-24,-6 Q-16,2 -8,-6" stroke="#5A4537" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
        '<path d="M8,-6 Q16,2 24,-6" stroke="#5A4537" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
        if sleeping else
        '<circle cx="-16" cy="-8" r="4.5" fill="#4A372B"/><circle cx="16" cy="-8" r="4.5" fill="#4A372B"/>'
    )
    pillow = (
        '<path d="M25,18 C65,12 85,55 62,88 C42,102 12,92 18,74 C36,72 44,45 25,18 Z" '
        'fill="#F8DF8C" stroke="#E5C467" stroke-width="2" filter="url(#wc)"/>'
        if holding_pillow else ""
    )
    return f"""
    <g transform="translate({cx},{cy}) scale({scale})">
      <!-- 身体：浅天蓝星月睡衣 -->
      <ellipse cx="0" cy="68" rx="58" ry="66" fill="#B5D3E7" filter="url(#wc)"/>
      <circle cx="-22" cy="48" r="4" fill="#F8E29B"/><circle cx="24" cy="64" r="3.5" fill="#F8E29B"/>
      <path d="M-4,82 A8,8 0 1,1 6,92 A6,6 0 1,0 -4,82 Z" fill="#F8E29B"/>
      <path d="M-45,45 Q-72,62 -56,92" stroke="#B5D3E7" stroke-width="24" stroke-linecap="round" fill="none"/>
      <path d="M45,45 Q72,62 56,92" stroke="#B5D3E7" stroke-width="24" stroke-linecap="round" fill="none"/>
      <circle cx="-58" cy="95" r="14" fill="#F2DEC6"/><circle cx="58" cy="95" r="14" fill="#F2DEC6"/>
      <!-- 腿 -->
      <ellipse cx="-24" cy="134" rx="18" ry="14" fill="#F2DEC6"/>
      <ellipse cx="24" cy="134" rx="18" ry="14" fill="#F2DEC6"/>
      <!-- 耳朵 -->
      <circle cx="-42" cy="-42" r="20" fill="#EBD3B7" filter="url(#wc)"/>
      <circle cx="-42" cy="-42" r="10" fill="#F6DFC9"/>
      <circle cx="42" cy="-42" r="20" fill="#EBD3B7" filter="url(#wc)"/>
      <circle cx="42" cy="-42" r="10" fill="#F6DFC9"/>
      <!-- 圆润奶油熊头 -->
      <ellipse cx="0" cy="-6" rx="56" ry="50" fill="#F4E2CC" filter="url(#wc)"/>
      <ellipse cx="0" cy="10" rx="22" ry="16" fill="#FCF3E6"/>
      <ellipse cx="0" cy="4" rx="7" ry="5" fill="#7D5E49"/>
      <path d="M-7,12 Q0,19 7,12" stroke="#7D5E49" stroke-width="2.6" fill="none" stroke-linecap="round"/>
      <circle cx="-30" cy="6" r="10" fill="#F4B6A8" opacity="0.48"/>
      <circle cx="30" cy="6" r="10" fill="#F4B6A8" opacity="0.48"/>
      {eyes}
      {pillow}
    </g>"""


def draw_rabbit_duoduo(cx=340, cy=360, scale=1.0, holding_envelope=True):
    env = (
        """<g transform="translate(52,32) rotate(-10)">
          <rect x="-24" y="-16" width="48" height="32" rx="4" fill="#FFFDF8" stroke="#D5C5B0" stroke-width="2"/>
          <path d="M-24,-16 L0,2 L24,-16" fill="none" stroke="#D5C5B0" stroke-width="1.8"/>
          <circle cx="0" cy="4" r="6" fill="#CFE4F2"/><circle cx="-6" cy="6" r="4" fill="#CFE4F2"/><circle cx="6" cy="6" r="4" fill="#CFE4F2"/>
        </g>"""
        if holding_envelope else ""
    )
    return f"""
    <g transform="translate({cx},{cy}) scale({scale})">
      <!-- 垂耳小兔耳朵 -->
      <ellipse cx="-32" cy="-26" rx="14" ry="44" transform="rotate(24 -32 -26)" fill="#FCF9F2" stroke="#E5DACB" stroke-width="1.5" filter="url(#wc)"/>
      <ellipse cx="-31" cy="-22" rx="6" ry="30" transform="rotate(24 -31 -22)" fill="#F7D3CE" opacity="0.65"/>
      <ellipse cx="32" cy="-26" rx="14" ry="44" transform="rotate(-24 32 -26)" fill="#FCF9F2" stroke="#E5DACB" stroke-width="1.5" filter="url(#wc)"/>
      <ellipse cx="31" cy="-22" rx="6" ry="30" transform="rotate(-24 31 -22)" fill="#F7D3CE" opacity="0.65"/>
      <!-- 燕麦色针织开衫身体 -->
      <path d="M-42,30 Q0,18 42,30 L50,118 Q0,128 -50,118 Z" fill="#E8DCC8" filter="url(#wc)"/>
      <line x1="0" y1="30" x2="0" y2="122" stroke="#CBB99F" stroke-width="2"/>
      <circle cx="-7" cy="54" r="3.5" fill="#9E7652"/><circle cx="-7" cy="76" r="3.5" fill="#9E7652"/>
      <!-- 焦糖色邮递员斜挎包 -->
      <line x1="-26" y1="32" x2="34" y2="86" stroke="#B57B4C" stroke-width="7" stroke-linecap="round"/>
      <rect x="16" y="70" width="44" height="34" rx="8" fill="#C48653" stroke="#9B6439" stroke-width="2"/>
      <path d="M16,74 Q38,92 60,74" fill="#B37544"/>
      <!-- 脚 -->
      <ellipse cx="-20" cy="128" rx="15" ry="10" fill="#FCF9F2"/>
      <ellipse cx="20" cy="128" rx="15" ry="10" fill="#FCF9F2"/>
      <!-- 圆脸兔头 -->
      <ellipse cx="0" cy="-6" rx="44" ry="40" fill="#FFFDF8" stroke="#EAE0D2" stroke-width="1.5" filter="url(#wc)"/>
      <circle cx="-15" cy="-8" r="4" fill="#4A3B31"/><circle cx="15" cy="-8" r="4" fill="#4A3B31"/>
      <polygon points="-4,1 4,1 0,6" fill="#E8A2A2"/>
      <path d="M-7,10 Q0,16 7,10" stroke="#7D6456" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <circle cx="-26" cy="4" r="9" fill="#F5B8B8" opacity="0.45"/>
      <circle cx="26" cy="4" r="9" fill="#F5B8B8" opacity="0.45"/>
      <!-- 天蓝色邮递员帽子 -->
      <path d="M-36,-32 Q0,-64 36,-32 Z" fill="#7FAFD0" filter="url(#wc)"/>
      <ellipse cx="8" cy="-31" rx="34" ry="8" fill="#6B9BBE"/>
      <circle cx="0" cy="-42" r="5" fill="#F8E29B"/>
      {env}
    </g>"""


SCENES = {
    # Book 1 Page 6
    "book1/page6.svg": f"""
      <rect width="800" height="600" fill="url(#nightSky)"/>
      <circle cx="400" cy="240" r="140" fill="#FDF2C8" opacity="0.18" filter="url(#softGlow)"/>
      <path d="M435,140 A105,105 0 1,0 485,310 A82,82 0 1,1 435,140 Z" fill="#F9E08B" filter="url(#wc)"/>
      <!-- 微笑月亮表情 -->
      <path d="M358,232 Q366,240 374,232" stroke="#9D7D3B" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="352" cy="245" r="7" fill="#F3B7A2" opacity="0.5"/>
      <!-- 星星与软云 -->
      <g fill="#FCE8A6" filter="url(#softGlow)">
        <circle cx="190" cy="150" r="7"/><circle cx="620" cy="170" r="9"/><circle cx="660" cy="280" r="6"/>
        <circle cx="145" cy="290" r="5"/><circle cx="560" cy="115" r="5"/><circle cx="270" cy="110" r="6"/>
      </g>
      <g fill="#EBF1F6" opacity="0.72" filter="url(#wc)">
        <ellipse cx="210" cy="445" rx="120" ry="42"/><ellipse cx="290" cy="430" rx="85" ry="38"/>
        <ellipse cx="600" cy="465" rx="130" ry="45"/><ellipse cx="520" cy="445" rx="90" ry="36"/>
      </g>
    """,

    # Book 2 remaining pages (2, 3, 4, 7, 8)
    "book2/page2.svg": f"""
      <rect width="800" height="600" fill="url(#warmRoom)"/>
      <rect x="0" y="420" width="800" height="180" fill="#DFC09B" filter="url(#wc)"/>
      <ellipse cx="400" cy="475" rx="230" ry="52" fill="#F5E7D2" stroke="#DEC5A3" stroke-width="3" filter="url(#wc)"/>
      <!-- 木头玩具篮与小积木 -->
      <rect x="570" y="365" width="120" height="85" rx="16" fill="#C9986A" filter="url(#wc)"/>
      <rect x="610" y="435" width="34" height="34" rx="6" fill="#A9C6D9"/>
      <rect x="652" y="442" width="32" height="32" rx="6" fill="#E8B094"/>
      <polygon points="560,468 580,434 600,468" fill="#B8D4B8"/>
      <!-- 书架 -->
      <rect x="75" y="160" width="150" height="250" rx="12" fill="#D4B087" opacity="0.7" filter="url(#wc)"/>
      <rect x="95" y="210" width="22" height="62" rx="4" fill="#9BB8D0"/>
      <rect x="122" y="202" width="24" height="70" rx="4" fill="#E5A98C"/>
      <rect x="150" y="216" width="20" height="56" rx="4" fill="#A6C7A8"/>
      {draw_bear_mimi(385, 345, 1.05, sleeping=False, holding_pillow=False)}
    """,

    "book2/page3.svg": f"""
      <rect width="800" height="600" fill="url(#warmRoom)"/>
      <rect x="0" y="430" width="800" height="170" fill="#D8B68E" filter="url(#wc)"/>
      <!-- 木桌与暖黄台灯 -->
      <rect x="470" y="310" width="240" height="165" rx="12" fill="#C99B6E" filter="url(#wc)"/>
      <circle cx="585" cy="215" r="105" fill="#FDE69A" opacity="0.42" filter="url(#softGlow)"/>
      <rect x="575" y="245" width="20" height="65" rx="6" fill="#B2845A"/>
      <ellipse cx="585" cy="310" rx="38" ry="12" fill="#A3754C"/>
      <path d="M525,250 L548,180 L622,180 L645,250 Z" fill="#FBF0C9" stroke="#E3C882" stroke-width="2" filter="url(#wc)"/>
      <!-- 微笑小台灯眼睛 -->
      <path d="M565,215 Q572,222 579,215" stroke="#8C6D3F" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M592,215 Q599,222 606,215" stroke="#8C6D3F" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      {draw_bear_mimi(290, 350, 1.05, sleeping=False, holding_pillow=False)}
    """,

    "book2/page4.svg": f"""
      <rect width="800" height="600" fill="url(#warmRoom)"/>
      <!-- 窗外暮色 -->
      <rect x="460" y="80" width="230" height="220" rx="16" fill="#9CB2CE" stroke="#E8D7BE" stroke-width="12"/>
      <circle cx="635" cy="145" r="18" fill="#FCE69D" opacity="0.9"/>
      <rect x="0" y="430" width="800" height="170" fill="#D8B68E" filter="url(#wc)"/>
      <!-- 温暖小木马 -->
      <g transform="translate(540,390)">
        <path d="M-85,55 Q0,92 85,55" stroke="#B68255" stroke-width="14" fill="none" stroke-linecap="round"/>
        <rect x="-46" y="-5" width="92" height="44" rx="18" fill="#D49E6E" filter="url(#wc)"/>
        <path d="M-38,34 L-48,65 M38,34 L48,65" stroke="#B68255" stroke-width="14" stroke-linecap="round"/>
        <path d="M-32,-4 L-52,-48 L-16,-40 L-10,-4 Z" fill="#D49E6E"/>
        <ellipse cx="-48" cy="-48" rx="22" ry="15" transform="rotate(-15 -48 -48)" fill="#D49E6E"/>
        <path d="M-54,-50 Q-48,-45 -42,-50" stroke="#5A4230" stroke-width="2.5" fill="none"/>
      </g>
      {draw_bear_mimi(280, 355, 1.02, sleeping=False, holding_pillow=False)}
    """,

    "book2/page7.svg": f"""
      <rect width="800" height="600" fill="#E8D8C3"/>
      <!-- 温暖木床与奶油被子 -->
      <rect x="110" y="220" width="580" height="280" rx="26" fill="#C99B6E" filter="url(#wc)"/>
      <rect x="135" y="245" width="530" height="245" rx="20" fill="#FAF2E3"/>
      <!-- 奶油黄大月亮枕头 -->
      <path d="M235,280 C340,255 430,310 385,375 C325,405 215,375 235,280 Z" fill="#F8DF8C" stroke="#E5C467" stroke-width="3" filter="url(#wc)"/>
      {draw_bear_mimi(350, 345, 0.92, sleeping=True, holding_pillow=False)}
      <!-- 怀里熟睡的小橘猫 -->
      <g transform="translate(455,372)">
        <ellipse cx="0" cy="14" rx="34" ry="22" fill="#F2B880" filter="url(#wc)"/>
        <circle cx="-18" cy="2" r="20" fill="#F2B880"/>
        <polygon points="-32,-10 -24,-26 -14,-12" fill="#F2B880"/>
        <polygon points="-12,-12 -4,-26 2,-10" fill="#F2B880"/>
        <path d="M-24,2 Q-18,7 -12,2" stroke="#6B4C35" stroke-width="2" fill="none"/>
      </g>
      <!-- 奶油色小棉被盖在身上 -->
      <path d="M135,380 Q400,335 665,385 L665,495 L135,495 Z" fill="#FFF8EA" stroke="#E7D8BE" stroke-width="3" filter="url(#wc)"/>
    """,

    "book2/page8.svg": f"""
      <rect width="800" height="600" fill="#7D8FA9"/>
      <!-- 星光夜景窗 -->
      <rect x="90" y="65" width="230" height="210" rx="16" fill="#4E6182" stroke="#DFC9AE" stroke-width="10"/>
      <path d="M250,105 A32,32 0 1,0 268,160 A25,25 0 1,1 250,105 Z" fill="#FCE596"/>
      <g fill="#FCE8A6">
        <circle cx="135" cy="115" r="4"/><circle cx="185" cy="145" r="3"/><circle cx="155" cy="195" r="3.5"/>
        <circle cx="275" cy="210" r="3"/><circle cx="210" cy="95" r="3"/>
      </g>
      <!-- 温暖卧室床与熟睡米米 -->
      <rect x="190" y="295" width="520" height="240" rx="26" fill="#B88B62" filter="url(#wc)"/>
      <rect x="212" y="315" width="476" height="210" rx="20" fill="#F5EBD8"/>
      <path d="M275,330 C375,310 445,355 410,410 C350,435 260,410 275,330 Z" fill="#F8DF8C" filter="url(#wc)"/>
      {draw_bear_mimi(395, 390, 0.85, sleeping=True, holding_pillow=False)}
      <path d="M212,425 Q450,382 688,425 L688,530 L212,530 Z" fill="#FFF7E8" stroke="#E2D2B8" stroke-width="3" filter="url(#wc)"/>
      <circle cx="450" cy="390" r="190" fill="#FFE6A8" opacity="0.14" filter="url(#softGlow)"/>
    """,

    # Book 3 Cover & Pages 1-8
    "book3/cover.svg": f"""
      <rect width="800" height="600" fill="url(#morningSky)"/>
      <circle cx="655" cy="120" r="56" fill="#FCE8A6" filter="url(#softGlow)"/>
      <g fill="#FFFDF8" opacity="0.9" filter="url(#wc)">
        <ellipse cx="220" cy="135" rx="85" ry="34"/><ellipse cx="270" cy="120" rx="58" ry="30"/>
        <ellipse cx="535" cy="195" rx="75" ry="30"/><ellipse cx="580" cy="182" rx="52" ry="26"/>
      </g>
      <path d="M0,410 Q240,330 480,395 T800,375 L800,600 L0,600 Z" fill="#B8D4B2" filter="url(#wc)"/>
      <path d="M0,475 Q320,420 620,470 T800,455 L800,600 L0,600 Z" fill="#9FC29A" filter="url(#wc)"/>
      {draw_rabbit_duoduo(390, 355, 1.15, holding_envelope=True)}
    """,

    "book3/page1.svg": f"""
      <rect width="800" height="600" fill="url(#morningSky)"/>
      <circle cx="670" cy="110" r="62" fill="#FDE69C" filter="url(#softGlow)"/>
      <path d="M0,420 Q280,350 560,410 T800,390 L800,600 L0,600 Z" fill="#B5D3AE" filter="url(#wc)"/>
      <!-- 小屋与邮筒 -->
      <rect x="85" y="280" width="130" height="125" rx="10" fill="#F6E6CF" filter="url(#wc)"/>
      <polygon points="68,285 150,210 232,285" fill="#D99B78"/>
      <rect x="240" y="345" width="38" height="65" rx="8" fill="#7EAED0"/>
      {draw_rabbit_duoduo(445, 360, 1.08, holding_envelope=True)}
    """,

    "book3/page2.svg": f"""
      <rect width="800" height="600" fill="#FBF5E8"/>
      <circle cx="410" cy="290" r="220" fill="#E8F2F8" opacity="0.65" filter="url(#softGlow)"/>
      {draw_rabbit_duoduo(310, 365, 1.15, holding_envelope=False)}
      <!-- 放大特写：画着微笑白云的信封 -->
      <g transform="translate(530,285) rotate(-6)">
        <rect x="-110" y="-75" width="220" height="150" rx="14" fill="#FFFDF8" stroke="#D5C4AD" stroke-width="4" filter="url(#wc)"/>
        <path d="M-110,-75 L0,10 L110,-75" fill="none" stroke="#D5C4AD" stroke-width="3"/>
        <g transform="translate(0,22)">
          <ellipse cx="0" cy="0" rx="38" ry="22" fill="#CFE5F4"/>
          <circle cx="-22" cy="-8" r="16" fill="#CFE5F4"/><circle cx="18" cy="-10" r="18" fill="#CFE5F4"/>
          <circle cx="-10" cy="-2" r="2.5" fill="#5A6F82"/><circle cx="10" cy="-2" r="2.5" fill="#5A6F82"/>
          <path d="M-6,6 Q0,11 6,6" stroke="#5A6F82" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    """,

    "book3/page3.svg": f"""
      <rect width="800" height="600" fill="url(#morningSky)"/>
      <path d="M0,380 Q260,315 520,385 T800,360 L800,600 L0,600 Z" fill="#BBD6B4" filter="url(#wc)"/>
      <path d="M0,455 Q340,405 640,460 T800,445 L800,600 L0,600 Z" fill="#A1C59B" filter="url(#wc)"/>
      {draw_rabbit_duoduo(265, 365, 1.0, holding_envelope=True)}
      <!-- 温柔小鹿 -->
      <g transform="translate(565,380)">
        <ellipse cx="0" cy="45" rx="56" ry="34" fill="#DCA778" filter="url(#wc)"/>
        <circle cx="-14" cy="36" r="5" fill="#F8E7D2"/><circle cx="8" cy="42" r="4.5" fill="#F8E7D2"/><circle cx="24" cy="34" r="4" fill="#F8E7D2"/>
        <path d="M-34,70 L-38,120 M-14,72 L-16,120 M16,72 L18,120 M36,70 L40,120" stroke="#C58E60" stroke-width="11" stroke-linecap="round"/>
        <path d="M-40,26 L-55,-38" stroke="#DCA778" stroke-width="26" stroke-linecap="round"/>
        <ellipse cx="-62" cy="-48" rx="28" ry="22" fill="#DCA778"/>
        <ellipse cx="-46" cy="-72" rx="8" ry="18" transform="rotate(20 -46 -72)" fill="#DCA778"/>
        <circle cx="-68" cy="-50" r="3.5" fill="#4A3B31"/>
        <path d="M-76,-40 Q-70,-35 -64,-40" stroke="#5A4230" stroke-width="2" fill="none"/>
      </g>
    """,

    "book3/page4.svg": f"""
      <rect width="800" height="600" fill="url(#morningSky)"/>
      <path d="M0,335 Q240,305 520,340 T800,320 L800,600 L0,600 Z" fill="#B5D3AE" filter="url(#wc)"/>
      <!-- 叮咚小溪与云朵倒影 -->
      <path d="M0,430 Q260,390 520,445 T800,425 L800,600 L0,600 Z" fill="#9BC8E0" filter="url(#wc)"/>
      <ellipse cx="520" cy="515" rx="75" ry="22" fill="#EAF5FA" opacity="0.7"/>
      <!-- 小鱼与泡泡 -->
      <g transform="translate(555,495)">
        <ellipse cx="0" cy="0" rx="28" ry="16" fill="#F29E74"/>
        <polygon points="24,0 44,-14 44,14" fill="#F29E74"/>
        <circle cx="-12" cy="-3" r="3" fill="#4A3B31"/>
        <circle cx="-36" cy="-22" r="7" fill="none" stroke="#FFFDF8" stroke-width="2.5"/>
        <circle cx="-46" cy="-42" r="5" fill="none" stroke="#FFFDF8" stroke-width="2"/>
      </g>
      {draw_rabbit_duoduo(265, 330, 1.0, holding_envelope=True)}
    """,

    "book3/page5.svg": f"""
      <rect width="800" height="600" fill="url(#sunsetSky)"/>
      <path d="M0,415 Q400,320 800,425 L800,600 L0,600 Z" fill="#C9D4A6" filter="url(#wc)"/>
      <!-- 口渴垂叶的小树 -->
      <g transform="translate(565,365)">
        <path d="M0,95 Q-4,20 0,-55" stroke="#9B7553" stroke-width="20" stroke-linecap="round"/>
        <path d="M0,-10 Q-55,10 -78,36" stroke="#9B7553" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M0,-25 Q55,-5 76,24" stroke="#9B7553" stroke-width="10" fill="none" stroke-linecap="round"/>
        <ellipse cx="-78" cy="44" rx="26" ry="14" transform="rotate(28 -78 44)" fill="#B5C491" filter="url(#wc)"/>
        <ellipse cx="78" cy="34" rx="26" ry="14" transform="rotate(-25 78 34)" fill="#B5C491" filter="url(#wc)"/>
        <ellipse cx="0" cy="-65" rx="45" ry="26" fill="#BCCB97" filter="url(#wc)"/>
      </g>
      {draw_rabbit_duoduo(275, 365, 1.02, holding_envelope=True)}
    """,

    "book3/page6.svg": f"""
      <rect width="800" height="600" fill="url(#morningSky)"/>
      <path d="M0,420 Q400,330 800,425 L800,600 L0,600 Z" fill="#B2D1A8" filter="url(#wc)"/>
      <!-- 魔法小白云下起温柔太阳雨 -->
      <g transform="translate(555,160)">
        <ellipse cx="0" cy="0" rx="95" ry="42" fill="#FFFDF8" filter="url(#wc)"/>
        <circle cx="-42" cy="-16" r="34" fill="#FFFDF8"/><circle cx="34" cy="-18" r="38" fill="#FFFDF8"/>
        <circle cx="-18" cy="-4" r="3.5" fill="#5A6F82"/><circle cx="18" cy="-4" r="3.5" fill="#5A6F82"/>
        <path d="M-10,10 Q0,18 10,10" stroke="#5A6F82" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <g stroke="#8BC2DF" stroke-width="4" stroke-linecap="round" opacity="0.85">
          <line x1="-45" y1="55" x2="-52" y2="85"/><line x1="-15" y1="62" x2="-22" y2="96"/>
          <line x1="15" y1="58" x2="8" y2="92"/><line x1="45" y1="65" x2="38" y2="95"/>
          <line x1="-30" y1="108" x2="-37" y2="138"/><line x1="25" y1="108" x2="18" y2="138"/>
        </g>
      </g>
      <!-- 喝水精神起来的小树 -->
      <g transform="translate(565,375)">
        <path d="M0,85 L0,-50" stroke="#9B7553" stroke-width="20" stroke-linecap="round"/>
        <circle cx="0" cy="-65" r="56" fill="#9BC48E" filter="url(#wc)"/>
        <circle cx="-42" cy="-35" r="38" fill="#A9CF9C" filter="url(#wc)"/>
        <circle cx="44" cy="-32" r="40" fill="#A9CF9C" filter="url(#wc)"/>
      </g>
      {draw_rabbit_duoduo(265, 368, 1.02, holding_envelope=True)}
    """,

    "book3/page7.svg": f"""
      <rect width="800" height="600" fill="url(#morningSky)"/>
      <!-- 七色彩虹桥 -->
      <g fill="none" stroke-width="14" opacity="0.65" filter="url(#wc)">
        <path d="M90,390 A310,270 0 0,1 710,390" stroke="#F4B2A6"/>
        <path d="M106,390 A294,254 0 0,1 694,390" stroke="#F8D29B"/>
        <path d="M122,390 A278,238 0 0,1 678,390" stroke="#F8EB9B"/>
        <path d="M138,390 A262,222 0 0,1 662,390" stroke="#B7DFB4"/>
        <path d="M154,390 A246,206 0 0,1 646,390" stroke="#A6CEE8"/>
        <path d="M170,390 A230,190 0 0,1 630,390" stroke="#CABBE6"/>
      </g>
      <path d="M0,425 Q400,340 800,425 L800,600 L0,600 Z" fill="#A8CC9E" filter="url(#wc)"/>
      <!-- 开满粉色小花的大树 -->
      <g transform="translate(555,365)">
        <path d="M0,95 L0,-55" stroke="#96704E" stroke-width="22" stroke-linecap="round"/>
        <circle cx="0" cy="-75" r="68" fill="#9AC58E" filter="url(#wc)"/>
        <circle cx="-50" cy="-38" r="48" fill="#A8CF9C" filter="url(#wc)"/>
        <circle cx="52" cy="-35" r="50" fill="#A8CF9C" filter="url(#wc)"/>
        <g fill="#F8C8D0">
          <circle cx="-35" cy="-82" r="11"/><circle cx="24" cy="-94" r="12"/><circle cx="54" cy="-42" r="11"/>
          <circle cx="-55" cy="-32" r="10"/><circle cx="6" cy="-45" r="12"/><circle cx="-10" cy="-115" r="10"/>
        </g>
      </g>
      {draw_rabbit_duoduo(275, 370, 1.0, holding_envelope=False)}
    """,

    "book3/page8.svg": f"""
      <rect width="800" height="600" fill="url(#sunsetSky)"/>
      <g fill="#FFFDF8" opacity="0.88" filter="url(#wc)">
        <ellipse cx="210" cy="140" rx="85" ry="34"/><ellipse cx="600" cy="175" rx="95" ry="36"/>
      </g>
      <path d="M0,400 Q260,340 540,395 T800,375 L800,600 L0,600 Z" fill="#B5D0A6" filter="url(#wc)"/>
      <path d="M260,600 Q410,490 520,415 Q575,390 615,390 L660,392 Q595,435 450,600 Z" fill="#F2E2C4" filter="url(#wc)"/>
      {draw_rabbit_duoduo(395, 365, 1.05, holding_envelope=False)}
    """,

    # 6 首古诗词暖色调水彩意境图
    "poems/poem_yong_e.svg": """
      <rect width="800" height="600" fill="url(#morningSky)"/>
      <path d="M0,335 Q400,315 800,340 L800,600 L0,600 Z" fill="#A8D1C4" filter="url(#wc)"/>
      <!-- 垂柳 -->
      <path d="M40,0 Q70,130 55,240 M85,0 Q115,150 95,270 M130,0 Q150,110 140,210" stroke="#7FA87C" stroke-width="5" fill="none"/>
      <!-- 优雅大白鹅 -->
      <g transform="translate(415,390)">
        <ellipse cx="0" cy="48" rx="115" ry="22" fill="#D5ECE5" opacity="0.7"/>
        <ellipse cx="-25" cy="52" rx="20" ry="9" fill="#E6866A"/>
        <ellipse cx="20" cy="54" rx="20" ry="9" fill="#E6866A"/>
        <ellipse cx="0" cy="15" rx="82" ry="44" fill="#FFFDF8" stroke="#E2D9CB" stroke-width="2" filter="url(#wc)"/>
        <path d="M56,2 C78,-30 62,-95 92,-112" stroke="#FFFDF8" stroke-width="24" fill="none" stroke-linecap="round"/>
        <circle cx="96" cy="-112" r="20" fill="#FFFDF8"/>
        <polygon points="112,-116 136,-108 112,-102" fill="#E8946B"/>
        <circle cx="100" cy="-115" r="3.5" fill="#4A3B31"/>
      </g>
    """,

    "poems/poem_jing_ye_si.svg": """
      <rect width="800" height="600" fill="#5D6F8F"/>
      <!-- 窗框与明月 -->
      <rect x="230" y="60" width="340" height="250" rx="16" fill="#3D4E6D" stroke="#D5BC9B" stroke-width="14"/>
      <line x1="400" y1="60" x2="400" y2="310" stroke="#D5BC9B" stroke-width="6"/>
      <line x1="230" y1="185" x2="570" y2="185" stroke="#D5BC9B" stroke-width="6"/>
      <circle cx="485" cy="135" r="44" fill="#FBF0C4" filter="url(#softGlow)"/>
      <!-- 洒在地板上的月光如霜 -->
      <polygon points="230,310 570,310 680,600 120,600" fill="#F7EED4" opacity="0.32" filter="url(#wc)"/>
      <rect x="0" y="340" width="800" height="260" fill="#8C735B" opacity="0.35"/>
    """,

    "poems/poem_chun_xiao.svg": """
      <rect width="800" height="600" fill="url(#sunsetSky)"/>
      <!-- 桃花枝 -->
      <path d="M0,180 Q240,150 470,220 Q600,255 740,210" stroke="#8C674B" stroke-width="14" fill="none" stroke-linecap="round"/>
      <g fill="#F8C2CA" filter="url(#wc)">
        <circle cx="150" cy="165" r="22"/><circle cx="245" cy="175" r="18"/><circle cx="385" cy="195" r="24"/>
        <circle cx="520" cy="225" r="20"/><circle cx="640" cy="215" r="22"/>
      </g>
      <!-- 两只枝头啼鸣小鸟 -->
      <g transform="translate(320,162)">
        <ellipse cx="0" cy="0" rx="28" ry="20" fill="#F4D37C"/><circle cx="22" cy="-12" r="14" fill="#F4D37C"/>
        <polygon points="34,-14 44,-10 34,-6" fill="#E08C5C"/><circle cx="25" cy="-14" r="2.8" fill="#4A3B31"/>
      </g>
      <g transform="translate(565,196)">
        <ellipse cx="0" cy="0" rx="26" ry="18" fill="#9BC6DC"/><circle cx="-20" cy="-10" r="13" fill="#9BC6DC"/>
        <polygon points="-32,-12 -42,-8 -32,-4" fill="#E08C5C"/><circle cx="-23" cy="-12" r="2.8" fill="#4A3B31"/>
      </g>
      <!-- 飘落花瓣 -->
      <g fill="#F6B8C2" opacity="0.85">
        <ellipse cx="210" cy="360" rx="10" ry="6" transform="rotate(25 210 360)"/>
        <ellipse cx="460" cy="410" rx="11" ry="6" transform="rotate(-20 460 410)"/>
        <ellipse cx="620" cy="370" rx="9" ry="5" transform="rotate(35 620 370)"/>
      </g>
    """,

    "poems/poem_min_nong.svg": """
      <rect width="800" height="600" fill="url(#sunsetSky)"/>
      <circle cx="400" cy="120" r="56" fill="#FBE08B" filter="url(#softGlow)"/>
      <path d="M0,330 Q260,295 520,335 T800,320 L800,600 L0,600 Z" fill="#C9D89C" filter="url(#wc)"/>
      <path d="M0,415 Q300,385 600,420 T800,410 L800,600 L0,600 Z" fill="#DFC87B" filter="url(#wc)"/>
      <!-- 戴草帽辛勤耕作的温暖剪影 -->
      <g transform="translate(405,365)">
        <ellipse cx="0" cy="-42" rx="52" ry="15" fill="#E5C078" stroke="#C59B52" stroke-width="2"/>
        <path d="M-24,-44 Q0,-72 24,-44 Z" fill="#E5C078"/>
        <circle cx="0" cy="-22" r="18" fill="#F1D3B6"/>
        <path d="M-26,0 Q0,-8 26,0 L34,76 L-34,76 Z" fill="#8FB3C9" filter="url(#wc)"/>
      </g>
    """,

    "poems/poem_hua.svg": """
      <rect width="800" height="600" fill="#F8F2E4"/>
      <path d="M40,420 Q190,155 340,380 Q470,180 620,390 Q700,260 760,420 Z" fill="#A9C5B5" opacity="0.82" filter="url(#wc)"/>
      <path d="M350,355 Q375,445 360,550 L425,550 Q410,445 390,355 Z" fill="#B5D7E8" opacity="0.78" filter="url(#wc)"/>
      <!-- 近处春花与不怕人的小鸟 -->
      <path d="M60,520 Q180,450 280,435" stroke="#8C674B" stroke-width="10" fill="none" stroke-linecap="round"/>
      <circle cx="150" cy="462" r="18" fill="#F7C1C8"/><circle cx="205" cy="442" r="16" fill="#F7C1C8"/>
      <g transform="translate(248,415)">
        <ellipse cx="0" cy="0" rx="22" ry="15" fill="#F3CF7A"/><circle cx="16" cy="-9" r="11" fill="#F3CF7A"/>
        <circle cx="19" cy="-11" r="2.5" fill="#4A3B31"/>
      </g>
    """,

    "poems/poem_deng_guan_que_lou.svg": """
      <rect width="800" height="600" fill="url(#sunsetSky)"/>
      <circle cx="285" cy="245" r="58" fill="#F7B385" filter="url(#softGlow)"/>
      <path d="M0,370 Q180,220 380,350 Q560,240 800,365 L800,600 L0,600 Z" fill="#C4AE9A" filter="url(#wc)"/>
      <!-- 奔流黄河 -->
      <path d="M120,385 Q380,420 520,490 T800,565 L800,600 L350,600 Q260,475 80,415 Z" fill="#E8C688" opacity="0.85" filter="url(#wc)"/>
      <!-- 古雅飞檐木楼 -->
      <g transform="translate(615,345)">
        <rect x="-55" y="0" width="110" height="125" fill="#C99872"/>
        <path d="M-85,8 Q0,-35 85,8 Z" fill="#9D6B53"/>
        <path d="M-70,-34 Q0,-70 70,-34 Z" fill="#9D6B53"/>
        <rect x="-42" y="-34" width="84" height="36" fill="#EBD7BD"/>
      </g>
    """
}

for rel_path, body in SCENES.items():
    out = ROOT / rel_path
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(wrap_svg(body), encoding="utf-8")

print(f"Generated {len(SCENES)} cohesive watercolor SVG illustrations.")
