import type { Lang } from './i18n';

export type DimensionKey = 'overload' | 'rush' | 'drain' | 'drift';

export type ArchetypeKey = 'observer' | 'overload' | 'rush' | 'drain' | 'drift';

export interface BilingualText {
  en: string;
  zh: string;
}

export interface QuizOption {
  score: 0 | 1 | 2 | 3;
  text: BilingualText;
}

export interface QuizQuestion {
  id: number;
  dimension: DimensionKey;
  prompt: BilingualText;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
}

export interface DimensionMeta {
  key: DimensionKey;
  label: BilingualText;
  shortLabel: BilingualText;
}

export interface ArchetypeProfile {
  key: ArchetypeKey;
  title: BilingualText;
  badge: BilingualText;
  quote: BilingualText;
  summary: BilingualText;
  actions: [BilingualText, BilingualText, BilingualText];
}

export interface NoiseLevel {
  key: 'quiet' | 'stirred' | 'noisy' | 'overloaded';
  label: BilingualText;
  tone: 'sage' | 'clay';
}

export const DIMENSIONS: DimensionMeta[] = [
  {
    key: 'overload',
    label: { en: 'Screen & Info Overload', zh: '信息过载' },
    shortLabel: { en: 'Info Load', zh: '信息过载' },
  },
  {
    key: 'rush',
    label: { en: 'Hurry & Pace Pressure', zh: '节奏紧绷' },
    shortLabel: { en: 'Hurry Pace', zh: '节奏紧绷' },
  },
  {
    key: 'drain',
    label: { en: 'Mental & Energy Drain', zh: '精力透支' },
    shortLabel: { en: 'Energy Drain', zh: '精力透支' },
  },
  {
    key: 'drift',
    label: { en: 'Boundary & Control Drift', zh: '边界失衡' },
    shortLabel: { en: 'Boundaries', zh: '边界失衡' },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    dimension: 'overload',
    prompt: {
      en: 'After 20 minutes of scrolling feeds, news, or group chats, how does your head usually feel?',
      zh: '连续刷完 20 分钟手机、热搜或群消息后，你的大脑通常是什么感觉？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Clear and light — I check what I need and put the phone down.',
          zh: '依然清爽，看完关心的事就能轻松放下手机',
        },
      },
      {
        score: 1,
        text: {
          en: 'Mostly neutral, like glancing through everyday updates.',
          zh: '没什么波澜，就像随手翻了翻日常动态',
        },
      },
      {
        score: 2,
        text: {
          en: 'Scattered — more open tabs and saved links, less clarity.',
          zh: '更散乱了，标签页和收藏夹越积越多，心里反而更糊涂',
        },
      },
      {
        score: 3,
        text: {
          en: 'Mentally loud and drained, yet my thumb keeps scrolling anyway.',
          zh: '脑子嗡嗡作响很消耗，但手指还是忍不住继续往下划',
        },
      },
    ],
  },
  {
    id: 2,
    dimension: 'overload',
    prompt: {
      en: 'How often do unread notifications, tabs, or “read later” lists sit in the back of your mind?',
      zh: '未读小红点、没关的网页标签或积灰的“待看清单”，有多经常让你隐隐烦躁？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Rarely — I keep notifications quiet and skip things easily.',
          zh: '很少，我把大部分提醒都关掉了，跳过也没负担',
        },
      },
      {
        score: 1,
        text: {
          en: 'Occasionally, when a busy week piles up.',
          zh: '偶尔会觉得乱，通常是特别忙的那几天',
        },
      },
      {
        score: 2,
        text: {
          en: 'Often — it feels like there is always a backlog waiting for me.',
          zh: '挺经常的，总觉得背后有一堆东西没看完、没处理完',
        },
      },
      {
        score: 3,
        text: {
          en: 'Almost constantly — even opening my phone feels slightly heavy.',
          zh: '几乎一直都在，连解锁手机都隐隐带着一点压迫感',
        },
      },
    ],
  },
  {
    id: 3,
    dimension: 'rush',
    prompt: {
      en: 'Even when nothing is truly urgent, how fast does your inner pace feel on a normal day?',
      zh: '哪怕手头并没有火烧眉毛的事，平时你内心的节奏感通常是怎样的？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Unhurried — I move through tasks one by one with room to breathe.',
          zh: '从容踏实，一件一件慢慢做，中间留得出喘息的空隙',
        },
      },
      {
        score: 1,
        text: {
          en: 'Steady most of the time, with occasional rushed afternoons.',
          zh: '大部分时候挺稳，偶尔遇到赶工的下午会急一些',
        },
      },
      {
        score: 2,
        text: {
          en: 'Subtly hurried — I catch myself rushing through meals or conversations.',
          zh: '总像被催着走，连吃饭、散步甚至聊天都会不自觉加快语速',
        },
      },
      {
        score: 3,
        text: {
          en: 'Always behind — resting feels uncomfortable, like I should be doing more.',
          zh: '总觉得自己落后了，哪怕坐着歇一会儿都会隐隐有负罪感',
        },
      },
    ],
  },
  {
    id: 4,
    dimension: 'rush',
    prompt: {
      en: 'When you see peers or strangers online sharing big achievements or packed routines, how does it land?',
      zh: '在朋友圈或社交平台上看到别人晒高效自律、升职或精彩生活时，你的第一感受是？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Warmly happy for them — I know everyone moves on a different clock.',
          zh: '由衷替对方开心，我知道每个人都有自己的时区和节奏',
        },
      },
      {
        score: 1,
        text: {
          en: 'A brief flicker of comparison, then I return to my own life.',
          zh: '偶尔会闪过一秒羡慕，但很快回到自己的小日子里',
        },
      },
      {
        score: 2,
        text: {
          en: 'A quiet sting — I start questioning whether I am moving too slowly.',
          zh: '心里会咯噔一下，忍不住怀疑自己是不是太慢、不够努力',
        },
      },
      {
        score: 3,
        text: {
          en: 'Heavy pressure — it lingers for hours and saps joy from my own progress.',
          zh: '挺消耗人的，郁闷好一阵，连自己原本的小进步都觉得不值一提',
        },
      },
    ],
  },
  {
    id: 5,
    dimension: 'drain',
    prompt: {
      en: 'When evening arrives and work or study ends, how easily can your mind actually switch off?',
      zh: '到了晚上，结束一天的工作或学习后，你的大脑有多容易真正“关机放松”？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Smoothly — I unwind naturally and enjoy quiet evenings.',
          zh: '很顺畅，能自然切换回生活模式，享受安静的夜晚',
        },
      },
      {
        score: 1,
        text: {
          en: 'Takes about an hour to decompress, then I settle down.',
          zh: '需要花个把小时缓冲一下，之后就能慢慢松弛下来',
        },
      },
      {
        score: 2,
        text: {
          en: 'Harder lately — my body is tired, yet my mind keeps replaying the day.',
          zh: '最近有点难，身体明明很累了，脑子里却还在反复回放白天的事',
        },
      },
      {
        score: 3,
        text: {
          en: 'Almost never — I stay wired late at night and wake up still tired.',
          zh: '几乎关不掉，熬到很晚睡不踏实，第二天醒来依然觉得没充上电',
        },
      },
    ],
  },
  {
    id: 6,
    dimension: 'drain',
    prompt: {
      en: 'How does it feel lately when you try to sit with one single task or book for 25 quiet minutes?',
      zh: '最近当你试着安静坐下来，专心读 25 分钟书或只做一件事时，感觉如何？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Natural and grounding — deep focus still comes easily to me.',
          zh: '很自然踏实，沉浸进一件事里对我来说依然很舒服',
        },
      },
      {
        score: 1,
        text: {
          en: 'Doable once I put my phone out of reach for a few minutes.',
          zh: '只要把手机放到够不着的地方，几分钟后就能静下来',
        },
      },
      {
        score: 2,
        text: {
          en: 'Restless — my attention keeps jumping every few minutes.',
          zh: '有点坐不住，没过几分钟注意力就会习惯性飘走',
        },
      },
      {
        score: 3,
        text: {
          en: 'Foggy and depleted — even small tasks feel heavier than they should.',
          zh: '头脑发沉、电量见底，连很简单的小事都要攒很久的力气才能开始',
        },
      },
    ],
  },
  {
    id: 7,
    dimension: 'drift',
    prompt: {
      en: 'During a typical workday, how much of your time is steered by other people’s pings and requests?',
      zh: '在普通的一天里，你的时间有多大比例是被别人的消息、打断和临时要求牵着走的？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Very little — I protect clear blocks of uninterrupted time.',
          zh: '很少，我清楚自己的节奏，每天都能守住完整的安静时段',
        },
      },
      {
        score: 1,
        text: {
          en: 'Some interruptions, though I still steer most of my day.',
          zh: '偶尔被打断，但大部分时间还是握在自己手里',
        },
      },
      {
        score: 2,
        text: {
          en: 'More than half — I often end the day wondering where my time went.',
          zh: '超过一半，常常忙到天黑才发现真正想做的事还没动',
        },
      },
      {
        score: 3,
        text: {
          en: 'Almost all day — I feel permanently on-call and reactive.',
          zh: '几乎全天都在“随时待命、救火回复”，完全没有喘息的边界',
        },
      },
    ],
  },
  {
    id: 8,
    dimension: 'drift',
    prompt: {
      en: 'When you think about the weeks ahead, how grounded and in control of your own rhythm do you feel?',
      zh: '想到接下来这几周的生活与安排，你内心对自身节奏的掌控感如何？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Calm and steady — even with surprises, I trust how I will handle them.',
          zh: '挺稳的，就算有小插曲，也相信自己能不慌不忙地接住',
        },
      },
      {
        score: 1,
        text: {
          en: 'Mostly okay, with a few loose ends I want to tidy up.',
          zh: '大体还行，只是有几件悬而未决的小事想早点理顺',
        },
      },
      {
        score: 2,
        text: {
          en: 'Unsettled — life feels noisy and reactive rather than chosen.',
          zh: '有点飘，觉得自己一直在被动应付，少了主动生活的踏实感',
        },
      },
      {
        score: 3,
        text: {
          en: 'Stretched thin — like everything is moving faster than I can catch my breath.',
          zh: '紧绷感很强，像生活的小车越推越快，连停下来喘口气都觉得奢侈',
        },
      },
    ],
  },
];

export const ARCHETYPES: Record<ArchetypeKey, ArchetypeProfile> = {
  observer: {
    key: 'observer',
    title: {
      en: 'The Grounded Soul',
      zh: '从容守静型',
    },
    badge: {
      en: 'Steady Human Rhythm',
      zh: '稳态生活节奏',
    },
    quote: {
      en: 'You have kept a rare, unhurried rhythm in a rushed world. Guard that quiet — it is your deepest wealth.',
      zh: '在人人都急着赶路的世界里，你守住了难得的松弛节奏。保护好这份安静，它就是你最珍贵的底气。',
    },
    summary: {
      en: 'You move through noisy days without handing the remote control of your nervous system to feeds, alerts, or comparison. Your calm isn’t luck — it comes from knowing what actually matters.',
      zh: '你能敏锐感知外界的喧嚣，却没有把情绪遥控器交给热搜、红点和无休止的比较。这份从容不是运气，而是你清楚什么真正值得花时间。',
    },
    actions: [
      {
        en: 'Protect your quiet baseline — silence one noisy group chat or alert before it creeps back in.',
        zh: '继续守住你的清爽环境，顺手把 1 个最近变吵的群聊设为免打扰。',
      },
      {
        en: 'Pass a little calm along today — check in gently with a friend who seems stretched thin.',
        zh: '把这份松弛分一点出去：给最近显得很疲惫的一位朋友发句轻松的问候。',
      },
      {
        en: 'Enjoy one unhurried 25-minute focus block on the Calm Desk with your favorite ambient sound.',
        zh: '回到冷静工作台，选一首喜欢的雨声或炉火，享受一段不被打扰的 25 分钟。',
      },
    ],
  },
  overload: {
    key: 'overload',
    title: {
      en: 'The Overstimulated Mind',
      zh: '信息倦怠型',
    },
    badge: {
      en: 'High Screen & Feed Strain',
      zh: '高强度信息输入',
    },
    quote: {
      en: 'Your mind is not broken — it is simply carrying ten times more noise than a human day was meant to hold.',
      zh: '不是你专注力坏掉了，而是你的大脑每天被迫吞下了远超人类承受量的信息噪音。',
    },
    summary: {
      en: 'Most of your heaviness comes from constant switching, endless bookmarks, and background alerts that never let your attention settle. Turning down the volume gives your clarity back faster than trying harder.',
      zh: '你的疲惫主要来自高频切换屏幕、永远清不完的收藏夹和停不下来的推送。与其逼自己更自律，不如先帮大脑把外界的“音量旋钮”拧小。',
    },
    actions: [
      {
        en: 'Close every “read later” tab that has sat open for more than 48 hours — zero guilt.',
        zh: '一口气关掉浏览器里躺了超过 48 小时的“待看”标签页，不用觉得可惜。',
      },
      {
        en: 'Turn off non-human push notifications on your phone for the next 24 hours.',
        zh: '把手机里除真人生话/家人以外的 App 推送红点，先关掉 24 小时试试看。',
      },
      {
        en: 'Drop whatever is rattling in your head into the Worry Shredder and watch it clear.',
        zh: '回到工作台的「焦虑碎纸机」，把脑子里乱糟糟的几件事敲进去清空一遍。',
      },
    ],
  },
  rush: {
    key: 'rush',
    title: {
      en: 'The Hurried Striver',
      zh: '节奏紧绷型',
    },
    badge: {
      en: 'Always-Rushing Pressure',
      zh: '持续赶路状态',
    },
    quote: {
      en: 'You are allowed to slow down without losing your worth. Real life grows in seasons, not sprints.',
      zh: '允许自己慢下来，并不会让你失去价值。真正扎实的生活是按季节生长的，不是靠百米冲刺。',
    },
    summary: {
      en: 'You care deeply about doing well and making your days count, which makes it easy to slip into invisible urgency. Yet constant rushing drains the very clarity and warmth that make your work and life meaningful.',
      zh: '你对自己有要求、想把日子过好，所以很容易陷入一种看不见的催促感里。但长期紧绷反而会耗干真正支撑你走远的那份清醒与热情。',
    },
    actions: [
      {
        en: 'Pick just ONE small thing to finish calmly this afternoon — let the rest wait until tomorrow.',
        zh: '今天下午只挑 1 件真正重要的小事安静做完，其余的安心留给明天。',
      },
      {
        en: 'Do one ordinary moment at half speed today: drink a cup of warm water without looking at any screen.',
        zh: '挑一个普通瞬间刻意放慢一半速度：不看手机，安静喝完一杯温水或热茶。',
      },
      {
        en: 'Take a 90-second Calm Reset to remind your body that nothing is chasing you right now.',
        zh: '现在就做一个「90 秒冷静复位」，让紧绷的身体真切感受到：此刻没有人在催你。',
      },
    ],
  },
  drain: {
    key: 'drain',
    title: {
      en: 'The Quietly Depleted',
      zh: '电量告急型',
    },
    badge: {
      en: 'Deep Rest Needed',
      zh: '急需真正休整',
    },
    quote: {
      en: 'Feeling foggy or tired is not laziness — it is a loyal body asking for genuine rest, not another scroll.',
      zh: '提不起劲、头脑发沉不是你偷懒，而是忠实的身体在向你发出信号：它需要真正的休息，而不是继续刷手机。',
    },
    summary: {
      en: 'You have been running on low battery while trying to recharge with high-stimulation screens. Real recovery looks softer and simpler: quiet sound, dim light, an early night, and zero self-criticism.',
      zh: '你一直在低电量运转，却习惯用高刺激的短视频或熬夜来“补偿休息”，结果越歇越累。真正的充电更安静、更简单：柔和的声音、早睡一小时，以及停止责怪自己。',
    },
    actions: [
      {
        en: 'Give yourself a guilt-free 10-minute eyes-closed pause with Soft Rain or Fireplace audio.',
        zh: '回到工作台打开「窗外细雨」或「暖炉柴火」，闭上眼什么都不干，踏实歇 10 分钟。',
      },
      {
        en: 'Move one non-essential obligation off tonight’s list so you can wind down 30 minutes earlier.',
        zh: '把今晚清单里 1 件非做不可程度没那么高的事划掉，让自己提前半小时进入睡前放松。',
      },
      {
        en: 'Drink a full glass of water and step near a window or outdoors for 3 minutes of natural light.',
        zh: '喝一杯温水，走到窗边或室外看 3 分钟自然光和远处的树，让眼睛和神经彻底松一口气。',
      },
    ],
  },
  drift: {
    key: 'drift',
    title: {
      en: 'The Always-On Responder',
      zh: '边界透支型',
    },
    badge: {
      en: 'Reclaiming Personal Space',
      zh: '重建个人边界',
    },
    quote: {
      en: 'Not every ping deserves your peace. Protecting one quiet hour for yourself is not selfish — it is repair.',
      zh: '不是每一声消息提示都配得上打断你的平静。每天为自己守住一小时安静，不是自私，而是自我修复。',
    },
    summary: {
      en: 'Being dependable and responsive is a kindness, until everyone else’s schedule leaves no room for your own breath. Small, gentle boundaries let you show up calmer for both yourself and the people you care about.',
      zh: '靠谱、随时回应是你的善良，但如果每天都被别人的节奏塞满，你自己的呼吸就会失去空间。立起温和而清晰的小边界，才能让你既照顾好自己，也更从容地对待在乎的人。',
    },
    actions: [
      {
        en: 'Claim one 25-minute “no reply” block on the Calm Desk right now — messages can wait 25 minutes.',
        zh: '现在就用工作台的专注钟，为自己划出 25 分钟“暂不回复区”——绝大多数消息都等得起这 25 分钟。',
      },
      {
        en: 'Batch non-urgent replies into two set check-in windows today instead of answering every ping live.',
        zh: '今天试着把非紧急消息集中到固定两个时段回复，其余时间安心合上聊天窗口。',
      },
      {
        en: 'Protect one small screen-free ritual tonight — a quiet meal, a walk, or ten pages of a paper book.',
        zh: '今晚守住一个属于自己的离线小仪式：不看手机吃一顿饭、散步，或安静翻十页纸质书。',
      },
    ],
  },
};

export function getNoiseLevel(totalScore: number): NoiseLevel {
  if (totalScore <= 7) {
    return {
      key: 'quiet',
      label: { en: 'Quiet', zh: '平静清晰' },
      tone: 'sage',
    };
  }
  if (totalScore <= 13) {
    return {
      key: 'stirred',
      label: { en: 'Stirred', zh: '略有微澜' },
      tone: 'sage',
    };
  }
  if (totalScore <= 19) {
    return {
      key: 'noisy',
      label: { en: 'Noisy', zh: '噪音偏高' },
      tone: 'clay',
    };
  }
  return {
    key: 'overloaded',
    label: { en: 'Overloaded', zh: '负荷过载' },
    tone: 'clay',
  };
}

export interface QuizResult {
  totalRaw: number;
  rawScores: Record<DimensionKey, number>;
  radarScores: Record<DimensionKey, number>;
  archetype: ArchetypeProfile;
  noiseLevel: NoiseLevel;
}

export function evaluateQuiz(answers: number[]): QuizResult {
  const rawScores: Record<DimensionKey, number> = {
    overload: 0,
    rush: 0,
    drain: 0,
    drift: 0,
  };

  QUIZ_QUESTIONS.forEach((question, index) => {
    const value = answers[index] ?? 0;
    rawScores[question.dimension] += value;
  });

  const totalRaw =
    rawScores.overload + rawScores.rush + rawScores.drain + rawScores.drift;

  const radarScores: Record<DimensionKey, number> = {
    overload: 20 + Math.round((rawScores.overload / 6) * 80),
    rush: 20 + Math.round((rawScores.rush / 6) * 80),
    drain: 20 + Math.round((rawScores.drain / 6) * 80),
    drift: 20 + Math.round((rawScores.drift / 6) * 80),
  };

  let archetypeKey: ArchetypeKey = 'observer';
  if (totalRaw > 7) {
    const order: DimensionKey[] = ['overload', 'rush', 'drain', 'drift'];
    let best: DimensionKey = 'overload';
    for (const key of order) {
      if (rawScores[key] > rawScores[best]) {
        best = key;
      }
    }
    archetypeKey = best;
  }

  return {
    totalRaw,
    rawScores,
    radarScores,
    archetype: ARCHETYPES[archetypeKey],
    noiseLevel: getNoiseLevel(totalRaw),
  };
}

export function t(text: BilingualText, lang: Lang): string {
  return text[lang];
}
