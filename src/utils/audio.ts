import { eventConfig } from '../config/event.config';

/**
 * SoundEngine — Web Audio API procedural sound effects & gentle royalty-free instrumental waltz.
 * Never autoplays before explicit user interaction.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private loopTimer: number | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private masterGain: GainNode | null = null;
  private stepIndex = 0;

  // Warm romantic Cmaj7 / Am7 / Fmaj7 / G6 arpeggiated music-box waltz (Hz)
  private readonly melodyNotes: (number | null)[] = [
    523.25, 659.25, 783.99, 987.77, 783.99, 659.25, // Cmaj7
    440.0, 523.25, 659.25, 783.99, 659.25, 523.25,  // Am7
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,   // Fmaj7
    392.0, 493.88, 587.33, 659.25, 587.33, 493.88,  // G6
  ];

  private readonly bassNotes: (number | null)[] = [
    130.81, null, null, 196.0, null, null,
    110.0, null, null, 164.81, null, null,
    87.31, null, null, 130.81, null, null,
    98.0, null, null, 146.83, null, null,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = eventConfig.audio.defaultVolume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public startMusic(): boolean {
    if (this.isPlaying) return true;

    if (eventConfig.audio.backgroundMusicUrl) {
      if (!this.htmlAudio) {
        this.htmlAudio = new Audio(eventConfig.audio.backgroundMusicUrl);
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = eventConfig.audio.defaultVolume;
      }
      this.htmlAudio.play().catch(() => {
        // Ignore autoplay rejection
      });
      this.isPlaying = true;
      return true;
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const idx = this.stepIndex % this.melodyNotes.length;
      const note = this.melodyNotes[idx];
      const bass = this.bassNotes[idx];

      if (note) {
        this.playTone(note, 1.35, 0.14, 'triangle');
        this.playTone(note * 2, 0.9, 0.025, 'sine');
      }
      if (bass) {
        this.playTone(bass, 2.2, 0.12, 'sine');
      }

      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(tick, 540);
    };

    tick();
    return true;
  }

  public stopMusic(): void {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    return this.startMusic();
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  /** Soft paper rustle + warm golden harp chime when opening the 3D envelope */
  public playEnvelopeOpen(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Gentle filtered noise burst simulating fine cotton paper sliding open
    const bufferSize = Math.floor(ctx.sampleRate * 0.42);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.12;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, ctx.currentTime);
    filter.Q.setValueAtTime(1.2, ctx.currentTime);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.35, ctx.currentTime);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start();

    // Ascending champagne chime
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      this.playTone(freq, 1.4, 0.15, 'sine', 0.14 + i * 0.08);
    });
  }

  /** Subtle spark + warm crystalline note when lighting a candle */
  public playCandleLight(candleIndex: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Tiny match spark
    const bufferSize = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2) * 0.25;
    }
    const spark = ctx.createBufferSource();
    spark.buffer = buffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2200;

    spark.connect(hp);
    hp.connect(this.masterGain);
    spark.start();

    // Distinct harmonic pitch per candle
    const pitches = [523.25, 587.33, 659.25, 783.99];
    const base = pitches[candleIndex % pitches.length];
    this.playTone(base, 1.2, 0.2, 'triangle', 0.05);
    this.playTone(base * 1.5, 1.0, 0.08, 'sine', 0.1);
  }

  /** Celebratory chord when all 4 candles are lit */
  public playAllCandlesLit(): void {
    const fanfare = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
    fanfare.forEach((freq, idx) => {
      this.playTone(freq, 1.8, 0.16, 'triangle', idx * 0.09);
    });
  }

  /** Soft breath whoosh + warm celebratory chime when blowing out candles */
  public playBlowOut(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const bufferSize = Math.floor(ctx.sampleRate * 0.65);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      const t = i / bufferSize;
      const env = Math.sin(t * Math.PI) * (1 - t * 0.4);
      data[i] = (Math.random() * 2 - 1) * env * 0.22;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(260, ctx.currentTime + 0.6);

    noise.connect(filter);
    filter.connect(this.masterGain);
    noise.start();

    // Warm "Happy Birthday" inspired celebratory arpeggio
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.playTone(freq, 1.5, 0.15, 'triangle', 0.25 + i * 0.1);
    });
  }

  /** Delicate crystal champagne glass clink for a mature evening toast */
  public playGlassClink(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Two crystalline high-harmonic partials that decay cleanly like fine crystal
    this.playTone(2349.32, 0.9, 0.11, 'sine', 0);
    this.playTone(3520.0, 0.65, 0.06, 'sine', 0.01);
    this.playTone(4698.63, 0.4, 0.03, 'sine', 0.015);
    // Warm subtle chord resonance underneath
    this.playTone(587.33, 1.1, 0.05, 'triangle', 0.05);
  }
}

export const soundEngine = new SoundEngine();
