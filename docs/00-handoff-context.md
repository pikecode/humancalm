# 新窗口 / 换机无缝衔接说明（Handoff Context）

> 本文档随项目代码一起托管在 Git 仓库中。换任何电脑 `git clone` 后，让 AI 先读 `AGENTS.md` 和本文件，即可 10 秒恢复全部背景、线上状态与下一步计划。

## 1. 项目概览与线上状态

- **线上地址**：`https://humancalm.com`（英文默认）、`https://humancalm.com/zh`（中文）、`https://www.humancalm.com`（双域 HTTPS 200 已生效）
- **GitHub 仓库**：`git@github.com:pikecode/humancalm.git`（`main` 分支）
- **托管架构**：Cloudflare Workers Static Assets（通过根目录 `wrangler.jsonc` 静态托管 `dist/`），GitHub `push` 后约 45 秒自动构建上线，**零服务器/零固定成本，无需 ICP 备案**
- **域名 DNS**：域名购于阿里云万网，NS 已切换至 Cloudflare Free DNS，自动签发免费 HTTPS 证书
- **品牌定位**：**A quiet place to breathe, focus, and feel human again.**（面向所有现代人的冷静工作台、正念减压与数字极简空间；已全面去 AI 标签化，不绑死单一热点）

## 2. 当前已完成事项（v1.3 已就绪）

- [x] **冷静专注工作台（首页 `/` & `/zh`）**：
  - **8 音轨实时白噪音混音台 + 轻度双耳声场**：窗外细雨 / 松林微风 / 暖炉柴火（预生成爆裂缓冲池低 GC 优化） / 海水涛声（深浪涌 + 浪峰白沫双层） / 泉水叮咚（双频溪流 + Minnaert 物理水滴上滑气泡音，轻度左声场） / 古寺禅韵（禅堂底噪 + 远景青铜梵钟 + 偶发轻柔木鱼，轻度右声场） / 书房暖噪 / 专注粉噪（纯 Web Audio API 实时合成 + `StereoPannerNode` 双耳空间感、RMS 响度归一化、柔和限幅器与 Safari 解锁修复）+ 6 套一键场景配方（含「古寺听泉」「山涧幽居」）+ **个人配方收藏（`localStorage` 最多 4 套，一键重播/删除）** + **睡前定时渐弱关闭（Sleep Timer：15 / 30 / 60 分钟，最后 30 秒平滑淡出静音）** + **URL 配方分享链接（`?mix=temple:58,stream:50` 一键复制与载入）**；
  - **不焦虑专注钟**：`15分 / 25分 / 45分 / 5分小憩`、单任务专注锚定输入、浏览器标签页同步倒计时、颂钵收尾提示音与纯本地今日静心分钟统计（已按本地日历零点重置，无 UTC 时区偏差）；
  - **焦虑碎纸机（Worry Shredder）**：输入杂念或点快捷情绪词，Canvas 粒子消散动效，纯内存永不保存；
  - **画布氛围与沉浸模式**：晨光米白 / 鼠尾草雾 / 暮色暖灯三套低饱和护眼氛围（已提升至 `BaseLayout` 首屏预加载，跨全站持久生效且无闪屏，同步更新 PWA 状态栏 `theme-color`）+ 桌面端 Zen 沉浸模式。
- [x] **三合一正念练习室（`/reset` & `/zh/reset`）**：
  - **呼吸复位（Breath）**：90s / 3m，`4-7-8` / `4-4-6` 视觉光环呼吸引导 + 轻语阶段提示（`breath-inhale/hold/exhale` 4 套女声）与三阶柔和颂钵泛音；
  - **3 分钟呼吸空间（3-Min Space，支持 `?mode=space` 直达）**：MBCT 经典沙漏三步法（敞开觉察 → 收拢聚焦 → 拓展全身），每 20 秒轮播正念提示词；
  - **正念身体扫描（Body Scan，支持 `?mode=scan` 直达）**：3m / 5m，极简静坐 SVG 光带自额头流向脚底（6 部位放松指引）；
  - **闭眼跟练可靠性、标签页倒计时与心意赠送**：全面升级为 **墙钟时间戳（`Date.now()`）+ 后台安全调度 + `Screen Wake Lock API` 防息屏 + 浏览器标签页实时倒计时**；单按钮极简播控（待开始/进行中仅保留 1 个主按钮，暂停时轻柔浮现结束，支持桌面端空格键）；手机端设置默认收折为一行精致摘要条一屏完整呈现；练习完成保留背景音轻柔延续，并新增 **「把 3 分钟安静送给朋友」暖心链接（`?gift=1&mode=space&sound=...`）**；支持 **轻语（默认） / 仅颂钵 / 静音** 三档闭眼引导与**双柔美女声切换 + 点击试听**（中文：`睡前轻语` Vivian 默认 / `温润自然` 定制克隆；英文：`Nicole` 贴耳气声默认 / `Heart` 清润温和，位于 `public/audio/voice/{lang}/{voiceId}/`，按需懒加载 + 背景白噪音 `-4 dB` 平滑闪避）。
- [x] **60 秒心绪噪音雷达（`/check` & `/zh/check`）**：
  - 8 道现代日常题（信息过载 / 节奏紧绷 / 精力透支 / 边界失衡）+ 动态四维 SVG 雷达图 + 4+1 类画像 + 3 条今日微行动 + 客户端 Canvas `1080×1440` 高清 PNG 分享卡（桌面端直接下载；移动端 / 微信内置浏览器自动弹出预览卡片支持长按存相册与原生 Web Share）。
- [x] **本周安心忽略清单（`/ignore` & `/zh/ignore`）**：
  - 已更新至 Issue #02（睡前补刷 / 功利休息 / 促销红点 + 晚饭后 20 分钟不带耳机慢走）与 Issue #01 归档；订阅框在未配置 `PUBLIC_NEWSLETTER_ACTION` 时自动隐藏，配置后无缝激活。
- [x] **长尾 SEO 声景直达页与品牌 404**：
  - 新增 8 个中英双语常青声景落地页（`/sounds/{rain,temple,ocean,fireplace}` 与 `/zh/sounds/{rain,temple,ocean,fireplace}`），独立 `title` / `description` / `canonical` / `hreflang` 并已写入 `public/sitemap.xml` 与页脚入口，打开即预载对应声景配方；
  - 新增暖米白极简双语 `src/pages/404.astro`；首页桌面端 8 音轨 `2×4` 浅陷无框布局 + 左栏专注钟 `sticky` 首屏呈现 + 滑块进度填充与静音降饱和；全站 `--color-mist` / `--color-clay-deep` 达标 WCAG AA。
- [x] **PWA 离线与独立 App 体验**：
  - 已配置 `public/manifest.webmanifest`、`public/sw.js` 离线缓存、全套 `icon-192.png` / `icon-512.png` / `apple-touch-icon.png`，支持手机/桌面一键添加到主屏幕作为独立静心 App 使用。
- [x] **移动端深度适配与 SEO 分享闭环**：
  - 全部输入框移动端 `16px` 防 iOS Safari 自动放大、顶部 4 列胶囊导航、2×3 混音触控面板与 `20px` 大滑块、正念页 `100dvh` 一屏展示、雷达 SVG 防裁切；
  - 完整 `canonical`、`hreflang`（`en` / `zh-Hans` / `x-default`）、中英双语 `1200×630` OG 社交封面图（`public/og-en.png` / `public/og-zh.png` + `summary_large_image`）、`public/robots.txt`、`public/sitemap.xml`。

## 3. 下一阶段待办（按优先级）

1. **零代码运营配置**：
   - 在 Cloudflare 后台一键开启 **Web Analytics**（或配置 `PUBLIC_CF_ANALYTICS_TOKEN`）追踪每日真实访问；
   - 如需正式收集周日来信订阅，在 Buttondown 建免费表单并将提交地址配置到 Cloudflare 环境变量 `PUBLIC_NEWSLETTER_ACTION`。
2. **持续内容与常青 SEO 推广**：
   - 定期更新「本周安心忽略清单」（在 `src/data/ignore-issues.ts` 头部追加 Issue #02、#03…）；
   - 在即刻、小红书、X、Reddit（`r/Calm`、`r/mindfulness`、`r/productivity`）用高清 PNG 雷达卡、分享配方链接与工作台实录做首批种子分享；
   - 沉淀中英双语常青专题页（如 4-7-8 呼吸指南、3 分钟呼吸空间说明、正念身体扫描睡前指南）承接自然搜索。
   - （可选）若后续希望追求商业级耳语质感，随时可用 ElevenLabs / MiniMax 重生同名 MP3 直接覆盖 `public/audio/voice/{en,zh}/`，无需改代码。

## 4. 换新机器 30 秒快速恢复

```bash
git clone git@github.com:pikecode/humancalm.git
cd humancalm
npm install --registry=https://registry.npmmirror.com --no-audit --no-fund
npm run dev
```

打开 AI 对话窗口后直接发送：

> 请先阅读 `AGENTS.md` 和 `docs/00-handoff-context.md`，了解 HumanCalm 当前进度与约束，我们继续推进项目。
