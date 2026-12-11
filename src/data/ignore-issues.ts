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
