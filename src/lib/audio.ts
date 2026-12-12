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

  // Allow Web Audio playback on iOS Safari even if the hardware silent switch is toggled
  try {
    const nav = navigator as Navigator & {
      audioSession?: { type: string };
    };
    if (nav.audioSession) {
      nav.audioSession.type = 'playback';
    }
  } catch {
    // Unsupported browser — ignore safely
  }

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  return AudioCtx ? new AudioCtx() : null;
}

/**
 * Removes DC offset and normalizes buffer RMS so synthesized noise beds
 * sit at a consistent, comfortably audible level (~ -12 dBFS) without clipping.
 */
function normalizeBuffer(buffer: AudioBuffer, targetRms = 0.24, maxPeak = 0.88): void {
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch);
    const len = data.length;

    let sum = 0;
    for (let i = 0; i < len; i++) sum += data[i];
    const mean = sum / len;

    let sqSum = 0;
    let peak = 0;
    for (let i = 0; i < len; i++) {
      const v = data[i] - mean;
      data[i] = v;
      sqSum += v * v;
      const abs = Math.abs(v);
      if (abs > peak) peak = abs;
    }

    const rms = Math.sqrt(sqSum / len) || 1;
    let scale = targetRms / rms;
    if (peak * scale > maxPeak) {
      scale = maxPeak / peak;
    }

    for (let i = 0; i < len; i++) {
      data[i] *= scale;
    }
  }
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
      data[i] = pink;
    }
  }

  normalizeBuffer(buffer, 0.24, 0.88);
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
      lastOut = (lastOut + 0.025 * white) / 1.025;
      data[i] = lastOut;
    }
  }

  normalizeBuffer(buffer, 0.26, 0.88);
  return buffer;
}

function createCracklePool(ctx: AudioContext, count = 6): AudioBuffer[] {
  const pool: AudioBuffer[] = [];
  for (let n = 0; n < count; n++) {
    const dur = 0.012 + (n / Math.max(1, count - 1)) * 0.02;
    const burstLen = Math.max(64, Math.floor(ctx.sampleRate * dur));
    const burst = ctx.createBuffer(1, burstLen, ctx.sampleRate);
    const ch = burst.getChannelData(0);
    for (let i = 0; i < burstLen; i++) {
      const env = Math.pow(1 - i / burstLen, 2.0);
      ch[i] = (Math.random() * 2 - 1) * env;
    }
    pool.push(burst);
  }
  return pool;
}

/**
 * 6-Channel Real-Time Web Audio Ambient Sound Mixer for the Calm Focus Desk.
 * Supports simultaneous mixing of rain, forest wind, fireplace, ocean tide,
 * warm room ambience, and velvety pink noise — zero external audio downloads.
 */
export class CalmSoundMixer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private limiter: DynamicsCompressorNode | null = null;
  private pinkBuffer: AudioBuffer | null = null;
  private brownBuffer: AudioBuffer | null = null;
  private cracklePool: AudioBuffer[] = [];
  private tracks = new Map<TrackId, TrackRuntime>();
  private volumes: MixerVolumes = {
    rain: 0,
    wind: 0,
    fire: 0,
    ocean: 0,
    cafe: 0,
    pink: 0,
  };
  private masterVolume = 0.92;
  private duckFactor = 1;
  private muted = false;

  public getAudioNodes(): { ctx: AudioContext; output: AudioNode } | null {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    return { ctx, output: this.limiter ?? ctx.destination };
  }

  private getEffectiveMasterGain(): number {
    return this.muted ? 0 : this.masterVolume * this.duckFactor;
  }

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
      this.masterGain.gain.value = this.getEffectiveMasterGain();

      // Soft dynamics limiter prevents clipping even if all 6 channels are at 100%
      this.limiter = this.ctx.createDynamicsCompressor();
      this.limiter.threshold.value = -10;
      this.limiter.knee.value = 18;
      this.limiter.ratio.value = 6;
      this.limiter.attack.value = 0.01;
      this.limiter.release.value = 0.2;

      this.masterGain.connect(this.limiter);
      this.limiter.connect(this.ctx.destination);
    }

    if (!this.pinkBuffer) {
      this.pinkBuffer = createPinkNoiseBuffer(this.ctx, 8);
    }
    if (!this.brownBuffer) {
      this.brownBuffer = createBrownNoiseBuffer(this.ctx, 8);
    }
    if (this.cracklePool.length === 0) {
      this.cracklePool = createCracklePool(this.ctx, 6);
    }

    return this.ctx;
  }

  private gainForTrack(id: TrackId, pct: number): number {
    const norm = Math.max(0, Math.min(100, pct)) / 100;
    if (norm <= 0) return 0;
    const curve = Math.pow(norm, 1.35);
    // Filter-compensated ceilings so every soundscape is warm & clearly audible at 50-65%
    const ceilings: Record<TrackId, number> = {
      rain: 1.05,
      wind: 1.45,
      fire: 1.4,
      ocean: 1.25,
      cafe: 1.35,
      pink: 0.95,
    };
    return curve * ceilings[id];
  }

  private startTrack(id: TrackId, initialPct: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.pinkBuffer || !this.brownBuffer) return;

    const gain = ctx.createGain();
    const target = this.gainForTrack(id, initialPct);
    gain.gain.value = 0;
    gain.connect(this.masterGain);

    const nodes: AudioNode[] = [];
    const timers: number[] = [];

    if (id === 'rain') {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 280;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 3400;
      lp.Q.value = 0.45;

      src.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      src.start();
      nodes.push(src, hp, lp);

      const dropTimer = window.setInterval(() => {
        if (!this.ctx || !this.tracks.has('rain') || this.muted || this.ctx.state !== 'running') return;
        if (Math.random() > 0.55) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const dg = this.ctx.createGain();
        osc.type = 'sine';
        const f = 980 + Math.random() * 1650;
        osc.frequency.setValueAtTime(f, t);
        osc.frequency.exponentialRampToValueAtTime(f * 0.52, t + 0.055);

        dg.gain.setValueAtTime(0.0001, t);
        dg.gain.linearRampToValueAtTime(0.09 + Math.random() * 0.09, t + 0.007);
        dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.068);

        osc.connect(dg);
        dg.connect(gain);
        osc.start(t);
        osc.stop(t + 0.078);
      }, 210);
      timers.push(dropTimer);
    } else if (id === 'wind') {
      const src = ctx.createBufferSource();
      src.buffer = this.brownBuffer;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 280;
      bp.Q.value = 0.62;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.09;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 155;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 820;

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
      lp.frequency.value = 240;
      lp.Q.value = 0.55;

      const flickerLfo = ctx.createOscillator();
      flickerLfo.type = 'sine';
      flickerLfo.frequency.value = 0.35;
      const flickerGain = ctx.createGain();
      flickerGain.gain.value = 60;
      flickerLfo.connect(flickerGain);
      flickerGain.connect(lp.frequency);

      src.connect(lp);
      lp.connect(gain);
      src.start();
      flickerLfo.start();
      nodes.push(src, lp, flickerLfo, flickerGain);

      // Cozy crisp wood crackles (reuses pre-generated burst buffer pool for minimal GC)
      const crackleTimer = window.setInterval(() => {
        if (!this.ctx || !this.tracks.has('fire') || this.muted || this.ctx.state !== 'running') return;
        if (this.cracklePool.length === 0 || Math.random() > 0.45) return;

        const t = this.ctx.currentTime;
        const burst = this.cracklePool[Math.floor(Math.random() * this.cracklePool.length)];
        const bSrc = this.ctx.createBufferSource();
        bSrc.buffer = burst;
        bSrc.playbackRate.value = 0.85 + Math.random() * 0.35;
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'bandpass';
        hp.frequency.value = 1700 + Math.random() * 2500;
        hp.Q.value = 1.2;

        const cg = this.ctx.createGain();
        cg.gain.value = 0.45 + Math.random() * 0.4;

        bSrc.connect(hp);
        hp.connect(cg);
        cg.connect(gain);
        bSrc.start(t);
      }, 155);
      timers.push(crackleTimer);
    } else if (id === 'ocean') {
      // Slow rhythmic waves rolling in and receding
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 540;
      lp.Q.value = 0.5;

      const swellGain = ctx.createGain();
      swellGain.gain.value = 0.72;

      const waveLfo = ctx.createOscillator();
      waveLfo.type = 'sine';
      waveLfo.frequency.value = 0.11; // ~9 sec per wave cycle

      const waveFreqGain = ctx.createGain();
      waveFreqGain.gain.value = 340;
      waveLfo.connect(waveFreqGain);
      waveFreqGain.connect(lp.frequency);

      const waveAmpGain = ctx.createGain();
      waveAmpGain.gain.value = 0.34;
      waveLfo.connect(waveAmpGain);
      waveAmpGain.connect(swellGain.gain);

      src.connect(lp);
      lp.connect(swellGain);
      swellGain.connect(gain);
      src.start();
      waveLfo.start();
      nodes.push(src, lp, swellGain, waveLfo, waveFreqGain, waveAmpGain);
    } else if (id === 'cafe') {
      // Soft cozy library/study warm indoor room ambience
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 440;
      bp.Q.value = 0.52;

      const lowShelf = ctx.createBiquadFilter();
      lowShelf.type = 'lowshelf';
      lowShelf.frequency.value = 280;
      lowShelf.gain.value = 4.5;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.16;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 95;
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
      lp.frequency.value = 920;
      lp.Q.value = 0.45;

      src.connect(lp);
      lp.connect(gain);
      src.start();
      nodes.push(src, lp);
    }

    // Use setTargetAtTime so fade-in never stalls if AudioContext resumes asynchronously on Safari
    gain.gain.setTargetAtTime(target, ctx.currentTime, 0.16);
    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => {
        if (this.tracks.has(id)) {
          gain.gain.setTargetAtTime(this.gainForTrack(id, this.volumes[id]), ctx.currentTime, 0.16);
        }
      });
    }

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
        runtime.gain.gain.setTargetAtTime(0, now, 0.12);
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

    const ctx = this.ensureContext();
    if (ctx) {
      const now = ctx.currentTime;
      existing.gain.gain.cancelScheduledValues(now);
      existing.gain.gain.setTargetAtTime(this.gainForTrack(id, clamped), now, 0.1);
    }
  }

  public applyPreset(preset: Partial<MixerVolumes>): void {
    const all: TrackId[] = ['rain', 'wind', 'fire', 'ocean', 'cafe', 'pink'];
    this.muted = false;
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.getEffectiveMasterGain(), now, 0.12);
    }
    all.forEach((id) => {
      this.setTrackVolume(id, preset[id] ?? 0);
    });
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.getEffectiveMasterGain(), now, 0.12);
  }

  /**
   * Smoothly dips ambient soundscape (~ -4 dB) while gentle voice guidance speaks,
   * then glides back up once the spoken line finishes.
   */
  public setAmbientDucking(ducked: boolean): void {
    this.duckFactor = ducked ? 0.62 : 1;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(
      this.getEffectiveMasterGain(),
      now,
      ducked ? 0.24 : 0.42
    );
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

  public playStepChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const trigger = () => {
      const now = ctx.currentTime;
      // Single serene Tibetan-style bowl tone (G4 + gentle 2nd overtone)
      const partials = [
        { freq: 392.0, amp: 0.16, dur: 2.4 },
        { freq: 784.0, amp: 0.035, dur: 1.5 },
      ];
      partials.forEach(({ freq, amp, dur }) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(amp, now + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g);
        g.connect(this.limiter ?? ctx.destination);
        osc.start(now);
        osc.stop(now + dur + 0.1);
      });
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(trigger);
    } else {
      trigger();
    }
  }

  public playBellChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const trigger = () => {
      const now = ctx.currentTime;
      const notes = [392.0, 587.33, 783.99]; // Warm G4 + D5 + soft G5 harmonic bell
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);

        const amp = idx === 0 ? 0.22 : idx === 1 ? 0.13 : 0.055;
        g.gain.setValueAtTime(0.0001, now + idx * 0.11);
        g.gain.linearRampToValueAtTime(amp, now + idx * 0.11 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 3.1);

        osc.connect(g);
        g.connect(this.limiter ?? ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 3.2);
      });
    };

    if (ctx.state === 'suspended') {
      void ctx.resume().then(trigger);
    } else {
      trigger();
    }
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
 * Single-track simplified wrapper + gentle voice guidance player used by the Mindful Practice studio.
 * Supports lazy preloading of static guided voice clips with automatic ambient ducking and graceful
 * fallback to singing-bowl chimes when voice assets are absent.
 */
export class CalmAudioEngine {
  private mixer = new CalmSoundMixer();
  private currentMode: SoundMode = 'off';
  private voiceBuffers = new Map<string, AudioBuffer | null>();
  private activeVoiceSource: AudioBufferSourceNode | null = null;
  private activeVoiceGain: GainNode | null = null;
  private voiceDelayTimer: number | null = null;
  private voiceRequestToken = 0;

  public setMode(mode: SoundMode): void {
    if (mode === this.currentMode) return;
    this.currentMode = mode;

    if (mode === 'off') {
      this.mixer.stopAll();
      return;
    }

    this.mixer.applyPreset({ [mode]: 72 });
  }

  public playStepChime(): void {
    this.mixer.playStepChime();
  }

  public playGentleChime(force = false): void {
    if (!force && this.currentMode === 'off') return;
    this.mixer.playBellChime();
  }

  private async fetchVoiceBuffer(url: string): Promise<AudioBuffer | null> {
    if (this.voiceBuffers.has(url)) {
      return this.voiceBuffers.get(url) ?? null;
    }

    const nodes = this.mixer.getAudioNodes();
    if (!nodes) return null;

    try {
      const res = await fetch(url, { cache: 'force-cache' });
      if (!res.ok) {
        this.voiceBuffers.set(url, null);
        return null;
      }
      const arr = await res.arrayBuffer();
      const decoded = await nodes.ctx.decodeAudioData(arr);
      this.voiceBuffers.set(url, decoded);
      return decoded;
    } catch {
      this.voiceBuffers.set(url, null);
      return null;
    }
  }

  /**
   * Lazily probes and caches guided voice clips for the active practice mode.
   * Returns true if at least one voice clip is available, false if the voice pack is not deployed yet.
   */
  public async preloadVoiceClips(urls: string[]): Promise<boolean> {
    if (urls.length === 0) return false;
    const first = await this.fetchVoiceBuffer(urls[0]);
    if (!first) {
      // Mark remaining as unchecked so we don't spam 404 requests if pack is absent
      return false;
    }
    // Preload the rest quietly in background
    void Promise.all(urls.slice(1).map((u) => this.fetchVoiceBuffer(u)));
    return true;
  }

  /**
   * Plays a warm spoken guidance clip (optionally delayed so a bowl chime rings cleanly first),
   * smoothly ducking background ambience while speaking. Returns false if unavailable.
   */
  public playVoiceClip(
    url: string,
    opts?: { delayMs?: number; onUnavailable?: () => void }
  ): void {
    this.stopVoice();
    const token = ++this.voiceRequestToken;
    const delayMs = opts?.delayMs ?? 0;

    const run = async () => {
      const buffer = await this.fetchVoiceBuffer(url);
      if (token !== this.voiceRequestToken) return;
      if (!buffer) {
        opts?.onUnavailable?.();
        return;
      }

      const nodes = this.mixer.getAudioNodes();
      if (!nodes) return;
      const { ctx, output } = nodes;

      const startPlayback = () => {
        if (token !== this.voiceRequestToken) return;
        const src = ctx.createBufferSource();
        src.buffer = buffer;

        const gain = ctx.createGain();
        const now = ctx.currentTime;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.95, now + 0.06);

        src.connect(gain);
        gain.connect(output);

        this.activeVoiceSource = src;
        this.activeVoiceGain = gain;
        this.mixer.setAmbientDucking(true);

        src.onended = () => {
          if (this.activeVoiceSource === src) {
            this.activeVoiceSource = null;
            this.activeVoiceGain = null;
            this.mixer.setAmbientDucking(false);
          }
          try {
            src.disconnect();
            gain.disconnect();
          } catch {
            // Safe cleanup
          }
        };

        src.start(now);
      };

      if (ctx.state === 'suspended') {
        void ctx.resume().then(startPlayback);
      } else {
        startPlayback();
      }
    };

    if (delayMs > 0) {
      this.voiceDelayTimer = window.setTimeout(() => {
        this.voiceDelayTimer = null;
        void run();
      }, delayMs);
    } else {
      void run();
    }
  }

  public stopVoice(): void {
    this.voiceRequestToken += 1;
    if (this.voiceDelayTimer !== null) {
      window.clearTimeout(this.voiceDelayTimer);
      this.voiceDelayTimer = null;
    }

    const src = this.activeVoiceSource;
    const gain = this.activeVoiceGain;
    this.activeVoiceSource = null;
    this.activeVoiceGain = null;
    this.mixer.setAmbientDucking(false);

    if (src) {
      const nodes = this.mixer.getAudioNodes();
      if (nodes && gain) {
        const now = nodes.ctx.currentTime;
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setTargetAtTime(0.0001, now, 0.06);
        } catch {
          // Ignore
        }
        window.setTimeout(() => {
          try {
            src.stop();
            src.disconnect();
            gain.disconnect();
          } catch {
            // Safe cleanup
          }
        }, 220);
      } else {
        try {
          src.stop();
          src.disconnect();
        } catch {
          // Safe cleanup
        }
      }
    }
  }

  public getMode(): SoundMode {
    return this.currentMode;
  }

  public stop(): void {
    this.stopVoice();
    this.currentMode = 'off';
    this.mixer.stopAll();
  }
}
