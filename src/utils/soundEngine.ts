// Permanent Background Music ("To The Infinity Castle") & UI Sound Effects Engine

type SfxKind = 'click' | 'katana' | 'chime';

const INFINITY_CASTLE_TRACK_URL = '/assets/aistudio/infinity_castle_03a6fe9b.mp4';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private sfxMuted = false;
  private volume = 0.45;
  private infinityAudioEl: HTMLAudioElement | null = null;
  private unlockBound = false;
  private started = false;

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

  public initPermanentBackgroundMusic(): void {
    const audio = this.ensureInfinityAudio();
    if (!audio) return;

    const tryPlay = () => {
      if (this.started && !audio.paused) return;
      audio.volume = Math.max(0, Math.min(1, this.volume));
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.started = true;
            removeUnlockListeners();
          })
          .catch(() => {
            // Browser blocked unmuted autoplay until first user interaction
            attachUnlockListeners();
          });
      }
    };

    const handleFirstInteraction = () => {
      tryPlay();
    };

    const attachUnlockListeners = () => {
      if (this.unlockBound || typeof window === 'undefined') return;
      this.unlockBound = true;
      window.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
      window.addEventListener('touchstart', handleFirstInteraction, { capture: true, passive: true });
      window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });
      window.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
    };

    const removeUnlockListeners = () => {
      if (!this.unlockBound || typeof window === 'undefined') return;
      this.unlockBound = false;
      window.removeEventListener('pointerdown', handleFirstInteraction, { capture: true });
      window.removeEventListener('touchstart', handleFirstInteraction, { capture: true });
      window.removeEventListener('keydown', handleFirstInteraction, { capture: true });
      window.removeEventListener('click', handleFirstInteraction, { capture: true });
    };

    tryPlay();
  }

  public isSfxMuted(): boolean {
    return this.sfxMuted;
  }

  public setSfxMuted(muted: boolean): void {
    this.sfxMuted = muted;
  }

  public getVolume(): number {
    return this.volume;
  }

  public setVolume(next: number): void {
    this.volume = Math.max(0, Math.min(1, next));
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
}

export const soundEngine = new SoundEngine();
