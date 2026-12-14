"use client";

/**
 * Optional ambient space drone synthesizer using Web Audio API.
 * Strictly disabled by default; only starts when explicitly toggled by user.
 */
class AmbientSpaceAudio {
  private ctx: AudioContext | null = null;
  private osc: OscillatorNode | null = null;
  private gain: GainNode | null = null;

  start(): void {
    if (typeof window === "undefined" || this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.osc = this.ctx.createOscillator();
    this.gain = this.ctx.createGain();

    this.osc.type = "sine";
    this.osc.frequency.value = 65.41; // Subtle deep C2 tone
    this.gain.gain.value = 0.02;

    this.osc.connect(this.gain);
    this.gain.connect(this.ctx.destination);
    this.osc.start();
  }

  stop(): void {
    if (this.osc) {
      this.osc.stop();
      this.osc.disconnect();
      this.osc = null;
    }
    if (this.gain) {
      this.gain.disconnect();
      this.gain = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const ambientSpaceAudio = new AmbientSpaceAudio();
