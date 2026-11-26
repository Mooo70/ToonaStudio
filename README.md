# Toona Studio — AI 视频评测实验室 & 个人创作工程作品集

> 面向 AI 创作 Agent 产品 / AI 视频内容 / 海外 AI 增长运营面试官与同行打造的公网交互式工作室站点。

## 核心模块

1. **60 秒总览 Hero + 零隐私简历弹窗**：核心战绩一览、中英双语一键切换、不含手机号的网页简历（支持一键打印 / 另存为 PDF）。
2. **AI 视频质量评测与 Badcase 对比实验室（6 大真实案例）**：
   - `BC-01` 《bin剧情》四视图漂移与双胞胎 → 独立大头照 + 全身照双锚定
   - `BC-02` 《蛙变》v8→v9 输出侧版权风控拦截 → 二分定位 + A/B 两段式改写
   - `BC-03` 《扰民的奶蛙》v01→v10 参考视频串味与过审 → 资产严格解耦 + 去敏压缩
   - `BC-04` 《奶蛙的祝福》色偏与画质提升 → 实测 12 色板 HSV 校色 + ESRGAN 3x + RIFE 30fps
   - `BC-05` `ark-cli` 绿幕 MP4（yuv420）溢色 → 预设强制 `.mov`（yuv444p）
   - `BC-06` `ark-cli` Seedream API 静默吞参数 → SHA-256 探针证伪法
3. **10 维度 AI 视频质量在线评分器**：支持拖动 10 项指标实时诊断短板、生成迭代建议并一键复制 Obsidian Markdown 评测报告。
4. **代表 AIGC 成片与复盘**：轻量化压缩本地直出播放（《奶蛙的祝福》《如果你是假的》《蛙变》《扰民的奶蛙》+《bin剧情》电影感关键帧画廊）。
5. **自研 AI 工具系统 + SOP & 合规清单**：`ark-cli`、`Toona Android App`、`Watch to Action`、`D:\Skills` 技能生态与 6 步生产 SOP。

## 本地运行

```bash
npm install
npm run dev
```

构建生产静态产物（输出至 `dist/`）：

```bash
npm run build
```

## 内容更新约定（数据与 UI 解耦）

所有内容集中放在 `src/data/` 下，新增作品、Badcase 或替换公开邮箱只需编辑对应数据文件：

- `src/data/profile.ts` — 个人名片、简历要点、**公开联系邮箱（部署前请替换 `contactEmail`）**
- `src/data/badcases.ts` — 10 维度评测标准与全部 Badcase 对比案例
- `src/data/reels.ts` — 代表成片与关键帧画廊
- `src/data/tools.ts` — 自研工具系统与 Skills 生态
- `src/data/sop.ts` — 6 步生产 SOP 与合规检查清单

## 一键部署到公网

推送至 GitHub 仓库（[Mooo70/ToonaStudio](https://github.com/Mooo70/ToonaStudio)）后：
- **Vercel**：导入仓库，框架自动识别为 `Vite`（已内置 `vercel.json`），一键免费出公网 URL。
- **Cloudflare Pages**：连接仓库，构建命令填 `npm run build`，输出目录填 `dist`。
- **GitHub Pages**：直接发布 `dist/`（`vite.config.ts` 已配置 `base: './'` 相对路径兼容）。

## 安全红线

- 严禁在本仓库中提交手机号、API Key、Cookie 或 `sessionid`。
