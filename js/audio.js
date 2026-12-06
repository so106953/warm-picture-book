// 统一音频引擎：
// 1. 播放全站统一音色的离线 MP3（中文固定 zh-CN-XiaoxiaoNeural，英文固定 en-US-JennyNeural）
// 2. 柔和 Web Audio API 彩蛋音效（零外部依赖、轻柔不刺耳）
// 3. 温和跟读流程：慢速示范 -> 2秒水波纹留白跟读 -> 轻声鼓励（并支持可选小话筒录音回放）

import { PRAISE_LIST } from './data/learning.js?v=18';

class AudioEngine {
  constructor() {
    this.currentAudio = null;
    this.playbackRate = parseFloat(localStorage.getItem('wpb_rate') || '1.0');
    this.audioCtx = null;
    this.followTimer = null;
    this.activeFollowId = 0;

    // 可选宝宝录音回放状态
    this.mediaRecorder = null;
    this.recordedChunks = [];
    this.recordedUrl = null;
    this.isRecording = false;
  }

  setRate(rate) {
    this.playbackRate = rate;
    localStorage.setItem('wpb_rate', String(rate));
    if (this.currentAudio) {
      this.currentAudio.playbackRate = rate;
    }
  }

  getRate() {
    return this.playbackRate;
  }

  stopAll() {
    this.activeFollowId++;
    if (this.followTimer) {
      clearTimeout(this.followTimer);
      this.followTimer = null;
    }
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  playFile(src, { onEnd, onProgress, fallbackText = '', fallbackLang = 'zh-CN' } = {}) {
    this.stopAll();
    const audio = new Audio(src);
    audio.playbackRate = this.playbackRate;
    this.currentAudio = audio;

    if (onProgress) {
      audio.addEventListener('timeupdate', () => {
        if (audio.duration > 0) {
          onProgress(audio.currentTime / audio.duration);
        }
      });
    }

    audio.addEventListener('ended', () => {
      if (this.currentAudio === audio) {
        this.currentAudio = null;
        if (onEnd) onEnd();
      }
    });

    audio.addEventListener('error', () => {
      if (fallbackText && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(fallbackText);
        u.lang = fallbackLang;
        u.rate = Math.max(0.75, this.playbackRate * 0.88);
        u.onend = () => onEnd && onEnd();
        window.speechSynthesis.speak(u);
      } else if (onEnd) {
        onEnd();
      }
    });

    audio.play().catch(() => {
      if (onEnd) onEnd();
    });
    return audio;
  }

  // 温和点读跟读流程：示范 -> 2秒水波纹留白跟读 -> 温柔鼓励
  playFollowRead({ audioSrc, fallbackText = '', fallbackLang = 'zh-CN', enableFollowGuide = true, onPhaseChange }) {
    this.stopAll();
    const runId = ++this.activeFollowId;

    onPhaseChange && onPhaseChange('listen');
    const audio = new Audio(audioSrc);
    audio.playbackRate = this.playbackRate;
    this.currentAudio = audio;

    const afterDemo = () => {
      if (runId !== this.activeFollowId) return;
      if (!enableFollowGuide) {
        onPhaseChange && onPhaseChange('idle');
        return;
      }
      // 柔和提示音 + 2.2 秒留白给宝宝跟读
      this.playEffect('chime');
      onPhaseChange && onPhaseChange('repeat');

      this.followTimer = setTimeout(() => {
        if (runId !== this.activeFollowId) return;
        const praise = PRAISE_LIST[Math.floor(Math.random() * PRAISE_LIST.length)];
        onPhaseChange && onPhaseChange('praise', praise.text);
        this.playEffect('sparkle');
        const pAudio = new Audio(praise.audio);
        pAudio.playbackRate = this.playbackRate;
        this.currentAudio = pAudio;
        pAudio.addEventListener('ended', () => {
          if (runId === this.activeFollowId) {
            onPhaseChange && onPhaseChange('idle');
          }
        });
        pAudio.play().catch(() => {
          if (runId === this.activeFollowId) onPhaseChange && onPhaseChange('idle');
        });
      }, 2200);
    };

    audio.addEventListener('ended', afterDemo);
    audio.addEventListener('error', () => {
      if (fallbackText && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(fallbackText);
        u.lang = fallbackLang;
        u.rate = 0.85;
        u.onend = afterDemo;
        window.speechSynthesis.speak(u);
      } else {
        afterDemo();
      }
    });
    audio.play().catch(afterDemo);
  }

  // 可选小话筒：录下宝宝自己的声音并回放
  async toggleMicRecord(onStateChange) {
    if (this.isRecording && this.mediaRecorder) {
      this.mediaRecorder.stop();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      onStateChange && onStateChange('unsupported');
      return;
    }
    try {
      this.stopAll();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.recordedChunks = [];
      this.mediaRecorder = new MediaRecorder(stream);
      this.isRecording = true;
      onStateChange && onStateChange('recording');

      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) this.recordedChunks.push(e.data);
      };
      this.mediaRecorder.onstop = () => {
        this.isRecording = false;
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(this.recordedChunks, { type: 'audio/webm' });
        if (this.recordedUrl) URL.revokeObjectURL(this.recordedUrl);
        this.recordedUrl = URL.createObjectURL(blob);
        onStateChange && onStateChange('playing');
        const playback = new Audio(this.recordedUrl);
        playback.onended = () => onStateChange && onStateChange('idle');
        playback.play().catch(() => onStateChange && onStateChange('idle'));
      };

      this.mediaRecorder.start();
      // 最长自动录 4 秒，方便小朋友不用手动按停
      setTimeout(() => {
        if (this.isRecording && this.mediaRecorder && this.mediaRecorder.state === 'recording') {
          this.mediaRecorder.stop();
        }
      }, 4000);
    } catch {
      this.isRecording = false;
      onStateChange && onStateChange('denied');
    }
  }

  // 轻柔 Web Audio API 彩蛋音效（全部采用正弦波/三角波柔化包络，保护儿童听力）
  _ensureCtx() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  _tone(freq, startOffset, duration, type = 'sine', gainVal = 0.12, endFreq = null) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playEffect(type) {
    switch (type) {
      case 'meow':
        this._tone(680, 0, 0.28, 'sine', 0.11, 480);
        this._tone(740, 0.32, 0.34, 'sine', 0.1, 510);
        break;
      case 'drop':
        this._tone(920, 0, 0.14, 'sine', 0.11, 520);
        this._tone(1080, 0.18, 0.15, 'sine', 0.09, 640);
        break;
      case 'chirp':
        this._tone(1320, 0, 0.09, 'sine', 0.08, 1780);
        this._tone(1420, 0.12, 0.1, 'sine', 0.08, 1880);
        this._tone(1280, 0.26, 0.12, 'sine', 0.07, 1650);
        break;
      case 'quack':
        this._tone(380, 0, 0.14, 'triangle', 0.12, 260);
        this._tone(360, 0.18, 0.16, 'triangle', 0.12, 250);
        break;
      case 'windchime':
        [1046, 1318, 1568, 1760].forEach((f, i) => this._tone(f, i * 0.09, 0.45, 'sine', 0.07));
        break;
      case 'lullaby':
        [523, 659, 784, 659].forEach((f, i) => this._tone(f, i * 0.22, 0.4, 'sine', 0.08));
        break;
      case 'sparkle':
        [880, 1174, 1396, 1760].forEach((f, i) => this._tone(f, i * 0.06, 0.25, 'sine', 0.07));
        break;
      case 'wood':
        this._tone(320, 0, 0.09, 'triangle', 0.13, 220);
        this._tone(280, 0.18, 0.09, 'triangle', 0.11, 190);
        break;
      case 'purr':
        [180, 195, 180, 195].forEach((f, i) => this._tone(f, i * 0.14, 0.13, 'sine', 0.07));
        break;
      case 'giggle':
        [587, 698, 880].forEach((f, i) => this._tone(f, i * 0.08, 0.14, 'sine', 0.09));
        break;
      case 'rustle':
        this._tone(440, 0, 0.16, 'sine', 0.06, 520);
        this._tone(520, 0.14, 0.18, 'sine', 0.05, 420);
        break;
      case 'pop':
        this._tone(420, 0, 0.1, 'sine', 0.12, 680);
        break;
      case 'chime':
      default:
        this._tone(659, 0, 0.28, 'sine', 0.08);
        this._tone(880, 0.1, 0.34, 'sine', 0.07);
        break;
    }
  }
}

export const audioEngine = new AudioEngine();
