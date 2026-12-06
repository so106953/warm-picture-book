// 🎬 暖水彩「动态微剧场」播放器引擎
// 支持：自动连播 + 平滑运镜/弹跳/摇晃/喷嚏动效 + 中英双语/纯英/隐藏字幕切换 + 点击台词跟读 + 片尾核心词跟读彩蛋

import { VIDEO_EPISODES } from './data/videos.js?v=18';
import { audioEngine } from './audio.js?v=18';

export function renderVideoTheater(container, episode, { onBack, onSelectEpisode, onToast }) {
  let sceneIndex = 0;
  let isPlaying = false;
  let subtitleMode = 'bilingual'; // 'bilingual' | 'en' | 'off'
  let showOutro = false;
  let nextSceneTimer = null;
  let runToken = 0;

  function clearTimers() {
    runToken++;
    if (nextSceneTimer) {
      clearTimeout(nextSceneTimer);
      nextSceneTimer = null;
    }
    audioEngine.stopAll();
  }

  function avatarHTML(speaker) {
    if (speaker === 'mimi') return `<img src="assets/images/avatars/mimi.jpg" alt="小熊米米" />`;
    if (speaker === 'duoduo') return `<img src="assets/images/avatars/duoduo.jpg" alt="小兔朵朵" />`;
    return `<span style="font-size:32px;display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#FEF6D8;">🦆</span>`;
  }

  function playCurrentScene({ autoAdvance = true } = {}) {
    clearTimers();
    const myToken = runToken;
    const scene = episode.scenes[sceneIndex];
    if (!scene) return;

    showOutro = false;
    isPlaying = autoAdvance;
    render();

    // 柔和进入音效（不喧宾夺主）
    if (scene.sfx) {
      setTimeout(() => {
        if (myToken === runToken) audioEngine.playEffect(scene.sfx);
      }, 120);
    }

    audioEngine.playFile(scene.audio, {
      fallbackText: scene.en,
      fallbackLang: 'en-US',
      onEnd: () => {
        if (myToken !== runToken) return;
        if (!autoAdvance) {
          isPlaying = false;
          updatePlayBtn();
          return;
        }
        // 每幕留 1.1 秒自然停顿让孩子看画面笑点，再切下一幕
        nextSceneTimer = setTimeout(() => {
          if (myToken !== runToken) return;
          if (sceneIndex < episode.scenes.length - 1) {
            sceneIndex++;
            playCurrentScene({ autoAdvance: true });
          } else {
            isPlaying = false;
            showOutro = true;
            audioEngine.playEffect('sparkle');
            render();
          }
        }, 1100);
      }
    });
  }

  function updatePlayBtn() {
    const btn = container.querySelector('#btn-vid-play');
    if (btn) btn.textContent = isPlaying ? '⏸ 暂停播放' : '▶ 继续播放';
  }

  function cleanup() {
    clearTimers();
  }

  function render() {
    const scene = episode.scenes[sceneIndex];
    const epIdx = VIDEO_EPISODES.findIndex((e) => e.id === episode.id);
    const nextEp = VIDEO_EPISODES[(epIdx + 1) % VIDEO_EPISODES.length];

    container.innerHTML = `
      <div class="video-shell">
        <div class="view-topbar">
          <button class="back-btn" id="btn-vid-back">← 返回乐园首页</button>
          <div style="font-weight:800;font-size:17px;color:var(--ink-primary);">
            🎬 ${episode.episodeNo} · ${episode.title} <span style="font-size:13.5px;color:var(--ink-secondary);font-weight:600;">${episode.zhTitle}</span>
          </div>
          <div class="reader-mode-group">
            <button class="pill-toggle ${subtitleMode === 'bilingual' ? 'active' : ''}" data-sub="bilingual">中英字幕</button>
            <button class="pill-toggle ${subtitleMode === 'en' ? 'active' : ''}" data-sub="en">纯英文</button>
            <button class="pill-toggle ${subtitleMode === 'off' ? 'active' : ''}" data-sub="off">无字幕</button>
          </div>
        </div>

        <!-- 动画微剧场大银幕 -->
        <section class="theater-screen">
          <div class="theater-viewport">
            <img
              key="${scene.id}"
              src="${scene.image}"
              alt="${episode.title} 第 ${sceneIndex + 1} 幕"
              class="theater-frame motion-${scene.motion || 'zoom-in'} ${isPlaying ? 'is-animating' : ''}"
            />

            <div class="theater-scene-pill">第 ${sceneIndex + 1} / ${episode.scenes.length} 幕</div>
            ${scene.propBadge ? `<div class="theater-prop-float">${scene.propBadge}</div>` : ''}

            ${
              showOutro
                ? `
              <div class="theater-outro-overlay">
                <div class="theater-outro-card">
                  <div style="font-size:34px;margin-bottom:4px;">🎉✨</div>
                  <h3>看完啦！来跟读本集 2 句小彩蛋吧</h3>
                  <p style="margin:0 0 14px;font-size:13.5px;color:var(--ink-secondary);">点一下任意句子，温柔示范后留出 2 秒给宝宝大声跟读</p>
                  <div class="outro-phrases">
                    ${episode.keyPhrases
                      .map(
                        (kp) => `
                      <button class="outro-phrase-btn" data-kp-audio="${kp.audio}" data-kp-en="${kp.en}">
                        <span class="kp-en">🔊 ${kp.en}</span>
                        <span class="kp-zh">${kp.zh}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                  <div class="outro-actions">
                    <button class="btn-soft" id="btn-outro-replay">🔁 再看一遍本集</button>
                    ${
                      VIDEO_EPISODES.length > 1
                        ? `<button class="btn-primary" id="btn-outro-next">下一集：${nextEp.zhTitle} →</button>`
                        : ''
                    }
                  </div>
                </div>
              </div>
            `
                : ''
            }
          </div>

          <!-- 动画台词字幕条（点击任意台词即可暂停并重听跟读） -->
          ${
            subtitleMode !== 'off'
              ? `
            <div class="theater-subtitle-bar" id="btn-sub-replay" title="轻点台词重听本句并跟读">
              <div class="theater-speaker-avatar">${avatarHTML(scene.speaker)}</div>
              <div class="theater-sub-content">
                <div class="theater-speaker-name">${scene.speakerName} · <span style="font-weight:500;color:var(--ink-muted);">轻点台词可单句跟读 🔊</span></div>
                <div class="theater-sub-en">${scene.en}</div>
                ${subtitleMode === 'bilingual' ? `<div class="theater-sub-zh">${scene.zh}</div>` : ''}
              </div>
            </div>
          `
              : ''
          }

          <!-- 播放控制条 -->
          <div class="theater-controls">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <button class="btn-primary" id="btn-vid-play">${isPlaying ? '⏸ 暂停播放' : '▶ 开始播放'}</button>
              <button class="btn-soft" id="btn-vid-prev" ${sceneIndex === 0 ? 'disabled style="opacity:0.45;"' : ''}>⏮ 上一幕</button>
              <button class="btn-soft" id="btn-vid-next" ${sceneIndex === episode.scenes.length - 1 ? 'disabled style="opacity:0.45;"' : ''}>⏭ 下一幕</button>
              <button class="btn-soft" id="btn-vid-replay-all">🔁 从头重播</button>
            </div>

            <div class="page-dots">
              ${episode.scenes
                .map(
                  (_, i) => `
                <button class="page-dot ${i === sceneIndex ? 'active' : ''}" data-vid-goto="${i}" aria-label="第 ${i + 1} 幕"></button>
              `
                )
                .join('')}
            </div>
          </div>
        </section>

        <!-- 选集快捷栏 -->
        <div class="episode-switcher">
          ${VIDEO_EPISODES.map(
            (ep) => `
            <button class="cat-tab ${ep.id === episode.id ? 'active' : ''}" data-switch-ep="${ep.id}">
              🎬 ${ep.episodeNo} · ${ep.zhTitle}
            </button>
          `
          ).join('')}
        </div>
      </div>
    `;

    // 绑定事件
    container.querySelector('#btn-vid-back').addEventListener('click', () => {
      cleanup();
      onBack();
    });

    container.querySelectorAll('[data-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        subtitleMode = btn.dataset.sub;
        render();
      });
    });

    container.querySelector('#btn-vid-play').addEventListener('click', () => {
      if (isPlaying) {
        clearTimers();
        isPlaying = false;
        render();
      } else {
        if (showOutro) sceneIndex = 0;
        playCurrentScene({ autoAdvance: true });
      }
    });

    container.querySelector('#btn-vid-prev').addEventListener('click', () => {
      if (sceneIndex > 0) {
        sceneIndex--;
        playCurrentScene({ autoAdvance: true });
      }
    });

    container.querySelector('#btn-vid-next').addEventListener('click', () => {
      if (sceneIndex < episode.scenes.length - 1) {
        sceneIndex++;
        playCurrentScene({ autoAdvance: true });
      }
    });

    container.querySelector('#btn-vid-replay-all').addEventListener('click', () => {
      sceneIndex = 0;
      playCurrentScene({ autoAdvance: true });
    });

    container.querySelectorAll('[data-vid-goto]').forEach((dot) => {
      dot.addEventListener('click', () => {
        sceneIndex = Number(dot.dataset.vidGoto);
        playCurrentScene({ autoAdvance: true });
      });
    });

    const subBar = container.querySelector('#btn-sub-replay');
    if (subBar) {
      subBar.addEventListener('click', () => {
        clearTimers();
        isPlaying = false;
        audioEngine.playFollowRead({
          audioSrc: scene.audio,
          fallbackText: scene.en,
          fallbackLang: 'en-US',
          enableFollowGuide: true,
          onPhaseChange: (phase, text) => {
            if (phase === 'repeat') onToast('🌸 轮到宝宝大声跟读这一句啦！');
            if (phase === 'praise') onToast(`🌺 ${text || '读得真棒！'}`);
          }
        });
      });
    }

    container.querySelectorAll('[data-kp-audio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audioEngine.playFollowRead({
          audioSrc: btn.dataset.kpAudio,
          fallbackText: btn.dataset.kpEn,
          fallbackLang: 'en-US',
          enableFollowGuide: true,
          onPhaseChange: (phase, text) => {
            if (phase === 'repeat') onToast('🌸 轮到宝宝跟着读一遍啦！');
            if (phase === 'praise') onToast(`🌺 ${text || '读得太棒啦！'}`);
          }
        });
      });
    });

    const outroReplay = container.querySelector('#btn-outro-replay');
    if (outroReplay) {
      outroReplay.addEventListener('click', () => {
        sceneIndex = 0;
        playCurrentScene({ autoAdvance: true });
      });
    }

    const outroNext = container.querySelector('#btn-outro-next');
    if (outroNext) {
      outroNext.addEventListener('click', () => {
        cleanup();
        onSelectEpisode(nextEp);
      });
    }

    container.querySelectorAll('[data-switch-ep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = VIDEO_EPISODES.find((e) => e.id === btn.dataset.switchEp);
        if (target && target.id !== episode.id) {
          cleanup();
          onSelectEpisode(target);
        }
      });
    });
  }

  // 进入即自动开播第一幕
  playCurrentScene({ autoAdvance: true });
  return cleanup;
}
