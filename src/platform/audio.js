// Zero-asset procedural Web Audio API synthesizer + generative dark-fantasy BGM

class FantasySoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmActive = false;
    this.bgmTimer = null;
    this.step = 0;
  }

  ensureContext() {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, duration = 0.14, type = 'triangle', gainVal = 0.08, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playClick() {
    this.tone(440, 0.07, 'triangle', 0.05);
  }

  playDiceRoll() {
    this.tone(320, 0.06, 'square', 0.04, 0);
    this.tone(480, 0.06, 'square', 0.04, 0.05);
    this.tone(640, 0.09, 'triangle', 0.06, 0.1);
  }

  playCardPlay() {
    this.tone(260, 0.12, 'triangle', 0.07);
    this.tone(390, 0.14, 'sine', 0.05, 0.04);
  }

  playCrit() {
    this.tone(587.33, 0.12, 'sawtooth', 0.07, 0);
    this.tone(880, 0.24, 'triangle', 0.09, 0.06);
  }

  playGambitWin() {
    this.tone(440, 0.12, 'triangle', 0.07, 0);
    this.tone(554.37, 0.12, 'triangle', 0.07, 0.08);
    this.tone(659.25, 0.22, 'triangle', 0.09, 0.16);
  }

  playGambitFail() {
    this.tone(196, 0.18, 'sawtooth', 0.08, 0);
    this.tone(146.83, 0.26, 'sawtooth', 0.08, 0.1);
  }

  playVictory() {
    [392, 493.88, 587.33, 783.99].forEach((f, idx) => {
      this.tone(f, 0.24, 'triangle', 0.08, idx * 0.09);
    });
  }

  toggleBgm() {
    this.bgmActive = !this.bgmActive;
    if (this.bgmActive && !this.muted) {
      this.startBgmLoop();
    } else {
      this.stopBgmLoop();
    }
    return this.bgmActive;
  }

  startBgmLoop() {
    if (this.bgmTimer || typeof window === 'undefined') return;
    // D Phrygian dark-fantasy harp & drone motif
    const scale = [146.83, 155.56, 196.0, 220.0, 233.08, 293.66, 311.13, 440.0];
    const tick = () => {
      if (!this.bgmActive || this.muted) return;
      const note = scale[this.step % scale.length];
      this.tone(note, 1.35, 'sine', 0.028, 0);
      if (this.step % 4 === 0) {
        this.tone(73.42, 2.6, 'triangle', 0.025, 0);
      }
      this.step += 1;
    };
    tick();
    this.bgmTimer = window.setInterval(tick, 1450);
  }

  stopBgmLoop() {
    if (this.bgmTimer && typeof window !== 'undefined') {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopBgmLoop();
    } else if (this.bgmActive) {
      this.startBgmLoop();
    }
    return this.muted;
  }
}

export const soundEngine = new FantasySoundEngine();
