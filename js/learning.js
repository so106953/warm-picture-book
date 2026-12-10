// 六大启蒙点读模块视图：认图、认字、字母、拼音、简单英语、古诗词
// 统一支持：点一下温柔示范 -> 2秒水波纹留白跟读 -> 小红花鼓励 + 可选宝宝录音回放

import {
  LEARNING_MODULES,
  PICTURE_CARDS,
  CHARACTER_CARDS,
  ALPHABET_CARDS,
  PINYIN_GROUPS,
  ENGLISH_DATA,
  POETRY_LIST
} from './data/learning.js?v=24';
import { CHAR_PICTOGRAPHS } from './data/pictographs.js?v=24';
import { audioEngine } from './audio.js?v=24';

export function renderLearningModule(container, moduleId, { onBack, onToast }) {
  const mod = LEARNING_MODULES.find((m) => m.id === moduleId) || LEARNING_MODULES[0];
  let enableFollowGuide = true;
  let activeCardId = null;
  let subFilter = '全部';
  let activePoemIndex = 0;

  function setFollowBanner(phase, detailText = '') {
    const banner = container.querySelector('#follow-banner');
    const orb = container.querySelector('#follow-orb');
    const title = container.querySelector('#follow-title');
    const sub = container.querySelector('#follow-sub');
    if (!banner || !orb || !title || !sub) return;

    banner.classList.remove('phase-listen', 'phase-repeat', 'phase-praise');
    if (phase === 'listen') {
      banner.classList.add('phase-listen');
      orb.textContent = '🔊';
      title.textContent = '请听温柔示范读音…';
      sub.textContent = '竖起小耳朵仔细听哦';
    } else if (phase === 'repeat') {
      banner.classList.add('phase-repeat');
      orb.textContent = '🌸';
      title.textContent = '轮到宝宝跟着读一遍啦！';
      sub.textContent = '大声读出来，送你一朵小红花';
    } else if (phase === 'praise') {
      banner.classList.add('phase-praise');
      orb.textContent = '🌺';
      title.textContent = detailText || '真棒呀，宝宝读得真好听！';
      sub.textContent = '继续点下一张卡片吧';
    } else {
      orb.textContent = '✨';
      title.textContent = '点一下任意卡片或诗句，马上开始跟读';
      sub.textContent = enableFollowGuide
        ? '当前：温柔示范 → 留白 2 秒跟读 → 小红花鼓励'
        : '当前：极速连点模式（点一下立刻读一遍）';
    }
  }

  function highlightCard(cardId) {
    activeCardId = cardId;
    container.querySelectorAll('[data-card-id]').forEach((el) => {
      el.classList.toggle('active-reading', el.dataset.cardId === cardId);
    });
  }

  function triggerFollowRead({ cardId, audioSrc, fallbackText, fallbackLang = 'zh-CN', effectType = null }) {
    highlightCard(cardId);
    if (effectType) {
      audioEngine.playEffect(effectType);
    }
    audioEngine.playFollowRead({
      audioSrc,
      fallbackText,
      fallbackLang,
      enableFollowGuide,
      onPhaseChange: (phase, text) => {
        setFollowBanner(phase, text);
        if (phase === 'idle') {
          highlightCard(null);
        }
      }
    });
  }

  function cleanup() {
    audioEngine.stopAll();
  }

  function renderContentHTML() {
    if (moduleId === 'pictures') {
      const cats = ['全部', '小动物', '水果', '大自然', '交通工具'];
      const list = subFilter === '全部' ? PICTURE_CARDS : PICTURE_CARDS.filter((c) => c.category === subFilter);
      return `
        <div class="category-tabs">
          ${cats.map((c) => `<button class="cat-tab ${subFilter === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
        </div>
        <div class="cards-grid photo-cards-grid">
          ${list
            .map(
              (item) => `
            <div class="tap-card photo-tap-card" data-card-id="${item.id}" data-audio="${item.audio}" data-text="${item.speakText}" data-effect="${item.soundType || ''}">
              <div class="card-photo-wrap" style="background:${item.color};">
                <img class="card-real-photo" src="${item.image}" alt="${item.name}" loading="lazy" />
              </div>
              <div class="card-pinyin">${item.pinyin}</div>
              <div class="card-title">${item.name}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    if (moduleId === 'characters') {
      return `
        <div class="cards-grid photo-cards-grid">
          ${CHARACTER_CARDS.map(
            (item) => `
            <div class="tap-card char-tap-card" data-card-id="${item.id}" data-audio="${item.audio}" data-text="${item.speakText}">
              <div class="card-pinyin">${item.pinyin}</div>
              <div class="char-hero-row">
                <div class="char-tianzige">
                  <span class="card-big-char">${item.char}</span>
                </div>
                <div class="char-assoc-photo" title="${item.words}">
                  <img src="${item.image}" alt="${item.words}" loading="lazy" />
                </div>
              </div>
              <div class="card-sub" style="font-weight:700;color:var(--ink-primary);">${item.words}</div>
              <div class="card-hint">${item.hint}</div>
            </div>
          `
          ).join('')}
        </div>
      `;
    }

    if (moduleId === 'alphabet') {
      return `
        <div class="cards-grid photo-cards-grid">
          ${ALPHABET_CARDS.map(
            (item) => `
            <div class="tap-card photo-tap-card" data-card-id="${item.id}" data-audio="${item.audio}" data-text="${item.speakText}" data-lang="zh-CN">
              <div class="card-big-char" style="color:#4F7FA3;font-size:40px;margin:0 0 8px;">${item.upper} <span style="font-weight:700;color:#7BA5C4;">${item.lower}</span></div>
              <div class="card-photo-wrap">
                <img class="card-real-photo" src="${item.image}" alt="${item.word}" loading="lazy" />
              </div>
              <div class="card-title" style="font-size:19px;">${item.word}</div>
              <div class="card-sub">${item.zh}</div>
            </div>
          `
          ).join('')}
        </div>
      `;
    }

    if (moduleId === 'pinyin') {
      const renderGroup = (groupKey, withTones = false) => {
        const group = PINYIN_GROUPS[groupKey];
        return `
          <div class="section-heading" style="margin-top:16px;">
            <h2 style="font-size:18px;">🌱 ${group.label}</h2>
          </div>
          <div class="cards-grid photo-cards-grid ${withTones ? 'wide-grid' : ''}">
            ${group.items
              .map(
                (item) => `
              <div class="tap-card photo-tap-card" data-card-id="${item.id}" data-audio="${item.audio}" data-text="${item.speakText}">
                <div class="card-big-char" style="color:#4D8B5B;font-size:40px;margin:0 0 8px;">${item.symbol}</div>
                <div class="card-photo-wrap">
                  <img class="card-real-photo" src="${item.image}" alt="${item.example}" loading="lazy" />
                </div>
                <div class="card-sub" style="font-weight:700;color:var(--ink-primary);font-size:14.5px;">${item.example}</div>
                ${
                  withTones && item.tones
                    ? `
                  <div class="tone-row">
                    ${item.tones
                      .map(
                        (t, idx) => `
                      <button class="tone-btn" data-tone-audio="assets/audio/learning/${item.id}_t${idx + 1}.mp3" data-tone-label="${t}">${t}</button>
                    `
                      )
                      .join('')}
                  </div>
                `
                    : ''
                }
              </div>
            `
              )
              .join('')}
          </div>
        `;
      };
      return renderGroup('finals_single', true) + renderGroup('initials', false) + renderGroup('finals_compound', false);
    }

    if (moduleId === 'english') {
      const avatarImg = (speaker) =>
        speaker === 'mimi'
          ? `<img src="assets/images/avatars/mimi.jpg" alt="小熊米米" />`
          : `<img src="assets/images/avatars/duoduo.jpg" alt="小兔朵朵" />`;

      return `
        <div class="section-heading" style="margin-top:8px;">
          <h2 style="font-size:19px;">🎭 小熊米米 & 小兔朵朵 · 真实情景对话剧场</h2>
          <span class="section-hint">点任意气泡跟读，或点右上角听完整段对话</span>
        </div>
        <div class="dialogue-scenes-grid">
          ${ENGLISH_DATA.scenes
            .map(
              (scene) => `
            <article class="scene-card" style="background:${scene.bgGradient};">
              <div class="scene-card-header">
                <span class="scene-title" style="color:${scene.accent};">${scene.title}</span>
                <button class="scene-play-all-btn" data-play-scene="${scene.id}">▶ 听整段</button>
              </div>
              <div class="dialogue-list">
                ${scene.turns
                  .map(
                    (turn) => `
                  <div class="dialogue-row ${turn.speaker === 'duoduo' ? 'is-right' : 'is-left'}">
                    <div class="char-avatar-box">
                      <div class="char-avatar">${avatarImg(turn.speaker)}</div>
                      <span class="char-name">${turn.speakerName}</span>
                    </div>
                    <button
                      class="speech-bubble"
                      data-card-id="${turn.id}"
                      data-audio="${turn.audio}"
                      data-text="${turn.en}"
                      data-lang="zh-CN"
                    >
                      <div class="bubble-en">${turn.en}</div>
                      <div class="bubble-zh">${turn.zh}</div>
                    </button>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <div class="section-heading" style="margin-top:26px;">
          <h2 style="font-size:19px;">🌈 高频启蒙英语词卡（点一下跟读）</h2>
        </div>
        <div class="cards-grid photo-cards-grid">
          ${ENGLISH_DATA.words
            .map(
              (w) => `
            <div class="tap-card photo-tap-card" data-card-id="${w.id}" data-audio="${w.audio}" data-text="${w.speakText}" data-lang="zh-CN">
              ${
                w.image
                  ? `<div class="card-photo-wrap"><img class="card-real-photo" src="${w.image}" alt="${w.en}" loading="lazy" /></div>`
                  : `<div class="color-swatch-wrap"><div class="color-swatch-blob" style="background:${w.swatch};"></div></div>`
              }
              <div class="card-title" style="font-size:19px;color:#664D94;">${w.en}</div>
              <div class="card-sub">${w.zh}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    if (moduleId === 'poetry') {
      const poem = POETRY_LIST[activePoemIndex];
      return `
        <div class="poetry-selector">
          ${POETRY_LIST.map(
            (p, idx) => `
            <button class="cat-tab ${idx === activePoemIndex ? 'active' : ''}" data-poem-idx="${idx}">
              📜 ${p.title}
            </button>
          `
          ).join('')}
        </div>

        <div class="poem-stage">
          <div class="poem-art-wrap">
            <img src="${poem.image}" alt="${poem.title} 水彩意境图" />
          </div>
          <div>
            <div class="poem-header">
              <h2>${poem.title}</h2>
              <div class="poem-author">[${poem.dynasty}] ${poem.author}</div>
            </div>

            <div class="poem-lines">
              ${poem.lines
                .map(
                  (line) => `
                <button class="poem-line-btn" data-card-id="${line.id}" data-audio="${line.audio}" data-text="${line.text}">
                  <div class="poem-line-pinyin">${line.pinyin}</div>
                  <div class="poem-line-text">${line.text}</div>
                </button>
              `
                )
                .join('')}
            </div>

            <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;">
              <button class="btn-primary" id="btn-poem-full" data-audio="${poem.fullAudio}" data-text="${poem.title}">
                🔊 整首温柔朗诵
              </button>
            </div>

            <div class="poem-story-box">
              <strong>🌸 讲给宝宝听：</strong>${poem.story}
            </div>
          </div>
        </div>
      `;
    }

    return '';
  }

  function render() {
    container.innerHTML = `
      <div class="view-topbar" style="margin-bottom:16px;">
        <button class="back-btn" id="btn-learning-back">← 返回启蒙乐园</button>
        <div style="font-weight:800;font-size:18px;color:var(--ink-primary);">
          ${mod.icon} ${mod.title} · <span style="font-size:14px;color:var(--ink-secondary);font-weight:600;">${mod.subtitle}</span>
        </div>
        <div></div>
      </div>

      <div id="follow-banner" class="follow-banner">
        <div class="follow-status-left">
          <div id="follow-orb" class="ripple-orb">✨</div>
          <div>
            <div id="follow-title" class="follow-status-text">点一下任意卡片或诗句，马上开始跟读</div>
            <div id="follow-sub" class="follow-status-sub">
              ${enableFollowGuide ? '当前：温柔示范 → 留白 2 秒跟读 → 小红花鼓励' : '当前：极速连点模式（点一下立刻读一遍）'}
            </div>
          </div>
        </div>
        <div class="follow-controls">
          <button id="btn-toggle-guide" class="pill-toggle ${enableFollowGuide ? 'active' : ''}">
            ${enableFollowGuide ? '🌸 留白跟读：开' : '⚡ 极速点读：开'}
          </button>
          <button id="btn-mic-record" class="btn-soft" title="录下宝宝的声音听一听">
            🎤 录宝宝声音
          </button>
        </div>
      </div>

      <div id="learning-content">
        ${renderContentHTML()}
      </div>
    `;

    container.querySelector('#btn-learning-back').addEventListener('click', () => {
      cleanup();
      onBack();
    });

    container.querySelector('#btn-toggle-guide').addEventListener('click', () => {
      enableFollowGuide = !enableFollowGuide;
      audioEngine.stopAll();
      onToast(enableFollowGuide ? '已开启「2 秒留白跟读 + 小红花鼓励」🌸' : '已切换为「极速点读」模式 ⚡');
      render();
    });

    const micBtn = container.querySelector('#btn-mic-record');
    micBtn.addEventListener('click', () => {
      audioEngine.toggleMicRecord((state) => {
        if (state === 'recording') {
          micBtn.textContent = '⏹ 正在听宝宝读…';
          micBtn.classList.add('active');
        } else if (state === 'playing') {
          micBtn.textContent = '🔊 回放宝宝声音…';
        } else if (state === 'denied') {
          micBtn.textContent = '🎤 录宝宝声音';
          onToast('未开启麦克风权限，直接大声跟读也很棒哦 💛');
        } else if (state === 'unsupported') {
          micBtn.textContent = '🎤 录宝宝声音';
          onToast('当前浏览器不支持录音回放');
        } else {
          micBtn.textContent = '🎤 录宝宝声音';
          micBtn.classList.remove('active');
        }
      });
    });

    // 认图分类切换
    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        subFilter = btn.dataset.cat;
        render();
      });
    });

    // 古诗切换
    container.querySelectorAll('[data-poem-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine.stopAll();
        activePoemIndex = Number(btn.dataset.poemIdx);
        render();
      });
    });

    // 古诗整首朗诵
    const fullPoemBtn = container.querySelector('#btn-poem-full');
    if (fullPoemBtn) {
      fullPoemBtn.addEventListener('click', () => {
        setFollowBanner('listen');
        audioEngine.playFile(fullPoemBtn.dataset.audio, {
          fallbackText: fullPoemBtn.dataset.text,
          onEnd: () => setFollowBanner('idle')
        });
      });
    }

    // 拼音四声调按钮（阻止冒泡以免重复触发整卡）
    container.querySelectorAll('[data-tone-audio]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerFollowRead({
          cardId: btn.closest('[data-card-id]')?.dataset.cardId || null,
          audioSrc: btn.dataset.toneAudio,
          fallbackText: btn.dataset.toneLabel
        });
      });
    });

    // 英语情景对话「听整段」顺序播放
    container.querySelectorAll('[data-play-scene]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const scene = ENGLISH_DATA.scenes.find((s) => s.id === btn.dataset.playScene);
        if (!scene) return;
        const playTurn = (idx) => {
          if (idx >= scene.turns.length) {
            highlightCard(null);
            setFollowBanner('idle');
            return;
          }
          const turn = scene.turns[idx];
          highlightCard(turn.id);
          setFollowBanner('listen');
          audioEngine.playFile(turn.audio, {
            fallbackText: turn.en,
            onEnd: () => setTimeout(() => playTurn(idx + 1), 360)
          });
        };
        playTurn(0);
      });
    });

    // 卡片与古诗单句点击跟读
    container.querySelectorAll('[data-card-id]').forEach((card) => {
      card.addEventListener('click', () => {
        triggerFollowRead({
          cardId: card.dataset.cardId,
          audioSrc: card.dataset.audio,
          fallbackText: card.dataset.text,
          fallbackLang: card.dataset.lang || 'zh-CN',
          effectType: card.dataset.effect || null
        });
      });
    });
  }

  render();
  return cleanup;
}
