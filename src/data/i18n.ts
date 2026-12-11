export type Lang = 'en' | 'zh';

export type RouteKey = 'home' | 'check' | 'reset' | 'ignore';

export function getRoutePath(lang: Lang, route: RouteKey): string {
  const prefix = lang === 'zh' ? '/zh' : '';
  if (route === 'home') {
    return prefix || '/';
  }
  return `${prefix}/${route}`;
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === 'en' ? 'zh' : 'en';
}

export const SITE_COPY = {
  en: {
    htmlLang: 'en',
    brand: 'HumanCalm',
    tagline: 'Stay calm, clear, and human in the age of AI.',
    nav: {
      home: 'Desk',
      reset: '90s Breathe',
      check: '60s Radar',
      ignore: 'Ignore List',
      switchLabel: '中文',
      switchAria: 'Switch to Chinese',
    },
    meta: {
      home: {
        title: 'HumanCalm — Calm Focus Desk & Ambient Soundscape for the AI Age',
        description:
          'A quiet browser sanctuary to keep open while you work. Mix real-time rain, wind, fireplace, and ocean sounds, run an unhurried focus timer, shred noisy thoughts, and tune out AI FOMO.',
      },
      check: {
        title: '60-Second AI Anxiety Radar — HumanCalm',
        description:
          'Eight gentle questions to map where your AI noise comes from, discover your calm archetype, and download a shareable result card.',
      },
      reset: {
        title: '90-Second Calm Reset — HumanCalm',
        description:
          'Close the noise for 90 seconds. Guided 4-7-8 breathing with synthesized rain, forest wind, or warm pink noise right in your browser.',
      },
      ignore: {
        title: 'Permission to Ignore — HumanCalm',
        description:
          'A weekly de-noising list of AI hype you can safely skip, plus one calm human habit worth keeping.',
      },
    },
    home: {
      eyebrow: 'A quiet room in a loud AI cycle',
      heroTitleLine1: 'Stay calm, clear,',
      heroTitleLine2: 'and human in the age of AI.',
      heroBody:
        'Almost every AI site tries to make you move faster and fear falling behind. HumanCalm does the opposite: measure where the noise hits you, quiet your nervous system in 90 seconds, and reclaim what deserves your attention.',
      primaryCta: 'Take the 60s Anxiety Radar',
      secondaryCta: 'Start 90s Calm Reset',
      reassuranceLine: 'No login. No popups. Nothing tracked across sites.',
      orbLabel: 'Breathe at human speed',
      orbCaption: 'Inhale 4 · Hold 7 · Exhale 8',
      orbLink: 'Open full-screen reset',
      toolsHeading: 'Three gentle tools for a calmer week',
      toolsSub: 'Small, unhurried instruments you can finish in under two minutes.',
      cards: {
        check: {
          badge: '01 · Self-Awareness',
          title: '60-Second AI Anxiety Radar',
          body: 'Eight grounded questions across FOMO, career pace, human agency, and future trust. Get your 4-axis radar, archetype, 3 micro-actions, and a printable PNG card.',
          cta: 'Begin check',
          meta: '8 questions · ~60 sec',
        },
        reset: {
          badge: '02 · Immediate Relief',
          title: '90-Second Calm Reset',
          body: 'When your feed feels frantic, step into a quiet full-screen breathing space with 4-7-8 rhythm and live browser-synthesized rain or forest wind.',
          cta: 'Breathe now',
          meta: '90s or 3 min · Web Audio',
        },
        ignore: {
          badge: '03 · Weekly De-Noising',
          title: 'Permission to Ignore',
          body: 'Not another “50 tools you must learn.” One short weekly note explaining which viral AI headlines you can peacefully skip.',
          cta: 'Read this week',
          meta: 'Updated weekly · 2 min read',
        },
      },
      ignorePreviewEyebrow: 'From this week’s issue',
      ignorePreviewCta: 'Read full issue & archive',
      ignorePreviewKeepLabel: 'Keep just one quiet thing',
      manifestoEyebrow: 'Our Quiet Principle',
      manifestoQuote:
        '“Missing 95% of daily AI news will not leave you behind. Protecting your clarity, judgment, and calm is what keeps you irreplaceable.”',
      companionHeading: 'More quiet instruments when you need them',
      companionSub: 'Bookmark this desk for daily focus, or step into a quick reset whenever the feed gets loud.',
    },
    desk: {
      eyebrow: 'Calm Focus Desk · Zero login · Local only',
      nextAnchor: 'Another quiet thought',
      statsEmpty: 'Fresh quiet day',
      moodLabel: 'Canvas atmosphere',
      moods: {
        linen: 'Morning Linen',
        mist: 'Forest Mist',
        dusk: 'Warm Dusk',
      },
      zenOff: 'Zen Mode',
      zenOn: 'Exit Zen',
      timer: {
        eyebrow: 'Unhurried Focus',
        title: 'Focus Timer',
        statusReady: 'Ready',
        statusRunning: 'Focusing',
        statusPaused: 'Paused',
        statusDone: 'Complete',
        ringCaption: 'One calm task',
        intentionLabel: 'What is the one thing you are tending to right now?',
        intentionPlaceholder: 'e.g. Draft two pages, read calmly, clear inbox…',
        startBtn: 'Start Focus',
        pauseBtn: 'Pause',
        resumeBtn: 'Resume',
        resetBtn: 'Reset',
        doneMessage:
          'Session complete. Take a slow breath, stretch your shoulders, and decide calmly what comes next.',
      },
      mixer: {
        eyebrow: 'Live Web Audio Mixer',
        title: 'Ambient Soundscapes',
        presetsLabel: 'Scenes:',
        muteBtn: 'Mute',
        unmuteBtn: 'Resume',
        clearBtn: 'Clear',
        footnote:
          'Synthesized live in your browser — zero audio downloads, instant playback, saved locally for your next visit.',
      },
      shredder: {
        eyebrow: 'Mental Declutter',
        title: 'Worry Shredder',
        privacy: 'Never saved · Vanishes in memory',
        placeholder:
          'Drop a racing thought, viral AI headline, or quiet worry here — then watch it dissolve…',
        releaseBtn: 'Let it go',
      },
    },
    check: {
      eyebrow: '60-Second Self-Check',
      title: 'AI Anxiety Radar',
      subtitle:
        'Eight honest questions — no clinical labels, no sign-up. Just a quiet mirror of where the noise is landing right now.',
      questionLabel: 'Question',
      ofLabel: 'of',
      back: 'Previous',
      privacyNote: 'Calculated locally in your browser. Nothing is stored or sent.',
      resultEyebrow: 'Your Calm Radar',
      noiseLoadLabel: 'Current Noise Load',
      radarHeading: 'Four-Dimension Map',
      actionsHeading: 'Three 10-Minute Micro-Actions for Today',
      saveCardBtn: 'Save Result Card (PNG)',
      savingCardBtn: 'Rendering card…',
      savedCardBtn: 'Card downloaded',
      resetBridgeBtn: 'Take a 90s Calm Reset',
      retakeBtn: 'Retake check',
      cardHint: 'High-res 3:4 card · ready for X, Instagram, or sharing with a friend.',
    },
    reset: {
      eyebrow: 'Calm Reset',
      title: 'Step out of the feed for 90 seconds.',
      subtitle:
        'Let your shoulders drop. Follow the expanding ring and give your nervous system a quiet signal that nothing is on fire.',
      durationLabel: 'Duration',
      rhythmLabel: 'Rhythm',
      soundLabel: 'Ambient Sound',
      durations: {
        short: '90s',
        long: '3 min',
      },
      rhythms: {
        deep: '4-7-8 Deep',
        gentle: '4-4-6 Gentle',
      },
      sounds: {
        off: 'Silent',
        rain: 'Soft Rain',
        wind: 'Forest Wind',
        pink: 'Warm Pink',
      },
      phases: {
        ready: 'Ready when you are',
        inhale: 'Breathe in',
        hold: 'Hold gently',
        exhale: 'Release slowly',
      },
      startBtn: 'Begin Reset',
      pauseBtn: 'Pause',
      resumeBtn: 'Resume',
      stopBtn: 'End early',
      cycleLabel: 'Cycle',
      remainingLabel: 'remaining',
      doneEyebrow: 'Reset Complete',
      doneTitle: 'You slowed down.',
      doneBody:
        'Nothing urgent broke while you breathed. Before diving back into screens, try closing three tabs you don’t really need today.',
      againBtn: 'Breathe another 90s',
      ignoreBtn: 'Read Permission to Ignore',
      homeBtn: 'Back home',
    },
    ignore: {
      eyebrow: 'Weekly De-Noising',
      title: 'Permission to Ignore',
      subtitle:
        'The internet sends you a hundred urgent alerts every week. Here is a calm note telling you which ones you can skip with zero guilt.',
      skipHeading: 'Safe to skip this week',
      keepHeading: 'If you keep only one quiet habit this week',
      archiveHeading: 'Previous issues',
      onlyOneIssue: 'Issue #01 is our inaugural note. New quiet editions arrive every Sunday.',
    },
    newsletter: {
      eyebrow: 'Quiet Sunday Digest',
      title: 'One calm email every Sunday morning.',
      body: 'A 2-minute read: which AI hype you can ignore this week, plus one grounded human habit. Zero spam, zero urgency, unsubscribe anytime.',
      placeholder: 'you@example.com',
      submit: 'Subscribe calmly',
      submitting: 'Joining…',
      successTitle: 'You are on the quiet list.',
      successBody:
        'Check your inbox to confirm if prompted. See you on Sunday morning — never sooner.',
      previewNotice:
        'Preview mode: connect your Buttondown or form endpoint via PUBLIC_NEWSLETTER_ACTION to collect live emails.',
      invalidEmail: 'Please enter a valid email address.',
    },
    footer: {
      note: 'Built slowly for humans navigating a fast decade. Zero popups, zero fear-bait.',
      copyright: 'HumanCalm',
      domain: 'humancalm.com',
    },
  },
  zh: {
    htmlLang: 'zh-Hans',
    brand: 'HumanCalm',
    tagline: '在 AI 狂飙的时代，守住人的平静、清晰与掌控感。',
    nav: {
      home: '冷静工作台',
      reset: '90 秒呼吸',
      check: '焦虑雷达',
      ignore: '忽略清单',
      switchLabel: 'EN',
      switchAria: '切换到英文',
    },
    meta: {
      home: {
        title: 'HumanCalm — AI 时代的常驻冷静工作台与白噪音专注空间',
        description:
          '打开即可常驻标签页的安静空间：6 音轨实时白噪音混音（细雨/林风/壁炉/海浪）、不焦虑专注钟与焦虑碎纸机，帮你在喧嚣的 AI 时代守住专注与平静。',
      },
      check: {
        title: '60 秒 AI 焦虑雷达自测 — HumanCalm',
        description:
          '8 道温和直击痛点的选择题，生成你的四维焦虑雷达、专属人格画像、3 条今日微行动与可保存的 PNG 分享卡。',
      },
      reset: {
        title: '90 秒冷静复位 — HumanCalm',
        description:
          '信息过载、心慌刷手机时一键打开：4-7-8 视觉呼吸引导与浏览器实时合成的轻雨、林风、暖粉噪。',
      },
      ignore: {
        title: '本周安心忽略清单 — HumanCalm',
        description:
          '每周只更新一期反焦虑去噪卡片：告诉你这周 95% 的 AI 刷屏新闻为什么完全不用看。',
      },
    },
    home: {
      eyebrow: '喧嚣 AI 浪潮里的一间安静房间',
      heroTitleLine1: '在 AI 狂飙的时代，',
      heroTitleLine2: '找回人的平静与清晰。',
      heroBody:
        '市面上 99% 的 AI 网站都在催你学得更快、怕你被淘汰。HumanCalm 反其道而行之：先看清焦虑究竟从哪来，用 90 秒让紧绷的神经慢下来，把注意力还给真正重要的人和事。',
      primaryCta: '60 秒 AI 焦虑雷达自测',
      secondaryCta: '开始 90 秒冷静复位',
      reassuranceLine: '免登录 · 无弹窗 · 全部计算仅在你本地浏览器完成',
      orbLabel: '按人类的速度呼吸',
      orbCaption: '吸气 4 秒 · 屏息 7 秒 · 呼气 8 秒',
      orbLink: '进入全屏冷静复位',
      toolsHeading: '三个克制的小工具，陪你稳住这一周',
      toolsSub: '不制造焦虑、不消耗时间，每一个都在两分钟内给你真实松弛感。',
      cards: {
        check: {
          badge: '01 · 觉察来源',
          title: '60 秒 AI 焦虑雷达自测',
          body: '8 道生活化问题，拆解信息过载、职业替代感、思考外包与未来失控感四个维度。即时生成雷达图、专属画像与可保存分享的 PNG 卡片。',
          cta: '开始自测',
          meta: '8 道题 · 约 60 秒',
        },
        reset: {
          badge: '02 · 即刻降温',
          title: '90 秒冷静复位',
          body: '刷手机感到心慌疲惫时随时打开。柔和的 4-7-8 视觉呼吸引导，搭配实时合成的轻雨、林风与暖粉噪，帮神经系统立刻慢下来。',
          cta: '现在静一静',
          meta: '90 秒 / 3 分钟 · 实时白噪音',
        },
        ignore: {
          badge: '03 · 每周去噪',
          title: '本周安心忽略清单',
          body: '不再给你列“本周必学的 50 个工具”，而是诚实告诉你：这周刷屏的哪些热点，你完全可以零负罪感地跳过。',
          cta: '查看本期清单',
          meta: '每周更新 · 2 分钟读完',
        },
      },
      ignorePreviewEyebrow: '摘自本周安心忽略清单',
      ignorePreviewCta: '查看本期完整清单',
      ignorePreviewKeepLabel: '如果这周只留一件静心小事',
      manifestoEyebrow: '我们的克制主张',
      manifestoQuote:
        '“错过 95% 的日常 AI 快讯不会让你掉队。保护好你的清晰、判断力与内心平静，才是让你不可替代的真正底气。”',
      companionHeading: '需要时顺手取用的安静配套',
      companionSub: '平时把工作台常驻在浏览器里；当信息流太吵时，也可以随时做一次呼吸复位或焦虑自测。',
    },
    desk: {
      eyebrow: '冷静专注工作台 · 免登录 · 纯本地运行',
      nextAnchor: '换一句定心话',
      statsEmpty: '新的一天，慢慢开始',
      moodLabel: '画布氛围',
      moods: {
        linen: '晨光米白',
        mist: '鼠尾草雾',
        dusk: '暮色暖灯',
      },
      zenOff: '沉浸模式',
      zenOn: '退出沉浸',
      timer: {
        eyebrow: '不焦虑计时',
        title: '专注钟',
        statusReady: '待开始',
        statusRunning: '专注中',
        statusPaused: '已暂停',
        statusDone: '已完成',
        ringCaption: '只做一件小事',
        intentionLabel: '接下来这段时间，只安心照顾哪一件小事？',
        intentionPlaceholder: '例如：安静写完两段文案、读 15 页书、整理手头任务…',
        startBtn: '开始专注',
        pauseBtn: '暂停',
        resumeBtn: '继续',
        resetBtn: '重置',
        doneMessage:
          '这一轮专注完成了。深吸一口气、活动一下肩膀，不慌不忙再决定下一步。',
      },
      mixer: {
        eyebrow: '实时多音轨白噪音',
        title: '环境声混音台',
        presetsLabel: '一键场景：',
        muteBtn: '静音',
        unmuteBtn: '恢复',
        clearBtn: '清空',
        footnote:
          '所有环境声均由浏览器 Web Audio 实时合成——零音频文件加载、即点即响，自动在本地记住你喜欢的配方。',
      },
      shredder: {
        eyebrow: '大脑缓存清理',
        title: '焦虑碎纸机',
        privacy: '永不保存 · 飘散即清空',
        placeholder:
          '把此刻让你分神的新闻标题、学不完工具的慌张或脑海杂念敲进来，然后放它飘散…',
        releaseBtn: '放它飘散',
      },
    },
    check: {
      eyebrow: '60 秒轻量自测',
      title: 'AI 焦虑雷达',
      subtitle:
        '8 道温和诚实的选择题，没有冰冷的临床标签，也不用注册登录——只为你照见此刻焦虑真正落在了哪里。',
      questionLabel: '第',
      ofLabel: '题 / 共',
      back: '上一题',
      privacyNote: '所有打分均在你的本地浏览器完成，不上传、不记录隐私。',
      resultEyebrow: '你的专属焦虑雷达',
      noiseLoadLabel: '当前噪音温度',
      radarHeading: '四维分布图',
      actionsHeading: '今天 10 分钟内就能做的 3 件微行动',
      saveCardBtn: '保存结果卡片 (PNG)',
      savingCardBtn: '正在绘制高清卡片…',
      savedCardBtn: '卡片已保存',
      resetBridgeBtn: '去做 90 秒冷静复位',
      retakeBtn: '重新测试',
      cardHint: '高清 3:4 竖版卡片 · 适配小红书、朋友圈与好友分享。',
    },
    reset: {
      eyebrow: '冷静复位器',
      title: '从信息流里抽身 90 秒。',
      subtitle:
        '轻轻放下耸起的肩膀，跟随眼前舒展的光环呼吸，给紧绷的身体一个温柔的信号：此刻没有什么着火的事。',
      durationLabel: '时长',
      rhythmLabel: '节律',
      soundLabel: '环境音',
      durations: {
        short: '90 秒',
        long: '3 分钟',
      },
      rhythms: {
        deep: '4-7-8 深度舒缓',
        gentle: '4-4-6 轻柔入门',
      },
      sounds: {
        off: '静音',
        rain: '轻雨',
        wind: '林风',
        pink: '暖粉噪',
      },
      phases: {
        ready: '准备好就开始',
        inhale: '缓缓吸气',
        hold: '轻柔屏息',
        exhale: '慢慢呼出',
      },
      startBtn: '开始复位',
      pauseBtn: '暂停',
      resumeBtn: '继续',
      stopBtn: '提前结束',
      cycleLabel: '第',
      remainingLabel: '剩余',
      doneEyebrow: '复位完成',
      doneTitle: '你刚刚慢了下来。',
      doneBody:
        '深呼吸的这 90 秒里，世界并没有落下什么紧要的事。回到屏幕前之前，试着顺手关掉三个现在不需要的标签页吧。',
      againBtn: '再静 90 秒',
      ignoreBtn: '看本周安心忽略清单',
      homeBtn: '返回首页',
    },
    ignore: {
      eyebrow: '每周反焦虑去噪',
      title: '本周安心忽略清单',
      subtitle:
        '互联网每周都在推送上百条“不看就晚了”的警报。这里每周只写一页短纸条，告诉你哪些喧嚣完全可以零负罪感地跳过。',
      skipHeading: '这周可以放心跳过的噪音',
      keepHeading: '如果这周只留一件静心小事',
      archiveHeading: '往期归档',
      onlyOneIssue: '这是创刊第一期。之后每周日早上更新一期安静的去噪清单。',
    },
    newsletter: {
      eyebrow: '周日去噪来信',
      title: '每周日早上，只发一封安静的邮件。',
      body: '2 分钟读完：这周有哪些 AI 噪音你可以安心忽略，以及 1 件值得静心做的人类小事。零推销、不催促，随时退订。',
      placeholder: '输入你的邮箱地址',
      submit: '安静订阅',
      submitting: '正在加入…',
      successTitle: '欢迎加入周日安静来信。',
      successBody: '如收到确认邮件请顺手点一下。我们周日早上见，平时绝不打扰。',
      previewNotice:
        '当前为本地预览模式：上线时在环境变量配置 PUBLIC_NEWSLETTER_ACTION（如 Buttondown）即可自动收集真实订阅。',
      invalidEmail: '请输入有效的邮箱地址。',
    },
    footer: {
      note: '为身处高速十年里的普通人慢慢打磨。无弹窗，不贩卖焦虑。',
      copyright: 'HumanCalm',
      domain: 'humancalm.com',
    },
  },
} as const;
