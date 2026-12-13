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
    tagline: 'A quiet place to breathe, focus, and feel human again.',
    nav: {
      home: 'Desk',
      reset: 'Mindful',
      check: '60s Radar',
      ignore: 'Ignore List',
      switchLabel: '中文',
      switchAria: 'Switch to Chinese',
    },
    meta: {
      home: {
        title: 'HumanCalm — Calm Focus Desk & Ambient Soundscape',
        description:
          'A quiet browser sanctuary with zero login or tracking. Mix 8 real-time soundscapes (rain, forest wind, temple bell, spring brook, ocean surf, fireplace), run an unhurried focus timer, and unwind with guided mindful resets.',
      },
      check: {
        title: '60-Second Mental Noise Radar — HumanCalm',
        description:
          'Eight gentle questions to map where your daily mental noise comes from, discover your calm archetype, and save a shareable result card.',
      },
      reset: {
        title: 'Mindful Practice: Breath, 3-Min Space & Body Scan — HumanCalm',
        description:
          'Three gentle guided practices in one quiet room: 90-second 4-7-8 breathing, the 3-Minute Breathing Space (Acknowledge, Gather, Expand), and a 6-zone Mindful Body Scan.',
      },
      ignore: {
        title: 'Permission to Ignore — HumanCalm',
        description:
          'A weekly de-noising note on modern distractions you can safely skip, plus one calm human habit worth keeping.',
      },
    },
    home: {
      cards: {
        check: {
          badge: '02 · Self-Awareness',
          title: '60-Second Mental Noise Radar',
          body: 'Eight grounded questions across screen overload, hurry pressure, energy drain, and boundaries. Get your 4-axis radar, calm archetype, 3 micro-actions, and a PNG card.',
          cta: 'Begin check',
          meta: '8 questions · ~60 sec',
        },
        reset: {
          badge: '01 · Mindful Practice',
          title: 'Breath, 3-Min Space & Body Scan',
          body: 'Step out of autopilot with three guided resets: 4-7-8 breathing, the MBCT 3-Minute Breathing Space, and a 6-zone Mindful Body Scan with gentle singing-bowl chimes.',
          cta: 'Open studio',
          meta: '90s · 3m · 5m · Bowl Chimes',
        },
        ignore: {
          badge: '03 · Weekly De-Noising',
          title: 'Permission to Ignore',
          body: 'Not another productivity checklist. One short weekly note reminding you which loud modern distractions you can peacefully leave behind.',
          cta: 'Read this week',
          meta: 'Updated weekly · 2 min read',
        },
      },
      ignorePreviewEyebrow: 'From this week’s issue',
      ignorePreviewCta: 'Read full issue & archive',
      ignorePreviewKeepLabel: 'Keep just one quiet thing',
      companionHeading: 'More quiet instruments when you need them',
      companionSub:
        'Bookmark this desk for daily focus, or step into a quick breathing reset whenever life gets loud.',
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
        intentionPlaceholder: 'e.g. Read 10 pages, write one draft…',
        startBtn: 'Start Focus',
        pauseBtn: 'Pause',
        resumeBtn: 'Resume',
        resetBtn: 'Reset',
        doneMessage:
          'Session complete. Take a slow breath, drop your shoulders, and decide calmly what comes next.',
      },
      mixer: {
        eyebrow: 'Live Web Audio Mixer',
        title: 'Ambient Soundscapes',
        presetsLabel: 'Scenes:',
        playBtn: '▶ Play Sound',
        muteBtn: 'Mute',
        unmuteBtn: 'Resume',
        clearBtn: 'Clear',
        shareBtn: 'Share Mix',
        shareCopied: 'Link copied ✓',
        sharedBanner: 'Shared sound recipe loaded — tap Play Sound to listen.',
        sleepBtn: 'Sleep',
        sleepLabel: 'Fade out after:',
        sleepOff: 'Off',
        sleepFadeDone: 'Ambient sound gently faded out. Rest well.',
        saveBtn: 'Save',
        savedLabel: 'Saved mixes:',
        savePlaceholder: 'Name this mix (e.g. Night Rain)',
        saveConfirm: 'Save',
        saveCancel: 'Cancel',
        deleteSavedAria: 'Remove saved mix',
        statusPlaying: 'Playing',
        footnote:
          'Synthesized live in your browser with subtle stereo depth — zero audio downloads. Click Play or any scene to begin.',
      },
      shredder: {
        eyebrow: 'Mental Declutter',
        title: 'Worry Shredder',
        privacy: 'Never saved · Vanishes in memory',
        placeholder:
          'Write down a racing thought, nagging to-do, or quiet worry — then watch it dissolve into air…',
        releaseBtn: 'Let it go',
      },
    },
    check: {
      eyebrow: '60-Second Self-Check',
      title: 'Mental Noise Radar',
      subtitle:
        'Eight honest questions — no clinical labels, no sign-up. Just a quiet mirror of where everyday overwhelm is landing right now.',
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
      savedCardBtn: 'Card ready',
      cardModalTitle: 'Your Calm Radar Card',
      cardModalHint: 'Long-press the image to save to Photos, or tap Download below.',
      cardModalDownload: 'Download PNG',
      cardModalClose: 'Close',
      resetBridgeBtn: 'Take a 90s Calm Reset',
      retakeBtn: 'Retake check',
      cardHint: 'High-res 3:4 card · ready to keep for yourself or share with a friend.',
    },
    reset: {
      eyebrow: 'Mindful Practice',
      modes: {
        breath: 'Breath Reset',
        space: '3-Min Space',
        scan: 'Body Scan',
      },
      title: 'Step out of the rush for 90 seconds.',
      subtitle:
        'Let your shoulders drop. Follow the expanding ring and give your nervous system a quiet signal that nothing is on fire.',
      spaceTitle: '3-Minute Breathing Space',
      spaceSubtitle:
        'A three-step mindful pause when feeling hurried or overwhelmed: Acknowledge → Gather → Expand.',
      scanTitle: 'Mindful Body Scan',
      scanSubtitle:
        'Follow the warm light softly from forehead to feet, releasing tension one quiet region at a time.',
      durationLabel: 'Duration',
      rhythmLabel: 'Rhythm',
      chimeLabel: 'Guidance',
      guideVoice: 'Voice',
      guideChime: 'Bowl',
      guideOff: 'Silent',
      voiceLabel: 'Voice',
      voicePreviewHint: 'Tap to preview',
      voiceFallbackHint:
        'Voice clips are not installed yet — gently guiding with singing bowl chimes.',
      spaceDurationPill: '3 min (3 × 1m)',
      soundLabel: 'Ambient Sound',
      durations: {
        short: '90s',
        long: '3 min',
        deep: '5 min',
      },
      rhythms: {
        deep: '4-7-8',
        gentle: '4-4-6',
      },
      sounds: {
        off: 'Silent',
        rain: 'Rain',
        wind: 'Wind',
        ocean: 'Ocean',
        stream: 'Spring',
        temple: 'Temple',
        fire: 'Fire',
        pink: 'Pink',
      },
      phases: {
        ready: 'Ready when you are',
        inhale: 'Breathe in',
        hold: 'Hold gently',
        exhale: 'Release slowly',
      },
      startBtn: 'Begin Practice',
      pauseBtn: 'Pause',
      resumeBtn: 'Resume',
      stopBtn: 'End',
      cycleLabel: 'Cycle',
      remainingLabel: 'remaining',
      doneEyebrow: 'Practice Complete',
      doneTitle: 'You slowed down.',
      doneBody:
        'Nothing urgent broke while you breathed. Before diving back into screens, try closing three tabs you don’t really need today.',
      spaceDoneTitle: 'You stepped out of autopilot.',
      spaceDoneBody:
        'Thoughts did not vanish and feelings were not suppressed — you simply paused and stopped being swept away by them.',
      scanDoneTitle: 'Your body has permission to rest.',
      scanDoneBody:
        'From forehead to feet, your nervous system just received a clear signal of ease. Carry this softer jaw and lower shoulders back into your day.',
      againBtn: 'Practice again',
      ignoreBtn: 'Read Permission to Ignore',
      homeBtn: 'Back to Desk',
      muteAmbientBtn: 'Fade out background sound',
      giftBtn: 'Send 3 quiet minutes to a friend',
      giftCopied: 'Quiet gift link copied ✓',
      giftBanner:
        'A friend thought you might need a few quiet minutes. Take a slow breath whenever you’re ready.',
      settingsAdjust: 'Adjust',
      settingsClose: 'Done',
    },
    sounds: {
      backToDesk: 'Explore full Calm Desk',
      otherScenes: 'More quiet soundscapes',
      readyHint: 'Sound recipe pre-loaded — tap Play Sound or adjust any track below.',
    },
    ignore: {
      eyebrow: 'Weekly De-Noising',
      title: 'Permission to Ignore',
      subtitle:
        'Modern life throws a hundred urgent signals at you every week. Here is a calm note telling you which ones you can skip with zero guilt.',
      skipHeading: 'Safe to skip this week',
      keepHeading: 'If you keep only one quiet habit this week',
      archiveHeading: 'Previous issues',
      onlyOneIssue: 'Issue #01 is our inaugural note. New quiet editions arrive every Sunday.',
    },
    newsletter: {
      eyebrow: 'Quiet Sunday Digest',
      title: 'One calm email every Sunday morning.',
      body: 'A 2-minute read: three noisy pressures you can safely ignore this week, plus one grounded human habit. Zero spam, zero urgency, unsubscribe anytime.',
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
      note: 'Built slowly for humans living in a loud, hurried world. Zero popups, zero noise.',
      copyright: 'HumanCalm',
      domain: 'humancalm.com',
    },
  },
  zh: {
    htmlLang: 'zh-Hans',
    brand: 'HumanCalm',
    tagline: '喧嚣生活里的一间安静房间：呼吸、专注、找回人的节奏。',
    nav: {
      home: '冷静工作台',
      reset: '正念练习',
      check: '心绪雷达',
      ignore: '忽略清单',
      switchLabel: 'EN',
      switchAria: '切换到英文',
    },
    meta: {
      home: {
        title: 'HumanCalm — 冷静专注工作台与实时白噪音减压空间',
        description:
          '打开即可常驻浏览器标签页的安静空间：8 音轨实时白噪音混音（细雨 / 林风 / 古寺 / 山泉 / 海涛 / 壁炉）、不焦虑专注钟、焦虑碎纸机与正念轻语练习室，免登录零追踪。',
      },
      check: {
        title: '60 秒心绪噪音雷达 — HumanCalm',
        description:
          '8 道温和诚实的选择题，拆解信息过载、节奏紧绷、精力透支与边界失衡四个维度，生成专属雷达画像与可保存的 PNG 卡片。',
      },
      reset: {
        title: '正念练习室：呼吸复位 · 3 分钟呼吸空间 · 身体扫描 — HumanCalm',
        description:
          '三种科学温和的日常静心练习：90 秒 4-7-8 呼吸引导、经典 MBCT 3 分钟呼吸空间（敞开/收拢/拓展）与 6 部位正念身体扫描，配柔和颂钵音与实时白噪音。',
      },
      ignore: {
        title: '本周安心忽略清单 — HumanCalm',
        description:
          '每周只写一页安静的去噪纸条：提醒你哪些消耗人的热点、攀比与伪紧急事项，完全可以零负罪感地跳过。',
      },
    },
    home: {
      cards: {
        check: {
          badge: '02 · 觉察内耗',
          title: '60 秒心绪噪音雷达',
          body: '8 道生活化问题，拆解信息过载、节奏紧绷、精力透支与边界失衡四个维度。即时生成雷达图、专属画像、微行动与可保存的 PNG 卡片。',
          cta: '开始自测',
          meta: '8 道题 · 约 60 秒',
        },
        reset: {
          badge: '01 · 正念减压',
          title: '呼吸复位 · 3 分钟空间 · 身体扫描',
          body: '烦躁混乱或被惯性推着走时按下暂停键：内置 4-7-8 呼吸、经典 3 分钟呼吸空间（敞开→收拢→拓展）与 6 部位正念身体扫描，支持轻语与颂钵闭眼跟练。',
          cta: '进入练习室',
          meta: '90秒 · 3分钟 · 5分钟 · 颂钵音',
        },
        ignore: {
          badge: '03 · 每周去噪',
          title: '本周安心忽略清单',
          body: '不再给你增加新的待办和自律负担，而是每周写一页安静短笺，告诉你哪些喧嚣与伪焦虑，这周完全可以安心跳过。',
          cta: '查看本期清单',
          meta: '每周更新 · 2 分钟读完',
        },
      },
      ignorePreviewEyebrow: '摘自本周安心忽略清单',
      ignorePreviewCta: '查看本期完整清单',
      ignorePreviewKeepLabel: '如果这周只留一件静心小事',
      companionHeading: '需要时顺手取用的安静配套',
      companionSub:
        '平时把工作台常驻在浏览器里；当生活太吵、心神不宁时，也可以随时做一次呼吸复位或心绪自测。',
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
        intentionPlaceholder: '例如：静心读 10 页书、写完这段草稿…',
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
        playBtn: '▶ 播放声音',
        muteBtn: '静音',
        unmuteBtn: '恢复',
        clearBtn: '清空',
        shareBtn: '分享配方',
        shareCopied: '链接已复制 ✓',
        sharedBanner: '已载入分享的声音配方，点击「播放声音」即可开始收听。',
        sleepBtn: '定时关',
        sleepLabel: '定时渐弱关闭：',
        sleepOff: '关闭',
        sleepFadeDone: '环境音已轻柔淡出，晚安。',
        saveBtn: '存配方',
        savedLabel: '我的收藏：',
        savePlaceholder: '给配方起个名字（如：深夜听雨）',
        saveConfirm: '保存',
        saveCancel: '取消',
        deleteSavedAria: '删除此收藏配方',
        statusPlaying: '正在播放',
        footnote:
          '由浏览器 Web Audio 实时合成轻度双耳声场（零音频下载）。点击「播放声音」、任一场景或下方音轨即可开始。',
      },
      shredder: {
        eyebrow: '大脑缓存清理',
        title: '焦虑碎纸机',
        privacy: '永不保存 · 飘散即清空',
        placeholder:
          '把此刻让你分神的消息、做不完的烦躁或停不下来的念头敲进来，然后放它飘散…',
        releaseBtn: '放它飘散',
      },
    },
    check: {
      eyebrow: '60 秒轻量自测',
      title: '心绪噪音雷达',
      subtitle:
        '8 道温和诚实的选择题，没有冰冷的标签，也不用注册登录——只为你照见此刻的疲惫和内耗真正落在了哪里。',
      questionLabel: '第',
      ofLabel: '题 / 共',
      back: '上一题',
      privacyNote: '所有打分均在你的本地浏览器完成，不上传、不记录隐私。',
      resultEyebrow: '你的专属心绪雷达',
      noiseLoadLabel: '当前噪音温度',
      radarHeading: '四维分布图',
      actionsHeading: '今天 10 分钟内就能做的 3 件微行动',
      saveCardBtn: '保存结果卡片 (PNG)',
      savingCardBtn: '正在绘制高清卡片…',
      savedCardBtn: '卡片已生成',
      cardModalTitle: '你的专属心绪雷达卡',
      cardModalHint: '长按下方图片即可保存至相册，或点击底部按钮直接下载。',
      cardModalDownload: '直接下载 PNG',
      cardModalClose: '关闭',
      resetBridgeBtn: '去做 90 秒冷静复位',
      retakeBtn: '重新测试',
      cardHint: '高清 3:4 竖版卡片 · 适合留给自己提醒，或分享给身边的朋友。',
    },
    reset: {
      eyebrow: '正念练习室',
      modes: {
        breath: '呼吸复位',
        space: '3 分钟空间',
        scan: '身体扫描',
      },
      title: '从匆忙里抽身 90 秒。',
      subtitle:
        '轻轻放下耸起的肩膀，跟随眼前舒展的光环呼吸，给紧绷的身体一个温柔的信号：此刻没有什么着火的事。',
      spaceTitle: '3 分钟呼吸空间',
      spaceSubtitle:
        '心乱或被惯性推着走时的暂停键：1 敞开觉察 → 2 收拢聚焦 → 3 拓展全身。',
      scanTitle: '正念身体扫描',
      scanSubtitle:
        '跟随柔和光带自额头缓缓流向脚底，逐一松开身体里不易察觉的紧绷。',
      durationLabel: '时长',
      rhythmLabel: '节律',
      chimeLabel: '闭眼引导',
      guideVoice: '轻语',
      guideChime: '仅颂钵',
      guideOff: '静音',
      voiceLabel: '轻语声线',
      voicePreviewHint: '点击可试听',
      voiceFallbackHint: '当前尚未部署轻语音频包，已自动为你切换为柔和颂钵引导。',
      spaceDurationPill: '3 分钟（3 × 1 分）',
      soundLabel: '环境音',
      durations: {
        short: '90 秒',
        long: '3 分钟',
        deep: '5 分钟',
      },
      rhythms: {
        deep: '4-7-8',
        gentle: '4-4-6',
      },
      sounds: {
        off: '静音',
        rain: '轻雨',
        wind: '林风',
        ocean: '海涛',
        stream: '山泉',
        temple: '古寺',
        fire: '炉火',
        pink: '粉噪',
      },
      phases: {
        ready: '准备好就开始',
        inhale: '缓缓吸气',
        hold: '轻柔屏息',
        exhale: '慢慢呼出',
      },
      startBtn: '开始练习',
      pauseBtn: '暂停',
      resumeBtn: '继续',
      stopBtn: '结束',
      cycleLabel: '第',
      remainingLabel: '剩余',
      doneEyebrow: '练习完成',
      doneTitle: '你刚刚慢了下来。',
      doneBody:
        '深呼吸的这 90 秒里，世界并没有落下什么紧要的事。回到屏幕前之前，试着顺手关掉三个现在不需要的标签页吧。',
      spaceDoneTitle: '你刚刚稳住了心神。',
      spaceDoneBody:
        '念头并没有消失，情绪也没有被压制——只是我们不再被它自动裹挟。带着这份清明的旁观感，从容决定下一步吧。',
      scanDoneTitle: '身体刚刚收到了一份真正的休息。',
      scanDoneBody:
        '从眉心到脚底，紧绷已经一点点松开。带着松开的牙关与下沉的双肩，不慌不忙地回到日常里吧。',
      againBtn: '再练一轮',
      ignoreBtn: '看本周安心忽略清单',
      homeBtn: '返回工作台',
      muteAmbientBtn: '轻关背景音',
      giftBtn: '把 3 分钟安静送给朋友',
      giftCopied: '安静心意链接已复制 ✓',
      giftBanner:
        '有位朋友觉得，此刻的你也许需要几分钟安静。准备好了，就慢慢吸一口气吧。',
      settingsAdjust: '调整',
      settingsClose: '收起',
    },
    sounds: {
      backToDesk: '返回完整冷静工作台',
      otherScenes: '更多实时声景',
      readyHint: '已为你预调好这组声景配方，点击「播放声音」或拖动滑块即可收听。',
    },
    ignore: {
      eyebrow: '每周去噪短笺',
      title: '本周安心忽略清单',
      subtitle:
        '现代生活每周都在推送上百条“必须立刻关注”的警报。这里每周只写一页安静纸条，提醒你哪些喧嚣完全可以零负罪感地跳过。',
      skipHeading: '这周可以放心跳过的噪音',
      keepHeading: '如果这周只留一件静心小事',
      archiveHeading: '往期归档',
      onlyOneIssue: '这是创刊第一期。之后每周日早上更新一期安静的去噪清单。',
    },
    newsletter: {
      eyebrow: '周日安静来信',
      title: '每周日早上，只发一封安静的邮件。',
      body: '2 分钟读完：这周可以放心放下的三类日常噪音，以及 1 件值得静心做的小事。零推销、不催促，随时退订。',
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
      note: '为身处喧嚣快节奏世界里的普通人慢慢打磨。无弹窗，不制造焦虑。',
      copyright: 'HumanCalm',
      domain: 'humancalm.com',
    },
  },
} as const;
