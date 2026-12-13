// Zero-asset procedural Web Audio API synthesizer + Chubby Amiya Dance rhythm loop

class FantasySoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmActive = false;
    this.bgmTimer = null;
    this.step = 0;
    this.danceBoost = false;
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

  perc(pitchStart = 135, pitchEnd = 42, duration = 0.08, gainVal = 0.06, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitchStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(24, pitchEnd), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playClick() {
    this.tone(523.25, 0.07, 'triangle', 0.055);
  }

  playDiceRoll() {
    this.tone(392.0, 0.06, 'square', 0.04, 0);
    this.tone(523.25, 0.06, 'square', 0.04, 0.05);
    this.tone(659.25, 0.09, 'triangle', 0.06, 0.1);
  }

  playCardPlay() {
    this.tone(329.63, 0.1, 'triangle', 0.07);
    this.tone(493.88, 0.12, 'sine', 0.055, 0.04);
  }

  playCrit() {
    this.tone(659.25, 0.11, 'square', 0.06, 0);
    this.tone(987.77, 0.22, 'triangle', 0.085, 0.05);
  }

  playGambitWin() {
    this.tone(523.25, 0.1, 'triangle', 0.07, 0);
    this.tone(659.25, 0.1, 'triangle', 0.07, 0.07);
    this.tone(783.99, 0.2, 'triangle', 0.09, 0.14);
  }

  playGambitFail() {
    this.tone(220, 0.16, 'sawtooth', 0.07, 0);
    this.tone(164.81, 0.24, 'sawtooth', 0.07, 0.09);
  }

  playVictory() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.tone(f, 0.18, 'triangle', 0.085, idx * 0.075);
    });
  }

  setDanceBoost(active = false) {
    this.danceBoost = Boolean(active);
    if (this.bgmActive && !this.muted) {
      this.stopBgmLoop();
      this.startBgmLoop();
    }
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
    // Upbeat Chubby Amiya Dance chiptune & bouncy bass groove (C major / pentatonic bounce)
    const leadMelody = [
      523.25, 659.25, 783.99, 880.0,
      783.99, 659.25, 587.33, 659.25,
      523.25, 783.99, 880.0, 1046.5,
      987.77, 880.0, 783.99, 659.25
    ];
    const bassNotes = [130.81, 196.0, 146.83, 196.0];

    const tick = () => {
      if (!this.bgmActive || this.muted) return;
      const idx = this.step % leadMelody.length;
      const note = leadMelody[idx];
      const boostMult = this.danceBoost ? 1.35 : 1.0;

      // Bouncy lead & offbeat dance pulse
      this.tone(note, 0.14, 'triangle', 0.036 * boostMult, 0);
      if (this.step % 2 === 1) {
        this.tone(note * 0.5, 0.1, 'sine', 0.025 * boostMult, 0.04);
      }
      // Chubby kick & step beat
      this.perc(this.danceBoost ? 155 : 130, 44, 0.07, 0.045 * boostMult, 0);
      if (idx % 4 === 0) {
        this.tone(bassNotes[(idx / 4) % bassNotes.length], 0.24, 'square', 0.02 * boostMult, 0);
      }
      this.step += 1;
    };

    tick();
    const intervalMs = this.danceBoost ? 290 : 370;
    this.bgmTimer = window.setInterval(tick, intervalMs);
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
