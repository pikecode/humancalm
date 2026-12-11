# 新窗口 / 换机无缝衔接说明（Handoff Context）

> 本文档随项目代码一起托管在 Git 仓库中。换任何电脑 `git clone` 后，让 AI 先读 `AGENTS.md` 和本文件，即可 10 秒恢复全部背景、线上状态与下一步计划。

## 1. 项目概览与线上状态

- **线上地址**：`https://humancalm.com`（英文默认）、`https://humancalm.com/zh`（中文）、`https://www.humancalm.com`（双域 HTTPS 200 已生效）
- **GitHub 仓库**：`git@github.com:pikecode/humancalm.git`（`main` 分支）
- **托管架构**：Cloudflare Workers Static Assets（通过根目录 `wrangler.jsonc` 静态托管 `dist/`），GitHub `push` 后约 45 秒自动构建上线，**零服务器/零固定成本，无需 ICP 备案**
- **域名 DNS**：域名购于阿里云万网，NS 已切换至 Cloudflare Free DNS，自动签发免费 HTTPS 证书
- **品牌定位**：**A quiet place to breathe, focus, and feel human again.**（面向所有现代人的冷静工作台、正念减压与数字极简空间；已全面去 AI 标签化，不绑死单一热点）

## 2. 当前已完成事项（v1.x 已上线）

- [x] **冷静专注工作台（首页 `/` & `/zh`）**：
  - **6 音轨实时白噪音混音台**：窗外细雨 / 松林微风 / 暖炉柴火 / 海浪潮汐 / 书房暖噪 / 专注粉噪（纯 Web Audio API 实时合成，已完成 RMS 响度归一化、柔和限幅器与 Safari 解锁修复）+ 4 套一键场景配方（雨天书房 / 松林木屋 / 海边静读 / 深度专注）+ 本地记忆 + 一键 `▶ 播放声音` 状态指示；
  - **不焦虑专注钟**：`15分 / 25分 / 45分 / 5分小憩`、单任务专注锚定输入、浏览器标签页同步倒计时、颂钵收尾提示音与纯本地今日静心分钟统计；
  - **焦虑碎纸机（Worry Shredder）**：输入杂念或点快捷情绪词，Canvas 粒子消散动效，纯内存永不保存；
  - **画布氛围与沉浸模式**：晨光米白 / 鼠尾草雾 / 暮色暖灯三套低饱和护眼氛围 + 桌面端 Zen 沉浸模式。
- [x] **三合一正念练习室（`/reset` & `/zh/reset`）**：
  - **呼吸复位（Breath）**：90s / 3m，`4-7-8` / `4-4-6` 视觉光环呼吸引导；
  - **3 分钟呼吸空间（3-Min Space，支持 `?mode=space` 直达）**：MBCT 经典沙漏三步法（敞开觉察 → 收拢聚焦 → 拓展全身），每 20 秒轮播正念提示词；
  - **正念身体扫描（Body Scan，支持 `?mode=scan` 直达）**：3m / 5m，极简静坐 SVG 光带自额头流向脚底（6 部位放松指引）；
  - **闭眼跟练颂钵音**：阶段切换与结束自动轻敲柔和颂钵（可一键开关），兼容环境白噪音叠加。
- [x] **60 秒心绪噪音雷达（`/check` & `/zh/check`）**：
  - 8 道现代日常题（信息过载 / 节奏紧绷 / 精力透支 / 边界失衡）+ 动态四维 SVG 雷达图 + 4+1 类画像 + 3 条今日微行动 + 客户端 Canvas `1080×1440` 高清 PNG 分享卡一键下载。
- [x] **本周安心忽略清单（`/ignore` & `/zh/ignore`）**：
  - Issue #01（同辈攀比 / 积灰收藏夹 / 秒回压力 + 离线一小时）+ 结构化期数归档 + Buttondown 兼容周日邮件订阅组件。
- [x] **移动端深度适配**：
  - 全部输入框移动端 `16px` 防 iOS Safari 自动放大、顶部 4 列胶囊导航、2×3 混音触控面板与 `20px` 大滑块、90 秒/正念页 `100dvh` 一屏展示、雷达 SVG 防裁切。
- [x] **SEO 基础与部署闭环**：
  - 完整 `canonical`、`hreflang`（`en` / `zh-Hans` / `x-default`）、OG 信息、`public/robots.txt`、`public/sitemap.xml`。

## 3. 下一阶段待办（按优先级）

1. **零代码运营配置**：
   - 在 Cloudflare 后台一键开启 **Web Analytics**（或配置 `PUBLIC_CF_ANALYTICS_TOKEN`）追踪每日真实访问；
   - 如需正式收集周日来信订阅，在 Buttondown 建免费表单并将提交地址配置到 Cloudflare 环境变量 `PUBLIC_NEWSLETTER_ACTION`。
2. **体验与留存增强（v1.2 候选）**：
   - **PWA 支持**（`manifest.webmanifest` + 图标），让手机/桌面用户一键“添加到主屏幕”当独立静心 App 使用；
   - **个人白噪音配方分享链接**（把混音比例编码到 URL 参数，分享“我的雨天书房配方”）；
   - **正念语音轻引导或更多环境音轨**（如雷雨远处闷雷、夜晚虫鸣、手翻书页）；
   - **定期更新「本周安心忽略清单」**（在 `src/data/ignore-issues.ts` 头部追加 Issue #02、#03…）。
3. **常青 SEO 与冷启动推广**：
   - 在即刻、小红书、X、Reddit（`r/Calm`、`r/mindfulness`、`r/productivity`）用高清 PNG 雷达卡与工作台实录做首批种子分享；
   - 沉淀中英双语常青专题页（如 4-7-8 呼吸指南、3 分钟呼吸空间说明、正念身体扫描睡前指南）承接自然搜索。

## 4. 换新机器 30 秒快速恢复

```bash
git clone git@github.com:pikecode/humancalm.git
cd humancalm
npm install --registry=https://registry.npmmirror.com --no-audit --no-fund
npm run dev
```

打开 AI 对话窗口后直接发送：

> 请先阅读 `AGENTS.md` 和 `docs/00-handoff-context.md`，了解 HumanCalm 当前进度与约束，我们继续推进项目。
