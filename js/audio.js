// Procedural Web Audio API synthesizer for GLYPH PYROMETER (G1266)
class SoundManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.7;
    this.musicTimer = null;
    this.musicStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(val) {
    this.enabled = val;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
  }

  playTone(freq, endFreq, duration, type = 'sine', gainVal = 0.25) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    const finalGain = gainVal * this.volume;
    gain.gain.setValueAtTime(finalGain, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  playJump() {
    this.playTone(220, 480, 0.14, 'triangle', 0.2);
  }

  playDash() {
    this.playTone(520, 140, 0.16, 'sawtooth', 0.15);
  }

  playPulse() {
    this.playTone(340, 720, 0.22, 'sine', 0.22);
    setTimeout(() => this.playTone(510, 880, 0.18, 'triangle', 0.14), 40);
  }

  playObelisk() {
    this.playTone(330, 660, 0.25, 'sine', 0.25);
    setTimeout(() => this.playTone(495, 990, 0.3, 'triangle', 0.2), 70);
  }

  playPortalOpen() {
    const notes = [261.6, 329.6, 392.0, 523.2];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, n * 1.02, 0.35, 'triangle', 0.2), idx * 70);
    });
  }

  playDeath() {
    this.playTone(200, 45, 0.42, 'sawtooth', 0.3);
    setTimeout(() => this.playTone(130, 35, 0.35, 'square', 0.2), 60);
  }

  playVictory() {
    const notes = [392.0, 493.9, 587.3, 784.0];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, n, 0.35, 'sine', 0.25), idx * 95);
    });
  }

  playClick() {
    this.playTone(620, 420, 0.06, 'sine', 0.12);
  }

  startMusic() {
    if (this.musicTimer) return;
    const scale = [146.83, 174.61, 196.0, 220.0, 261.63, 293.66]; // D minor pentatonic
    this.musicTimer = setInterval(() => {
      if (!this.enabled) return;
      const note = scale[(this.musicStep * 2 + (this.musicStep % 3)) % scale.length];
      this.playTone(note, note * 0.99, 0.55, 'sine', 0.045);
      this.musicStep++;
    }, 650);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

window.soundManager = new SoundManager();
