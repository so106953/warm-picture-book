// 绘本阅读器：
// - 家长伴读 / 自动听读双模式切换
// - 逐句柔和文字高亮
// - 每页 1–2 个温和点击彩蛋（播放轻柔音效 + 浮动温暖气泡）
// - 支持点击左右翻页、键盘左右方向键翻页、页码圆点直达

import { audioEngine } from './audio.js?v=21';

export function renderBookReader(container, book, { onBack, onToast }) {
  let pageIndex = 0;
  let mode = 'auto'; // 'auto' 自动听读 | 'parent' 家长伴读
  let isPlaying = false;
  let speakingLine = -1;

  function stopAndReset() {
    audioEngine.stopAll();
    isPlaying = false;
    speakingLine = -1;
  }

  function playCurrentPage() {
    const page = book.pages[pageIndex];
    if (!page) return;
    isPlaying = true;
    speakingLine = 0;
    updateReadingHighlight();

    audioEngine.playFile(page.audio, {
      fallbackText: page.sentences.join(''),
      onProgress: (ratio) => {
        const idx = Math.min(page.sentences.length - 1, Math.floor(ratio * page.sentences.length));
        if (idx !== speakingLine) {
          speakingLine = idx;
          updateReadingHighlight();
        }
      },
      onEnd: () => {
        isPlaying = false;
        speakingLine = -1;
        updateReadingHighlight();
      }
    });
  }

  function updateReadingHighlight() {
    const playBtn = container.querySelector('#btn-reader-play');
    if (playBtn) {
      playBtn.textContent = isPlaying ? '⏸ 暂停朗读' : '🔊 温柔朗读本页';
    }
    container.querySelectorAll('.story-sentence').forEach((el, idx) => {
      el.classList.toggle('speaking', idx === speakingLine);
    });
  }

  function goToPage(nextIdx) {
    if (nextIdx < 0 || nextIdx >= book.pages.length) return;
    stopAndReset();
    pageIndex = nextIdx;
    render();
    if (mode === 'auto') {
      setTimeout(() => playCurrentPage(), 220);
    }
  }

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') goToPage(pageIndex + 1);
    if (e.key === 'ArrowLeft') goToPage(pageIndex - 1);
  }
  window.addEventListener('keydown', onKeyDown);

  function cleanup() {
    stopAndReset();
    window.removeEventListener('keydown', onKeyDown);
  }

  function render() {
    const page = book.pages[pageIndex];
    const isLastPage = pageIndex === book.pages.length - 1;

    container.innerHTML = `
      <div class="reader-shell">
        <div class="view-topbar">
          <button class="back-btn" id="btn-reader-back">← 返回书架</button>
          <div style="font-weight:800;font-size:17px;color:var(--ink-primary);">
            📖 ${book.title} <span style="font-size:13px;color:var(--ink-muted);font-weight:600;">· ${book.ageLabel}</span>
          </div>
          <div class="reader-mode-group">
            <button class="pill-toggle ${mode === 'auto' ? 'active' : ''}" data-mode="auto">🎧 自动听读</button>
            <button class="pill-toggle ${mode === 'parent' ? 'active' : ''}" data-mode="parent">👩‍👧 家长伴读</button>
          </div>
        </div>

        <article class="book-stage">
          <div class="stage-illustration-wrap" id="stage-art" title="轻点插画重听本页故事">
            <img src="${page.image}" alt="${book.title} 第 ${page.pageNumber} 页" />
          </div>

          <div class="stage-text-panel">
            <div class="page-badge">
              <span>第 ${page.pageNumber} / ${book.pages.length} 页</span>
              <span>·</span>
              <span>${book.theme}</span>
            </div>

            <div class="story-sentences">
              ${page.sentences
                .map(
                  (s, i) => `
                <div class="story-sentence ${i === speakingLine ? 'speaking' : ''}" data-line="${i}">
                  ${s}
                </div>
              `
                )
                .join('')}
            </div>

            <div class="reader-audio-controls">
              <button class="btn-primary" id="btn-reader-play">
                ${isPlaying ? '⏸ 暂停朗读' : '🔊 温柔朗读本页'}
              </button>
              <button class="btn-soft" id="btn-reader-replay">🔁 再听一遍</button>
            </div>

            ${
              isLastPage
                ? `
              <div class="book-ending-box">
                <h4>🌱 读完啦 · 亲子小互动</h4>
                <ul>
                  ${book.discussionQuestions.map((q) => `<li>${q}</li>`).join('')}
                </ul>
              </div>
            `
                : ''
            }
          </div>
        </article>

        <div class="reader-nav-bar">
          <button class="btn-soft" id="btn-prev-page" ${pageIndex === 0 ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>
            ← 上一页
          </button>

          <div class="page-dots">
            ${book.pages
              .map(
                (_, i) => `
              <button class="page-dot ${i === pageIndex ? 'active' : ''}" data-goto="${i}" aria-label="第 ${i + 1} 页"></button>
            `
              )
              .join('')}
          </div>

          <button class="btn-primary" id="btn-next-page">
            ${isLastPage ? '🌙 读完回书架' : '下一页 →'}
          </button>
        </div>
      </div>
    `;

    // 绑定事件
    container.querySelector('#btn-reader-back').addEventListener('click', () => {
      cleanup();
      onBack();
    });

    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        if (mode === 'parent') {
          stopAndReset();
          onToast('已切换到「家长伴读」模式，由爸妈温柔讲给宝宝听 💛');
        } else {
          onToast('已切换到「自动听读」模式，翻页自动温柔朗读 🎧');
        }
        render();
      });
    });

    container.querySelector('#btn-reader-play').addEventListener('click', () => {
      if (isPlaying) {
        stopAndReset();
        updateReadingHighlight();
      } else {
        playCurrentPage();
      }
    });

    container.querySelector('#btn-reader-replay').addEventListener('click', () => {
      playCurrentPage();
    });

    container.querySelectorAll('.story-sentence').forEach((el) => {
      el.addEventListener('click', () => playCurrentPage());
    });

    container.querySelector('#btn-prev-page').addEventListener('click', () => goToPage(pageIndex - 1));
    container.querySelector('#btn-next-page').addEventListener('click', () => {
      if (isLastPage) {
        audioEngine.playEffect('lullaby');
        onToast('真棒，读完一整本绘本啦 🌟');
        cleanup();
        onBack();
      } else {
        goToPage(pageIndex + 1);
      }
    });

    container.querySelectorAll('[data-goto]').forEach((dot) => {
      dot.addEventListener('click', () => goToPage(Number(dot.dataset.goto)));
    });

    // 轻点纯净插画即可重听本页朗读
    const artWrap = container.querySelector('#stage-art');
    artWrap.style.cursor = 'pointer';
    artWrap.addEventListener('click', () => playCurrentPage());
  }

  render();
  if (mode === 'auto') {
    setTimeout(() => playCurrentPage(), 280);
  }

  return cleanup;
}
