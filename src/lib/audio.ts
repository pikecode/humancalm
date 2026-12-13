export type SoundMode =
  | 'off'
  | 'rain'
  | 'wind'
  | 'ocean'
  | 'stream'
  | 'temple'
  | 'fire'
  | 'pink';

export type TrackId =
  | 'rain'
  | 'wind'
  | 'fire'
  | 'ocean'
  | 'stream'
  | 'temple'
  | 'cafe'
  | 'pink';

export type MixerVolumes = Record<TrackId, number>; // 0 to 100

interface TrackRuntime {
  gain: GainNode;
  nodes: AudioNode[];
  timers: number[];
}

function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints ?? 0) > 1)
  );
}

/**
 * Keeps iOS/iPadOS AVAudioSession in Playback mode via a tiny in-memory silent WAV
 * so Web Audio soundscapes & voice clips remain audible even when the physical
 * iPhone silent/mute switch is turned on (Safari, WeChat, X, Chrome iOS).
 */
class IosAudioSessionKeeper {
  private el: HTMLAudioElement | null = null;
  private blobUrl: string | null = null;

  private ensureElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || !isIOSDevice()) return null;
    if (this.el) return this.el;

    try {
      const sampleRate = 8000;
      const numSamples = 2000; // 0.25s valid 8-bit mono silent WAV
      const buf = new ArrayBuffer(44 + numSamples);
      const view = new DataView(buf);
      const bytes = new Uint8Array(buf);
      const writeStr = (offset: number, s: string) => {
        for (let i = 0; i < s.length; i++) bytes[offset + i] = s.charCodeAt(i);
      };
      writeStr(0, 'RIFF');
      view.setUint32(4, 36 + numSamples, true);
      writeStr(8, 'WAVE');
      writeStr(12, 'fmt ');
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true);
      view.setUint16(22, 1, true);
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate, true);
      view.setUint16(32, 1, true);
      view.setUint16(34, 8, true);
      writeStr(36, 'data');
      view.setUint32(40, numSamples, true);
      bytes.fill(0x80, 44);

      this.blobUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
      const audio = document.createElement('audio');
      audio.src = this.blobUrl;
      audio.loop = true;
      audio.preload = 'auto';
      audio.setAttribute('playsinline', '');
      audio.setAttribute('webkit-playsinline', '');
      audio.volume = 0.01;
      this.el = audio;
      return audio;
    } catch {
      return null;
    }
  }

  public activate(): void {
    const el = this.ensureElement();
    if (!el) return;
    if (!el.paused) return;
    try {
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        void p.catch(() => undefined);
      }
    } catch {
      // Ignore if outside user gesture
    }
  }

  public deactivate(): void {
    if (!this.el) return;
    try {
      this.el.pause();
    } catch {
      // Ignore
    }
  }
}

const iosSessionKeeper = new IosAudioSessionKeeper();

function setIosAudioSessionPlayback(): void {
  try {
    const nav = navigator as Navigator & {
      audioSession?: { type: string };
    };
    if (nav.audioSession && nav.audioSession.type !== 'playback') {
      nav.audioSession.type = 'playback';
    }
  } catch {
    // Unsupported browser — ignore safely
  }
}

function decodeAudioBuffer(ctx: AudioContext, arr: ArrayBuffer): Promise<AudioBuffer> {
  return new Promise((resolve, reject) => {
    const maybePromise = ctx.decodeAudioData(
      arr.slice(0),
      (decoded) => resolve(decoded),
      (err) => reject(err ?? new Error('decodeAudioData failed'))
    );
    if (maybePromise && typeof maybePromise.then === 'function') {
      maybePromise.then(resolve, reject);
    }
  });
}

function createAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  // Allow Web Audio playback on iOS Safari even if the hardware silent switch is toggled
  setIosAudioSessionPlayback();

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
 * 8-Channel Real-Time Web Audio Ambient Sound Mixer for the Calm Focus Desk.
 * Supports simultaneous mixing of rain, forest wind, fireplace, ocean surf,
 * spring brook, temple bell & woodfish, warm room ambience, and velvety pink
 * noise — with subtle stereo soundstage placement and zero external audio downloads.
 */
const TRACK_PAN: Record<TrackId, number> = {
  rain: 0,
  wind: -0.18,
  fire: 0.08,
  ocean: 0,
  stream: -0.26,
  temple: 0.28,
  cafe: -0.1,
  pink: 0,
};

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
    stream: 0,
    temple: 0,
    cafe: 0,
    pink: 0,
  };
  private masterVolume = 0.92;
  private duckFactor = 1;
  private sleepFactor = 1;
  private muted = false;

  public getAudioNodes(): { ctx: AudioContext; output: AudioNode } | null {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    return { ctx, output: this.limiter ?? ctx.destination };
  }

  private getEffectiveMasterGain(): number {
    return this.muted ? 0 : this.masterVolume * this.duckFactor * this.sleepFactor;
  }

  private ensureContext(): AudioContext | null {
    setIosAudioSessionPlayback();
    if (!this.ctx) {
      this.ctx = createAudioContext();
    }
    if (!this.ctx) return null;

    if (this.ctx.state !== 'running') {
      void this.ctx.resume().catch(() => undefined);
    }

    if (!this.masterGain) {
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.getEffectiveMasterGain();

      // Soft dynamics limiter prevents clipping even if all 8 channels are at 100%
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

  /**
   * Must be called synchronously inside a user tap/click handler on mobile browsers
   * (iOS Safari, WeChat, X in-app browser, Android Chrome) to unlock AudioContext
   * and bypass the physical iPhone mute switch.
   */
  public unlock(): void {
    iosSessionKeeper.activate();
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state !== 'running') {
      void ctx.resume().catch(() => undefined);
    }
    try {
      const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // Safe ignore
    }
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
      ocean: 1.28,
      stream: 1.18,
      temple: 1.15,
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

    const nodes: AudioNode[] = [];
    const timers: number[] = [];

    const panValue = TRACK_PAN[id] ?? 0;
    if (panValue !== 0 && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.value = panValue;
      gain.connect(panner);
      panner.connect(this.masterGain);
      nodes.push(panner);
    } else {
      gain.connect(this.masterGain);
    }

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
      // Deep rhythmic ocean swell + frothy shoreline surf wash receding softly
      const src = ctx.createBufferSource();
      src.buffer = this.pinkBuffer;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 520;
      lp.Q.value = 0.55;

      const swellGain = ctx.createGain();
      swellGain.gain.value = 0.72;

      const waveLfo = ctx.createOscillator();
      waveLfo.type = 'sine';
      waveLfo.frequency.value = 0.105; // ~9.5 sec unhurried surf cycle

      const waveFreqGain = ctx.createGain();
      waveFreqGain.gain.value = 340;
      waveLfo.connect(waveFreqGain);
      waveFreqGain.connect(lp.frequency);

      const waveAmpGain = ctx.createGain();
      waveAmpGain.gain.value = 0.36;
      waveLfo.connect(waveAmpGain);
      waveAmpGain.connect(swellGain.gain);

      src.connect(lp);
      lp.connect(swellGain);
      swellGain.connect(gain);

      // Gentle upper surf foam crest riding the wave peak
      const foamSrc = ctx.createBufferSource();
      foamSrc.buffer = this.pinkBuffer;
      foamSrc.loop = true;

      const foamBp = ctx.createBiquadFilter();
      foamBp.type = 'bandpass';
      foamBp.frequency.value = 1150;
      foamBp.Q.value = 0.65;

      const foamGain = ctx.createGain();
      foamGain.gain.value = 0.14;

      const foamAmpLfo = ctx.createGain();
      foamAmpLfo.gain.value = 0.13;
      waveLfo.connect(foamAmpLfo);
      foamAmpLfo.connect(foamGain.gain);

      foamSrc.connect(foamBp);
      foamBp.connect(foamGain);
      foamGain.connect(gain);

      src.start();
      foamSrc.start();
      waveLfo.start();
      nodes.push(
        src,
        lp,
        swellGain,
        waveLfo,
        waveFreqGain,
        waveAmpGain,
        foamSrc,
        foamBp,
        foamGain,
        foamAmpLfo
      );
    } else if (id === 'stream') {
      // Babbling mountain brook bed (two drifting water bands) + real upward-chirp water droplets
      const srcA = ctx.createBufferSource();
      srcA.buffer = this.pinkBuffer;
      srcA.loop = true;

      const bpA = ctx.createBiquadFilter();
      bpA.type = 'bandpass';
      bpA.frequency.value = 820;
      bpA.Q.value = 0.72;

      const lfoA = ctx.createOscillator();
      lfoA.type = 'sine';
      lfoA.frequency.value = 0.23;
      const lfoAGain = ctx.createGain();
      lfoAGain.gain.value = 240;
      lfoA.connect(lfoAGain);
      lfoAGain.connect(bpA.frequency);

      const bedAGain = ctx.createGain();
      bedAGain.gain.value = 0.62;
      srcA.connect(bpA);
      bpA.connect(bedAGain);
      bedAGain.connect(gain);

      const srcB = ctx.createBufferSource();
      srcB.buffer = this.pinkBuffer;
      srcB.loop = true;

      const bpB = ctx.createBiquadFilter();
      bpB.type = 'bandpass';
      bpB.frequency.value = 2100;
      bpB.Q.value = 1.1;

      const lfoB = ctx.createOscillator();
      lfoB.type = 'sine';
      lfoB.frequency.value = 0.37;
      const lfoBGain = ctx.createGain();
      lfoBGain.gain.value = 520;
      lfoB.connect(lfoBGain);
      lfoBGain.connect(bpB.frequency);

      const bedBGain = ctx.createGain();
      bedBGain.gain.value = 0.28;
      srcB.connect(bpB);
      bpB.connect(bedBGain);
      bedBGain.connect(gain);

      srcA.start();
      srcB.start();
      lfoA.start();
      lfoB.start();
      nodes.push(srcA, bpA, lfoA, lfoAGain, bedAGain, srcB, bpB, lfoB, lfoBGain, bedBGain);

      // Minnaert acoustic bubble resonance: real spring water "叮咚" droplets chirp UPWARD in frequency
      const bubbleTimer = window.setInterval(() => {
        if (!this.ctx || !this.tracks.has('stream') || this.muted || this.ctx.state !== 'running') return;
        if (Math.random() > 0.58) return;

        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const bg = this.ctx.createGain();
        osc.type = 'sine';

        const baseF = 580 + Math.random() * 920;
        const dur = 0.032 + Math.random() * 0.036;
        osc.frequency.setValueAtTime(baseF, t);
        osc.frequency.exponentialRampToValueAtTime(baseF * (1.42 + Math.random() * 0.38), t + dur);

        const peak = 0.08 + Math.random() * 0.11;
        bg.gain.setValueAtTime(0.0001, t);
        bg.gain.linearRampToValueAtTime(peak, t + 0.006);
        bg.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.015);

        osc.connect(bg);
        bg.connect(gain);
        osc.start(t);
        osc.stop(t + dur + 0.025);
      }, 240);
      timers.push(bubbleTimer);
    } else if (id === 'temple') {
      // Quiet wooden temple sanctuary air + distant bronze temple bell + occasional soft wooden fish (木鱼)
      const src = ctx.createBufferSource();
      src.buffer = this.brownBuffer;
      src.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      lp.Q.value = 0.45;

      const hallGain = ctx.createGain();
      hallGain.gain.value = 0.38;
      src.connect(lp);
      lp.connect(hallGain);
      hallGain.connect(gain);
      src.start();
      nodes.push(src, lp, hallGain);

      const strikeTempleBell = () => {
        if (!this.ctx || !this.tracks.has('temple') || this.muted || this.ctx.state !== 'running') return;
        const t = this.ctx.currentTime;
        // Warm distant bronze bell inharmonic partials (G3 fundamental + gentle metallic overtones)
        const baseFreq = Math.random() > 0.45 ? 196.0 : 220.0;
        const partials = [
          { ratio: 1.0, amp: 0.24, dur: 6.8 },
          { ratio: 2.01, amp: 0.095, dur: 4.9 },
          { ratio: 2.756, amp: 0.055, dur: 3.4 },
          { ratio: 4.07, amp: 0.024, dur: 2.1 },
        ];
        partials.forEach(({ ratio, amp, dur }) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const pg = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(baseFreq * ratio, t);
          pg.gain.setValueAtTime(0.0001, t);
          pg.gain.linearRampToValueAtTime(amp, t + 0.045);
          pg.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          osc.connect(pg);
          pg.connect(gain);
          osc.start(t);
          osc.stop(t + dur + 0.12);
        });
      };

      const strikeWoodFish = () => {
        if (!this.ctx || !this.tracks.has('temple') || this.muted || this.ctx.state !== 'running') return;
        const t = this.ctx.currentTime;
        // Soft distant hollow temple wooden-fish (木鱼) resonance
        const osc = this.ctx.createOscillator();
        const wg = this.ctx.createGain();
        osc.type = 'triangle';
        const f = 430 + Math.random() * 45;
        osc.frequency.setValueAtTime(f * 1.18, t);
        osc.frequency.exponentialRampToValueAtTime(f, t + 0.022);

        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = f * 1.15;
        bp.Q.value = 3.2;

        wg.gain.setValueAtTime(0.0001, t);
        wg.gain.linearRampToValueAtTime(0.16, t + 0.005);
        wg.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);

        osc.connect(bp);
        bp.connect(wg);
        wg.connect(gain);
        osc.start(t);
        osc.stop(t + 0.19);
      };

      // First gentle distant bell arrives ~0.6s after turning track on so user hears temple ambience immediately
      const introTimer = window.setTimeout(strikeTempleBell, 600);
      timers.push(introTimer);

      const bellTimer = window.setInterval(() => {
        if (Math.random() < 0.62) strikeTempleBell();
      }, 11500);
      timers.push(bellTimer);

      const woodTimer = window.setInterval(() => {
        if (Math.random() < 0.42) strikeWoodFish();
      }, 4800);
      timers.push(woodTimer);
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
    if (ctx.state !== 'running') {
      void ctx.resume().then(() => {
        if (this.tracks.has(id)) {
          gain.gain.setTargetAtTime(this.gainForTrack(id, this.volumes[id]), ctx.currentTime, 0.16);
        }
      }).catch(() => undefined);
    }

    this.tracks.set(id, { gain, nodes, timers });
  }

  private stopTrack(id: TrackId): void {
    const runtime = this.tracks.get(id);
    if (!runtime) return;
    this.tracks.delete(id);

    runtime.timers.forEach((timerId) => {
      window.clearInterval(timerId);
      window.clearTimeout(timerId);
    });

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
      if (!this.hasActiveSound()) {
        iosSessionKeeper.deactivate();
      }
      return;
    }

    iosSessionKeeper.activate();
    if (this.sleepFactor < 1) {
      this.setSleepEnvelope(1, 0.16);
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
    const all: TrackId[] = [
      'rain',
      'wind',
      'fire',
      'ocean',
      'stream',
      'temple',
      'cafe',
      'pink',
    ];
    this.muted = false;
    this.sleepFactor = 1;
    this.unlock();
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
    if (!mute) {
      if (this.sleepFactor < 1) this.sleepFactor = 1;
      this.unlock();
    } else {
      iosSessionKeeper.deactivate();
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.getEffectiveMasterGain(), now, 0.12);
  }

  /**
   * Smoothly scales master output during a sleep-timer fade-out (1 -> 0)
   * without touching individual track slider values.
   */
  public setSleepEnvelope(factor: number, timeConstant = 0.28): void {
    this.sleepFactor = Math.max(0, Math.min(1, factor));
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(
      this.getEffectiveMasterGain(),
      now,
      timeConstant
    );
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
    iosSessionKeeper.activate();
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

    if (ctx.state !== 'running') {
      void ctx.resume().then(trigger).catch(() => undefined);
    } else {
      trigger();
    }
  }

  public playBreathPhaseChime(phase: 'inhale' | 'hold' | 'exhale'): void {
    iosSessionKeeper.activate();
    const ctx = this.ensureContext();
    if (!ctx) return;

    const trigger = () => {
      const now = ctx.currentTime;
      const spec =
        phase === 'inhale'
          ? { freq: 392.0, overtone: 784.0, amp: 0.1, dur: 1.5 } // G4 gentle lift
          : phase === 'hold'
            ? { freq: 493.88, overtone: 987.77, amp: 0.075, dur: 1.3 } // B4 light suspension
            : { freq: 329.63, overtone: 659.25, amp: 0.1, dur: 1.9 }; // E4 grounding release

      [
        { f: spec.freq, a: spec.amp, d: spec.dur },
        { f: spec.overtone, a: spec.amp * 0.2, d: spec.dur * 0.6 },
      ].forEach(({ f, a, d }) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(a, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + d);
        osc.connect(g);
        g.connect(this.limiter ?? ctx.destination);
        osc.start(now);
        osc.stop(now + d + 0.08);
      });
    };

    if (ctx.state !== 'running') {
      void ctx.resume().then(trigger).catch(() => undefined);
    } else {
      trigger();
    }
  }

  public playBellChime(): void {
    iosSessionKeeper.activate();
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

    if (ctx.state !== 'running') {
      void ctx.resume().then(trigger).catch(() => undefined);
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
    this.sleepFactor = 1;
    iosSessionKeeper.deactivate();
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.getEffectiveMasterGain(), now, 0.12);
    }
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
  private inFlightVoiceFetches = new Map<string, Promise<AudioBuffer | null>>();
  private activeVoiceSource: AudioBufferSourceNode | null = null;
  private activeVoiceGain: GainNode | null = null;
  private activeHtmlAudio: HTMLAudioElement | null = null;
  private voiceDelayTimer: number | null = null;
  private voiceRequestToken = 0;

  public unlock(): void {
    this.mixer.unlock();
  }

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

  public playBreathPhaseChime(phase: 'inhale' | 'hold' | 'exhale'): void {
    this.mixer.playBreathPhaseChime(phase);
  }

  public playGentleChime(force = false): void {
    if (!force && this.currentMode === 'off') return;
    this.mixer.playBellChime();
  }

  private async fetchVoiceBuffer(url: string): Promise<AudioBuffer | null> {
    if (this.voiceBuffers.has(url)) {
      return this.voiceBuffers.get(url) ?? null;
    }
    const existing = this.inFlightVoiceFetches.get(url);
    if (existing) return existing;

    const nodes = this.mixer.getAudioNodes();
    if (!nodes) return null;

    const task = (async (): Promise<AudioBuffer | null> => {
      try {
        const res = await fetch(url);
        if (res.status === 404) {
          this.voiceBuffers.set(url, null);
          return null;
        }
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        const decoded = await decodeAudioBuffer(nodes.ctx, arr);
        this.voiceBuffers.set(url, decoded);
        return decoded;
      } catch {
        // Do NOT permanently poison cache on transient network / decode hiccups
        return null;
      } finally {
        this.inFlightVoiceFetches.delete(url);
      }
    })();

    this.inFlightVoiceFetches.set(url, task);
    return task;
  }

  /**
   * Lazily probes and caches guided voice clips for the active practice mode.
   * Returns true if at least one voice clip is available, false if the voice pack is not deployed yet.
   */
  public async preloadVoiceClips(urls: string[]): Promise<boolean> {
    if (urls.length === 0) return false;
    const first = await this.fetchVoiceBuffer(urls[0]);
    if (!first) {
      return false;
    }
    // Preload the rest quietly in background
    void Promise.all(urls.slice(1).map((u) => this.fetchVoiceBuffer(u)));
    return true;
  }

  private playViaHtmlAudioFallback(url: string, token: number, onUnavailable?: () => void): void {
    try {
      const el = new Audio(url);
      el.setAttribute('playsinline', '');
      el.setAttribute('webkit-playsinline', '');
      el.volume = 0.95;
      this.activeHtmlAudio = el;
      this.mixer.setAmbientDucking(true);
      el.onended = () => {
        if (this.activeHtmlAudio === el) {
          this.activeHtmlAudio = null;
          this.mixer.setAmbientDucking(false);
        }
      };
      el.onerror = () => {
        if (this.activeHtmlAudio === el) {
          this.activeHtmlAudio = null;
          this.mixer.setAmbientDucking(false);
        }
        if (token === this.voiceRequestToken) onUnavailable?.();
      };
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        void p.catch(() => {
          if (this.activeHtmlAudio === el) {
            this.activeHtmlAudio = null;
            this.mixer.setAmbientDucking(false);
          }
        });
      }
    } catch {
      onUnavailable?.();
    }
  }

  /**
   * Plays a warm spoken guidance clip (optionally delayed so a bowl chime rings cleanly first),
   * smoothly ducking background ambience while speaking. Falls back to HTMLAudioElement if
   * Web Audio decoding fails on an older mobile WebView.
   */
  public playVoiceClip(
    url: string,
    opts?: { delayMs?: number; onUnavailable?: () => void }
  ): void {
    this.stopVoice();
    iosSessionKeeper.activate();
    const token = ++this.voiceRequestToken;
    const delayMs = opts?.delayMs ?? 0;

    const run = async () => {
      const buffer = await this.fetchVoiceBuffer(url);
      if (token !== this.voiceRequestToken) return;
      if (!buffer) {
        if (this.voiceBuffers.get(url) === null) {
          opts?.onUnavailable?.();
        } else {
          this.playViaHtmlAudioFallback(url, token, opts?.onUnavailable);
        }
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

      if (ctx.state !== 'running') {
        void ctx.resume().then(startPlayback).catch(() => {
          this.playViaHtmlAudioFallback(url, token, opts?.onUnavailable);
        });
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

    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.pause();
        this.activeHtmlAudio.src = '';
      } catch {
        // Ignore
      }
      this.activeHtmlAudio = null;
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
