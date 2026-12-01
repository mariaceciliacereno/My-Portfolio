// Web Audio API Synthesizer & Permanent Track Player featuring:
// 1. "To The Infinity Castle" (/assets/aistudio/infinity_castle_03a6fe9b.mp4)
// 2. "Shinobu Wisteria" (Calm Insect Hashira nocturne)

export type MusicMood = 'infinity' | 'wisteria';
type SfxKind = 'click' | 'katana' | 'chime';

const INFINITY_CASTLE_TRACK_URL = '/assets/aistudio/infinity_castle_03a6fe9b.mp4';

interface ChordBar {
  bass: number;
  pad: number[];
  arp: number[];
}

const N = {
  _: 0,
  E2: 82.41,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  Ds4: 311.13,
  E4: 329.63,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  Ds5: 622.25,
  E5: 659.25,
  Fs5: 739.99,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
};

// Calm Shinobu Kocho Wisteria Nocturne
const WISTERIA_CHORDS: ChordBar[] = [
  { bass: N.E2, pad: [N.E4, N.G4, N.B4, N.Fs5], arp: [N.E5, N.B5, N.G5, N.Fs5] },
  { bass: N.C3, pad: [N.C4, N.E4, N.G4, N.B4], arp: [N.C5, N.G5, N.E5, N.B4] },
  { bass: N.D3, pad: [N.D4, N.Fs4, N.A4, N.E5], arp: [N.D5, N.A5, N.Fs5, N.E5] },
  { bass: N.B2, pad: [N.B3, N.Ds4, N.Fs4, N.B4], arp: [N.B4, N.Fs5, N.Ds5, N.B4] },
];

const WISTERIA_MELODY: number[] = [
  N.B4, N._, N.E5, N.Fs5, N.G5, N._, N.Fs5, N.E5,
  N.D5, N._, N.B4, N._, N.C5, N.D5, N.E5, N._,
  N.Fs5, N._, N.G5, N.A5, N.B5, N._, N.A5, N.G5,
  N.Fs5, N._, N.Ds5, N._, N.E5, N._, N._, N._,
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxMuted = false;
  private ambientPlaying = false;
  private mood: MusicMood = 'infinity';
  private masterGain: GainNode | null = null;
  private reverbInput: GainNode | null = null;
  private persistentNodes: AudioNode[] = [];
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private volume = 0.45;
  private infinityAudioEl: HTMLAudioElement | null = null;

  private ensureInfinityAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.infinityAudioEl) {
      const audio = new Audio(INFINITY_CASTLE_TRACK_URL);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = Math.max(0, Math.min(1, this.volume));
      this.infinityAudioEl = audio;
    }
    return this.infinityAudioEl;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isSfxMuted(): boolean {
    return this.sfxMuted;
  }

  public setSfxMuted(muted: boolean): void {
    this.sfxMuted = muted;
  }

  public isAmbientPlaying(): boolean {
    return this.ambientPlaying;
  }

  public getMood(): MusicMood {
    return this.mood;
  }

  public setMood(nextMood: MusicMood): void {
    if (this.mood === nextMood) return;
    this.mood = nextMood;
    if (this.ambientPlaying) {
      this.stopAmbient();
      this.startAmbient();
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(1, next));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.44, this.ctx.currentTime, 0.12);
    }
    if (this.infinityAudioEl) {
      this.infinityAudioEl.volume = this.volume;
    }
  }

  public playSfx(kind: SfxKind = 'click'): void {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (kind === 'click') {
      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.exponentialRampToValueAtTime(1108.73, now + 0.045);

      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(1480, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08 * (this.volume + 0.35), now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

      osc.connect(gain);
      harmonic.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 0.13);
      harmonic.stop(now + 0.13);
      return;
    }

    if (kind === 'katana') {
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now);
      osc.frequency.exponentialRampToValueAtTime(1479.98, now + 0.09);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(1975.5, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.065 * (this.volume + 0.4), now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

      osc.connect(gain);
      overtone.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 0.3);
      overtone.stop(now + 0.3);
      return;
    }

    if (kind === 'chime') {
      const notes = [587.33, 880, 1174.66];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.055;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.07 * (this.volume + 0.35), start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.5);
      });
    }
  }

  private playPadChord(ctx: AudioContext, dest: AudioNode, chord: ChordBar, durationSec: number): void {
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.linearRampToValueAtTime(1850, now + durationSec * 0.45);
    filter.frequency.linearRampToValueAtTime(650, now + durationSec);
    filter.connect(dest);

    chord.pad.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -8 : 8, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.052, now + 0.22);
      gain.gain.setValueAtTime(0.052, now + durationSec * 0.72);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + durationSec + 0.08);
    });
  }

  private playBassPulse(ctx: AudioContext, dest: AudioNode, freq: number, durationSec: number): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(460, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + durationSec + 0.04);
  }

  private playAnimeLead(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    durationSec: number,
    bright: boolean
  ): void {
    if (!freq) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = bright ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    sub.type = 'sine';
    sub.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(bright ? 3900 : 2700, now);
    filter.frequency.exponentialRampToValueAtTime(850, now + durationSec);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(bright ? 0.16 : 0.14, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    sub.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(now);
    sub.start(now);
    osc.stop(now + durationSec + 0.04);
    sub.stop(now + durationSec + 0.04);
  }

  public startAmbient(): boolean {
    if (this.ambientPlaying) return true;

    if (this.mood === 'infinity') {
      const audio = this.ensureInfinityAudio();
      if (!audio) return false;
      audio.volume = Math.max(0, Math.min(1, this.volume));
      void audio.play().catch(() => {
        // Playback requires direct user gesture
      });
      this.ambientPlaying = true;
      return true;
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(this.volume * 0.44, now + 0.5);
    masterGain.connect(ctx.destination);
    this.masterGain = masterGain;

    const delayA = ctx.createDelay(1.0);
    const feedback = ctx.createGain();
    const reverbFilter = ctx.createBiquadFilter();
    const reverbGain = ctx.createGain();

    delayA.delayTime.setValueAtTime(0.28, now);
    feedback.gain.setValueAtTime(0.3, now);
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.setValueAtTime(2400, now);
    reverbGain.gain.setValueAtTime(0.4, now);

    const busInput = ctx.createGain();
    busInput.connect(masterGain);
    busInput.connect(delayA);
    delayA.connect(reverbFilter);
    reverbFilter.connect(feedback);
    feedback.connect(delayA);
    reverbFilter.connect(reverbGain);
    reverbGain.connect(masterGain);

    this.reverbInput = busInput;
    this.persistentNodes = [masterGain, busInput, delayA, feedback, reverbFilter, reverbGain];
    this.ambientPlaying = true;
    this.stepIndex = 0;

    const stepMs = 380;
    const chords = WISTERIA_CHORDS;
    const melody = WISTERIA_MELODY;

    const tick = () => {
      if (!this.ambientPlaying || !this.ctx || !this.reverbInput || !this.masterGain) return;

      const step = this.stepIndex;
      const chordIdx = Math.floor(step / 8) % chords.length;
      const chord = chords[chordIdx];

      if (step % 8 === 0) {
        this.playPadChord(this.ctx, this.reverbInput, chord, (stepMs * 8) / 1000);
        this.playBassPulse(this.ctx, this.masterGain, chord.bass, (stepMs * 6) / 1000);
      }

      const melNote = melody[step % melody.length];
      if (melNote > 0) {
        this.playAnimeLead(this.ctx, this.reverbInput, melNote, (stepMs * 2.5) / 1000, false);
      }

      const arpNote = chord.arp[step % chord.arp.length];
      this.playAnimeLead(this.ctx, this.reverbInput, arpNote, 0.35, false);

      this.stepIndex += 1;
      this.stepTimer = window.setTimeout(tick, stepMs);
    };

    tick();
    return true;
  }

  public stopAmbient(): void {
    this.ambientPlaying = false;

    if (this.infinityAudioEl) {
      this.infinityAudioEl.pause();
    }

    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.14);
      const nodes = [...this.persistentNodes];
      window.setTimeout(() => {
        nodes.forEach((n) => {
          try {
            n.disconnect();
          } catch {
            // Already disconnected
          }
        });
      }, 380);
    }

    this.persistentNodes = [];
    this.masterGain = null;
    this.reverbInput = null;
  }

  public toggleAmbient(): boolean {
    if (this.ambientPlaying) {
      this.stopAmbient();
      return false;
    }
    return this.startAmbient();
  }
}

export const soundEngine = new SoundEngine();
