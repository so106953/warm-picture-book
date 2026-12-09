// 轻家长角（长按 2 秒防误触解锁）+ 护眼定时提醒 + 语速/夜间暖光控制 + 统一 A4 PDF 打印中心

import { BOOKS } from './data/books.js?v=23';
import {
  PICTURE_CARDS,
  CHARACTER_CARDS,
  ALPHABET_CARDS,
  PINYIN_GROUPS,
  ENGLISH_DATA,
  POETRY_LIST
} from './data/learning.js?v=23';
import { CHAR_PICTOGRAPHS } from './data/pictographs.js?v=23';
import { audioEngine } from './audio.js?v=23';

export function initParentCorner({ onToast, onGoHome }) {
  const lockBtn = document.getElementById('btn-parent-lock');
  const progressCircle = lockBtn.querySelector('.lock-ring-progress');
  const modal = document.getElementById('parent-modal');
  const modalBody = document.getElementById('parent-modal-body');
  const closeBtn = document.getElementById('btn-close-parent');
  const timerBadge = document.getElementById('timer-badge');
  const restModal = document.getElementById('rest-modal');
  const restContinueBtn = document.getElementById('btn-rest-continue');
  const restHomeBtn = document.getElementById('btn-rest-home');
  const printRoot = document.getElementById('print-root');

  let nightMode = localStorage.getItem('wpb_night') === '1';
  if (nightMode) document.body.classList.add('night-mode');

  // 护眼定时器状态
  let timerSecondsLeft = 0;
  let timerInterval = null;
  let selectedMinutes = 0;

  function startEyeTimer(minutes) {
    if (timerInterval) clearInterval(timerInterval);
    selectedMinutes = minutes;
    if (minutes <= 0) {
      timerSecondsLeft = 0;
      timerBadge.classList.add('hidden');
      return;
    }
    timerSecondsLeft = minutes * 60;
    timerBadge.classList.remove('hidden');
    updateTimerText();
    timerInterval = setInterval(() => {
      timerSecondsLeft--;
      updateTimerText();
      if (timerSecondsLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerBadge.classList.add('hidden');
        audioEngine.stopAll();
        audioEngine.playEffect('lullaby');
        restModal.classList.remove('hidden');
      }
    }, 1000);
  }

  function updateTimerText() {
    const m = String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0');
    const s = String(timerSecondsLeft % 60).padStart(2, '0');
    timerBadge.textContent = `⏱️ ${m}:${s}`;
  }

  restContinueBtn.addEventListener('click', () => {
    restModal.classList.add('hidden');
    startEyeTimer(5);
    onToast('已续时 5 分钟，请注意保持阅读距离哦 💛');
  });

  restHomeBtn.addEventListener('click', () => {
    restModal.classList.add('hidden');
    onGoHome();
  });

  // ===== 长按 2 秒解锁家长角（防 0-6 岁宝宝误触） =====
  let holdRAF = null;
  let holdStart = 0;
  const HOLD_MS = 1600;
  const CIRCUMFERENCE = 94.2;

  function resetHold() {
    if (holdRAF) cancelAnimationFrame(holdRAF);
    holdRAF = null;
    lockBtn.classList.remove('holding');
    progressCircle.style.strokeDashoffset = String(CIRCUMFERENCE);
  }

  function startHold(e) {
    e.preventDefault();
    resetHold();
    holdStart = performance.now();
    lockBtn.classList.add('holding');
    const tick = (now) => {
      const ratio = Math.min(1, (now - holdStart) / HOLD_MS);
      progressCircle.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
      if (ratio >= 1) {
        resetHold();
        openParentModal();
      } else {
        holdRAF = requestAnimationFrame(tick);
      }
    };
    holdRAF = requestAnimationFrame(tick);
  }

  lockBtn.addEventListener('pointerdown', startHold);
  lockBtn.addEventListener('pointerup', () => {
    if (holdRAF) {
      resetHold();
      onToast('请按住「家长角」约 2 秒解锁（防宝宝误触）🛡️');
    }
  });
  lockBtn.addEventListener('pointerleave', resetHold);
  lockBtn.addEventListener('pointercancel', resetHold);

  closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });

  // ===== A4 高清打印 HTML 生成器 =====
  function triggerPrint(html) {
    modal.classList.add('hidden');
    printRoot.innerHTML = html;
    onToast('已生成 A4 横版高清排版，请在打印窗口选择「存储为 PDF」或直接打印 🖨️');
    setTimeout(() => window.print(), 280);
  }

  function printBookA4(book) {
    const coverHtml = `
      <div class="print-page print-cover">
        <img src="${book.cover}" alt="${book.title}" />
        <h1>${book.title}</h1>
        <p>${book.subtitle} · 适读年龄：${book.ageLabel}</p>
        <p style="font-size:11pt;color:#9A8879;">暖暖水彩启蒙乐园 · 亲子共读打印版</p>
      </div>
    `;

    const pagesHtml = book.pages
      .map(
        (p) => `
      <div class="print-page">
        <div class="print-story-page">
          <img src="${p.image}" alt="${book.title} 第 ${p.pageNumber} 页" />
          <div class="print-story-text">
            ${p.sentences.map((s) => `<p>${s}</p>`).join('')}
          </div>
        </div>
        <div class="print-page-footer">
          <span>《${book.title}》 · ${book.ageLabel}</span>
          <span>第 ${p.pageNumber} / ${book.pages.length} 页</span>
        </div>
      </div>
    `
      )
      .join('');

    const backHtml = `
      <div class="print-page print-backcover">
        <div>
          <h2>💛 家长共读小贴士 · 《${book.title}》</h2>
          <ul>${book.parentTips.map((t) => `<li>${t}</li>`).join('')}</ul>
          <h2>🌱 读完可以这样和宝宝聊一聊</h2>
          <ul>${book.discussionQuestions.map((q) => `<li>${q}</li>`).join('')}</ul>
        </div>
        <div class="print-page-footer">
          <span>暖暖水彩启蒙乐园 · A4 横版家用直出</span>
          <span>封底 · 亲子共读指南</span>
        </div>
      </div>
    `;

    triggerPrint(coverHtml + pagesHtml + backHtml);
  }

  function printFlashcardsA4(title, items) {
    const chunks = [];
    for (let i = 0; i < items.length; i += 4) {
      chunks.push(items.slice(i, i + 4));
    }
    const html = chunks
      .map(
        (group, pageIdx) => `
      <div class="print-page">
        <div class="print-flash-grid">
          ${group
            .map(
              (c) => `
            <div class="print-flash-card">
              ${c.image ? `<img class="print-flash-photo" src="${c.image}" alt="${c.main}" />` : ''}
              ${c.pinyin ? `<div class="print-flash-pinyin">${c.pinyin}</div>` : ''}
              ${!c.image && !c.svg && c.emoji ? `<div class="print-flash-emoji">${c.emoji}</div>` : ''}
              <div style="display:flex;align-items:center;justify-content:center;gap:4mm;">
                <div class="print-flash-main">${c.main}</div>
                ${c.svg ? `<div class="print-pictograph">${c.svg}</div>` : ''}
              </div>
              ${c.sub ? `<div class="print-flash-sub">${c.sub}</div>` : ''}
            </div>
          `
            )
            .join('')}
        </div>
        <div class="print-page-footer">
          <span>${title} · 可沿虚线裁剪制作亲子闪卡</span>
          <span>第 ${pageIdx + 1} / ${chunks.length} 页</span>
        </div>
      </div>
    `
      )
      .join('');
    triggerPrint(html);
  }

  function printPoemsA4() {
    const html = POETRY_LIST.map(
      (poem, idx) => `
      <div class="print-page">
        <div class="print-poem-page">
          <img src="${poem.image}" alt="${poem.title}" />
          <div class="print-poem-body">
            <h2>${poem.title}</h2>
            <p style="margin:0 0 5mm;color:#7D6B5D;font-size:12pt;">[${poem.dynasty}] ${poem.author}</p>
            ${poem.lines
              .map(
                (l) => `
              <div class="print-poem-line">
                <div class="py">${l.pinyin}</div>
                <div class="tx">${l.text}</div>
              </div>
            `
              )
              .join('')}
            <p style="margin-top:6mm;font-size:11pt;color:#6B5A4D;text-align:left;line-height:1.6;">
              <strong>讲给宝宝听：</strong>${poem.story}
            </p>
          </div>
        </div>
        <div class="print-page-footer">
          <span>暖暖水彩启蒙乐园 · 启蒙古诗挂图</span>
          <span>第 ${idx + 1} / ${POETRY_LIST.length} 首</span>
        </div>
      </div>
    `
    ).join('');
    triggerPrint(html);
  }

  // ===== 渲染家长角弹窗 =====
  function openParentModal() {
    const rate = audioEngine.getRate();
    modalBody.innerHTML = `
      <div class="parent-section">
        <h3>👀 护眼与温柔朗读设置</h3>
        <div class="parent-row">
          <div>
            <strong>夜间护眼暖光模式</strong>
            <div style="font-size:12.5px;color:var(--ink-secondary);">睡前阅读柔和降蓝光，不刺眼</div>
          </div>
          <button id="pm-night-btn" class="pill-toggle ${nightMode ? 'active' : ''}">
            ${nightMode ? '🌙 已开启' : '☀️ 已关闭'}
          </button>
        </div>

        <div class="parent-row">
          <div>
            <strong>护眼定时休息提醒</strong>
            <div style="font-size:12.5px;color:var(--ink-secondary);">到点温柔响起摇篮曲提醒休息</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${[0, 10, 15, 20]
              .map(
                (m) => `
              <button class="pill-toggle ${selectedMinutes === m ? 'active' : ''}" data-timer="${m}">
                ${m === 0 ? '不限时' : `${m} 分钟`}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="parent-row">
          <div>
            <strong>统一温柔朗读语速</strong>
            <div style="font-size:12.5px;color:var(--ink-secondary);">全站固定单一温柔音色，可微调快慢</div>
          </div>
          <div style="display:flex;gap:6px;">
            ${[
              { v: 0.85, label: '0.85x 舒缓' },
              { v: 1.0, label: '1.0x 标准' },
              { v: 1.15, label: '1.15x 轻快' }
            ]
              .map(
                (item) => `
              <button class="pill-toggle ${Math.abs(rate - item.v) < 0.05 ? 'active' : ''}" data-rate="${item.v}">
                ${item.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <div class="parent-section">
        <h3>🖨️ A4 横版高清打印 / 导出 PDF 中心</h3>
        <p style="margin:0 0 12px;font-size:13px;color:var(--ink-secondary);">
          点击任意项目即可唤起浏览器打印，选择「存储为 PDF」或直接连接家用打印机单面直出。
        </p>

        <div style="font-size:13px;font-weight:800;color:var(--accent-warm);margin-bottom:8px;">📖 3 本精品绘本（含封面、内页与家长共读贴士）</div>
        <div class="print-grid" style="margin-bottom:14px;">
          ${BOOKS.map(
            (b) => `
            <button class="print-item-btn" data-print-book="${b.id}">
              📖 《${b.title}》
              <small>${b.ageLabel} · 共 ${b.pages.length + 2} 页 A4</small>
            </button>
          `
          ).join('')}
        </div>

        <div style="font-size:13px;font-weight:800;color:var(--accent-sage);margin-bottom:8px;">✨ 六大启蒙模块（A4 4宫格闪卡 / 古诗挂图）</div>
        <div class="print-grid">
          <button class="print-item-btn" data-print-mod="pictures">🐾 认图闪卡<small>24 张水彩认知卡</small></button>
          <button class="print-item-btn" data-print-mod="characters">字 认字闪卡<small>24 个高频启蒙汉字</small></button>
          <button class="print-item-btn" data-print-mod="alphabet">Aa 字母闪卡<small>A–Z 26 个英文字母</small></button>
          <button class="print-item-btn" data-print-mod="pinyin">ā á 拼音闪卡<small>声母与韵母全套</small></button>
          <button class="print-item-btn" data-print-mod="english">Hi 简单英语卡<small>日常句与高频词卡</small></button>
          <button class="print-item-btn" data-print-mod="poetry">📜 古诗词挂图<small>6 首水彩唐诗 A4 挂图</small></button>
        </div>
      </div>
    `;

    // 绑定弹窗事件
    modalBody.querySelector('#pm-night-btn').addEventListener('click', () => {
      nightMode = !nightMode;
      document.body.classList.toggle('night-mode', nightMode);
      localStorage.setItem('wpb_night', nightMode ? '1' : '0');
      openParentModal();
    });

    modalBody.querySelectorAll('[data-timer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = Number(btn.dataset.timer);
        startEyeTimer(m);
        onToast(m === 0 ? '已关闭护眼定时' : `已开启 ${m} 分钟护眼定时提醒 ⏱️`);
        openParentModal();
      });
    });

    modalBody.querySelectorAll('[data-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine.setRate(Number(btn.dataset.rate));
        onToast(`朗读语速已设为 ${btn.textContent.trim()}`);
        openParentModal();
      });
    });

    modalBody.querySelectorAll('[data-print-book]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const book = BOOKS.find((b) => b.id === btn.dataset.printBook);
        if (book) printBookA4(book);
      });
    });

    modalBody.querySelectorAll('[data-print-mod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.dataset.printMod;
        if (m === 'pictures') {
          printFlashcardsA4('认图启蒙闪卡', PICTURE_CARDS.map((c) => ({ image: c.image, emoji: c.emoji, pinyin: c.pinyin, main: c.name, sub: c.category })));
        } else if (m === 'characters') {
          printFlashcardsA4('认字启蒙闪卡', CHARACTER_CARDS.map((c) => ({ image: c.image, pinyin: c.pinyin, main: c.char, sub: `${c.words}（${c.hint}）` })));
        } else if (m === 'alphabet') {
          printFlashcardsA4('A–Z 字母启蒙闪卡', ALPHABET_CARDS.map((c) => ({ image: c.image, emoji: c.emoji, main: `${c.upper} ${c.lower}`, sub: `${c.word} · ${c.zh}` })));
        } else if (m === 'pinyin') {
          const allPy = [...PINYIN_GROUPS.finals_single.items, ...PINYIN_GROUPS.initials.items, ...PINYIN_GROUPS.finals_compound.items];
          printFlashcardsA4('拼音启蒙闪卡', allPy.map((c) => ({ image: c.image, emoji: c.emoji, main: c.symbol, sub: c.tones ? `${c.tones.join(' ')} · ${c.example}` : c.example })));
        } else if (m === 'english') {
          const allEn = [
            ...ENGLISH_DATA.phrases.map((p) => ({ emoji: p.emoji, main: p.en, sub: p.zh })),
            ...ENGLISH_DATA.words.map((w) => ({ emoji: w.emoji, main: w.en, sub: w.zh }))
          ];
          printFlashcardsA4('简单英语启蒙闪卡', allEn);
        } else if (m === 'poetry') {
          printPoemsA4();
        }
      });
    });

    modal.classList.remove('hidden');
  }

  return { openParentModal };
}
