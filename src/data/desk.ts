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
    label: { en: 'Ocean Surf', zh: '海水涛声' },
    hint: { en: 'Rolling waves & soft surf', zh: '起伏浪涌与海岸涛声' },
    defaultOnVolume: 60,
  },
  {
    id: 'stream',
    label: { en: 'Spring Brook', zh: '泉水叮咚' },
    hint: { en: 'Babbling stream & droplets', zh: '山涧溪流与清脆水滴' },
    defaultOnVolume: 58,
  },
  {
    id: 'temple',
    label: { en: 'Quiet Temple', zh: '古寺禅韵' },
    hint: { en: 'Distant bell & wood chime', zh: '远景梵钟与轻柔木鱼' },
    defaultOnVolume: 56,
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
    id: 'temple-brook',
    label: { en: 'Temple Brook', zh: '古寺听泉' },
    volumes: { temple: 58, stream: 50, wind: 18 },
  },
  {
    id: 'valley-stream',
    label: { en: 'Mountain Brook', zh: '山涧幽居' },
    volumes: { stream: 64, wind: 34, rain: 20 },
  },
  {
    id: 'focus',
    label: { en: 'Deep Focus', zh: '深度专注' },
    volumes: { pink: 56, rain: 28, cafe: 22 },
  },
];

export const FOCUS_MODES: FocusModeOption[] = [
  { id: 'short', minutes: 15, label: { en: '15m', zh: '15分' } },
  { id: 'focus', minutes: 25, label: { en: '25m', zh: '25分' } },
  { id: 'deep', minutes: 45, label: { en: '45m', zh: '45分' } },
  { id: 'rest', minutes: 5, label: { en: '5m Rest', zh: '5分小憩' } },
];

export const WORRY_CHIPS: BilingualText[] = [
  {
    en: 'Too many unfinished tasks today',
    zh: '今天的待办怎么都做不完',
  },
  {
    en: 'Mind keeps racing even when tired',
    zh: '人很累，但脑子还是停不下来',
  },
  {
    en: 'Overwhelmed by nonstop messages & feeds',
    zh: '消息和热点刷个不停，心里很乱',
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
    en: 'Let go. You only need to tend to the one small thing in front of you.',
    zh: '放下了。此刻你只需要专心照顾眼前这一件小事。',
  },
];

export const DAILY_ANCHORS: BilingualText[] = [
  {
    en: 'You do not have to hurry to deserve a peaceful day.',
    zh: '你不必拼命赶路，也完全配得上平静踏实的一天。',
  },
  {
    en: 'Attention is not a race to win; it is a quiet garden to protect.',
    zh: '注意力不是一场需要抢跑的竞赛，而是一座值得守护的花园。',
  },
  {
    en: 'One finished, unhurried task heals more tension than twenty hurried plans.',
    zh: '静下心完成手头一件小事，比焦虑地列二十条计划更解疲惫。',
  },
  {
    en: 'Not every notification is urgent, and not every quiet hour needs to be filled.',
    zh: '并非每条提醒都十万火急，也并非每段空白都需要被填满。',
  },
  {
    en: 'Drop your shoulders. Unclench your jaw. Come back to human speed.',
    zh: '放下耸起的肩膀，松开微紧的牙关，回到属于人类的呼吸速度。',
  },
  {
    en: 'Slowing down for ten minutes often saves an entire afternoon.',
    zh: '允许自己慢下来十分钟，常常能救回一整个混乱的下午。',
  },
];
