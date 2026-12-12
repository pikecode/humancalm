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
    number: '02',
    dateLabel: {
      en: 'Issue #02 · December 2026',
      zh: '第 02 期 · 2026 年 12 月',
    },
    headline: {
      en: 'Three quiet-evening drains you can leave untouched this week.',
      zh: '这周最容易偷走晚间松弛感的三件小事，你可以直接放下。',
    },
    intro: {
      en: 'Rest rarely fails because we have no free hours — it fails because noise slips into the hours we already protected. Here are three subtle drains worth skipping this week.',
      zh: '很多人不是没有休息时间，而是好不容易留出来的夜晚，被零碎的噪音一点点填满。下面这三件小事，这周可以放心跳过。',
    },
    items: [
      {
        tag: { en: 'Late-Night News', zh: '睡前补刷' },
        noise: {
          en: 'Catching up on breaking headlines and heated comment threads right before bed',
          zh: '临睡前把当天热搜、新闻和争吵评论区全部“补刷一遍”',
        },
        whySkip: {
          en: 'Nothing you read at 11:30 PM gives you real leverage until morning, yet your nervous system absorbs every ounce of urgency. Anything truly important will still be waiting in daylight.',
          zh: '深夜十一点半刷到的焦虑信息，你此刻什么也改变不了，但神经系统会替你紧张整晚。真正重要的事，明天早上醒来依然来得及看。',
        },
      },
      {
        tag: { en: 'Productive Rest', zh: '功利休息' },
        noise: {
          en: 'The guilt that every weekend hour must be spent “optimizing” or self-improving',
          zh: '觉得周末不学点东西、不打卡自律就是“虚度光阴”的隐形内疚',
        },
        whySkip: {
          en: 'Rest is not a reward you earn after finishing an endless list — it is how a human stays whole. Unstructured afternoons with zero output quietly restore the clarity that hustle never can.',
          zh: '休息不是完成所有待办后才配领的奖品，而是人维持清醒的底盘。允许自己有几个毫无产出的下午，反而最能把精气神养回来。',
        },
      },
      {
        tag: { en: 'Inbox Clutter', zh: '促销红点' },
        noise: {
          en: 'Endless promotional digests, countdown sales, and unread badge anxiety',
          zh: '清不完的营销推送、限时倒计时与红点强迫症',
        },
        whySkip: {
          en: 'Every red badge borrows a tiny slice of your attention without asking permission. Muting three noisy channels today buys you dozens of quieter mornings ahead.',
          zh: '每一个亮起的小红点都在未经允许地借走你的注意力。今天随手退订或静音三个最吵的推送源，换来的是接下来几十个清净的早晨。',
        },
      },
    ],
    keepOne: {
      title: {
        en: 'Keep one unhurried 20-minute evening walk without headphones.',
        zh: '留出晚饭后 20 分钟不带耳机的慢走或发呆。',
      },
      body: {
        en: 'Step outside after dinner — or sit beside an open window — and let the day settle on its own. No podcasts, no step goals, just cool air and your own unhurried thoughts.',
        zh: '晚饭后下楼慢慢走一圈，或者靠在窗边吹会儿风。不听播客、不盯步数，让白天的思绪像泥沙一样自然沉落下来。',
      },
    },
  },
  {
    number: '01',
    dateLabel: {
      en: 'Issue #01 · December 2026',
      zh: '第 01 期 · 2026 年 12 月',
    },
    headline: {
      en: 'Three loud everyday pressures you have full permission to skip.',
      zh: '这周消耗人的三类日常噪音，你完全可以零负罪感地跳过。',
    },
    intro: {
      en: 'Modern feeds make ordinary life feel like an endless catch-up game. Here are three quiet reminders of what does not deserve your peace this week.',
      zh: '快节奏的屏幕生活总让人觉得“不抓紧就会错过什么”。下面这三类最消耗注意力的日常噪音，这周你可以安心放下。',
    },
    items: [
      {
        tag: { en: 'Comparison', zh: '同辈攀比' },
        noise: {
          en: 'Everyone else’s polished highlight reel online',
          zh: '社交媒体里刷不完的“别人家的开挂时刻”',
        },
        whySkip: {
          en: 'Feeds only publish peaks, never ordinary Tuesdays, doubts, or quiet exhaustion. Comparing your behind-the-scenes to someone else’s poster only steals joy from your own steady steps.',
          zh: '屏幕里只展示精选高光，从不展示普通人的平凡周二与疲惫瞬间。拿自己真实的生活幕后去对比别人的精修海报，只会白白消耗当下的踏实感。',
        },
      },
      {
        tag: { en: 'Unread Lists', zh: '待看焦虑' },
        noise: {
          en: 'Your graveyard of 40 “must-read” browser tabs and saved posts',
          zh: '浏览器和收藏夹里积灰的“干货必看清单”',
        },
        whySkip: {
          en: 'Hoarding unread links mimics growth while quietly creating background guilt. Closing them all in one click won’t make you miss out — it immediately hands you back a quieter mind.',
          zh: '囤积永远不会打开的干货只会制造隐形负罪感，并不会让你更从容。一键关掉积灰的标签页不会让你变落后，反而立刻还给你一个清净的大脑。',
        },
      },
      {
        tag: { en: 'Instant Replies', zh: '秒回压力' },
        noise: {
          en: 'The unspoken rule to reply to every non-urgent message within two minutes',
          zh: '对所有非紧急消息“必须立刻秒回”的隐形义务',
        },
        whySkip: {
          en: 'Living permanently on-call fragments deep focus and turns rest into standby mode. Checking messages in two calm batches a day makes both your attention and your conversations better.',
          zh: '时刻待命会把专注切得稀碎，让休息变成“随时待机”。把非紧急消息集中到每天固定两三个时段从容回复，工作质量和心情都会好很多。',
        },
      },
    ],
    keepOne: {
      title: {
        en: 'Keep one unhurried, phone-free hour.',
        zh: '留出完整的一小时远离手机。',
      },
      body: {
        en: 'Leave your phone in another room — take a slow walk, read ten paper pages, brew warm tea, or simply look out the window. Remind your nervous system how restorative quiet really feels.',
        zh: '把手机留在另一个房间：慢慢散个步、翻十页纸质书、泡一杯热茶，或者只是看着窗外发会儿呆。让身体重新记起，真正的安静有多治愈。',
      },
    },
  },
];
