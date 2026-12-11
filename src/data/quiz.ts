import type { Lang } from './i18n';

export type DimensionKey = 'fomo' | 'career' | 'agency' | 'control';

export type ArchetypeKey = 'observer' | 'fomo' | 'career' | 'agency' | 'control';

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
    key: 'fomo',
    label: { en: 'Info Overload & FOMO', zh: '信息过载 FOMO' },
    shortLabel: { en: 'Info FOMO', zh: '信息过载' },
  },
  {
    key: 'career',
    label: { en: 'Pace & Career Pressure', zh: '职业替代感' },
    shortLabel: { en: 'Career Pace', zh: '职业替代' },
  },
  {
    key: 'agency',
    label: { en: 'Cognitive Outsourcing', zh: '思考外包担忧' },
    shortLabel: { en: 'Human Craft', zh: '思考外包' },
  },
  {
    key: 'control',
    label: { en: 'Future & Trust Drift', zh: '未来失控感' },
    shortLabel: { en: 'Future Trust', zh: '未来失控' },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    dimension: 'fomo',
    prompt: {
      en: 'When a new AI model or “must-learn” tool goes viral on your feed, what is your first gut reaction?',
      zh: '刷到新的 AI 模型或“必学神工具”爆火时，你的第一直觉是什么？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Mild curiosity — I will check it out only if I actually need it.',
          zh: '淡淡好奇，等工作生活真的用得上再看',
        },
      },
      {
        score: 1,
        text: {
          en: 'I bookmark it for later, though I rarely come back to it.',
          zh: '先顺手点个收藏吃灰，心里稍微踏实一点',
        },
      },
      {
        score: 2,
        text: {
          en: 'A quick jolt of pressure — “everyone else is already ahead of me.”',
          zh: '心里咯噔一下：“别人都在狂学，我又要掉队了”',
        },
      },
      {
        score: 3,
        text: {
          en: 'Immediate exhaustion — I feel behind before the day even starts.',
          zh: '瞬间疲惫抗拒，觉得一天还没开始就已经落后了',
        },
      },
    ],
  },
  {
    id: 2,
    dimension: 'fomo',
    prompt: {
      en: 'After reading AI news, threads, or newsletters for 20 minutes, how does your mind usually feel?',
      zh: '连续刷完 20 分钟 AI 资讯、教程或长文后，你大脑通常是什么感觉？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Clearer and informed — I know what matters and close the tab.',
          zh: '更清晰了，知道哪些值得看，看完就安心关掉',
        },
      },
      {
        score: 1,
        text: {
          en: 'Mostly neutral, like skimming normal tech news.',
          zh: '没什么波澜，就像随便浏览普通新闻',
        },
      },
      {
        score: 2,
        text: {
          en: 'Scattered — more open tabs, less clarity on what to do next.',
          zh: '更散乱了，标签页越开越多，反而不知道先做什么',
        },
      },
      {
        score: 3,
        text: {
          en: 'Mentally noisy and drained, yet still tempted to keep scrolling.',
          zh: '脑子嗡嗡作响很疲惫，但手指还是忍不住继续往下划',
        },
      },
    ],
  },
  {
    id: 3,
    dimension: 'career',
    prompt: {
      en: 'How often do you worry that your core work skills could rapidly lose value in the next 2–3 years?',
      zh: '你有多频繁担心自己目前的核心工作技能，会在未来 2–3 年内迅速贬值？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Rarely — my work relies heavily on judgment, trust, or human context.',
          zh: '很少担心，我的价值更多在人的判断、信任与真实协作',
        },
      },
      {
        score: 1,
        text: {
          en: 'Occasionally, when I see an unusually impressive AI demo.',
          zh: '偶尔会想一下，通常是看到特别惊艳的 AI 演示时',
        },
      },
      {
        score: 2,
        text: {
          en: 'Weekly — I keep questioning whether my current path is still safe.',
          zh: '几乎每周都会冒出这个念头，开始怀疑现在这条路稳不稳',
        },
      },
      {
        score: 3,
        text: {
          en: 'Almost daily — it sits in the back of my mind like background static.',
          zh: '几乎每天都在潜意识里盘旋，像关不掉的背景杂音',
        },
      },
    ],
  },
  {
    id: 4,
    dimension: 'career',
    prompt: {
      en: 'When someone claims “AI will do 80% of your job soon,” how much does that stay with you?',
      zh: '当看到“AI 很快会替代 80% 的这类岗位”之类的言论时，它会在你心里停留多久？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Hardly at all — I have seen enough hype cycles to filter it out.',
          zh: '几乎不停留，见惯了标题党和流量贩卖焦虑',
        },
      },
      {
        score: 1,
        text: {
          en: 'I pause for a minute, then return to my actual work.',
          zh: '会愣几秒思考一下，但很快回到手头自己的节奏',
        },
      },
      {
        score: 2,
        text: {
          en: 'It lingers for hours and makes me doubt my pace of learning.',
          zh: '会郁闷好几个小时，忍不住怀疑自己学得太慢',
        },
      },
      {
        score: 3,
        text: {
          en: 'It triggers real dread about income, relevance, or being replaced.',
          zh: '会引发真实的恐慌，担心收入、退路和自己被边缘化',
        },
      },
    ],
  },
  {
    id: 5,
    dimension: 'agency',
    prompt: {
      en: 'When you sit down to write, plan, or solve a tricky problem without AI, how does it feel lately?',
      zh: '最近如果不借助 AI，自己面对空白文档写作、思考或解难题时，感觉如何？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Natural and sharp — AI is just an optional helper for me.',
          zh: '依然自然顺手，AI 对我只是锦上添花的辅助工具',
        },
      },
      {
        score: 1,
        text: {
          en: 'Fine overall, though I sometimes reach for AI a bit early.',
          zh: '整体还行，只是偶尔会太快就想先问问 AI',
        },
      },
      {
        score: 2,
        text: {
          en: 'Slightly rusty — facing a blank page feels harder than it used to.',
          zh: '有点生锈了，面对空白页比以前更容易卡壳',
        },
      },
      {
        score: 3,
        text: {
          en: 'Unsettling — I worry my own thinking muscle is quietly dulling.',
          zh: '有点不安，隐约觉得自己独立思考的肌肉正在变钝',
        },
      },
    ],
  },
  {
    id: 6,
    dimension: 'agency',
    prompt: {
      en: 'How do you feel about the balance between using AI for speed and keeping work genuinely “yours”?',
      zh: '在“用 AI 提速”和“保留真正属于自己的表达/手艺”之间，你现在的感受是？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Grounded — I know clearly where AI ends and my voice begins.',
          zh: '很踏实，我清楚哪里该交给工具，哪里必须保留人的温度',
        },
      },
      {
        score: 1,
        text: {
          en: 'Mostly okay, with occasional moments of “did I outsource too much?”',
          zh: '大体平衡，偶尔会闪过“我是不是有点太依赖它了”的念头',
        },
      },
      {
        score: 2,
        text: {
          en: 'Conflicted — I feel pressured to produce faster, even when it feels hollow.',
          zh: '挺割裂的，为了赶效率不得不加速，却觉得产出的东西少了灵魂',
        },
      },
      {
        score: 3,
        text: {
          en: 'Disconnected — my output is faster, but I feel less pride and ownership.',
          zh: '很抽离，虽然产出变快了，但成就感和掌控感反而变淡了',
        },
      },
    ],
  },
  {
    id: 7,
    dimension: 'control',
    prompt: {
      en: 'Scrolling through AI-generated images, videos, and synthetic posts, how has your trust in what you see online changed?',
      zh: '面对满屏难辨真假的 AI 生成图文、视频和营销内容，你对网络世界的信任感发生了什么变化？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Barely affected — I rely on trusted people and real-world signals.',
          zh: '影响不大，我主要依赖现实生活和少数信得过的信息源',
        },
      },
      {
        score: 1,
        text: {
          en: 'I double-check more often, which feels manageable.',
          zh: '多了一份甄别意识，整体还在可控范围内',
        },
      },
      {
        score: 2,
        text: {
          en: 'It feels tiring constantly wondering what is real and what is generated.',
          zh: '觉得很累，看什么都要先猜一遍是不是 AI 编的或批量生成的',
        },
      },
      {
        score: 3,
        text: {
          en: 'Deeply unsettling — the digital world feels noisy, synthetic, and exhausting.',
          zh: '非常消耗人，觉得整个互联网越来越虚假、嘈杂、让人想逃离',
        },
      },
    ],
  },
  {
    id: 8,
    dimension: 'control',
    prompt: {
      en: 'When you picture your work and daily life five years from now, what emotion comes up first?',
      zh: '想到 5 年后的工作和日常生活，心底最先浮现的情绪是什么？',
    },
    options: [
      {
        score: 0,
        text: {
          en: 'Quiet curiosity — things will change, and I trust I can adapt.',
          zh: '平静的好奇，变化一定会有，但我相信自己能稳步适应',
        },
      },
      {
        score: 1,
        text: {
          en: 'Mixed — some uncertainty, but plenty of things still in my hands.',
          zh: '喜忧参半，虽然有些不确定，但大部分生活依然握在自己手里',
        },
      },
      {
        score: 2,
        text: {
          en: 'Unsettled — everything feels too fast to make solid long-term plans.',
          zh: '心里没底，总觉得变化太快，根本没法做踏实的长期规划',
        },
      },
      {
        score: 3,
        text: {
          en: 'Overwhelmed — it feels like the ground is moving faster than humans can walk.',
          zh: '很强的失控感，像脚下的传送带越转越快，普通人怎么走都喘不过气',
        },
      },
    ],
  },
];

export const ARCHETYPES: Record<ArchetypeKey, ArchetypeProfile> = {
  observer: {
    key: 'observer',
    title: {
      en: 'The Grounded Observer',
      zh: '冷静观察型',
    },
    badge: {
      en: 'Steady Human Rhythm',
      zh: '稳态节奏',
    },
    quote: {
      en: 'You have kept a rare human rhythm in a loud season. Protect that quiet — it is your real edge.',
      zh: '在喧嚣的周期里，你依然守住了难得的人类节奏。保护好这份安静，它就是你最稀缺的底气。',
    },
    summary: {
      en: 'You notice AI’s momentum without letting headlines dictate your nervous system. Your focus stays anchored on what genuinely serves your craft and life, rather than chasing every release.',
      zh: '你能看见技术的演进，却没有把神经系统的遥控器交给热点标题。你关注的是“什么真正帮到我的生活与手艺”，而不是被迫追赶每一次发布。',
    },
    actions: [
      {
        en: 'Protect your current information diet — unfollow one noisy account before it creeps back in.',
        zh: '守住现有的信息饮食，顺手取关 1 个最近开始制造焦虑的账号。',
      },
      {
        en: 'Share one calm, grounded perspective with a friend who feels overwhelmed by AI news.',
        zh: '和身边一位最近被 AI 资讯弄得心慌的朋友聊两句，把你的松弛感分他一点。',
      },
      {
        en: 'Pick one small repetitive chore this week to automate calmly, entirely on your own terms.',
        zh: '这周按自己的节奏，只挑 1 件琐碎重复的小事交给工具，把省下的时间还给现实生活。',
      },
    ],
  },
  fomo: {
    key: 'fomo',
    title: {
      en: 'The Feed-Fatigued Explorer',
      zh: '信息过载型',
    },
    badge: {
      en: 'High Signal-to-Noise Strain',
      zh: '信息流过载',
    },
    quote: {
      en: 'Your mind is not too slow — your feed is simply turned up too loud.',
      zh: '不是你的大脑跟不上时代，而是你面前的“信息流音量”被开得太大了。',
    },
    summary: {
      en: 'Most of your tension comes from constant novelty alerts, viral tool lists, and the illusion that everyone else mastered five new frameworks before breakfast. Skipping 95% of daily AI news gives your attention back.',
      zh: '你的消耗主要来自高频刷屏的“颠覆/必学”预警，以及“别人早就学会了”的错觉。错过 95% 的日常 AI 快讯不会让你掉队，反而会把你最宝贵的注意力还给你。',
    },
    actions: [
      {
        en: 'Close every “read later” AI tab that has stayed open for more than 48 hours — zero guilt.',
        zh: '关掉浏览器里所有躺了超过 48 小时的“AI 待读/必看”标签页，不用觉得可惜。',
      },
      {
        en: 'Mute or unfollow 3 accounts that rely on urgency words like “obsolete”, “urgent”, or “last chance”.',
        zh: '立即屏蔽或取关 3 个高频使用“淘汰/必学/最后机会”等焦虑词的账号。',
      },
      {
        en: 'Switch to a once-a-week 15-minute review window instead of daily AI scrolling.',
        zh: '把“每天刷 AI 资讯”改成“每周日集中看 15 分钟”，其余 6 天放心屏蔽。',
      },
    ],
  },
  career: {
    key: 'career',
    title: {
      en: 'The Pace-Pressured Builder',
      zh: '速度恐慌型',
    },
    badge: {
      en: 'Career & Relevance Pressure',
      zh: '职业节奏承压',
    },
    quote: {
      en: 'Tools update every week; human trust, taste, and judgment still grow in seasons.',
      zh: '工具每周都在更新，但人的信任、审美与复杂判断，依然是按季节慢慢长出来的。',
    },
    summary: {
      en: 'You care deeply about staying capable and reliable, which is why exaggerated “replacement” narratives hit a nerve. Yet real-world work rewards clarity, accountability, and knowing which problem is actually worth solving.',
      zh: '你很在乎自己的专业价值与长期安全感，所以夸大的“岗位替代论”特别容易刺中你。但真实世界很少奖励“收藏工具最多的人”，而是持续奖励能担责、懂人心、能把模糊问题定义清楚的人。',
    },
    actions: [
      {
        en: 'Write down 3 parts of your work that require human trust, context, or accountability — that is your moat.',
        zh: '在纸上写下你工作中“必须靠人的信任、语境理解或担责”才能完成的 3 件事——这就是你的护城河。',
      },
      {
        en: 'Choose just ONE tool relevant to your real workflow this month, and peacefully ignore the other 99.',
        zh: '这个月只挑 1 个与你真实工作直接相关的工具用顺手，剩下的 99 个统统先不管。',
      },
      {
        en: 'Spend 10 minutes checking in with a real colleague, client, or mentor — relationships compound faster than software.',
        zh: '花 10 分钟和一位真实同事、客户或前辈真诚聊两句——人的连接比任何软件都更具复利。',
      },
    ],
  },
  agency: {
    key: 'agency',
    title: {
      en: 'The Craft Guardian',
      zh: '思考守护型',
    },
    badge: {
      en: 'Protecting Human Agency',
      zh: '守护原创思考',
    },
    quote: {
      en: 'Worrying about losing your original edge is proof that your human voice still matters deeply to you.',
      zh: '担心独立思考变钝，恰恰说明你依然非常珍视自己真实的声音与手艺。',
    },
    summary: {
      en: 'Your discomfort is not technophobia — it is an instinctive defense of your own mind. Keeping “human-first zones” where you think, draft, and decide unaided keeps your judgment sharp and your work meaningful.',
      zh: '你的不适不是抗拒技术，而是大脑对自我主权的本能保护。工具可以提速，但保留几块“纯手写、先自己想”的人类自留地，才能让你始终握紧方向盘、保住创作的喜悦。',
    },
    actions: [
      {
        en: 'Set a “first draft is mine” rule: sketch your own rough bullets for 5 minutes before asking AI anything.',
        zh: '立一个小规矩“初稿归我”：下次提问前，先自己花 5 分钟写下粗糙观点，再让工具做对照。',
      },
      {
        en: 'Do one small creative or thinking task completely offline today — notebook and pen count.',
        zh: '今天挑一件小事（写复盘、列思路或给朋友写段话）完全脱离 AI，用纸笔或纯文本完成。',
      },
      {
        en: 'Recall one piece of work you felt proud of because it carried your own taste, not just speed.',
        zh: '回想一件你最近真正有成就感的事，记住那种“由我掌控”的踏实感。',
      },
    ],
  },
  control: {
    key: 'control',
    title: {
      en: 'The Horizon Seeker',
      zh: '秩序追寻型',
    },
    badge: {
      en: 'Groundedness & Trust',
      zh: '寻找现实锚点',
    },
    quote: {
      en: 'You do not need to map the next five years tonight — you only need steady ground under today’s feet.',
      zh: '今晚不必看清未来五年的地图，你只需要踩稳今天脚下这一平方米。',
    },
    summary: {
      en: 'Synthetic feeds and breakneck headlines make the world feel untethered. When macro uncertainty gets loud, the antidote is not more predictions — it is reconnecting with tangible routines, real faces, and small areas you unmistakably control.',
      zh: '充斥合成内容的网络与狂飙的宏大叙事，会让人产生“世界失锚”的疲惫。面对大环境的不可预测，解药不是看更多预测文章，而是回到可触摸的日常秩序与真实的面对面关系里。',
    },
    actions: [
      {
        en: 'Take a 90-second Calm Reset right now to tell your nervous system you are physically safe.',
        zh: '立刻做一个「90 秒冷静复位」，用呼吸先让紧绷的身体收到“此刻很安全”的信号。',
      },
      {
        en: 'Replace 10 minutes of evening scrolling with something physical: a walk, warm tea, or a paper book.',
        zh: '今晚把 10 分钟刷手机的时间，换成一件有真实触感的事：散步、泡杯热茶或翻几页纸质书。',
      },
      {
        en: 'Anchor your week with 2 small rituals that technology cannot disrupt — a screen-free meal or a Sunday walk.',
        zh: '给这周定下 2 个不被技术打扰的微型仪式（比如不看手机的一顿饭、周末固定散步）。',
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
    label: { en: 'Overloaded', zh: '信息过载' },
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
    fomo: 0,
    career: 0,
    agency: 0,
    control: 0,
  };

  QUIZ_QUESTIONS.forEach((question, index) => {
    const value = answers[index] ?? 0;
    rawScores[question.dimension] += value;
  });

  const totalRaw =
    rawScores.fomo + rawScores.career + rawScores.agency + rawScores.control;

  const radarScores: Record<DimensionKey, number> = {
    fomo: 20 + Math.round((rawScores.fomo / 6) * 80),
    career: 20 + Math.round((rawScores.career / 6) * 80),
    agency: 20 + Math.round((rawScores.agency / 6) * 80),
    control: 20 + Math.round((rawScores.control / 6) * 80),
  };

  let archetypeKey: ArchetypeKey = 'observer';
  if (totalRaw > 7) {
    const order: DimensionKey[] = ['fomo', 'career', 'agency', 'control'];
    let best: DimensionKey = 'fomo';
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
