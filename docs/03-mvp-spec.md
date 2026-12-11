# HumanCalm MVP 详细交互规格与双语内容稿（v1.0）

> 本文档为 Phase 1 MVP 开发前的正式规格基准，涵盖路由与信息架构、视觉与字体规范、三大核心模块交互逻辑、完整中英双语自测题库与画像文案，以及零成本部署/订阅对接方案。

---

## 1. 技术架构与路由设计

- **技术栈**：Astro 5（纯静态输出 `output: 'static'`）+ Tailwind CSS + 原生 TypeScript（轻量客户端岛/脚本，零重框架包体积）
- **部署平台**：Cloudflare Pages（绑定 `humancalm.com`，`www.humancalm.com` 301 跳转主域）
- **统计分析**：Cloudflare Web Analytics（隐私友好、无 Cookie、无弹窗干扰）
- **多语言路由**：
  - 英文默认（面向全球 SEO）：`/`、`/check`、`/reset`、`/ignore`
  - 中文镜像（面向小红书/朋友圈传播）：`/zh`、`/zh/check`、`/zh/reset`、`/zh/ignore`
  - 右上角提供极简语言切换（`EN / 中文`），切换时保持当前对应页面路径（例如 `/check` ↔ `/zh/check`），并用 `localStorage` 轻量记住偏好，**不做强制弹窗跳转**。
  - 每个页面输出完整 `<link rel="alternate" hreflang="en" />`、`hreflang="zh-Hans"`、`canonical` 与 Open Graph 分享元信息。

### 页面职责划分（克制、单屏聚焦、零噪音）

| 路由（EN / ZH） | 页面定位 | 核心内容与目标 |
| :--- | :--- | :--- |
| `/` · `/zh` | **安静首页（Calm Hub）** | 一句话品牌主张 + 两个核心入口 CTA（`60s 焦虑雷达自测` / `90s 冷静复位`）+ 当期「安心忽略清单」精选预览 + 底部克制周报订阅 |
| `/check` · `/zh/check` | **60 秒 AI 焦虑雷达自测** | 独立可分享测评页：8 题渐进交互 → 4 维 SVG 雷达图 + 4+1 人格画像 + 3 条微行动 + 一键下载高颜值 PNG 分享卡 → 衔接「去做 90 秒复位」 |
| `/reset` · `/zh/reset` | **90 秒冷静复位器** | 沉浸式全屏减压器：4-7-8 视觉呼吸引导 + 90s/3min 切换 + Web Audio API 实时白噪音（静音/轻雨/林风/暖粉噪）+ 温柔收尾页 |
| `/ignore` · `/zh/ignore` | **本周安心忽略清单** | 每周 1 期的反 FOMO 去噪卡片（支持期数归档）+ 极简周日去噪邮件订阅 |

---

## 2. 视觉与排版系统（Calm Editorial）

- **色彩令牌**：
  - 主画布底色：`#F7F5F0`（Warm Linen / 暖米白）
  - 卡片表面：`#FCFBF8`（Soft Alabaster / 柔和象牙白）
  - 细描边：`#E6E2D8`（Warm Hairline / 暖灰细线）
  - 主强调色：`#4A6B5D`（Sage Green / 鼠尾草绿），悬停 `#3B584C`，柔底 `#EBF0ED`
  - 辅助暖色：`#B88B6A`（Muted Clay / 柔和陶土，用于温和提示与高亮，禁用刺眼大红）
  - 主文字：`#1E2421`（Soft Charcoal / 柔和炭黑）
  - 次文字：`#5C6661`（Mist Slate / 雾灰）
  - 弱提示：`#8A948F`
- **字体策略（兼顾全球美感与国内秒开，不依赖被墙外链）**：
  - 英文标题：本地打包 `@fontsource/newsreader`（优雅温润的人文衬线体）
  - 英文正文：本地打包 `@fontsource/plus-jakarta-sans`（干净克制的无衬线体）
  - 中文排版：优先高质量系统字体栈（`"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif`，标题叠加 `"Songti SC", "STSong", "Noto Serif CJK SC", serif`），零 10MB 字体包阻塞，首屏毫秒级呈现。
- **动效克制原则**：
  - 缓慢柔和缓动 `cubic-bezier(0.22, 1, 0.36, 1)`，全面尊重 `prefers-reduced-motion`。
  - 全站无弹窗、无倒计时催促、无制造恐慌的红色数字标签。

---

## 3. 模块 A：60 秒 AI 焦虑雷达自测（`/check` & `/zh/check`）

### 3.1 四大评估维度与计分算法

共 **8 道题**，每个维度精确对应 2 道题，保证雷达图均衡且可解释：

| 维度 ID | 英文名 | 中文名 | 对应题号 |
| :--- | :--- | :--- | :--- |
| `fomo` | Info Overload & FOMO | 信息过载 | Q1, Q2 |
| `career` | Pace & Career Pressure | 职业替代感 | Q3, Q4 |
| `agency` | Cognitive Outsourcing | 思考外包担忧 | Q5, Q6 |
| `control` | Future & Trust Drift | 未来失控感 | Q7, Q8 |

- **选项计分**：每题 4 个生活化描述选项，分别对应 `0 / 1 / 2 / 3` 分（无生硬的“非常同意/非常不同意”量表感）。
- **单维雷达分（0–100 映射）**：每个维度原始分 `raw ∈ [0, 6]`，显示映射为 `20 + Math.round((raw / 6) * 80)`（范围 `20–100`），避免雷达图某轴塌陷为 0 点，保持几何美感与区分度。
- **整体状态（噪音温度 / Noise Load）**：总原始分 `total ∈ [0, 24]`：
  - `0–7`：**Quiet / 平静清晰**（触发基准画像：**Calm Observer / 冷静观察型**）
  - `8–13`：**Stirred / 略有微澜**
  - `14–19`：**Noisy / 噪音偏高**
  - `20–24`：**Overloaded / 信息过载**
- **主导画像判定**：
  - 若 `total <= 7`，归类为 **Calm Observer / 冷静观察型**；
  - 若 `total >= 8`，取 4 维中原始分最高的维度作为主导画像（若平分，按 `fomo > career > agency > control` 确定性裁决）。

---

### 3.2 完整 8 题双语题库（待审阅）

#### Q1（`fomo` · 信息过载）
- **EN**: When a new AI model or “must-learn” tool goes viral on your feed, what is your first gut reaction?
  - `0` Mild curiosity — I'll check it out only if I actually need it.
  - `1` I bookmark it for later, though I rarely come back to it.
  - `2` A quick jolt of pressure — “everyone else is already ahead of me.”
  - `3` Immediate exhaustion — I feel behind before the day even starts.
- **ZH**: 刷到新的 AI 模型或“必学神工具”爆火时，你的第一直觉是什么？
  - `0` 淡淡好奇，等工作生活真的用得上再看
  - `1` 先顺手点个收藏吃灰，心里稍微踏实一点
  - `2` 心里咯噔一下：“别人都在狂学，我又要掉队了”
  - `3` 瞬间疲惫抗拒，觉得一天还没开始就已经落后了

#### Q2（`fomo` · 信息过载）
- **EN**: After reading AI news, threads, or newsletters for 20 minutes, how does your mind usually feel?
  - `0` Clearer and informed — I know what matters and close the tab.
  - `1` Mostly neutral, like skimming normal tech news.
  - `2` Scattered — more open tabs, less clarity on what to do next.
  - `3` Mentally noisy and drained, yet still tempted to keep scrolling.
- **ZH**: 连续刷完 20 分钟 AI 资讯、教程或长文后，你大脑通常是什么感觉？
  - `0` 更清晰了，知道哪些值得看，看完就安心关掉
  - `1` 没什么波澜，就像随便浏览普通新闻
  - `2` 更散乱了，标签页越开越多，反而不知道先做什么
  - `3` 脑子嗡嗡作响很疲惫，但手指还是忍不住继续往下划

#### Q3（`career` · 职业替代感）
- **EN**: How often do you worry that your core work skills could rapidly lose value in the next 2–3 years?
  - `0` Rarely — my work relies heavily on judgment, trust, or human context.
  - `1` Occasionally, when I see an unusually impressive AI demo.
  - `2` Weekly — I keep questioning whether my current path is still safe.
  - `3` Almost daily — it sits in the back of my mind like background static.
- **ZH**: 你有多频繁担心自己目前的核心工作技能，会在未来 2–3 年内迅速贬值？
  - `0` 很少担心，我的价值更多在人的判断、信任与真实协作
  - `1` 偶尔会想一下，通常是看到特别惊艳的 AI 演示时
  - `2` 几乎每周都会冒出这个念头，开始怀疑现在这条路稳不稳
  - `3` 几乎每天都在潜意识里盘旋，像关不掉的背景杂音

#### Q4（`career` · 职业替代感）
- **EN**: When someone claims “AI will do 80% of your job soon,” how much does that stay with you?
  - `0` Hardly at all — I've seen enough hype cycles to filter it out.
  - `1` I pause for a minute, then return to my actual work.
  - `2` It lingers for hours and makes me doubt my pace of learning.
  - `3` It triggers real dread about income, relevance, or being replaced.
- **ZH**: 当看到“AI 很快会替代 80% 的这类岗位”之类的言论时，它会在你心里停留多久？
  - `0` 几乎不停留，见惯了标题党和流量贩卖焦虑
  - `1` 会愣几秒思考一下，但很快回到手头自己的节奏
  - `2` 会郁闷好几个小时，忍不住怀疑自己学得太慢
  - `3` 会引发真实的恐慌，担心收入、退路和自己被边缘化

#### Q5（`agency` · 思考外包担忧）
- **EN**: When you sit down to write, plan, or solve a tricky problem without AI, how does it feel lately?
  - `0` Natural and sharp — AI is just an optional helper for me.
  - `1` Fine overall, though I sometimes reach for AI a bit early.
  - `2` Slightly rusty — facing a blank page feels harder than it used to.
  - `3` Unsettling — I worry my own thinking muscle is quietly dulling.
- **ZH**: 最近如果不借助 AI，自己面对空白文档写作、思考或解难题时，感觉如何？
  - `0` 依然自然顺手，AI 对我只是锦上添花的辅助工具
  - `1` 整体还行，只是偶尔会太快就想先问问 AI
  - `2` 有点生锈了，面对空白页比以前更容易卡壳
  - `3` 有点不安，隐约觉得自己独立思考的肌肉正在变钝

#### Q6（`agency` · 思考外包担忧）
- **EN**: How do you feel about the balance between using AI for speed and keeping work genuinely “yours”?
  - `0` Grounded — I know clearly where AI ends and my voice begins.
  - `1` Mostly okay, with occasional moments of “did I just outsource too much?”
  - `2` Conflicted — I feel pressured to produce faster, even when it feels hollow.
  - `3` Disconnected — my output is faster, but I feel less pride and ownership.
- **ZH**: 在“用 AI 提速”和“保留真正属于自己的表达/手艺”之间，你现在的感受是？
  - `0` 很踏实，我清楚哪里该交给工具，哪里必须保留人的温度
  - `1` 大体平衡，偶尔会闪过“我是不是有点太依赖它了”的念头
  - `2` 挺割裂的，为了赶效率不得不加速，却觉得产出的东西少了灵魂
  - `3` 很抽离，虽然产出变快了，但成就感和掌控感反而变淡了

#### Q7（`control` · 未来失控感）
- **EN**: Scrolling through AI-generated images, videos, and synthetic posts, how has your trust in what you see online changed?
  - `0` Barely affected — I rely on trusted people and real-world signals.
  - `1` I double-check more often, which feels manageable.
  - `2` It feels tiring constantly wondering what is real and what is generated.
  - `3` Deeply unsettling — the digital world feels noisy, synthetic, and exhausting.
- **ZH**: 面对满屏难辨真假的 AI 生成图文、视频和营销内容，你对网络世界的信任感发生了什么变化？
  - `0` 影响不大，我主要依赖现实生活和少数信得过的信息源
  - `1` 多了一份甄别意识，整体还在可控范围内
  - `2` 觉得很累，看什么都要先猜一遍是不是 AI 编的或批量生成的
  - `3` 非常消耗人，觉得整个互联网越来越虚假、嘈杂、让人想逃离

#### Q8（`control` · 未来失控感）
- **EN**: When you picture your work and daily life five years from now, what emotion comes up first?
  - `0` Quiet curiosity — things will change, and I trust I can adapt.
  - `1` Mixed — some uncertainty, but plenty of things still in my hands.
  - `2` Unsettled — everything feels too fast to make solid long-term plans.
  - `3` Overwhelmed — it feels like the ground is moving faster than humans can walk.
- **ZH**: 想到 5 年后的工作和日常生活，心底最先浮现的情绪是什么？
  - `0` 平静的好奇，变化一定会有，但我相信自己能稳步适应
  - `1` 喜忧参半，虽然有些不确定，但大部分生活依然握在自己手里
  - `2` 心里没底，总觉得变化太快，根本没法做踏实的长期规划
  - `3` 很强的失控感，像脚下的传送带越转越快，普通人怎么走都喘不过气

---

### 3.3 4 + 1 类焦虑画像与微行动文案（待审阅）

#### 画像 0（基准低分 `total <= 7`）：冷静观察型 / The Grounded Observer
- **定心语**：
  - EN: *You've kept a rare human rhythm in a loud season. Protect that quiet — it is your real edge.*
  - ZH：*在喧嚣的周期里，你依然守住了难得的人类节奏。保护好这份安静，它就是你最稀缺的底气。*
- **解读**：
  - EN: You notice AI's momentum without letting headlines dictate your nervous system. Your focus isn't on chasing every release, but on what actually serves your craft and life.
  - ZH：你能看见技术的演进，却没有把神经系统的遥控器交给热点标题。你关注的是“什么真正帮到我的生活与手艺”，而不是被迫追赶每一次发布。
- **今日 10 分钟微行动**：
  1. **EN**: Keep your current information diet — unfollow one noisy account before it creeps back in. / **ZH**: 守住现有的信息饮食，顺手取关 1 个最近开始制造焦虑的账号。
  2. **EN**: Share one calm, grounded take with a friend who feels overwhelmed by AI news. / **ZH**: 和身边一位最近被 AI 资讯弄得心慌的朋友聊两句，把你的松弛感分他一点。
  3. **EN**: Pick one small repetitive chore this week to automate calmly, on your own terms. / **ZH**: 这周按自己的节奏，只挑 1 件琐碎重复的小事交给工具，把省下的时间还给现实生活。

#### 画像 1（主导 `fomo`）：信息过载型 / The Feed-Fatigued Explorer
- **定心语**：
  - EN: *Your mind isn't too slow — your feed is simply turned up too loud.*
  - ZH：*不是你的大脑跟不上时代，而是你面前的“信息流音量”被开得太大了。*
- **解读**：
  - EN: Most of your tension comes from constant novelty alerts, viral tool lists, and the illusion that everyone else mastered five new frameworks before breakfast. Missing 95% of daily AI news doesn't leave you behind — it gives you your attention back.
  - ZH：你的消耗主要来自高频刷屏的“颠覆/必学”预警，以及“别人早就学会了”的错觉。错过 95% 的日常 AI 快讯不会让你掉队，反而会把你最宝贵的注意力还给你。
- **今日 10 分钟微行动**：
  1. **EN**: Close every “read later” AI tab that has been open for more than 48 hours — zero guilt. / **ZH**: 关掉浏览器里所有躺了超过 48 小时的“AI 待读/必看”标签页，不用觉得可惜。
  2. **EN**: Mute or unfollow 3 accounts that rely on urgency words like “obsolete”, “urgent”, or “last chance”. / **ZH**: 立即屏蔽或取关 3 个高频使用“淘汰/必学/最后机会”等焦虑词的账号。
  3. **EN**: Switch to a once-a-week 15-minute review window instead of daily AI scrolling. / **ZH**: 把“每天刷 AI 资讯”改成“每周日集中看 15 分钟”，其余 6 天放心屏蔽。

#### 画像 2（主导 `career`）：速度恐慌型 / The Pace-Pressured Builder
- **定心语**：
  - EN: *Tools update every week; human trust, taste, and judgment still grow in seasons.*
  - ZH：*工具每周都在更新，但人的信任、审美与复杂判断，依然是按季节慢慢长出来的。*
- **解读**：
  - EN: You care deeply about staying capable and reliable, which is why exaggerated “replacement” narratives hit a nerve. Yet real-world work rarely rewards whoever collects the most prompts — it rewards clarity, accountability, and knowing which problem is actually worth solving.
  - ZH：你很在乎自己的专业价值与长期安全感，所以夸大的“岗位替代论”特别容易刺中你。但真实世界很少奖励“收藏工具最多的人”，而是持续奖励能担责、懂人心、能把模糊问题定义清楚的人。
- **今日 10 分钟微行动**：
  1. **EN**: Write down 3 parts of your work that require human trust, context, or accountability — that is your moat. / **ZH**: 在纸上写下你工作中“必须靠人的信任、语境理解或担责”才能完成的 3 件事——这就是你的护城河。
  2. **EN**: Choose just ONE tool relevant to your real workflow this month, and ignore the other 99. / **ZH**: 这个月只挑 1 个与你真实工作直接相关的工具用顺手，剩下的 99 个统统先不管。
  3. **EN**: Spend 10 minutes checking in with a real colleague, client, or mentor — relationships compound faster than software. / **ZH**: 花 10 分钟和一位真实同事、客户或前辈真诚聊两句——人的连接比任何软件都更具复利。

#### 画像 3（主导 `agency`）：思考守护型 / The Craft Guardian
- **定心语**：
  - EN: *Worrying about losing your original edge is proof that your human voice still matters deeply to you.*
  - ZH：*担心独立思考变钝，恰恰说明你依然非常珍视自己真实的声音与手艺。*
- **解读**：
  - EN: Your discomfort isn't technophobia — it's an instinctive defense of your own mind. Using AI for speed is useful, but keeping “human-first zones” where you think, draft, and decide unaided is what keeps your judgment sharp and your work meaningful.
  - ZH：你的不适不是抗拒技术，而是大脑对自我主权的本能保护。工具可以提速，但保留几块“纯手写、先自己想”的人类自留地，才能让你始终握紧方向盘、保住创作的喜悦。
- **今日 10 分钟微行动**：
  1. **EN**: Set a “first draft is mine” rule: sketch your own rough bullets for 5 minutes before asking AI anything. / **ZH**: 立一个小规矩“初稿归我”：下次提问前，先自己花 5 分钟写下粗糙观点，再让工具做对照。
  2. **EN**: Do one small creative or thinking task completely offline today — notebook and pen count. / **ZH**: 今天挑一件小事（写复盘、列思路或给朋友写段话）完全脱离 AI，用纸笔或纯文本完成。
  3. **EN**: Notice one piece of work you feel proud of because it carried your own taste, not just speed. / **ZH**: 回想一件你最近真正有成就感的事，记住那种“由我掌控”的踏实感。

#### 画像 4（主导 `control`）：秩序追寻型 / The Horizon Seeker
- **定心语**：
  - EN: *You don't need to map the next five years tonight — you only need steady ground under today's feet.*
  - ZH：*今晚不必看清未来五年的地图，你只需要踩稳今天脚下这一平方米。*
- **解读**：
  - EN: Synthetic feeds and breakneck headlines make the whole world feel untethered. When macro uncertainty gets loud, the antidote isn't more prediction — it's reconnecting with tangible routines, real faces, and small areas you unmistakably control.
  - ZH：充斥合成内容的网络与狂飙的宏大叙事，会让人产生“世界失锚”的疲惫。面对大环境的不可预测，解药不是看更多预测文章，而是回到可触摸的日常秩序与真实的面对面关系里。
- **今日 10 分钟微行动**：
  1. **EN**: Take a 90-second Calm Reset right now to tell your nervous system you are physically safe. / **ZH**: 立刻做一个「90 秒冷静复位」，用呼吸先让紧绷的身体收到“此刻很安全”的信号。
  2. **EN**: Replace 10 minutes of evening scrolling with something physical: a walk, warm tea, or a paper book. / **ZH**: 今晚把 10 分钟刷手机的时间，换成一件有真实触感的事：散步、泡杯热茶或翻几页纸质书。
  3. **EN**: Anchor your week with 2 small rituals that technology cannot disrupt (a meal without screens, a Sunday walk). / **ZH**: 给这周定下 2 个不被技术打扰的微型仪式（比如不看手机的一顿饭、周末固定散步）。

---

### 3.4 PNG 结果分享卡设计规范

- **生成方式**：纯浏览器端 HTML5 Canvas 2D 矢量绘制（零服务端成本、高清晰度 `1080 × 1440` 3:4 竖版卡片，天然适配小红书 / 朋友圈 / Instagram / X）。
- **卡片信息层级（克制耐看、一眼高级）**：
  1. 顶部极简抬头：`HumanCalm` + 日期 / `AI Anxiety Radar`（或 `AI 焦虑雷达`）
  2. 核心画像大标题（优雅衬线体）+ 噪音温度柔和胶囊（如 `Calm · 平静` / `Noisy · 噪音偏高`）
  3. 居中绘制细腻的 **4 维雷达图**（暖灰蛛网 + 鼠尾草绿半透明多边形 + 四维数值标注）
  4. 居中引用区：1 句治愈系定心语
  5. 底部留白区：1 条“今日最值得做的微行动” + 右下角极简域名水印 `humancalm.com`
- **交互按钮**：`Save Result Card (PNG)` / `保存结果卡片` + `Start 90s Calm Reset →` / `去做 90 秒冷静复位` + `Retake` / `重新测试`。

---

## 4. 模块 B：90 秒冷静复位（`/reset` & `/zh/reset`）

- **默认呼吸法**：**4-7-8 舒缓呼吸**（吸气 4s → 轻柔屏息 7s → 慢慢呼出 8s），同时在下方提供极低调的节律切换（`4-7-8 Deep` / `4-4-6 Gentle`），照顾初次练习觉得屏息 7 秒偏长的用户。
- **时长选择**：`90s`（默认，约 5 轮完整呼吸）与 `3 min`（约 9 轮）。
- **视觉引导**：
  - 居中双层鼠尾草绿与暖白呼吸光环，随吸气缓慢舒展、屏息轻柔脉动、呼气安静回落；
  - 环内显示柔和阶段文字（`Inhale / 吸气` · `Hold / 屏息` · `Exhale / 呼气`）与无压迫感的柔淡秒数提示。
- **纯 Web Audio API 实时环境音（零音频文件加载、零流量成本）**：
  - 默认 `Off（静音）`，用户点击切换：`Rain（轻雨）`、`Wind（林风）`、`Warm Noise（暖粉噪）`；
  - 所有切换均配备 1 秒平滑淡入淡出（Exponential/Linear Ramp），杜绝爆音；
  - 音量可柔和微调（或默认低音量舒缓输出），结束时（若开启音频）伴随一声极轻的暖调正弦余韵提示音。
- **完成收尾页**：
  - EN: *"You slowed down. Nothing urgent will break while you breathe. Try closing three tabs you don't need right now."*
  - ZH: *"你刚刚慢了下来。深呼吸的这 90 秒里，世界并没有落下什么紧要的事。顺手关掉三个现在不需要的标签页吧。"*
  - 提供轻引导：`Breathe again` / `再静 90 秒`、`Read Permission to Ignore` / `看本周安心忽略清单`。

---

## 5. 模块 C：本周安心忽略清单（`/ignore` & `/zh/ignore`）

- **数据结构**：结构化数据驱动（`src/data/ignore-issues.ts`），后续每周新增 1 期只需追加 1 个对象即可自动渲染当期与历史归档。
- **首期示例内容（Issue #01 · Dec 2026）**：
  - **本期可放心忽略的 3 类噪音**：
    1. **“一周更新 10 个新模型榜单”的跑分焦虑**（EN: *Weekly benchmark leaderboards*）—— 跑分差 2% 只影响论文与流量，几乎不改变普通人的真实生活与工作产出。
    2. **“收藏这 1000 个神级 Prompt 模板”合集**（EN: *Mega-lists of 1,000 “magic” prompts*）—— 真正好用的沟通方式，是用人话把上下文讲清楚，而不是背诵别人的模板。
    3. **“未来 6 个月某行业彻底消失”的极端预测帖**（EN: *6-month extinction predictions*）—— 极端言论最容易拿转发，但真实世界的组织与习惯演进远比社交媒体慢得多。
  - **如果这周只留 1 件静心小事**：
    - EN: *Pick one quiet hour this week to read, walk, or write completely offline — remind yourself how good an unhurried mind feels.*
    - ZH：*这周留出完整的一小时离线时间，散步、读几页纸质书或安静写点想法——重新感受一下“不被催促的大脑”有多舒服。*
- **克制邮件订阅（Quiet Sunday Digest）**：
  - 文案：“每周日早上 1 封，2 分钟读完：本周可以跳过哪些 AI 噪音 + 1 件值得静心做的小事。零推销，随时退订。”
  - 技术实现：支持通过环境变量 `PUBLIC_NEWSLETTER_ACTION` 一键对接 **Buttondown**（免费额度 100 订阅起，纯表单 `POST` 零后端）或任意表单端点；在未配置外部端点前的本地/预览阶段，展示清晰的友好提示状态而不报错。

---

## 6. 里程碑与下一步

本规格书确认后，立即按以下 4 步推进代码实现：
1. 初始化 Astro + Tailwind CSS + TypeScript 项目，配置双语路由与本地字体/色彩令牌；
2. 实现首页（`/`、`/zh`）、公共极简导航/页脚与语言切换；
3. 实现三大核心模块（8 题自测 + SVG 雷达图 + Canvas PNG 卡片、90 秒呼吸 + Web Audio 白噪音、安心忽略清单 + 订阅组件）；
4. 全站构建校验（`npm run build`）+ 移动端/桌面端视觉与功能自测 + 输出 Cloudflare Pages 一键上线指引。
