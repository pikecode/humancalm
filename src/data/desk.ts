import type { TrackId, MixerVolumes } from '../lib/audio';
import type { BilingualText } from './quiz';

export interface SoundTrackMeta {
  id: TrackId;
  label: BilingualText;
  hint: BilingualText;
  defaultOnVolume: number;
}

export interface SoundPreset {
  id: string;
  label: BilingualText;
  volumes: Partial<MixerVolumes>;
}

export interface FocusModeOption {
  id: 'short' | 'focus' | 'deep' | 'rest';
  minutes: number;
  label: BilingualText;
}

export const SOUND_TRACKS: SoundTrackMeta[] = [
  {
    id: 'rain',
    label: { en: 'Soft Rain', zh: '窗外细雨' },
    hint: { en: 'Gentle rainfall & drops', zh: '绵密轻雨与雨滴' },
    defaultOnVolume: 60,
  },
  {
    id: 'wind',
    label: { en: 'Forest Wind', zh: '松林微风' },
    hint: { en: 'Slow pine canopy sway', zh: '缓慢掠过树梢的风' },
    defaultOnVolume: 55,
  },
  {
    id: 'fire',
    label: { en: 'Fireplace', zh: '暖炉柴火' },
    hint: { en: 'Low hearth & soft crackle', zh: '低沉炉火与轻脆噼啪' },
    defaultOnVolume: 50,
  },
  {
    id: 'ocean',
    label: { en: 'Ocean Tide', zh: '海浪潮汐' },
    hint: { en: 'Unhurried rolling waves', zh: '缓慢涨落的海岸潮声' },
    defaultOnVolume: 60,
  },
  {
    id: 'cafe',
    label: { en: 'Quiet Room', zh: '书房暖噪' },
    hint: { en: 'Warm indoor ambience', zh: '安静书房的柔和底噪' },
    defaultOnVolume: 50,
  },
  {
    id: 'pink',
    label: { en: 'Warm Pink', zh: '专注粉噪' },
    hint: { en: 'Velvety focus blanket', zh: '柔顺护耳的深度白噪' },
    defaultOnVolume: 50,
  },
];

export const SOUND_PRESETS: SoundPreset[] = [
  {
    id: 'library',
    label: { en: 'Rainy Library', zh: '雨天书房' },
    volumes: { rain: 65, fire: 35, pink: 20 },
  },
  {
    id: 'cabin',
    label: { en: 'Pine Cabin', zh: '松林木屋' },
    volumes: { wind: 62, fire: 54 },
  },
  {
    id: 'coast',
    label: { en: 'Coastal Calm', zh: '海边静读' },
    volumes: { ocean: 74, wind: 26 },
  },
  {
    id: 'focus',
    label: { en: 'Deep Focus', zh: '深度专注' },
    volumes: { pink: 56, rain: 28, cafe: 22 },
  },
];

export const FOCUS_MODES: FocusModeOption[] = [
  { id: 'short', minutes: 15, label: { en: '15m', zh: '15 分钟' } },
  { id: 'focus', minutes: 25, label: { en: '25m', zh: '25 分钟' } },
  { id: 'deep', minutes: 45, label: { en: '45m', zh: '45 分钟' } },
  { id: 'rest', minutes: 5, label: { en: '5m Rest', zh: '5 分钟小憩' } },
];

export const WORRY_CHIPS: BilingualText[] = [
  {
    en: 'Too many new AI tools to keep up with',
    zh: '新 AI 工具太多，总觉得学不过来',
  },
  {
    en: 'Feeling behind before the day even starts',
    zh: '一天还没开始就觉得自己落后了',
  },
  {
    en: 'Too many open tabs and scattered focus',
    zh: '标签页开了一堆，脑子很乱静不下',
  },
];

export const RELEASE_WHISPERS: BilingualText[] = [
  {
    en: 'Released. That thought does not get to rent space in your head today.',
    zh: '已飘散。这个念头今天不再占用你的注意力。',
  },
  {
    en: 'Cleared. Notice how a little quiet space just opened back up.',
    zh: '已清空。感受一下，脑海里刚刚腾出了一小块安静的空地。',
  },
  {
    en: 'Let go. You only need to tend to the one human thing in front of you.',
    zh: '放下了。此刻你只需要专心照顾眼前这一件小事。',
  },
];

export const DAILY_ANCHORS: BilingualText[] = [
  {
    en: 'You do not need to move at software speed to live a meaningful day.',
    zh: '你不必按软件迭代的速度奔跑，也能过好踏实清晰的一天。',
  },
  {
    en: 'Attention is not a race to win; it is a garden to protect.',
    zh: '注意力不是一场需要抢跑的竞赛，而是一座值得守护的花园。',
  },
  {
    en: 'One finished, unhurried task heals more anxiety than twenty saved articles.',
    zh: '静下心完成手头一件小事，比收藏二十篇“必看指南”更解焦虑。',
  },
  {
    en: 'Missing today’s viral release will not make you obsolete tomorrow.',
    zh: '错过今天刷屏的新发布，并不会让你明天就被时代淘汰。',
  },
  {
    en: 'Drop your shoulders. Unclench your jaw. Come back to human speed.',
    zh: '放下耸起的肩膀，松开微紧的牙关，回到属于人类的呼吸速度。',
  },
];
