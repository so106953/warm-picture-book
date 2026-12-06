// 主应用入口：分龄双馆首页（绘本馆 + 六大启蒙点读馆）、路由切换与 PWA 离线注册

import { BOOKS } from './data/books.js?v=18';
import { LEARNING_MODULES } from './data/learning.js?v=18';
import { VIDEO_EPISODES } from './data/videos.js?v=18';
import { renderBookReader } from './reader.js?v=18';
import { renderLearningModule } from './learning.js?v=18';
import { renderVideoTheater } from './video.js?v=18';
import { initParentCorner } from './parent.js?v=18';
import { audioEngine } from './audio.js?v=18';

const mainEl = document.getElementById('app-main');
const ageFilterBar = document.getElementById('age-filter-bar');
const homeLogoBtn = document.getElementById('btn-home-logo');
const toastContainer = document.getElementById('toast-container');

let selectedAge = 'all'; // 'all' | '0-2' | '2-4' | '4-6'
let currentCleanup = null;
let parentCornerApi = null;
let weeklyRelease = {
  latestDate: '',
  latestIssue: '',
  currentWeek: '',
  headline: '',
  newBookIds: [],
  newModuleIds: [],
  latestItems: [],
  history: []
};
let archiveExpanded = false;

async function loadWeeklyRelease() {
  try {
    const res = await fetch(`./content/releases.json?t=${Date.now()}`);
    if (res.ok) {
      weeklyRelease = await res.json();
      if (!currentCleanup) openHome();
    }
  } catch {
    // 离线回退不影响主流程
  }
}

function showToast(msg) {
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  toastContainer.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function clearCurrentView() {
  if (currentCleanup) {
    currentCleanup();
    currentCleanup = null;
  }
  audioEngine.stopAll();
}

function openHome() {
  clearCurrentView();
  ageFilterBar.classList.remove('hidden');

  const ageSubtitleMap = {
    all: '暖色调水彩护眼设计 · 统一温柔单一音色 · 绘本与六大点读启蒙全部支持 A4 打印',
    '0-2': '0–2 岁推荐：拟声感官绘本 + 认图认知卡，温柔慢读保护小眼睛',
    '2-4': '2–4 岁主打推荐：《小熊的晚安枕头》睡前仪式 + 认字 + 简单英语 + 认图',
    '4-6': '4–6 岁全能推荐：《云朵邮递员》奇幻故事 + 字母 + 拼音四声调 + 古诗词'
  };

  mainEl.innerHTML = `
    <section class="hero-banner">
      <div>
        <h1>🌙 暖暖水彩启蒙乐园</h1>
        <p>${ageSubtitleMap[selectedAge]}</p>
        ${
          weeklyRelease.headline
            ? `
          <div class="weekly-update-card">
            <div class="weekly-update-top">
              <span class="weekly-date-pill">📅 最新更新：${weeklyRelease.latestDate || weeklyRelease.updatedAt || ''} · ${weeklyRelease.latestIssue || weeklyRelease.currentWeek}</span>
              <button id="btn-toggle-archive" class="weekly-archive-btn">
                📚 ${archiveExpanded ? '收起往期归档' : `查看往期归档（共 ${(weeklyRelease.history || []).length} 期 · 永不覆盖）`}
              </button>
            </div>
            <div class="weekly-headline">${weeklyRelease.headline}</div>
            ${
              (weeklyRelease.latestItems || []).length
                ? `
              <div class="weekly-items-row">
                ${weeklyRelease.latestItems
                  .map(
                    (it) => `
                  <button class="weekly-item-tag" data-jump-type="${it.type}" data-jump-id="${it.id}">${it.label}</button>
                `
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>
        `
            : ''
        }
        <div class="hero-badges">
          <span class="hero-chip">🎨 统一暖水彩人物画风</span>
          <span class="hero-chip">🎙️ 全站固定温柔单音色</span>
          <span class="hero-chip">🌸 点一下温和留白跟读</span>
          <button id="btn-hero-print" class="hero-chip hero-chip-btn">🖨️ 打开 A4 打印中心 →</button>
        </div>
      </div>
    </section>

    ${
      archiveExpanded && (weeklyRelease.history || []).length
        ? `
      <section class="archive-panel" aria-label="往期内容归档">
        <div class="section-heading" style="margin-top:4px;">
          <h2>📚 往期更新归档（按日期归类 · 永久保留）</h2>
          <span class="section-hint">所有往期绘本与启蒙内容均完整保留，点击任意条目可直接重温</span>
        </div>
        <div class="archive-timeline">
          ${weeklyRelease.history
            .map(
              (entry, idx) => `
            <article class="archive-issue-card">
              <div class="archive-issue-head">
                <span class="archive-issue-badge">${idx === 0 ? '🆕 最新' : '📁 往期'} · ${entry.issue || entry.week}</span>
                <span class="archive-issue-date">📅 ${entry.date}</span>
              </div>
              <h3 class="archive-issue-title">${entry.headline || entry.notes}</h3>
              ${entry.notes && entry.headline ? `<p class="archive-issue-notes">${entry.notes}</p>` : ''}
              ${
                (entry.items || []).length
                  ? `
                <div class="weekly-items-row">
                  ${entry.items
                    .map(
                      (it) => `
                    <button class="weekly-item-tag" data-jump-type="${it.type}" data-jump-id="${it.id}">${it.label}</button>
                  `
                    )
                    .join('')}
                </div>
              `
                  : ''
              }
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    `
        : ''
    }

    <section aria-labelledby="heading-books">
      <div class="section-heading">
        <h2 id="heading-books">📖 绘本馆</h2>
        <span class="section-hint">点击封面进入温柔翻页与彩蛋共读</span>
      </div>
      <div class="books-grid">
        ${BOOKS.map((book) => {
          const isMatch = selectedAge === 'all' || book.ageGroup === selectedAge;
          const isNew = weeklyRelease.newBookIds?.includes(book.id);
          return `
            <article class="book-card ${isMatch ? '' : 'dimmed'}" data-open-book="${book.id}">
              <div class="book-cover-wrap">
                <img src="${book.cover}" alt="${book.title}" />
                <span class="book-age-tag">${book.ageLabel}</span>
                ${
                  book.featured
                    ? '<span class="book-featured-tag">✨ 主打精修</span>'
                    : isNew
                      ? '<span class="book-new-tag">🆕 本周上新</span>'
                      : ''
                }
              </div>
              <div class="book-card-body">
                <h3>《${book.title}》</h3>
                <div class="book-card-theme">${book.theme}</div>
                <p class="book-card-desc">${book.description}</p>
                <div class="book-card-footer">
                  <span>共 ${book.pages.length} 页${book.addedDate ? ` · 📅 ${book.addedDate}` : ''}</span>
                  <span>开始阅读 →</span>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>

    <section aria-labelledby="heading-videos">
      <div class="section-heading">
        <h2 id="heading-videos">🎬 英语小动画剧场（搞笑情景微动画）</h2>
        <span class="section-hint">小熊米米 & 小兔朵朵主演 · 每集约 45 秒 · 支持双语字幕与单句跟读</span>
      </div>
      <div class="books-grid">
        ${VIDEO_EPISODES.map((ep) => {
          const isMatch = selectedAge === 'all' || selectedAge !== '0-2';
          return `
            <article class="book-card video-card ${isMatch ? '' : 'dimmed'}" data-open-video="${ep.id}">
              <div class="book-cover-wrap">
                <img src="${ep.cover}" alt="${ep.title}" />
                <span class="book-age-tag">${ep.episodeNo} · ${ep.duration}</span>
                <span class="book-new-tag">🆕 ${ep.issue}</span>
                <span class="video-play-badge" aria-hidden="true">▶</span>
              </div>
              <div class="book-card-body">
                <h3>${ep.title}</h3>
                <div class="book-card-theme">${ep.zhTitle} · ${ep.ageLabel}</div>
                <p class="book-card-desc">${ep.summary}</p>
                <div class="book-card-footer">
                  <span>6 幕动画 · 📅 ${ep.addedDate}</span>
                  <span>点击播放 →</span>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>

    <section aria-labelledby="heading-learning">
      <div class="section-heading">
        <h2 id="heading-learning">✨ 启蒙点读馆（点一下即可跟读）</h2>
        <span class="section-hint">
          ${selectedAge === 'all' ? '涵盖认图、认字、字母、拼音、简单英语与古诗词' : `已为 ${selectedAge} 岁高亮推荐模块，其余模块也可自由点击`}
        </span>
      </div>
      <div class="modules-grid">
        ${LEARNING_MODULES.map((mod) => {
          const isRec = selectedAge !== 'all' && mod.recommendedAges.includes(selectedAge);
          const isDimmed = selectedAge !== 'all' && !mod.ageGroups.includes(selectedAge);
          const isNewMod = weeklyRelease.newModuleIds?.includes(mod.id);
          return `
            <article class="module-card ${isRec ? 'recommended' : ''} ${isDimmed ? 'dimmed' : ''}" data-open-mod="${mod.id}">
              <div class="module-icon-box" style="background:${mod.color};color:${mod.accent};">
                ${mod.icon}
              </div>
              <div class="module-info">
                <h3>
                  ${mod.title}
                  ${isRec ? '<span class="module-rec-dot">本龄段推荐</span>' : isNewMod ? '<span class="module-new-dot">🆕 上新</span>' : ''}
                </h3>
                <div class="module-sub">${mod.subtitle}</div>
                <p class="module-desc">${mod.description}</p>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;

  mainEl.querySelectorAll('[data-open-book]').forEach((card) => {
    card.addEventListener('click', () => {
      const book = BOOKS.find((b) => b.id === card.dataset.openBook);
      if (book) openBook(book);
    });
  });

  mainEl.querySelectorAll('[data-open-video]').forEach((card) => {
    card.addEventListener('click', () => {
      const ep = VIDEO_EPISODES.find((v) => v.id === card.dataset.openVideo);
      if (ep) openVideo(ep);
    });
  });

  mainEl.querySelectorAll('[data-open-mod]').forEach((card) => {
    card.addEventListener('click', () => openModule(card.dataset.openMod));
  });

  const heroPrintBtn = mainEl.querySelector('#btn-hero-print');
  if (heroPrintBtn && parentCornerApi) {
    heroPrintBtn.addEventListener('click', () => parentCornerApi.openParentModal());
  }

  const toggleArchiveBtn = mainEl.querySelector('#btn-toggle-archive');
  if (toggleArchiveBtn) {
    toggleArchiveBtn.addEventListener('click', () => {
      archiveExpanded = !archiveExpanded;
      openHome();
    });
  }

  mainEl.querySelectorAll('[data-jump-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const { jumpType, jumpId } = btn.dataset;
      if (jumpType === 'book') {
        const b = BOOKS.find((item) => item.id === jumpId);
        if (b) openBook(b);
      } else if (jumpType === 'video') {
        const ep = VIDEO_EPISODES.find((item) => item.id === jumpId);
        if (ep) openVideo(ep);
      } else if (jumpType === 'module') {
        openModule(jumpId);
      }
    });
  });
}

function openBook(book) {
  clearCurrentView();
  ageFilterBar.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentCleanup = renderBookReader(mainEl, book, {
    onBack: openHome,
    onToast: showToast
  });
}

function openVideo(episode) {
  clearCurrentView();
  ageFilterBar.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentCleanup = renderVideoTheater(mainEl, episode, {
    onBack: openHome,
    onSelectEpisode: openVideo,
    onToast: showToast
  });
}

function openModule(modId) {
  clearCurrentView();
  ageFilterBar.classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentCleanup = renderLearningModule(mainEl, modId, {
    onBack: openHome,
    onToast: showToast
  });
}

// 顶部分龄切换
ageFilterBar.querySelectorAll('.age-pill').forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedAge = btn.dataset.age;
    ageFilterBar.querySelectorAll('.age-pill').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    openHome();
  });
});

homeLogoBtn.addEventListener('click', openHome);

// 初始化长按 2 秒家长角
parentCornerApi = initParentCorner({ onToast: showToast, onGoHome: openHome });

// 本地开发预览时自动清理旧 Service Worker 缓存，防止画面不刷新；线上部署时启用网络优先 PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
    if (isLocal) {
      navigator.serviceWorker.getRegistrations().then((regs) => {
        regs.forEach((r) => r.unregister());
      });
      if ('caches' in window) {
        caches.keys().then((keys) => keys.forEach((k) => caches.delete(k)));
      }
    } else {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
}

// 渲染默认首页并加载最新周更清单
openHome();
loadWeeklyRelease();
