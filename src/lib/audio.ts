export type SoundMode = 'off' | 'rain' | 'wind' | 'pink';

/**
 * Pure Web Audio API ambient soundscape engine.
 * Synthesizes velvety rain, swaying forest wind, and warm pink noise in real time
 * with smooth fade transitions and zero external audio downloads.
 */
export class CalmAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private dropletTimer: number | null = null;
  private currentMode: SoundMode = 'off';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      let b4 = 0;
      let b5 = 0;
      let b6 = 0;

      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;
        data[i] = pink * 0.045;
      }
    }
    return buffer;
  }

  private createBrownNoiseBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 0.65;
      }
    }
    return buffer;
  }

  private cleanupActive(fadeSeconds = 0.6): void {
    if (this.dropletTimer !== null) {
      window.clearInterval(this.dropletTimer);
      this.dropletTimer = null;
    }

    const oldGain = this.masterGain;
    const oldNodes = this.activeNodes;
    this.masterGain = null;
    this.activeNodes = [];

    if (!this.ctx || !oldGain) {
      return;
    }

    const now = this.ctx.currentTime;
    try {
      oldGain.gain.cancelScheduledValues(now);
      oldGain.gain.setValueAtTime(Math.max(oldGain.gain.value, 0.0001), now);
      oldGain.gain.linearRampToValueAtTime(0.0001, now + fadeSeconds);
    } catch {
      // Ignore scheduling errors on disposed nodes
    }

    window.setTimeout(() => {
      for (const node of oldNodes) {
        try {
          if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
            (node as AudioScheduledSourceNode).stop();
          }
          node.disconnect();
        } catch {
          // Safe teardown
        }
      }
      try {
        oldGain.disconnect();
      } catch {
        // Safe teardown
      }
    }, Math.ceil(fadeSeconds * 1000) + 120);
  }

  public setMode(mode: SoundMode): void {
    if (mode === this.currentMode) return;
    this.currentMode = mode;

    this.cleanupActive(0.75);
    if (mode === 'off') return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const master = ctx.createGain();
    const now = ctx.currentTime;
    master.gain.setValueAtTime(0.0001, now);
    master.connect(ctx.destination);
    this.masterGain = master;

    if (mode === 'pink') {
      const source = ctx.createBufferSource();
      source.buffer = this.createPinkNoiseBuffer(ctx, 8);
      source.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 720;
      lowpass.Q.value = 0.45;

      source.connect(lowpass);
      lowpass.connect(master);
      source.start();

      master.gain.linearRampToValueAtTime(0.42, now + 1.1);
      this.activeNodes.push(source, lowpass);
    } else if (mode === 'wind') {
      const source = ctx.createBufferSource();
      source.buffer = this.createBrownNoiseBuffer(ctx, 8);
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 260;
      filter.Q.value = 0.7;

      // Slow organic LFO to emulate wind swaying through trees
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.085;

      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 135;

      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const warmth = ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 640;

      source.connect(filter);
      filter.connect(warmth);
      warmth.connect(master);

      source.start();
      lfo.start();

      master.gain.linearRampToValueAtTime(0.55, now + 1.2);
      this.activeNodes.push(source, filter, warmth, lfo, lfoGain);
    } else if (mode === 'rain') {
      // Soft rain bed: gently shaped pink noise
      const source = ctx.createBufferSource();
      source.buffer = this.createPinkNoiseBuffer(ctx, 8);
      source.loop = true;

      const highpass = ctx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 220;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 2200;
      lowpass.Q.value = 0.4;

      source.connect(highpass);
      highpass.connect(lowpass);
      lowpass.connect(master);
      source.start();

      master.gain.linearRampToValueAtTime(0.34, now + 1.1);
      this.activeNodes.push(source, highpass, lowpass);

      // Subtle random distant raindrops
      this.dropletTimer = window.setInterval(() => {
        if (!this.ctx || !this.masterGain || this.currentMode !== 'rain') return;
        if (Math.random() > 0.55) return;

        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const dropGain = this.ctx.createGain();
        osc.type = 'sine';
        const baseFreq = 900 + Math.random() * 1400;
        osc.frequency.setValueAtTime(baseFreq, t);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.52, t + 0.065);

        dropGain.gain.setValueAtTime(0.0001, t);
        dropGain.gain.linearRampToValueAtTime(0.02 + Math.random() * 0.025, t + 0.008);
        dropGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);

        osc.connect(dropGain);
        dropGain.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.085);
      }, 240);
    }
  }

  public playGentleChime(): void {
    if (this.currentMode === 'off') return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [392.0, 587.33]; // Warm G4 + D5 soft open fifth

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.08 : 0.045, now + idx * 0.12 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 2.8);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 2.9);
    });
  }

  public getMode(): SoundMode {
    return this.currentMode;
  }

  public stop(): void {
    this.currentMode = 'off';
    this.cleanupActive(0.5);
  }
}
