import type { BilingualText } from './quiz';

export interface IgnoreItem {
  tag: BilingualText;
  noise: BilingualText;
  whySkip: BilingualText;
}

export interface IgnoreIssue {
  number: string;
  dateLabel: BilingualText;
  headline: BilingualText;
  intro: BilingualText;
  items: IgnoreItem[];
  keepOne: {
    title: BilingualText;
    body: BilingualText;
  };
}

export const IGNORE_ISSUES: IgnoreIssue[] = [
  {
    number: '01',
    dateLabel: {
      en: 'Issue #01 · December 2026',
      zh: '第 01 期 · 2026 年 12 月',
    },
    headline: {
      en: 'You can safely skip 95% of this week’s AI noise.',
      zh: '这周 95% 的 AI 刷屏噪音，你完全可以放心跳过。',
    },
    intro: {
      en: 'Every few days, the internet acts as if missing one launch means missing the decade. Here are three loud categories you have full permission to leave unread.',
      zh: '每隔几天，互联网就会制造一种“今天没看这条新闻就要错过十年”的幻觉。下面这三类正在刷屏的内容，你可以零负罪感地直接略过。',
    },
    items: [
      {
        tag: { en: 'Benchmarks', zh: '跑分榜单' },
        noise: {
          en: 'Weekly “Model X beats Model Y by 2.1%” leaderboards',
          zh: '“新模型跑分反超 2.1%”的每周榜单大战',
        },
        whySkip: {
          en: 'A two-point benchmark swing drives social engagement, not real-life outcomes. Whatever reliable tool already works smoothly for you is still more than enough this month.',
          zh: '2% 的跑分波动只服务于热搜和营销，几乎不改变普通人的真实产出。手里那款已经用顺手的工具，这个月完全够用。',
        },
      },
      {
        tag: { en: 'Prompt Lists', zh: '提示词合集' },
        noise: {
          en: '“Bookmark these 1,000 god-tier prompts before they’re gone”',
          zh: '“赶紧收藏这 1000 个神级 Prompt 模板”合集',
        },
        whySkip: {
          en: 'Hoarding unread prompt libraries mimics productivity while adding mental clutter. Explaining your actual context in plain human language beats memorized formulas every time.',
          zh: '囤积永远不会打开的模板只会制造“我在努力”的错觉和收藏夹焦虑。用清晰的人话把背景和目的讲明白，永远胜过背诵别人的咒语。',
        },
      },
      {
        tag: { en: 'Doom Predictions', zh: '极端预言' },
        noise: {
          en: '“Industry Z will completely vanish in six months” viral threads',
          zh: '“某行业将在 6 个月内彻底消失”的极端预测帖',
        },
        whySkip: {
          en: 'Fear travels five times faster than nuance. Real organizations, regulations, trust networks, and human habits evolve over years, never on a viral tweet’s timetable.',
          zh: '恐慌的传播速度永远比理性快五倍。真实世界里的组织协作、信任关系与行业习惯是按“年”演进的，从不按爆款帖的时间表倒计时。',
        },
      },
    ],
    keepOne: {
      title: {
        en: 'Keep one unhurried, offline hour.',
        zh: '留出完整的一小时离线时间。',
      },
      body: {
        en: 'Take a walk without podcasts, read ten pages of a paper book, or jot thoughts in a physical notebook. Remind your nervous system how clear an unhurried human mind feels.',
        zh: '不带播客地散步、读十页纸质书，或在纸本上随手写几行想法。让神经系统重新体会一下“不被信息流催促的大脑”有多清澈。',
      },
    },
  },
];
