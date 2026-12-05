// 24 个高频启蒙汉字的「象形贴字」精致小图（64x64 viewBox）
// 设计原则：小巧精致不抢字，图形轮廓与笔画走向高度贴合真实汉字结构

export const CHAR_PICTOGRAPHS = {
  // 日：圆润太阳轮廓 + 中间一道横光，直接呼应「日」字外框与中横
  char_ri: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="10" width="32" height="44" rx="12" fill="#FDE6A8" stroke="#C97B4B" stroke-width="4"/>
    <line x1="20" y1="32" x2="44" y2="32" stroke="#C97B4B" stroke-width="4" stroke-linecap="round"/>
    <circle cx="32" cy="32" r="4.5" fill="#E8945A"/>
  </svg>`,

  // 月：弯弯月牙竖立，内部两道柔和横云纹，直接呼应「月」字撇、横折钩与两短横
  char_yue: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 10 H42 V50 Q42 56 36 54" stroke="#B88435" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="#FDF0BE"/>
    <path d="M22 10 Q22 40 14 54" stroke="#B88435" stroke-width="4" stroke-linecap="round"/>
    <line x1="22" y1="25" x2="40" y2="25" stroke="#D4A34A" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="21" y1="37" x2="40" y2="37" stroke="#D4A34A" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`,

  // 水：中间主水流竖钩 + 左右对称水波撇捺，直接呼应「水」字
  char_shui: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 8 Q35 28 32 54 Q29 56 26 52" stroke="#5B95B8" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M12 26 Q22 24 22 30 Q18 40 10 48" stroke="#7CB2D1" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M52 20 Q44 26 39 31 Q46 39 54 48" stroke="#7CB2D1" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="15" cy="20" r="2.5" fill="#9BC8E0"/><circle cx="49" cy="15" r="2.5" fill="#9BC8E0"/>
  </svg>`,

  // 火：中间跃起人字火焰 + 左右两点火星，直接呼应「火」字
  char_huo: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 10 Q32 34 15 54 M32 28 Q39 42 50 54" stroke="#D96B43" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M32 12 Q42 26 34 40 Q26 30 32 12 Z" fill="#F8C384" opacity="0.75"/>
    <path d="M16 24 Q14 31 18 35" stroke="#E88B5A" stroke-width="4" stroke-linecap="round"/>
    <path d="M49 23 Q46 29 42 32" stroke="#E88B5A" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  // 山：三座山峰（中高两侧低）+ 底部山脚横线，直接呼应「山」字
  char_shan: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 52 L14 28 L32 10 L50 28 L50 52 Z" fill="#D4E8D5"/>
    <line x1="32" y1="10" x2="32" y2="52" stroke="#5A8B64" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M14 28 V52 H50 V28" stroke="#5A8B64" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  // 木：笔直树干 + 横枝 + 左右撇捺树根，直接呼应「木」字
  char_mu: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="18" r="11" fill="#C9E3C2" opacity="0.7"/>
    <line x1="12" y1="26" x2="52" y2="26" stroke="#8C6244" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="32" y1="10" x2="32" y2="56" stroke="#8C6244" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M32 26 Q22 40 12 50 M32 26 Q42 40 52 50" stroke="#8C6244" stroke-width="4.2" stroke-linecap="round"/>
  </svg>`,

  // 人：稳稳迈步的侧身人形（一撇一捺），直接呼应「人」字
  char_ren: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="12" r="5" fill="#E8B094"/>
    <path d="M32 18 Q28 38 14 54" stroke="#7A5A45" stroke-width="5" stroke-linecap="round"/>
    <path d="M29 30 Q39 42 50 54" stroke="#7A5A45" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  // 口：方圆微张的小嘴巴，直接呼应「口」字方框
  char_kou: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="16" width="36" height="32" rx="6" fill="#FBE0DC" stroke="#C96D68" stroke-width="4.5"/>
    <path d="M24 38 Q32 43 40 38" stroke="#D98882" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  // 手：斜撇指尖 + 两横掌纹 + 中间弯钩手腕，直接呼应「手」字
  char_shou: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M44 12 Q32 15 18 17" stroke="#C98A5B" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="16" y1="27" x2="48" y2="27" stroke="#C98A5B" stroke-width="4.2" stroke-linecap="round"/>
    <line x1="10" y1="38" x2="54" y2="38" stroke="#C98A5B" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M32 16 V51 Q32 56 26 53" stroke="#C98A5B" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  // 大：张开双臂（一横）与双腿（撇捺）站立的人，直接呼应「大」字
  char_da: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="12" r="5.5" fill="#E8B094"/>
    <line x1="12" y1="26" x2="52" y2="26" stroke="#7A5A45" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M32 18 Q30 38 14 54 M32 28 Q42 42 52 54" stroke="#7A5A45" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  // 小：中间小竖钩 + 左右两颗小小水滴/嫩点，直接呼应「小」字
  char_xiao: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 12 V50 Q32 55 27 52" stroke="#6FA085" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M19 26 Q15 35 12 42" stroke="#8FBC9F" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M45 26 Q49 35 52 42" stroke="#8FBC9F" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  // 天：大字头顶一横高高的蓝天，直接呼应「天」字
  char_tian: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="14" y1="15" x2="50" y2="15" stroke="#5E94BC" stroke-width="5" stroke-linecap="round"/>
    <line x1="12" y1="29" x2="52" y2="29" stroke="#7A5A45" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M32 16 Q30 40 14 54 M32 30 Q42 42 52 54" stroke="#7A5A45" stroke-width="4.2" stroke-linecap="round"/>
  </svg>`,

  // 云：上方两横平云层 + 下方卷曲云尾（撇折点），直接呼应「云」字
  char_yun: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="18" y1="15" x2="46" y2="15" stroke="#6E9EC2" stroke-width="4.5" stroke-linecap="round"/>
    <line x1="10" y1="28" x2="54" y2="28" stroke="#6E9EC2" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M30 28 L18 48 Q32 48 48 46" stroke="#6E9EC2" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M44 38 L52 50" stroke="#6E9EC2" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  // 雨：顶部一横云层 + 窗框雨幕 + 中竖与四点雨滴，直接呼应「雨」字
  char_yu: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="12" y1="13" x2="52" y2="13" stroke="#5B95B8" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M12 24 H52 V52 Q52 55 47 53 M12 24 V52" stroke="#5B95B8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="32" y1="13" x2="32" y2="52" stroke="#5B95B8" stroke-width="4" stroke-linecap="round"/>
    <circle cx="21" cy="33" r="3" fill="#8BC0DF"/><circle cx="21" cy="44" r="3" fill="#8BC0DF"/>
    <circle cx="43" cy="33" r="3" fill="#8BC0DF"/><circle cx="43" cy="44" r="3" fill="#8BC0DF"/>
  </svg>`,

  // 花：上方草字头嫩叶 + 下方绽放花瓣，直接呼应「花」字上下结构
  char_hua: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="12" y1="16" x2="52" y2="16" stroke="#6FA085" stroke-width="4" stroke-linecap="round"/>
    <line x1="22" y1="9" x2="22" y2="23" stroke="#6FA085" stroke-width="4" stroke-linecap="round"/>
    <line x1="42" y1="9" x2="42" y2="23" stroke="#6FA085" stroke-width="4" stroke-linecap="round"/>
    <path d="M24 28 L14 40 M20 35 V54" stroke="#D17988" stroke-width="4" stroke-linecap="round"/>
    <path d="M36 28 V48 Q36 53 46 53 H52 M48 33 L36 42" stroke="#D17988" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  // 草：上方草字头 + 中间日字太阳 + 底部十字草茎，直接呼应「草」字
  char_cao: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="12" y1="14" x2="52" y2="14" stroke="#5A9466" stroke-width="4" stroke-linecap="round"/>
    <line x1="23" y1="8" x2="23" y2="20" stroke="#5A9466" stroke-width="4" stroke-linecap="round"/>
    <line x1="41" y1="8" x2="41" y2="20" stroke="#5A9466" stroke-width="4" stroke-linecap="round"/>
    <rect x="20" y="24" width="24" height="16" rx="4" fill="#FDF0BE" stroke="#C98D4B" stroke-width="3.2"/>
    <line x1="20" y1="32" x2="44" y2="32" stroke="#C98D4B" stroke-width="2.5"/>
    <line x1="12" y1="47" x2="52" y2="47" stroke="#5A9466" stroke-width="4" stroke-linecap="round"/>
    <line x1="32" y1="40" x2="32" y2="57" stroke="#5A9466" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  // 鸟：小鸟冠羽撇 + 鸟头鸟身横折钩 + 圆眼睛一点 + 底部一横树枝，直接呼应「鸟」字
  char_niao: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 8 L24 15" stroke="#C98B42" stroke-width="4" stroke-linecap="round"/>
    <path d="M20 16 H42 V32 H20 V16 Z" fill="#FCE7A2" stroke="#C98B42" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="30" cy="24" r="3" fill="#5A4230"/>
    <path d="M20 32 V40 H48 Q48 53 41 53" stroke="#C98B42" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="12" y1="48" x2="42" y2="48" stroke="#8C6244" stroke-width="4" stroke-linecap="round"/>
  </svg>`,

  // 鱼：尖尖鱼头 + 田字形鱼鳞身 + 底部一横鱼尾，直接呼应「鱼」字
  char_fish: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M28 9 L19 20 H41 L34 12 Z" fill="#D5EAF5" stroke="#5B95B8" stroke-width="3.6" stroke-linejoin="round"/>
    <rect x="18" y="21" width="28" height="22" rx="4" fill="#E3F2FA" stroke="#5B95B8" stroke-width="3.8"/>
    <line x1="32" y1="21" x2="32" y2="43" stroke="#5B95B8" stroke-width="3"/>
    <line x1="18" y1="32" x2="46" y2="32" stroke="#5B95B8" stroke-width="3"/>
    <line x1="12" y1="52" x2="52" y2="52" stroke="#5B95B8" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`,

  // 猫：左侧弓背小猫身（犭）+ 右侧尖耳圆脸（苗），贴合「猫」字左右结构
  char_mao: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 14 Q14 26 12 36 M13 18 Q24 34 18 53 M20 32 L11 44" stroke="#C98A54" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M30 18 H54 M36 11 V23 M48 11 V23" stroke="#C98A54" stroke-width="3.6" stroke-linecap="round"/>
    <rect x="31" y="29" width="22" height="22" rx="5" fill="#FDE8CE" stroke="#C98A54" stroke-width="3.8"/>
    <line x1="42" y1="29" x2="42" y2="51" stroke="#E0A978" stroke-width="2.5"/>
    <line x1="31" y1="40" x2="53" y2="40" stroke="#E0A978" stroke-width="2.5"/>
  </svg>`,

  // 狗：左侧奔跑小狗身（犭）+ 右侧卷耳小狗头（句），贴合「狗」字左右结构
  char_gou: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 14 Q14 26 12 36 M13 18 Q24 34 18 53 M20 32 L11 44" stroke="#A6744E" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M36 12 L29 24 M34 20 H53 V46 Q53 53 47 52" stroke="#A6744E" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="32" y="30" width="13" height="14" rx="3" fill="#F7E4D0" stroke="#A6744E" stroke-width="3.2"/>
  </svg>`,

  // 爸：上方交叉宽肩父字 + 下方温暖微笑巴字轮廓，贴合「爸」字上下结构
  char_ba: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 11 L15 20 M40 11 L49 20 M22 19 L42 32 M42 19 L22 32" stroke="#5F82A6" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M20 36 H44 V45 H20 V52 Q20 55 32 55 H48" stroke="#5F82A6" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="32" y1="36" x2="32" y2="45" stroke="#5F82A6" stroke-width="3.5"/>
  </svg>`,

  // 妈：左侧温柔女字身姿 + 右侧亲切马字轮廓，贴合「妈」字左右结构
  char_ma: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 12 L14 36 L25 46 M26 23 Q23 40 12 52 M10 29 H29" stroke="#C47380" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M35 16 H50 L48 33 H34 L36 22 M34 33 H52 Q52 50 46 52 M33 43 H48" stroke="#C47380" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  // 爱：上方爪字呵护 + 中间宝盖遮风 + 下方温暖托举（友），贴合「爱」字结构
  char_ai: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M44 10 Q32 13 18 14" stroke="#D16B78" stroke-width="3.8" stroke-linecap="round"/>
    <circle cx="21" cy="20" r="2.2" fill="#D16B78"/><circle cx="32" cy="20" r="2.2" fill="#D16B78"/><circle cx="43" cy="19" r="2.2" fill="#D16B78"/>
    <path d="M13 30 V26 H51 V30" stroke="#D16B78" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="16" y1="36" x2="48" y2="36" stroke="#D16B78" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M30 30 Q24 44 14 54 M25 42 H43 Q34 50 20 55 M27 42 Q38 50 50 55" stroke="#D16B78" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  // 家：上方温暖尖顶宝盖头（宀）+ 下方小家轮廓（豕），贴合「家」字上下结构
  char_jia: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M32 9 V14 M13 24 V17 H51 V24" stroke="#C9804D" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16 17 L32 9 L48 17" fill="#FDEBD0" opacity="0.65"/>
    <line x1="20" y1="27" x2="44" y2="27" stroke="#C9804D" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M32 27 L18 36 M30 31 Q37 44 31 54 M32 35 L16 46 M34 40 L18 52 M46 33 L36 40 M35 40 L50 53" stroke="#C9804D" stroke-width="3.4" stroke-linecap="round"/>
  </svg>`
};
