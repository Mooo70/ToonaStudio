# Toona Studio (v2.1 · Toona OS)

> 面向 **AI 创作 Agent 产品 / AI 视频内容制作 / 海外 AI 内容增长运营** 打造的桌面交互式个人作品集与创作工作室站点（中英双语 · 深浅主题切换）。
>
> 🌐 **在线体验**：[https://toonastudio.pages.dev](https://toonastudio.pages.dev)

## 核心体验与模块

1. **Toona OS 桌面交互体系**
   - 类桌面多窗口管理（拖拽、层级切换、Dock 快捷启动、顶部状态栏）、WebGL `LightRays` 动态光束背景、中英双语与深浅模式无缝切换。
2. **作品集中心（`PortfolioApp`）**
   - **开源 AI 工具产品（2 项）**：完整呈现界面截图、架构拆解与工程亮点。
     - **`ark-cli / Ark Studio`**：零第三方依赖的多厂商本地创作工作台 + 无限画布（统一接入火山方舟 Seedance/Seedream、阿里云百炼 HappyWan/Wan、快手可灵 Kling、海螺 MiniMax H3、Runway 5 大厂商 26+ 模型，内置 50 项离线自检与 109+ 本地永久成片库）。
     - **`Toona` Android App**：Kotlin + Jetpack Compose + Chaquopy 内嵌 Python 的跨平台视频与图集下载器。
   - **AIGC 视频（13 个项目，共 44 条轻量化成片）**：原创短片电影海报墙（上 4 下 3 居中 7 部短片）与 9:16 竖屏合集分别展示，支持**鼠标悬停静音自动预览**、合集徽章与详情页切换连看：
     - 《琉璃泡泡》24 秒油画棒绘本风动画短片（竖屏 9:16）：粗粝油画棒牛皮纸画风 × 可灵 Kling 4.5 Preview 两段首尾双锁连戏 × 574 帧去重合片与《Storybook Waltz》配乐，配 6 张关键帧/实拍尾帧及英文版 3:4 影展风海报封面
     - 《红裙大盗》38 秒暗夜都市追逐动画短片（横屏 · 英文字幕中文水印版 v2）：复古无描边水粉平涂 × 可灵 Kling 4.5 Preview 四段实拍尾帧连戏（480p 样片 → 1080p 升清）× 912 帧接缝车速匹配精剪 × Google Lyria 原创配乐与 VAD 对白避让混音，配 10 张角色道具/关键帧/实拍尾帧及英文版 3:4 电影海报封面
     - 《一叶未落》约 46 秒中文水印终版（横屏）：法式无描边水粉画风 × 92.3 BPM 冷锋爵士，秋冬双幕 4 段生成与 Python/PIL 毫秒级卡点合片，配 15 张角色、场景、程序化红枫转场、成片实帧及英文版 3:4 电影海报封面
     - 《199.4》77 秒美式公路叙事短片（横屏）：完整制作案例，6 阶段涵盖 12 个制作环节，配 27 张探索图、参考资产、样片与成片实帧；含数字视效对照、AI 协作署名与统一 3:4 竖版电影海报封面
     - 《环》11.8 秒同心圆视觉匹配短片（横屏）：30 张实拍质感同心圆静帧 × Lyria 115 BPM 极简人声断奏《Pointillist》，串联东方古建、器物、自然与宇宙，含 5 版配乐精修、去 CG 化对照、29 个切点帧级验收及英文版 3:4 电影海报封面
     - 《脉络》12 秒视觉匹配实验短片（横屏）：35 张静帧与动态闪电、8 个制作阶段、22 选 15 的素材筛选、五版粗剪与声音试混，附 16 张过程素材及原创中文版封面
     - 《烛火未灭》41.5 秒暗黑哥特水粉动画短片（横屏）：法式无描边水粉 × 自研 Ark Studio 调用阿里云百炼 HappyWan 1.0 三段单场景连戏 × 123.7 BPM 实测波形卡点，配 10 张角色/教堂/冲击帧/反转关键帧及英文版 3:4 电影海报封面
     - 《奶蛙的祝福》0 粉自然流量 400W+ 爆款
     - `Meowlogy` 原创猫咪短片系列（**合集 · 21 条视频**）：新增银杏叶隐身、吹生日蜡烛、小猫大青椰、小猫可颂、小猫吃薯条、圣诞棉拖鞋搬运队、大雪深夜的巨型猫尾挡风被等精剪超分成片；展示十猫新版角色库、四套共 40 张静态圣诞装资产，以及角色演进和动作复盘
     - `NemoVideo · @meowgic.vibe` 海外 Reels 实战（**合集 · 12 条视频** + Milo / Luna 四视图资产）
     - 《扰民的奶蛙》一镜到底 IP 换角仿拍
     - 《Bureau of Wonders · 天空物业》30s 复古胶片梦核短片
     - 《蛙变》8s A/B 两段式气球爆破变身短片
3. **无限画布（`InfiniteCanvasApp`）**：支持缩放、平移自由浏览项目卡片与核心视觉资产。
4. **站内 AI 助手（`AiAssistantApp`）**：按主题快速了解个人代表项目、AIGC 工作流、爆款复盘与技术栈。
5. **经历与在线作品集 PDF（`ExperienceApp` / `AboutApp` / `PdfApp`）**：汇总海外内容运营、独立开源与自营 AIGC 矩阵实战，支持站内直接预览与下载同步版 `toona-portfolio.pdf`。

## 技术栈

- **前端框架**：React 19 + TypeScript 5.8 + Vite 6 + Tailwind CSS v4
- **图标与视觉**：Lucide React + 自定义 WebGL `LightRays` / 粒子交互组件
- **媒体管线**：FFmpeg 统一压制 `720×1280` H.264 + AAC + `faststart` 轻量化 MP4 与 WebP 封面海报
- **部署托管**：Cloudflare Pages / Vercel（内置 `vercel.json`，`vite.config.ts` 兼容相对路径构建）

## 目录结构（数据与 UI 解耦）

```text
├── public/
│   ├── docs/toona-portfolio.pdf      # 站内同步预览与下载的作品集 PDF
│   └── media/                        # 轻量化 MP4 成片、WebP 封面与产品截图
└── src/
    ├── data/osData.ts                # 唯一数据真相源（个人名片、作品/多集视频、经历、AI 问答）
    ├── data/shortFilms.ts            # 横屏 AIGC 短片资料，由 osData 汇总
    ├── data/meowlogy.ts              # Meowlogy 最新系列案例、冬季视频与角色资产
    ├── data/filmGlassBubbles.ts      # 《琉璃泡泡》油画棒绘本风动画短片案例与过程图
    ├── data/filmCrimsonThief.ts      # 《红裙大盗》暗夜都市追逐动画短片案例与过程图
    ├── data/filmCandle.ts            # 《烛火未灭》暗黑哥特水粉动画短片案例与过程图
    ├── data/filmRings.ts             # 《环》同心圆视觉匹配短片案例与过程图
    ├── data/filmLeafFalls.ts         # 《一叶未落》风格化水粉武士短片案例与过程图
    ├── data/filmVeins.ts             # 《脉络》完整制作案例与过程图
    ├── data/film1994.ts              # 《199.4》完整制作过程与图文案例
    ├── components/
    │   ├── apps/                     # 桌面应用窗口（Portfolio / About / Experience / Canvas / AI / PDF）
    │   └── os/                       # OS 外壳与动效（OSWindow / Dock / TopBar / LightRays / Lightbox）
    └── App.tsx
```

> 新增作品、视频剧集或更新经历只需编辑 `src/data/osData.ts` 并放入对应轻量化媒体文件即可。

## 本地运行与构建

```bash
npm install
npm run dev
```

生产构建（含 TypeScript 类型校验，输出至 `dist/`）：

```bash
npm run build
```

## 安全红线

- 严禁在本仓库中提交个人手机号、API Key、Cookie 或 `sessionid` 等敏感信息。
