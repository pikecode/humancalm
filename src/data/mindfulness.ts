import type { Lang } from './i18n';
import type { BilingualText } from './quiz';

export type PracticeMode = 'breath' | 'space' | 'scan';

export type BreathPhase = 'inhale' | 'hold' | 'exhale';

export type GuidanceMode = 'voice' | 'chime' | 'off';

export interface VoiceOption {
  id: string;
  label: string;
  hint: string;
}

export const VOICE_OPTIONS: Record<Lang, VoiceOption[]> = {
  zh: [
    { id: 'vivian', label: '睡前轻语', hint: '极柔软糯' },
    { id: 'custom', label: '温润自然', hint: '柔和松弛' },
  ],
  en: [
    { id: 'nicole', label: 'Nicole', hint: 'Whisper soft' },
    { id: 'heart', label: 'Heart', hint: 'Warm & gentle' },
  ],
};

export function getDefaultVoiceId(lang: Lang): string {
  return VOICE_OPTIONS[lang][0].id;
}

const VOICE_PACK_VERSION = '11';

export function getVoiceClipUrl(
  lang: Lang,
  clipId: string,
  voiceId?: string
): string {
  const safeVoice = voiceId || getDefaultVoiceId(lang);
  return `/audio/voice/${lang}/${safeVoice}/${clipId}.mp3?v=${VOICE_PACK_VERSION}`;
}

export function getBreathPhaseClipId(phase: BreathPhase): string {
  return `breath-${phase}`;
}

export function getSpacePromptClipId(stepIdx: number, promptIdx: number): string {
  return `space-${stepIdx + 1}-${promptIdx + 1}`;
}

export function getScanZoneClipId(zoneIdx: number): string {
  const zone = BODY_SCAN_ZONES[zoneIdx];
  return zone ? `scan-${zone.id}` : 'scan-head';
}

export function getVoiceClipUrlsForMode(
  lang: Lang,
  mode: PracticeMode,
  voiceId?: string
): string[] {
  if (mode === 'breath') {
    const phases: BreathPhase[] = ['inhale', 'hold', 'exhale'];
    return phases.map((p) => getVoiceClipUrl(lang, getBreathPhaseClipId(p), voiceId));
  }
  if (mode === 'space') {
    const ids: string[] = [];
    BREATHING_SPACE_STEPS.forEach((_, sIdx) => {
      [0, 1, 2].forEach((pIdx) => {
        ids.push(getSpacePromptClipId(sIdx, pIdx));
      });
    });
    return ids.map((id) => getVoiceClipUrl(lang, id, voiceId));
  }
  if (mode === 'scan') {
    return BODY_SCAN_ZONES.map((z) => getVoiceClipUrl(lang, `scan-${z.id}`, voiceId));
  }
  return [];
}

export interface BreathingSpaceStep {
  id: 'acknowledge' | 'gather' | 'expand';
  index: number;
  label: BilingualText;
  shortLabel: BilingualText;
  subtitle: BilingualText;
  prompts: [BilingualText, BilingualText, BilingualText];
}

export interface BodyScanZone {
  id: string;
  y: number; // Vertical coordinate inside 180x260 body SVG
  rx: number;
  ry: number;
  label: BilingualText;
  cue: BilingualText;
}

export const BREATHING_SPACE_STEPS: BreathingSpaceStep[] = [
  {
    id: 'acknowledge',
    index: 1,
    label: { en: 'Acknowledge', zh: '敞开觉察' },
    shortLabel: { en: '1. Acknowledge', zh: '1 敞开' },
    subtitle: {
      en: 'Notice thoughts, feelings & body without judging',
      zh: '看见当下的念头、情绪与身体感受，不评判、不逃避',
    },
    prompts: [
      {
        en: 'Pause and ask gently: what thoughts are passing through my mind right now?',
        zh: '先停下来，轻轻问自己：此刻脑海里正飘过哪些念头？',
      },
      {
        en: 'Notice any emotions present — ease, tension, or restlessness — simply name them.',
        zh: '留意当下的情绪——疲惫、烦躁、平静或不确定，只需轻轻看见它。',
      },
      {
        en: 'Sense your body just as it is right now, without trying to fix or push anything away.',
        zh: '感受此刻身体的每一处信号，不评判、不急着改变，也不必逃避。',
      },
    ],
  },
  {
    id: 'gather',
    index: 2,
    label: { en: 'Gather', zh: '收拢聚焦' },
    shortLabel: { en: '2. Gather', zh: '2 收拢' },
    subtitle: {
      en: 'Anchor scattered attention onto the breath',
      zh: '把纷乱的注意力收拢，锚定在一呼一吸上稳住心神',
    },
    prompts: [
      {
        en: 'Gently gather your scattered attention and bring it to one anchor: your breath.',
        zh: '把纷乱漂浮的注意力轻轻收拢，安放在一呼一吸的起伏上。',
      },
      {
        en: 'Follow each cool inhale and each soft exhale, steady like an anchor resting below the waves.',
        zh: '感受空气轻柔进出、胸腹自然起伏，让呼吸成为稳住心神的锚。',
      },
      {
        en: 'If your mind wanders, smile inwardly and kindly return to this next breath.',
        zh: '如果思绪又飘走了，不用责怪自己，温柔地把它带回下一次呼气。',
      },
    ],
  },
  {
    id: 'expand',
    index: 3,
    label: { en: 'Expand', zh: '拓展全身' },
    shortLabel: { en: '3. Expand', zh: '3 拓展' },
    subtitle: {
      en: 'Widen steady awareness to hold the whole body',
      zh: '带着这份稳定的觉察，重新打开感知，柔和包裹整个身体',
    },
    prompts: [
      {
        en: 'From this steady center, slowly widen your awareness to hold your entire body.',
        zh: '从这份安稳的中心出发，把觉察慢慢向外打开，柔和包裹住整个身体。',
      },
      {
        en: 'Feel your shoulders soften, your posture settle, and the quiet space around you.',
        zh: '感受放松的肩膀、安稳的坐姿，以及皮肤与周围空气轻轻接触的感觉。',
      },
      {
        en: 'Thoughts have not vanished — you are simply stepping back, no longer swept away.',
        zh: '念头并没有消失，情绪也没有被压制——只是我们不再被它自动裹挟。',
      },
    ],
  },
];

export const BODY_SCAN_ZONES: BodyScanZone[] = [
  {
    id: 'head',
    y: 42,
    rx: 32,
    ry: 24,
    label: { en: 'Forehead & Eyes', zh: '额头与眼周' },
    cue: {
      en: 'Soften the space between your eyebrows. Let the tiny muscles around your eyes unclench and rest.',
      zh: '轻轻舒展微皱的眉心。让看了一天屏幕的眼周肌肉慢慢松开、柔和沉下来。',
    },
  },
  {
    id: 'jaw',
    y: 72,
    rx: 28,
    ry: 16,
    label: { en: 'Jaw & Neck', zh: '牙关与颈部' },
    cue: {
      en: 'Part your back teeth slightly. Let your tongue drop from the roof of your mouth and soften your neck.',
      zh: '微微松开上下牙关，让舌尖轻放下来，顺着呼气把颈部两侧的紧绷交出去。',
    },
  },
  {
    id: 'shoulders',
    y: 100,
    rx: 56,
    ry: 20,
    label: { en: 'Shoulders & Arms', zh: '双肩与手臂' },
    cue: {
      en: 'Notice if your shoulders are creeping up. On your next exhale, let them melt down an inch with gravity.',
      zh: '留意双肩是不是悄悄耸着。下一次呼气时，让肩膀顺着重力自然下沉，手臂变得温暖沉实。',
    },
  },
  {
    id: 'chest',
    y: 134,
    rx: 46,
    ry: 24,
    label: { en: 'Chest & Upper Back', zh: '胸口与后背' },
    cue: {
      en: 'Sense the gentle rise and fall of your ribs. Let your back feel steadily supported behind you.',
      zh: '感受胸廓随着呼吸柔和起伏，让绷了一天的后背放心交给靠背或椅面承托。',
    },
  },
  {
    id: 'belly',
    y: 170,
    rx: 48,
    ry: 24,
    label: { en: 'Belly & Hands', zh: '腹部与双手' },
    cue: {
      en: 'Release any hidden tightness in your stomach. Uncurl your fingers and feel quiet warmth in your palms.',
      zh: '松开习惯性微紧的腹部。摊开手指，感受掌心此刻安静、松弛的温度。',
    },
  },
  {
    id: 'legs',
    y: 214,
    rx: 54,
    ry: 28,
    label: { en: 'Legs & Feet', zh: '双腿与脚底' },
    cue: {
      en: 'Feel the solid weight of your legs and the ground steadily holding your feet. You are safe and unhurried.',
      zh: '感受双腿沉稳的重量，以及脚底踏实踩在地面上的承托感。此刻你很安全，不必赶路。',
    },
  },
];
