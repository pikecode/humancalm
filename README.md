# HumanCalm (`humancalm.com`)

> **A quiet place to breathe, focus, and feel human again.**
> 喧嚣数字生活里的一间安静房间：实时白噪音混音、不焦虑专注钟、焦虑碎纸机与呼吸引导，帮你找回人的平静与节奏。

## 项目状态

- **阶段**：Phase 1 MVP 开发完成（可本地预览与直接部署至 Cloudflare Pages）
- **创建时间**：2026-12-11
- **主域名**：`humancalm.com`（已注册 ✅）
- **技术栈**：Astro 5 + Tailwind CSS v4 + TypeScript（纯静态输出，零固定运维成本）

## 快速启动与上线

```bash
# 本地开发预览（默认 http://localhost:4321）
npm run dev

# 生产静态构建（产物输出至 dist/）
npm run build

# 预览生产构建产物
npm run preview
```

### Cloudflare Pages 部署配置

- **Build command**：`npm run build`
- **Build output directory**：`dist`
- **Node version**：`22`（或 `>= 18.20`）
- **自定义域名**：绑定 `humancalm.com`（`www.humancalm.com` 配置 301 跳转主域）
- **可选环境变量**（详见 `.env.example`）：
  - `PUBLIC_NEWSLETTER_ACTION`：Buttondown 或同类静态邮件表单提交地址
  - `PUBLIC_CF_ANALYTICS_TOKEN`：Cloudflare Web Analytics Token（无 Cookie 统计）

## 页面路由

| 功能模块 | 英文默认 | 中文镜像 |
| :--- | :--- | :--- |
| **常驻冷静工作台（首页核心）**：6 音轨白噪音混音 + 不焦虑专注钟 + 焦虑碎纸机 + 氛围/沉浸模式 | `/` | `/zh` |
| 90 秒冷静复位（4-7-8 / 4-4-6 视觉呼吸引导 + 环境白噪音） | `/reset` | `/zh/reset` |
| 60 秒心绪噪音雷达（4 维 SVG 雷达 + 4+1 画像 + PNG 分享卡） | `/check` | `/zh/check` |
| 本周安心忽略清单（日常去噪短笺 + 周日来信） | `/ignore` | `/zh/ignore` |

## 文档索引（新窗口无缝衔接必读）

1. **[docs/00-handoff-context.md](docs/00-handoff-context.md)**：新对话窗口一键衔接上下文（背景、当前进度、下一步动作）。
2. **[docs/01-domain-research.md](docs/01-domain-research.md)**：域名策略与 2026-12-11 实测可注册 `.com` 评估清单（含发音、拼写、商业估值与注册避坑）。
3. **[docs/02-product-blueprint.md](docs/02-product-blueprint.md)**：产品定位、三阶段路线图、视觉方向与变现路线。
4. **[docs/03-mvp-spec.md](docs/03-mvp-spec.md)**：MVP 详细交互规格、路由架构、完整 8 题中英双语题库、4+1 画像文案与分享卡规范。

## 新窗口快速开场提示词

在 `/Users/peakom/peak/humancalm` 打开新窗口后，直接发送：

> 请先阅读 `docs/00-handoff-context.md` 和 `docs/` 下的全部文档，我们继续推进 HumanCalm 项目。
