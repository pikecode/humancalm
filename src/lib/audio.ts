export type SoundMode = 'off' | 'rain' | 'wind' | 'pink';

export type TrackId = 'rain' | 'wind' | 'fire' | 'ocean' | 'cafe' | 'pink';

export type MixerVolumes = Record<TrackId, number>; // 0 to 100

interface TrackRuntime {
  gain: GainNode;
  nodes: AudioNode[];
  timers: number[];
}

function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  return AudioCtx ? new AudioCtx() : null;
}

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 8): AudioBuffer {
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

function createBrownNoiseBuffer(ctx: AudioContext, seconds = 8): AudioBuffer {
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

/**
 * 6-Channel Real-Time Web Audio Ambient Sound Mixer for the Calm Focus Desk.
 * Supports simultaneous mixing of rain, forest wind, fireplace, ocean tide,
 * warm cafe/library hum, and velvety pink noise — zero audio file downloads.
 */
export class CalmSoundMixer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private pinkBuffer: AudioBuffer | null = null;
  private brownBuffer: AudioBuffer | null = null;
  private tracks = new Map<TrackId, TrackRuntime>();
  private volumes: MixerVolumes = {
    rain: 0,
    wind: 0,
    fire: 0,
    ocean: 0,
    cafe: 0,
    pink: 0,
  };
  private masterVolume = 0.82;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (!this.ctx) {
      this.ctx = createAudioContext();
    }
    if (!this.ctx) return null;

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (!this.masterGain) {
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0.0001 : this.masterVolume;
      this.masterGain.connect(this.ctx.destination);
    }

    if (!this.pinkBuffer) {
      this.pinkBuffer = createPinkNoiseBuffer(this.ctx, 8);
    }
    if (!this.brownBuffer) {
      this.brownBuffer = createBrownNoiseBuffer(this.ctx, 8);
    }

    return this.ctx;
  }

  private gainForTrack(id: TrackId, pct: number): number {
    const norm = Math.max(0, Math.min(100, pct)) / 100;
    const curve = norm * norm; // Natural perceptual volume taper
    const ceilings: Record<TrackId, number> = {
      rain: 0.42,
      wind: 0.56,
      fire: 0.52,
      ocean: 0.48,
      cafe: 0.44,
      pink: 0.42,
    };
    return Math.max(0.0001, curve * ceilings[id]);
  }

  private startTrack(id: TrackId, initialPct: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.pinkBuffer || !this.brownBuffer) return;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.connect(this.masterGain);

    const nodes: AudioNode[] = [];
    const timers: number[] = [];

    if (id === 'rain') {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 240;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2300;
      lp.Q.value = 0.45;

      src.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      src.start();
      nodes.push(src, hp, lp);

      const dropTimer = window.setInterval(() => {
        if (!this.ctx || !this.tracks.has('rain') || this.muted) return;
        if (Math.random() > 0.52) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const dg = this.ctx.createGain();
        osc.type = 'sine';
        const f = 920 + Math.random() * 1450;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 0.52, t + 0.06);

        dg.gain.setValueAtTime(0.0001, t);
        dg.gain.linearRampToValueAtTime(0.02 + Math.random() * 0.024, t + 0.008);
        dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);

        osc.connect(dg);
        dg.connect(gain);
        osc.start(t);
        osc.stop(t + 0.08);
      }, 220);
      timers.push(dropTimer);
    } else if (id === 'wind') {
      const src = ctx.createBufferSource();
      src.buffer = this.brownBuffer;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 250;
      bp.Q.value = 0.72;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.085;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 660;

      src.connect(bp);
      bp.connect(lp);
      lp.connect(gain);
      src.start();
      lfo.start();
      nodes.push(src, bp, lp, lfo, lfoGain);
    } else if (id === 'fire') {
      // Deep warm hearth rumble
      const src = ctx.createBufferSource();
      src.buffer = this.brownBuffer;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 190;
      lp.Q.value = 0.6;

      const flickerLfo = ctx.createOscillator();
      flickerLfo.type = 'sine';
      flickerLfo.frequency.value = 0.35;
      const flickerGain = ctx.createGain();
      flickerGain.gain.value = 45;
      flickerLfo.connect(flickerGain);
      flickerGain.connect(lp.frequency);

      src.connect(lp);
      lp.connect(gain);
      src.start();
      flickerLfo.start();
      nodes.push(src, lp, flickerLfo, flickerGain);

      // Cozy soft wood crackles
      const crackleTimer = window.setInterval(() => {
        if (!this.ctx || !this.tracks.has('fire') || this.muted) return;
        if (Math.random() > 0.38) return;

        const t = this.ctx.currentTime;
        const burstLen = Math.floor(this.ctx.sampleRate * (0.012 + Math.random() * 0.018));
        const burst = this.ctx.createBuffer(1, burstLen, this.ctx.sampleRate);
        const ch = burst.getChannelData(0);
        for (let i = 0; i < burstLen; i++) {
          const env = Math.pow(1 - i / burstLen, 2.2);
          ch[i] = (Math.random() * 2 - 1) * env;
        }

        const bSrc = this.ctx.createBufferSource();
        bSrc.buffer = burst;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.value = 1800 + Math.random() * 2400;
        hp.Q.value = 1.4;

        const cg = this.ctx.createGain();
        cg.gain.value = 0.16 + Math.random() * 0.24;

        bSrc.connect(hp);
        hp.connect(cg);
        cg.connect(gain);
        bSrc.start(t);
      }, 170);
      timers.push(crackleTimer);
    } else if (id === 'ocean') {
      // Slow rhythmic waves rolling in and receding
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 420;
      lp.Q.value = 0.55;

      const swellGain = ctx.createGain();
      swellGain.gain.value = 0.65;

      const waveLfo = ctx.createOscillator();
      waveLfo.type = 'sine';
      waveLfo.frequency.value = 0.11; // ~9 sec per wave cycle

      const waveFreqGain = ctx.createGain();
      waveFreqGain.gain.value = 260;
      waveLfo.connect(waveFreqGain);
      waveFreqGain.connect(lp.frequency);

      const waveAmpGain = ctx.createGain();
      waveAmpGain.gain.value = 0.32;
      waveLfo.connect(waveAmpGain);
      waveAmpGain.connect(swellGain.gain);

      src.connect(lp);
      lp.connect(swellGain);
      swellGain.connect(gain);
      src.start();
      waveLfo.start();
      nodes.push(src, lp, swellGain, waveLfo, waveFreqGain, waveAmpGain);
    } else if (id === 'cafe') {
      // Soft cozy library/cafe warm room murmur (mid-low band-shaped noise + gentle organic swell)
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 390;
      bp.Q.value = 0.65;

      const lowShelf = ctx.createBiquadFilter();
      lowShelf.type = 'lowshelf';
      lowShelf.frequency.value = 260;
      lowShelf.gain.value = 4;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.16;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 80;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      src.connect(bp);
      bp.connect(lowShelf);
      lowShelf.connect(gain);
      src.start();
      lfo.start();
      nodes.push(src, bp, lowShelf, lfo, lfoGain);
    } else if (id === 'pink') {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 720;
      lp.Q.value = 0.45;

      src.connect(lp);
      lp.connect(gain);
      src.start();
      nodes.push(src, lp);
    }

    gain.gain.linearRampToValueAtTime(this.gainForTrack(id, initialPct), now + 0.65);
    this.tracks.set(id, { gain, nodes, timers });
  }

  private stopTrack(id: TrackId): void {
    const runtime = this.tracks.get(id);
    if (!runtime) return;
    this.tracks.delete(id);

    runtime.timers.forEach((timerId) => window.clearInterval(timerId));

    if (this.ctx) {
      const now = this.ctx.currentTime;
      try {
        runtime.gain.gain.cancelScheduledValues(now);
        runtime.gain.gain.setValueAtTime(Math.max(runtime.gain.gain.value, 0.0001), now);
        runtime.gain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore
      }
    }

    window.setTimeout(() => {
      runtime.nodes.forEach((node) => {
        try {
          if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
            (node as AudioScheduledSourceNode).stop();
          }
          node.disconnect();
        } catch {
          // Safe teardown
        }
      });
      try {
        runtime.gain.disconnect();
      } catch {
        // Safe teardown
      }
    }, 520);
  }

  public setTrackVolume(id: TrackId, pct: number): void {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    this.volumes[id] = clamped;

    if (clamped <= 0) {
      this.stopTrack(id);
      return;
    }

    const existing = this.tracks.get(id);
    if (!existing) {
      this.startTrack(id, clamped);
      return;
    }

    if (this.ctx) {
      const now = this.ctx.currentTime;
      existing.gain.gain.cancelScheduledValues(now);
      existing.gain.gain.setTargetAtTime(this.gainForTrack(id, clamped), now, 0.12);
    }
  }

  public applyPreset(preset: Partial<MixerVolumes>): void {
    const all: TrackId[] = ['rain', 'wind', 'fire', 'ocean', 'cafe', 'pink'];
    this.muted = false;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.masterVolume, now, 0.15);
    }
    all.forEach((id) => {
      this.setTrackVolume(id, preset[id] ?? 0);
    });
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(mute ? 0.0001 : this.masterVolume, now, 0.15);
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getVolumes(): MixerVolumes {
    return { ...this.volumes };
  }

  public hasActiveSound(): boolean {
    return Object.values(this.volumes).some((v) => v > 0) && !this.muted;
  }

  public playBellChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [392.0, 587.33, 783.99]; // Warm G4 + D5 + soft G5 harmonic bell
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);

      const amp = idx === 0 ? 0.09 : idx === 1 ? 0.05 : 0.022;
      g.gain.setValueAtTime(0.0001, now + idx * 0.11);
      g.gain.linearRampToValueAtTime(amp, now + idx * 0.11 + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 3.1);

      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 3.2);
    });
  }

  public stopAll(): void {
    const ids = Array.from(this.tracks.keys());
    ids.forEach((id) => this.stopTrack(id));
    (Object.keys(this.volumes) as TrackId[]).forEach((k) => {
      this.volumes[k] = 0;
    });
  }
}

/**
 * Single-track simplified wrapper used by the dedicated 90-Second Calm Reset page.
 */
export class CalmAudioEngine {
  private mixer = new CalmSoundMixer();
  private currentMode: SoundMode = 'off';

  public setMode(mode: SoundMode): void {
    if (mode === this.currentMode) return;
    this.currentMode = mode;

    if (mode === 'off') {
      this.mixer.stopAll();
      return;
    }

    this.mixer.applyPreset({ [mode]: 72 });
  }

  public playGentleChime(): void {
    if (this.currentMode === 'off') return;
    this.mixer.playBellChime();
  }

  public getMode(): SoundMode {
    return this.currentMode;
  }

  public stop(): void {
    this.currentMode = 'off';
    this.mixer.stopAll();
  }
}
