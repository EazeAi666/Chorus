import type { Track } from '../types/platform';

/**
 * Lightweight Web Audio synthesizer for original, royalty-free placeholder audio playback.
 * Generates warm polyphonic synth chords and gentle rhythmic pulses keyed to each track's
 * BPM and harmonic interval profile so the player and Guess-the-Song game work interactively
 * without relying on external copyrighted audio URLs.
 */
class SynthAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private currentVolume = 0.7;
  private isMuted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.currentVolume * 0.25;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setVolume(volume: number, muted: boolean): void {
    this.currentVolume = Math.max(0, Math.min(1, volume));
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : this.currentVolume * 0.25,
        this.ctx.currentTime,
        0.04,
      );
    }
  }

  public startTrack(track: Track): void {
    this.stop();
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.stepIndex = 0;
    const stepMs = Math.max(180, Math.round((60 / track.bpm / 2) * 1000));

    const triggerNote = () => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const intervals = track.scaleIntervals;
      const interval = intervals[this.stepIndex % intervals.length];
      const freq = track.rootHz * Math.pow(2, interval / 12);

      // Soft warm synth voice
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = this.stepIndex % 4 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.stepIndex % 2 === 0 ? 1100 : 750, now);

      env.gain.setValueAtTime(0.001, now);
      env.gain.exponentialRampToValueAtTime(0.32, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.85, (stepMs / 1000) * 1.4));

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.9);

      // Gentle sub pulse on downbeats
      if (this.stepIndex % 4 === 0) {
        const subOsc = this.ctx.createOscillator();
        const subEnv = this.ctx.createGain();
        subOsc.type = 'sine';
        subOsc.frequency.setValueAtTime(track.rootHz / 2, now);
        subEnv.gain.setValueAtTime(0.001, now);
        subEnv.gain.exponentialRampToValueAtTime(0.45, now + 0.03);
        subEnv.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        subOsc.connect(subEnv);
        subEnv.connect(this.masterGain);
        subOsc.start(now);
        subOsc.stop(now + 0.5);
      }

      this.stepIndex += 1;
    };

    triggerNote();
    this.stepTimer = window.setInterval(triggerNote, stepMs);
  }

  public previewSnippet(track: Track, durationMs = 3200): void {
    this.startTrack(track);
    window.setTimeout(() => {
      this.stop();
    }, durationMs);
  }

  public stop(): void {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }
}

export const synthAudioEngine = new SynthAudioEngine();
