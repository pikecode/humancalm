# HumanCalm (`humancalm.com`)

> **A quiet place to breathe, focus, and feel human again.**
> 喧嚣数字生活里的一间安静房间：实时白噪音混音、不焦虑专注钟、焦虑碎纸机与呼吸引导，帮你找回人的平静与节奏。

## 项目状态

- **阶段**：已正式全球上线（`https://humancalm.com` & `https://www.humancalm.com` ✅）
- **创建时间**：2026-12-11
- **主域名**：`humancalm.com`（阿里云注册 → Cloudflare Free DNS 托管，自动 HTTPS，免备案）
- **技术栈**：Astro 5 + Tailwind CSS v4 + TypeScript（Cloudflare Workers Static Assets 纯静态托管，零固定运维成本）

## 快速启动与上线

```bash
# 换机拉取后安装依赖（国内推荐 npmmirror）
npm install --registry=https://registry.npmmirror.com --no-audit --no-fund

# 本地开发预览（默认 http://localhost:4321）
npm run dev

# 生产静态构建（产物输出至 dist/）
npm run build

# 严格类型检查
npx tsc --noEmit
```

### Cloudflare 自动部署配置

- **托管模式**：Cloudflare Workers Static Assets（详见根目录 `wrangler.jsonc`）
- **Build command**：`npm run build`
- **Deploy command**：`npx wrangler deploy`
- **自动更新**：推送代码到 GitHub `main` 分支后约 45 秒自动构建上线
- **自定义域名**：已绑定 `humancalm.com` 与 `www.humancalm.com`
- **可选环境变量**（详见 `.env.example`）：
  - `PUBLIC_NEWSLETTER_ACTION`：Buttondown 或同类静态邮件表单提交地址
  - `PUBLIC_CF_ANALYTICS_TOKEN`：Cloudflare Web Analytics Token（无 Cookie 统计）

## 页面路由

| 功能模块 | 英文默认 | 中文镜像 |
| :--- | :--- | :--- |
| **常驻冷静工作台（首页核心）**：6 音轨白噪音混音 + 不焦虑专注钟 + 焦虑碎纸机 + 氛围/沉浸模式 | `/` | `/zh` |
| **三合一正念练习室**：呼吸复位（4-7-8 / 4-4-6）· 3 分钟呼吸空间 · 6 部位身体扫描 + 颂钵音 | `/reset` | `/zh/reset` |
| **60 秒心绪噪音雷达**：4 维 SVG 雷达 + 4+1 画像 + 客户端 PNG 分享卡 | `/check` | `/zh/check` |
| **本周安心忽略清单**：日常去噪短笺 + 周日来信订阅 | `/ignore` | `/zh/ignore` |

## 文档索引（新窗口 / 换机无缝衔接必读）

1. **[AGENTS.md](AGENTS.md)**：项目级 AI 协作规范、品牌去 AI 化红线、音频/移动端工程约束与验收门禁。
2. **[docs/00-handoff-context.md](docs/00-handoff-context.md)**：10 秒恢复最新线上进度、完整功能清单、下一阶段待办与换机命令。
3. **[docs/01-domain-research.md](docs/01-domain-research.md)**：初期域名筛选与评估历史记录。
4. **[docs/02-product-blueprint.md](docs/02-product-blueprint.md)**：初期产品蓝图与商业化思路归档。
5. **[docs/03-mvp-spec.md](docs/03-mvp-spec.md)**：MVP v1 规格设计归档。

## 新窗口 / 换机快速开场提示词

在项目根目录打开新对话窗口后，直接发送：

> 请先阅读 `AGENTS.md` 和 `docs/00-handoff-context.md`，了解 HumanCalm 当前进度与约束，我们继续推进项目。
