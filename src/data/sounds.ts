import type { MixerVolumes } from '../lib/audio';
import type { BilingualText } from './quiz';

export type SoundSceneSlug = 'rain' | 'temple' | 'ocean' | 'fireplace';

export interface SoundLandingScene {
  slug: SoundSceneSlug;
  shortLabel: BilingualText;
  eyebrow: BilingualText;
  headline: BilingualText;
  subtitle: BilingualText;
  metaTitle: BilingualText;
  metaDescription: BilingualText;
  mix: Partial<MixerVolumes>;
}

export const SOUND_LANDING_SCENES: SoundLandingScene[] = [
  {
    slug: 'rain',
    shortLabel: { en: 'Soft Rain', zh: '窗外细雨' },
    eyebrow: { en: 'Ambient Rain · Zero Login', zh: '在线雨声白噪音 · 免登录' },
    headline: {
      en: 'Soft Rain & Warm Study',
      zh: '窗外细雨与安静书房',
    },
    subtitle: {
      en: 'Gentle rainfall synthesized live in your browser with soft droplets and indoor warmth — ready for deep reading, writing, or winding down.',
      zh: '由浏览器实时合成的绵密窗外细雨与柔和书房暖噪，零音频下载，适合深度阅读、专注写作或睡前听雨。',
    },
    metaTitle: {
      en: 'Soft Rain Sound Online — Free Ambient Rain & Focus Desk | HumanCalm',
      zh: '在线雨声白噪音 — 免费免登录窗外细雨与专注工作台 | HumanCalm',
    },
    metaDescription: {
      en: 'Listen to continuous soft rain synthesized live in your browser. Zero login, zero ads, sleep fade-out timer, and an 8-track ambient mixer.',
      zh: '打开即听的实时合成窗外细雨白噪音，零登录无广告，支持睡前定时淡出与 8 轨环境音自由混音。',
    },
    mix: { rain: 62, cafe: 24, wind: 14 },
  },
  {
    slug: 'temple',
    shortLabel: { en: 'Quiet Temple', zh: '古寺禅韵' },
    eyebrow: { en: 'Temple Bell & Brook · Zero Login', zh: '古寺梵钟木鱼 · 免登录' },
    headline: {
      en: 'Quiet Temple & Mountain Brook',
      zh: '古寺梵钟与山涧听泉',
    },
    subtitle: {
      en: 'Distant resonant temple bells, gentle unhurried wood chime, and a babbling mountain stream placed softly across stereo space.',
      zh: '远景清越梵钟、舒缓轻柔木鱼与山涧泉水叮咚，带有轻度双耳空间层次，戴上耳机如置身安静山寺。',
    },
    metaTitle: {
      en: 'Quiet Temple Bell & Brook Soundscape — Free Online Focus Sound | HumanCalm',
      zh: '古寺梵钟木鱼与山泉白噪音 — 免费在线静心专注声景 | HumanCalm',
    },
    metaDescription: {
      en: 'Calm your mind with live-synthesized distant temple bells, soft wood chime, and mountain spring water. Free, zero login, with sleep fade-out timer.',
      zh: '纯浏览器实时合成古寺梵钟、轻柔木鱼与山涧清泉，免登录零弹窗，支持专注计时与睡前渐弱关闭。',
    },
    mix: { temple: 58, stream: 50, wind: 18 },
  },
  {
    slug: 'ocean',
    shortLabel: { en: 'Ocean Surf', zh: '海水涛声' },
    eyebrow: { en: 'Ocean Waves · Zero Login', zh: '在线海浪白噪音 · 免登录' },
    headline: {
      en: 'Unhurried Ocean Surf & Coastal Breeze',
      zh: '慢节奏海水涛声与海风',
    },
    subtitle: {
      en: 'Slow, rhythmic rolling ocean swells and receding shoreline surf — ideal for easing evening restlessness or settling into unhurried sleep.',
      zh: '约九秒一次的舒缓海浪涌动与细密退潮浪花，配微弱林风，适合晚间卸下疲惫、静读或睡前助眠。',
    },
    metaTitle: {
      en: 'Ocean Waves Sound Online — Free Surf White Noise for Sleep & Focus | HumanCalm',
      zh: '在线海水涛声白噪音 — 免费海浪助眠与专注背景音 | HumanCalm',
    },
    metaDescription: {
      en: 'Relax with slow rolling ocean surf synthesized live in your browser. Zero downloads, zero popups, built-in 15/30/60-minute sleep fade-out timer.',
      zh: '舒缓起伏的海浪与海岸涛声，零音频下载免登录，内置 15/30/60 分钟睡前定时渐弱关闭。',
    },
    mix: { ocean: 66, wind: 22 },
  },
  {
    slug: 'fireplace',
    shortLabel: { en: 'Fireplace', zh: '暖炉柴火' },
    eyebrow: { en: 'Crackling Hearth · Zero Login', zh: '壁炉柴火白噪音 · 免登录' },
    headline: {
      en: 'Warm Fireplace & Pine Cabin',
      zh: '松林木屋与暖炉柴火',
    },
    subtitle: {
      en: 'Low cozy hearth rumble and crisp organic wood crackles paired with distant pine wind — a quiet cabin refuge right in your browser tab.',
      zh: '低沉温暖的炉火暗涌与轻脆随机柴火噼啪声，叠加窗外松风与微雨，在浏览器里留一间温暖木屋。',
    },
    metaTitle: {
      en: 'Fireplace Crackling Sound Online — Cozy Cabin White Noise | HumanCalm',
      zh: '在线壁炉柴火白噪音 — 温暖木屋噼啪声助眠与专注 | HumanCalm',
    },
    metaDescription: {
      en: 'Listen to a warm crackling fireplace synthesized in real time via Web Audio API. Free, zero login, with custom mix saving and sleep fade-out.',
      zh: '浏览器实时合成暖炉柴火与松林微风，免费免登录，支持收藏个人声音配方与睡前定时淡出。',
    },
    mix: { fire: 62, wind: 28, rain: 16 },
  },
];

export function getSoundScenePath(lang: 'en' | 'zh', slug: SoundSceneSlug): string {
  return lang === 'zh' ? `/zh/sounds/${slug}` : `/sounds/${slug}`;
}
