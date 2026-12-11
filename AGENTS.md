# HumanCalm (`humancalm.com`) — AI 协作与工程规范

> 换新机器或开新对话窗口时，先阅读本文件与 `docs/00-handoff-context.md`，即可 10 秒无缝衔接全部产品决策、架构约束与部署方式。

## 1. 品牌与内容红线（必须严格遵守）

- **品牌定位**：`A quiet place to breathe, focus, and feel human again.` / `喧嚣生活里的一间安静房间：呼吸、专注、找回人的节奏。`
- **严禁窄化回单一热点**：全站面向所有现代人的日常减压、专注与数字极简，**不要在面向用户的文案、题库或清单中硬塞 “AI” 热点词**（已在 `2ca8c71` 彻底去 AI 化）。
- **克制原则**：全站零弹窗骚扰、零红色恐慌标签、零强制登录、零跨站追踪。
- **视觉气质**：Calm Editorial（暖米白 `#F7F5F0` / 象牙白 `#FCFBF8` / 鼠尾草绿 `#4A6B5D` / 柔和陶土 `#B88B6A` / 柔和炭黑 `#1E2421`），禁用赛博黑紫渐变与高刺激动效。

## 2. 技术栈与目录结构

- **框架**：Astro 5（`output: 'static'`，`trailingSlash: 'never'`）+ Tailwind CSS v4（`@tailwindcss/vite`）+ TypeScript。
- **字体**：英文使用本地打包 `@fontsource/newsreader` + `@fontsource/plus-jakarta-sans`；中文使用系统字体栈，禁止引入国内易被阻断的 Google Fonts 外链。
- **核心目录**：
  - `src/data/i18n.ts`：全站 EN / ZH 双语词典与路由辅助函数（`/` 英文默认，`/zh` 中文镜像）。
  - `src/data/desk.ts`：冷静工作台（6 音轨配置、4 套场景配方、专注时长、焦虑碎纸机快捷词、定心短句）。
  - `src/data/mindfulness.ts`：3 分钟呼吸空间（MBCT 敞开/收拢/拓展）与 6 部位身体扫描双语引导脚本。
  - `src/data/quiz.ts`：60 秒心绪噪音雷达（8 题、4 维 `overload/rush/drain/drift`、4+1 画像与评分函数）。
  - `src/data/ignore-issues.ts`：本周安心忽略清单数据（新增期数直接往数组头部追加对象）。
  - `src/lib/audio.ts`：纯 Web Audio API 6 音轨实时合成混音器 + 柔和颂钵音引擎（零音频文件）。
  - `src/lib/share-card.ts`：纯客户端 Canvas 2D 绘制 `1080×1440` 高清 PNG 结果分享卡。
  - `src/components/`：`CalmDesk.astro`、`ResetView.astro`、`CheckView.astro`、`IgnoreView.astro`、`HomeView.astro`、`NewsletterBox.astro`、`Header.astro`、`Footer.astro`。
  - `wrangler.jsonc`：Cloudflare Workers Static Assets 部署配置（`assets.directory: "./dist"`，`html_handling: "drop-trailing-slash"`）。

## 3. 工程与体验硬约束（已踩坑沉淀）

1. **Web Audio 响度与 Safari 兼容**：
   - 所有合成噪声缓冲必须经 `normalizeBuffer()` 去直流并归一化至 `~ -12 dBFS`（避免多级衰减后人耳听不见），主输出必须串联 `DynamicsCompressorNode` 防削波。
   - 增益渐变统一使用 `setTargetAtTime` 并在 `ctx.resume()` 后同步，同时安全设置 `navigator.audioSession.type = 'playback'` 兼容 iOS Safari。
2. **移动端适配铁律**：
   - 所有 `<input>` 与 `<textarea>` 在移动端必须保持 `16px`（`text-base sm:text-sm`），防止 iOS Safari 聚焦时强制放大页面。
   - 混音台在手机端保持 2×3 触控面板且滑块手柄 ≥ `20px`；`/reset` 练习室使用 `100dvh` 尽量一屏展示并预留 `env(safe-area-inset-bottom)`。
3. **每次改动后的验证门禁**：
   - 提交前必须执行 `npm run build && npx tsc --noEmit` 确认全部 8 个双语路由构建通过且零类型报错。
   - 国内网络 `npm install` 若卡顿，使用 `npm install --registry=https://registry.npmmirror.com --no-audit --no-fund`。

## 4. 部署与文档同步约定

- **仓库与自动部署**：`git@github.com:pikecode/humancalm.git`（`main` 分支）已关联 Cloudflare Workers Static Assets；`git push origin main` 后约 45 秒自动构建更新 `https://humancalm.com` 与 `https://www.humancalm.com`。
- **文档维护**：每完成一次重要功能迭代或架构调整，必须同步更新 `docs/00-handoff-context.md`（当前进度、最新能力清单、下一阶段待办），确保换机后无缝衔接。
