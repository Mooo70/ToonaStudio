import type {
  BiText,
  CanvasShowcaseItem,
  ExperienceItem,
  PortfolioProject,
  ProjectCategory,
  SkillGroupItem,
} from '../types'
import { SHORT_FILM_PROJECTS } from './shortFilms'

/**
 * 公开数据层（2026-12-10 同步自最新定向简历与 Toona Studio 实测资产）
 * 隐私红线：严格不含个人手机号、密钥或私有凭证，仅暴露公开求职邮箱与开源链接。
 */
export const OS_PROFILE = {
  osName: 'TOONA_OS_V2.0',
  watermark: 'MENG SAI',
  name: { zh: '孟赛', en: 'Sai Meng' } as BiText,
  handle: 'Toona',
  role: {
    zh: 'AI BUILDER · AIGC 创作者',
    en: 'AI BUILDER · AIGC CREATOR',
  } as BiText,
  bio: {
    zh: '独立开发并开源 Ark Studio 创作工作台与 Toona 安卓素材工具，完成从创意、分镜、角色资产到 AI 生成、剪辑与发布的内容全流程。代表作零投流获 400 万+ 播放、30 万+ 点赞，持续运营原创 IP，并沉淀 15+ 可复用 Skill 与制作流程。',
    en: 'Built and open-sourced Ark Studio and the Toona Android media tool. Independently create content from concepts, storyboards and character assets through AI generation, editing and publishing. A video reached 4M+ organic views and 300K+ likes; I also run an original IP and maintain 15+ reusable Skills and production workflows.',
  } as BiText,
  avatar: './media/images/avatar-toona.webp',
  location: { zh: '中国 · 杭州（支持远程）', en: 'Hangzhou, China (Remote OK)' } as BiText,
  availability: {
    zh: '2027 届 · 每周 5 天 · 可实习 6 个月以上',
    en: 'Class of 2027 · 5 Days/Wk · 6+ Months',
  } as BiText,
  email: '17805819892@163.com',
  github: 'https://github.com/Mooo70',
  douyinViral: 'https://www.douyin.com/video/7705039725698482319',
  portfolioPdf: './docs/toona-portfolio.pdf?v=20261206',
  education: [
    {
      school: { zh: '浙江工商大学杭州商学院', en: 'ZJSU Hangzhou College of Commerce' } as BiText,
      degree: { zh: '会计学 · 本科（2027 届）', en: 'B.S. in Accounting (Class of 2027)' } as BiText,
      period: '2023.09 – 2027.06',
      honors: {
        zh: 'GPA 3.88 / 4.0（专业前 10%） · 英语六级（CET-6） · 全国高校商业精英挑战赛全国一等奖',
        en: 'GPA 3.88 / 4.0 (Top 10%) · CET-6 · 1st Prize, National College Business Elite Challenge',
      } as BiText,
    },
  ],
  interests: [
    { zh: 'Vibe Coding', en: 'Vibe Coding' },
    { zh: 'AIGC 短片导演', en: 'AIGC Directing' },
    { zh: '海外社媒增长', en: 'Global Social Growth' },
    { zh: 'Agent Skill 自动化', en: 'Agent Skills' },
    { zh: '交互与视觉美学', en: 'Spatial UI Design' },
  ] as BiText[],
}

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: BiText }[] = [
  { id: 'all', label: { zh: '全部', en: 'All' } },
  { id: 'product', label: { zh: 'AI 产品', en: 'AI Products' } },
  { id: 'aigc', label: { zh: 'AIGC 视频', en: 'AIGC Video' } },
]

export const PROJECTS: PortfolioProject[] = [
  ...SHORT_FILM_PROJECTS,
  {
    id: 'ark-cli',
    title: {
      zh: 'Ark Studio本地创作工作台',
      en: 'Ark Studio — Local Creation Workbench',
    },
    subtitle: {
      zh: '零第三方依赖 Node.js CLI + macOS 风格单文件网页控制台 + 无限画布',
      en: 'Zero-dependency Node.js CLI + single-file macOS web console + infinite node canvas',
    },
    category: 'product',
    categoryLabel: { zh: 'AI 产品', en: 'AI Product' },
    period: '2026.08 – 至今',
    role: { zh: '独立作者 · 产品设计与全栈开发', en: 'Solo Creator · Product & Full-Stack' },
    cover: './media/images/ark-studio-apple-white.svg',
    detailCover: './media/images/ark-studio-ui.webp',
    badge: { zh: '开源主力', en: 'Open Source' },
    tags: ['Node.js Zero-Deps', 'Seedance 2.5', 'Seedream 5.5', 'Infinite Canvas', '48 自检'],
    metrics: [
      { value: '0 依赖', label: { zh: '无 npm / 无构建打包', en: 'Zero npm Packages' } },
      { value: '11+5', label: { zh: '接入视频/生图/对话模型', en: 'Models Integrated' } },
      { value: '48 项', label: { zh: '不耗额度离线自动检查', en: 'Offline Self-Tests' } },
    ],
    background: {
      zh: '第三方 AI 视频平台普遍按月订阅且额度绑死，官方网页控制台又缺乏多模型横评、首尾帧无限画布串联与透明算费。为了把出片主动权握在自己手里，我用 Vibe Coding 从 0 搭建了零依赖的本地前端与命令行工作台，每天用于自己的短视频与图像生产。',
      en: 'Third-party AIGC platforms lock users into subscriptions while official consoles lack side-by-side model testing, node canvas chaining, and real-time cost transparency. I built a zero-dependency local CLI + Studio UI from scratch to power my daily production.',
    },
    achievements: [
      {
        title: { zh: '双端共用校验链路 + 无限画布', en: 'Unified Validation & Infinite Canvas' },
        detail: {
          zh: '网页服务端直接复用 CLI 的参数校验与模型事实表，接入 Seedance 2.5（支持 4K 与 480p 样片两段式升清）、Seedream 5.5 等 11 个视觉模型，并通过 `canvas.html` 节点画布打通「生图 → 视频 → 尾帧续拍」。',
          en: 'Shared one validation truth source across CLI & Web UI, supporting 11 visual models (Seedance 2.5 4K/draft-upscale & Seedream 5.5) plus a node canvas chaining Image → Video → Last-Frame Continuation.',
        },
      },
      {
        title: { zh: '手写火山签名 v4 与 24h 防过期落盘', en: 'Hand-Rolled SigV4 & Auto-Persist' },
        detail: {
          zh: '纯原生 `node:crypto` 实现火山签名 v4 直查真实余额与模型开通状态；重构浅/暗双主题工作台 UI，支持按像素实时算费、云端成片 24h 过期前自动同步落盘与路径自愈（本地库已稳定留存 35+ 条成片）。',
          en: 'Implemented Volcengine SigV4 via native `node:crypto` for live balance checks, real-time pixel-tier cost estimation, light/dark studio UI, and automatic local archiving before 24h cloud expiry.',
        },
      },
      {
        title: { zh: '48 项离线自检防 AI 改崩与防误扣费', en: '48 Offline Self-Tests & Billing Guard' },
        detail: {
          zh: '配套项目规范（AGENTS）与 48 项不联网自动检查（`--selftest`）及空跑预览（`--dry-run`），严禁自动重试 POST 建任务请求，把「改代码 → 1 秒跑自检 → 真机抽查」固化为稳健协作流。',
          en: 'Built 48 offline assertions (`--selftest`), `--dry-run` preview, and strict no-POST-retry billing protection so every AI code edit is verified in 1 second before spending a cent.',
        },
      },
    ],
    gallery: [],
    showcase: [
      {
        eyebrow: { zh: '01 · 视频控制台与导演级参数', en: '01 · Video Console & Director Controls' },
        title: {
          zh: 'Seedance 全系模型、导演预设与透明算费',
          en: 'Full Seedance Lineup, Director Presets & Transparent Pricing',
        },
        description: {
          zh: '把高频视频创作动作全部收进同一侧边栏：输入框支持 `@` 引用项目资产、一键「优化提示词」与内置导演模板；下拉覆盖 Seedance 全系 5 款模型，并直观展示 480p 到 4K 的每秒透明单价、样片升清与批量预算上限。',
          en: 'Everything for rapid video iteration lives in one calm sidebar: cite project assets with `@`, apply built-in director presets, switch across all 5 Seedance models, inspect 480p–4K per-second pricing, and enforce batch budget caps.',
        },
        bullets: [
          {
            zh: '完整覆盖 Seedance 2.5 / 2.5-flash / 2.0 / 2.0-fast / 2.0-mini 五档视频模型，共用唯一参数事实表',
            en: 'Switches seamlessly across all 5 Seedance models backed by one canonical parameter truth table',
          },
          {
            zh: '内置「白模参考 · 3D 预演→实拍质感」「绿幕生成」「绿幕换实景」预设，配合 0/30 参考图、首尾帧与音视频素材区',
            en: 'Built-in presets for 3D clay-to-live-action, green-screen assets & background replacement alongside 30-image / keyframe / AV inputs',
          },
          {
            zh: '展开「更多参数」支持任务类型（参考生视频 / 视频编辑 / 视频延长）、锁定机位、返回尾帧图与批量预算上限',
            en: 'Advanced drawer exposes task mode (reference / edit / extend), camera lock, last-frame return & batch budget cap',
          },
        ],
        layout: 'dual-portrait',
        images: [
          {
            src: './media/images/ark-video-panel.webp',
            caption: {
              zh: '视频主控制栏：@ 引用资产、一键优化提示词、0/30 参考素材与 480p 样片开关',
              en: 'Video control panel: @ asset citation, prompt optimizer, reference tabs & 480p draft mode',
            },
          },
          {
            src: './media/images/ark-video-params.webp',
            caption: {
              zh: '展开高级参数：清晰度透明单价、任务类型、锁定机位、返回尾帧与批量预算上限',
              en: 'Expanded advanced controls: per-second pricing, task types, camera lock & batch budget cap',
            },
          },
          {
            src: './media/images/ark-presets.webp',
            caption: {
              zh: '内置视频导演预设：白模预演转实拍、绿幕生成与绿幕换实景',
              en: 'Built-in video presets: 3D clay-to-live, green-screen generation & environment replacement',
            },
          },
          {
            src: './media/images/ark-video-models.webp',
            caption: {
              zh: '全系 5 款 Seedance 视频模型一键切换',
              en: 'One-click selector across all 5 Seedance video models',
            },
          },
        ],
      },
      {
        eyebrow: { zh: '02 · 生图工作台', en: '02 · Image Studio' },
        title: {
          zh: 'Seedream 5.5 同步直出与多模型横评',
          en: 'Seedream 5.5 Sync Generation & Multi-Model Compare',
        },
        description: {
          zh: '生图面板接入 Seedream 5.5 等多款图像模型，支持 `Ctrl+V` 直接粘贴参考图自动切入图生图，底部按 1K / 1.5K / 2K 像素实时计算单张费用，并内置「多模型对比」快速挑款。',
          en: 'The Image Studio integrates Seedream 5.5 with instant `Ctrl+V` reference pasting into img2img, real-time pixel-tier cost estimation across 1K–2K, and one-click multi-model comparison.',
        },
        bullets: [
          {
            zh: '支持最多 10 张参考图拖入或剪贴板直接粘贴，挂图自动走图生图链路，无需手动切换模式',
            en: 'Drag or paste up to 10 reference images via Ctrl+V to enter img2img automatically',
          },
          {
            zh: '覆盖 Seedream 5.5 / 5.0 pro / 5.0 flash / 4.0 等全系模型，标注已下线型号并支持 `+ 自定义 Model ID` 随时扩展',
            en: 'Covers Seedream 5.5 / 5.0 pro / 5.0 flash / 4.0 with deprecation flags and `+ Custom Model ID` extensibility',
          },
          {
            zh: '提供 `/角色三视图`、`/绿幕`、`/创作分镜` 快捷指令，1K–2K 按像素透明计费（`¥0.13` 起）并支持一键多模型对比',
            en: 'Slash shortcuts (`/turnaround`, `/greenscreen`, `/storyboard`), transparent pixel-tier pricing (`¥0.13+`), and one-click multi-model compare',
          },
        ],
        layout: 'portrait-split',
        images: [
          {
            src: './media/images/ark-seedream-panel.webp',
            caption: {
              zh: 'Seedream 5.5 生图面板：Ctrl+V 贴图、快捷指令、1K–2K 透明计费与多模型对比',
              en: 'Seedream 5.5 image studio: Ctrl+V paste, slash shortcuts, 1K–2K pricing & multi-model compare',
            },
          },
          {
            src: './media/images/ark-image-models.webp',
            caption: {
              zh: '生图模型选择器：内置全系单价、已下线提示与「+ 自定义 Model ID」扩展入口',
              en: 'Image model selector: per-image pricing, deprecation notices & custom Model ID support',
            },
          },
        ],
      },
      {
        eyebrow: { zh: '03 · 项目资产库与复用闭环', en: '03 · Project Asset Library & Reuse Loop' },
        title: {
          zh: '永久本地归档，成片与提示词一键回流下一镜',
          en: 'Permanent Local Archiving with One-Click Asset Reuse',
        },
        description: {
          zh: '每次生成的视频与图片都会在 24 小时云端过期前自动同步落盘，连同完整导演提示词一起沉淀进项目资产库。支持按名称、提示词和标签检索，找到满意的镜头后可一键「插入 @资产」或「用作参考」。',
          en: 'Every generated clip and still is archived locally before 24h cloud expiry alongside its full prompt metadata. Search, star favorites, and feed any clip straight back into the next shot via one-click `@` citation or reference attachment.',
        },
        bullets: [
          {
            zh: '成片缩略图 + 完整提示词卡片化归档，方便复盘成功镜头与二次微调',
            en: 'Visual cards pair clip previews with full prompt logs for instant recall and iteration',
          },
          {
            zh: '底部「插入 @...」「用作参考」「收藏」三键直达创作流，无需反复拷贝路径或 URL',
            en: 'Direct action buttons (`Insert @asset`, `Use as Ref`, `Star`) eliminate copy-paste friction',
          },
        ],
        layout: 'split',
        images: [
          {
            src: './media/images/ark-assets-library.webp',
            caption: {
              zh: '项目资产库：真实成片永久落盘、完整提示词归档、一键插入 @ 引用或用作参考',
              en: 'Project Asset Library: permanent local clips, archived prompts, and one-click @ reuse',
            },
          },
        ],
      },
      {
        eyebrow: { zh: '04 · 无限节点画布', en: '04 · Infinite Node Canvas' },
        title: {
          zh: '独立节点画布，编排「生图 → 视频 → 尾帧续拍」',
          en: 'Spatial Node Canvas for Multi-Shot Pipeline Orchestration',
        },
        description: {
          zh: '针对多镜头短片与分镜拆解场景，内置独立无限画布工作台（`canvas.html`）。顶部工具栏完整提供文本、生图、视频、便签节点以及分支复制、分组、自动排列与工作流 JSON 导入导出，并实时自动保存现场。',
          en: 'Built for multi-shot directing and storyboard iteration, the standalone infinite canvas (`canvas.html`) provides Text, Image, Video, and Sticky nodes with branch duplication, grouping, auto-layout, JSON workflow export, and live autosave.',
        },
        bullets: [
          {
            zh: '支持「复制分支」快速做 A/B 提示词与模型对比，不破坏原主线',
            en: 'Duplicate branches for side-by-side prompt/model A/B exploration without losing the main cut',
          },
          {
            zh: '自动保存 + 工作流 JSON 导出，把整条多镜头生产流沉淀为可复用模板',
            en: 'Continuous autosave plus JSON export turns multi-shot pipelines into reusable templates',
          },
        ],
        layout: 'wide',
        images: [
          {
            src: './media/images/ark-canvas-ui.webp',
            caption: {
              zh: '无限画布工作台：+文本 / +生图 / +视频 / +便签、复制分支、分组、自动排列与自动保存',
              en: 'Infinite node canvas workbench with branch duplication, grouping, auto-layout & autosave',
            },
          },
        ],
      },
    ],
    links: [
      { label: { zh: 'GitHub 开源仓库 (ark-cli)', en: 'GitHub Repo (ark-cli)' }, url: 'https://github.com/Mooo70/ark-cli' },
    ],
  },
  {
    id: 'toona-app',
    title: {
      zh: 'Toona Android 纯本地多平台素材工具',
      en: 'Toona — On-Device 5-Platform Android Media App',
    },
    subtitle: {
      zh: 'Kotlin / Jetpack Compose + Chaquopy 内置 Python 3.12 · 小米 15 真机日用',
      en: 'Kotlin / Jetpack Compose + Embedded Python 3.12 · Daily Driver on Android 16',
    },
    category: 'product',
    categoryLabel: { zh: 'AI 产品', en: 'AI Product' },
    period: '2026.10 – 至今',
    role: { zh: '独立作者 · Android 端侧开发与真机迭代', en: 'Solo Creator · Mobile Product & Eng' },
    cover: './media/images/toona-app-cover.webp',
    detailCover: './media/images/toona-hero-stage-v2.webp',
    coverFit: 'cover',
    detailCoverFit: 'cover',
    badge: { zh: 'v0.7.3 · 真机日用', en: 'v0.7.3 · Daily Driver' },
    tags: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Chaquopy', 'MediaMuxer', 'MaterialKolor'],
    metrics: [
      { value: '5 平台', label: { zh: '抖 / 红 / B / YT / IG', en: 'Supported Platforms' } },
      { value: '0 云端', label: { zh: '100% 手机本地解析', en: 'Zero Cloud Server' } },
      { value: 'v0.7.3', label: { zh: '真机迭代 · 0.2s 取消', en: 'Live Build · 0.2s Cancel' } },
    ],
    background: {
      zh: '做海内外爆款拆解时，在手机刷到好内容还要导链接去电脑或用充满广告的网页解析工具，效率极低且有隐私隐患。我用 Codex 从 0 打造了这款纯本地运行、无后端服务器的 Android 素材工具，并在小米 15（Android 16）真机上持续迭代至 `v0.7.3`，从早期调试原型进化成极简 Material 3 日用软件。',
      en: 'Collecting reference reels across Douyin, Xiaohongshu, Bilibili, YouTube & Instagram via ad-heavy web parsers was slow and unsafe. Using Codex, I built a 100% on-device Android app iterated to `v0.7.3` on Xiaomi 15, evolving from an early prototype into a polished Material 3 daily driver.',
    },
    achievements: [
      {
        title: { zh: '端侧混合架构：不塞重型 FFmpeg', en: 'Lightweight On-Device Architecture' },
        detail: {
          zh: 'Kotlin + Jetpack Compose 负责原生体验与相册写入，Chaquopy 内嵌 Python 3.12 / yt-dlp 负责多平台解析，配合 Android 原生 `MediaExtractor + MediaMuxer` 无损封装 MP4，省掉数十 MB 的 FFmpeg 体积。',
          en: 'Combined Kotlin/Compose UI, Chaquopy Python 3.12 parsing, and native Android `MediaExtractor + MediaMuxer` lossless MP4 muxing without bundling a bloated FFmpeg binary.',
        },
      },
      {
        title: { zh: '极简 Material 3 交互与图集精准选图', en: 'Material 3 UX & Multi-Image Picker' },
        detail: {
          zh: '基于 MaterialKolor 打造紫罗兰动态主题（支持纯黑 AMOLED）；主页粘贴链接即自动识别平台、视频或图集数量，底部弹出确认窗与高清缩略图勾选面板，一步加入队列。',
          en: 'Crafted a MaterialKolor dynamic theme (with AMOLED black) featuring instant link detection, bottom-sheet download confirmation, and downsampled multi-image selection.',
        },
      },
      {
        title: { zh: '真机排障、加密登录态与相册直写', en: 'Real-Device Hardening & Encrypted Auth' },
        detail: {
          zh: '攻克 B 站非标端口 mcdn 超时（改走已签名 WBI 备用 HTTPS 线路）、取消任务 0.2s 主动关流防残留，支持 Instagram 登录态本地加密保存，成片直存系统相册 `Movies/Toona` 且可一键分享。',
          en: 'Solved Bilibili mcdn timeouts with signed WBI HTTPS failover, 0.2s stream-abort cancellation, encrypted local Instagram cookies, and direct gallery saving to `Movies/Toona`.',
        },
      },
    ],
    gallery: [],
    showcase: [
      {
        eyebrow: { zh: '01 · 极简主页与粘贴即识别', en: '01 · Minimal Home & Instant Detection' },
        title: {
          zh: '复制链接即自动识别，三联悬浮键一步入队',
          en: 'Paste-to-Detect Flow with Floating Action Controls',
        },
        description: {
          zh: '彻底去掉早期调试界面，主屏只保留「网址或链接」输入框与顶部设置/队列/历史三个轻量图标。粘贴抖音、IG 或 B 站分享文案后自动提取平台与标题，右下角浮出粘贴、下载与清空三联按钮，点下载立即唤起底部确认弹窗。',
          en: 'Stripped away early debug clutter into a serene Material 3 canvas. Pasting any share text automatically detects the platform and title, revealing quick Paste / Download / Clear FABs and a clean bottom-sheet confirmation.',
        },
        bullets: [
          {
            zh: '直接兼容整段中文分享口令，自动剥离杂乱文案提取真实链接与标题',
            en: 'Accepts raw multi-line share captions and cleanly extracts the underlying URL and title',
          },
          {
            zh: '底部「下载前设置」弹窗确认平台参数后一键加入下载队列，支持多任务排队与 0.2s 极速取消',
            en: 'Bottom sheet confirms per-platform options before queueing, with 0.2s stream-abort cancellation',
          },
        ],
        layout: 'dual-portrait',
        images: [
          {
            src: './media/images/toona-video-detect.webp',
            caption: {
              zh: '极简主屏：粘贴分享文案自动识别抖音视频并浮出三联快捷操作按钮',
              en: 'Minimal home: auto-detects Douyin share link with floating action controls',
            },
          },
          {
            src: './media/images/toona-video-sheet.webp',
            caption: {
              zh: '下载前设置底部弹窗：确认本次下载设置后一键加入队列',
              en: 'Pre-download bottom sheet: confirm settings and queue in one tap',
            },
          },
        ],
      },
      {
        eyebrow: { zh: '02 · 图集识别与高清精准选图', en: '02 · Multi-Image Detection & Selective Picker' },
        title: {
          zh: '多图自动识别，预览清晰度后按需勾选下载',
          en: 'Smart Album Parsing with High-Res Selective Download',
        },
        description: {
          zh: '遇到抖音或小红书图文作品时，主屏自动提示总图数（如「9 张图 · 默认全选」）；点击下载弹出 2 列高清预览面板，每张图均标注原图分辨率（如 `2160×3240`），支持全选/取消全选与按需逐张勾选。',
          en: 'When pasting photo carousels from Douyin or Xiaohongshu, Toona reports the exact image count and opens a smooth 2-column picker displaying native resolutions (e.g., `2160×3240`) with Select All / Clear controls.',
        },
        bullets: [
          {
            zh: '预览网格做降采样与内存回收优化，多张 2K/3K 大图同屏滑动依然顺滑不卡顿',
            en: 'Downsampled thumbnail pipeline keeps scrolling buttery smooth across high-res 2K/3K photo sets',
          },
          {
            zh: '告别“整套全下再回相册一张张删”，只勾需要的参考图直接无损落盘',
            en: 'Download only the exact reference frames you need instead of cluttering your camera roll',
          },
        ],
        layout: 'dual-portrait',
        images: [
          {
            src: './media/images/toona-album-detect.webp',
            caption: {
              zh: '图集自动识别：直接识别图文链接并展示「9 张图 · 默认全选」状态',
              en: 'Album auto-detection showing item count and default selection state',
            },
          },
          {
            src: './media/images/toona-album-picker.webp',
            caption: {
              zh: '图集精准选图弹窗：标注每张原图分辨率（2160×3240），支持全选、取消全选与逐张勾选',
              en: 'Selective image picker with native resolution labels and batch toggle buttons',
            },
          },
        ],
      },
      {
        eyebrow: { zh: '03 · 二级设置、加密登录态与下载记录', en: '03 · Settings, Encrypted Auth & History' },
        title: {
          zh: '真机日用细节：动态主题、加密凭证与相册直连',
          en: 'Daily-Driver Polish: Dynamic Theming, Encrypted Cookies & Gallery Sync',
        },
        description: {
          zh: '新版 `v0.7.3` 收敛出清晰克制的二级设置页，涵盖外观主题、默认画质编码（`1080p · H.264`）、本地加密的 Instagram 登录态与内置 Python 诊断日志；下载记录页直连系统相册 `Movies/Toona`，支持一键打开、转发分享与安全清理记录。',
          en: 'Version `v0.7.3` organizes theming, default codec (`1080p · H.264`), encrypted local Instagram cookies, and Python diagnostics into a crisp settings screen—paired with a history feed linked directly to `Movies/Toona`.',
        },
        bullets: [
          {
            zh: '平台登录态（如 Instagram Cookie）采用本地加密保存，不经过任何第三方服务器',
            en: 'Platform cookies (e.g., Instagram) are encrypted locally on-device with zero third-party relay',
          },
          {
            zh: '下载记录页提供「打开 / 分享 / 删除记录」，明确提示仅删记录不误删相册成片',
            en: 'History cards offer instant Open, Share, and safe Delete Record without touching gallery files',
          },
        ],
        layout: 'dual-portrait',
        images: [
          {
            src: './media/images/toona-settings.webp',
            caption: {
              zh: 'v0.7.3 二级设置页：外观动态主题、默认 1080p·H.264、Instagram 加密保存与 Python 诊断日志',
              en: 'v0.7.3 Settings: dynamic theme, 1080p H.264 defaults, encrypted Instagram auth & diagnostics',
            },
          },
          {
            src: './media/images/toona-history.webp',
            caption: {
              zh: '下载记录页：Instagram 真实素材已保存至相册 Movies/Toona，支持直接打开、分享与安全删记录',
              en: 'Download history: saved to Movies/Toona with one-tap Open, Share & safe record cleanup',
            },
          },
        ],
      },
    ],
    links: [
      { label: { zh: 'GitHub 开源仓库 (Toona)', en: 'GitHub Repo (Toona)' }, url: 'https://github.com/Mooo70/Toona' },
    ],
  },
  {
    id: 'naiwa-blessing',
    title: {
      zh: '《奶蛙的祝福》0 粉自然流量 400W+ 爆款',
      en: 'Naiwa Birthday Blessing — 4M+ Viral Hit',
    },
    subtitle: {
      zh: '萌系角色二创起号验证 · 400 万+ 播放 · 30 万+ 点赞 · 零投流',
      en: 'Character remix viral validation · 4M+ views · 300K+ likes · Zero ad spend',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视频', en: 'AIGC Video' },
    period: '2026.08 – 2026.09',
    role: { zh: '全流程导演 · 角色二创 / 生成 / 后期提质', en: 'Solo Director · Remix, Gen & Post-Prod' },
    cover: './media/posters/naiwa-blessing-v2.webp',
    badge: { zh: '400W+ 播放', en: '4M+ Views' },
    tags: ['Seedance', 'Seedream', 'HSV 校色', 'Real-ESRGAN 3x', 'RIFE 30fps'],
    metrics: [
      { value: '400W+', label: { zh: '单条自然播放量', en: 'Organic Views' } },
      { value: '30W+', label: { zh: '单条互动点赞', en: 'Total Likes' } },
      { value: '0 投流', label: { zh: '10 粉新号冷启动', en: 'Zero Paid Boost' } },
    ],
    background: {
      zh: '在 10 粉新号、零付费投流的前提下，借势热门萌系角色「奶蛙」做 AIGC 二创，验证高完播结构与强情绪祝福场景的自然破圈能力，并针对性解决多色角色跨帧色偏及原生 AI 视频清晰度偏软的问题。',
      en: 'Tested organic viral reach from a 10-follower account with zero ad spend by remixing the popular cute character "Naiwa" into a high-retention birthday-blessing clip—while solving multi-character color drift and soft native diffusion video quality.',
    },
    achievements: [
      {
        title: { zh: '爆款结构拆解 + 5 色奶蛙二创落地', en: 'Viral Hook Structure + 5-Color Character Remix' },
        detail: {
          zh: '切中萌系治愈与「生日祝福」社交转发刚需，拆解固定机位依次亮相的高完播节奏，让 5 色奶蛙端蛋糕走出并齐聚比耶的桥段稳定落地，大幅降低观众前 3 秒理解门槛。',
          en: 'Targeted warm birthday-blessing shareability by deconstructing a fixed-camera sequential reveal, stably landing all 5 colored Naiwa characters carrying cakes for an instant 3-second charm hook.',
        },
      },
      {
        title: { zh: '后期工程化提质：HSV 校色 + 超分 + 补帧', en: 'Post-Production Quality Pipeline' },
        detail: {
          zh: '针对原生出片中黄奶蛙明显偏橙的色偏问题编写脚本做局部 HSV 精准校准，再串接 Real-ESRGAN 3x 超分与 RIFE 30fps 补帧，彻底抹平粗糙 AI 感，呈现商业级成片观感。',
          en: 'Fixed orange color cast on the yellow character via targeted HSV calibration scripts, followed by Real-ESRGAN 3x upscaling and RIFE 30fps frame interpolation for commercial crispness.',
        },
      },
    ],
    video: {
      src: './media/videos/naiwa-blessing.mp4',
      poster: './media/posters/naiwa-blessing-v2.webp',
      aspect: '9:16',
      duration: '00:12',
      caption: { zh: '《奶蛙的祝福》完整高清成片（抖音 400W+ 播放原片）', en: 'Naiwa Blessing Full Clip (4M+ Views on Douyin)' },
    },
    gallery: [],
    links: [
      { label: { zh: '查看抖音 400W+ 原视频', en: 'Watch 4M+ Video on Douyin' }, url: 'https://www.douyin.com/video/7705039725698482319' },
    ],
  },
  {
    id: 'meowlogy',
    title: {
      zh: 'Meowlogy · 三奶猫原创短视频矩阵（9 集精选）',
      en: 'Meowlogy — Original 3-Cat Short Series (9 Clips)',
    },
    subtitle: {
      zh: '100% 原创三奶猫 IP 矩阵 · 海内外三平台自运营 · 内置 6 条工业化出片铁律',
      en: '100% original 3-cat IP matrix · Cross-platform IG/TikTok/Douyin · 6 codified production rules',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视频', en: 'AIGC Video' },
    period: '2026.11 – 至今',
    role: { zh: '原创 IP 发起人 · 角色资产 / 剧本 / 视频全案', en: 'IP Creator · Character Assets, Scripts & Gen' },
    cover: './media/posters/meow-cowboy.webp',
    badge: { zh: '9 集精选 · 原创IP', en: '9 Clips · Original IP' },
    tags: ['100% 原创IP', '三视图双形态资产', 'Seedance 2.5', '26mm 手机实拍', '三平台矩阵'],
    metrics: [
      { value: '9 条精选', label: { zh: '详情页可一键切换连看', en: 'Switchable Episodes' } },
      { value: '3 只原创猫', label: { zh: '小花 / 小白 / 小狸双形态', en: 'Dual-Form Cast' } },
      { value: '6 条铁律', label: { zh: '沉淀为 Agent 生产规范', en: 'Codified Rules' } },
    ],
    background: {
      zh: '`Meowlogy`（`meowlogy.vibe`）是我面向 Instagram Reels、TikTok 与抖音三端自运营的 100% 原创三奶猫短视频矩阵。团队固定班底为三花主控「小花」、雪白大佬「小白」和虎斑白手套「小狸」，专门在深夜书桌、海边黄昏等日常真实场景里演荒诞反差小剧场，并把踩坑经验固化进 `AGENTS.md` 成为 AI 创作流水线铁律。',
      en: '`Meowlogy` (`meowlogy.vibe`) is my 100% original 3-cat short-video matrix running across Instagram Reels, TikTok, and Douyin. Starring three fixed original cats—Calico Xiaohua, White Boss Xiaobai, and Tabby Xiaoli—it stages deadpan absurd vignettes on everyday desks and beaches, backed by a strict `AGENTS.md` production playbook.',
    },
    achievements: [
      {
        title: { zh: '双形态原创角色资产库：跨剧集零串脸', en: 'Dual-Form Original Character Asset Library' },
        detail: {
          zh: '为小花、小白、小狸分别建立「两头身直立拟人」与「四足自然幼猫」两套高清三视图资产，并在多猫同框分镜中做强身份特征与站位绑定，确保 9 条不同题材成片里角色辨识度高度一致。',
          en: 'Built dual turnaround sheets (upright 2-head-tall & natural 4-legged) for all three cats with strict multi-cat identity binding, maintaining unmistakable continuity across all 9 episodes.',
        },
      },
      {
        title: { zh: '反光面精修：26mm 手机实拍与单机位物理因果', en: 'Anti-Gloss 26mm Handheld Realism & Physical Causality' },
        detail: {
          zh: '摒弃塑料感棚拍光，强制采用 26mm 手机手持直拍美学，植入笔记本风扇、纸扇、纸牌、多米诺等真实生活桌面物件；锁死单机位物理因果关系与 ≤1.5s 静态上限，让观众一眼信以为真。',
          en: 'Ditched glossy CGI lighting in favor of 26mm handheld phone realism with tangible desk props (laptop fans, playing cards, dominoes), locking single-camera physical causality and ≤1.5s static caps.',
        },
      },
      {
        title: { zh: '6 条工业化铁律沉淀与反套路喜剧收尾', en: '6 Codified Production Rules & Anti-Cliché Endings' },
        detail: {
          zh: '在真实出片中跑通 Seedance 2.5 延长与编辑的边界分工，建立「去油腻反套路结局」模板（如纸牌局翻车、多米诺骨牌塌房、笔记本散热口烤小鱼），单集 9–15 秒高密反转，支持持续批量连载。',
          en: 'Codified Seedance 2.5 extend-vs-edit boundaries and anti-cliché punchline templates (poker reveals, domino mishaps, laptop-fan fish BBQ) for repeatable 9–15s serialized production.',
        },
      },
    ],
    video: {
      src: './media/videos/meow-cowboy.mp4',
      poster: './media/posters/meow-cowboy.webp',
      aspect: '9:16',
      duration: '00:12',
      caption: { zh: 'EP.01 海边黄昏牛仔猫弹尤克里里', en: 'EP.01 Sunset Beach Cowboy Cat on Ukulele' },
    },
    videoEpisodes: [
      {
        id: 'meow-cowboy',
        title: { zh: '海边牛仔猫', en: 'Beach Cowboy' },
        duration: '00:12',
        src: './media/videos/meow-cowboy.mp4',
        poster: './media/posters/meow-cowboy.webp',
        caption: { zh: 'EP.01 海边黄昏牛仔猫弹尤克里里', en: 'EP.01 Sunset Beach Cowboy Cat on Ukulele' },
      },
      {
        id: 'meow-band',
        title: { zh: '深夜摇滚乐队', en: 'Midnight Band' },
        duration: '00:15',
        src: './media/videos/meow-band.mp4',
        poster: './media/posters/meow-band.webp',
        caption: { zh: 'EP.02 深夜客厅摇滚猫乐队现场', en: 'EP.02 Late-Night Living Room Rock Band Cats' },
      },
      {
        id: 'meow-fish',
        title: { zh: '游戏本烧烤摊', en: 'Laptop Fish BBQ' },
        duration: '00:09',
        src: './media/videos/meow-fish.mp4',
        poster: './media/posters/meow-fish.webp',
        caption: { zh: 'EP.03 深夜游戏本散热口烤小鱼干（纯环境拟音版）', en: 'EP.03 Late-Night Laptop Fan Fish BBQ (Pure Ambient Foley)' },
      },
      {
        id: 'meow-cards',
        title: { zh: '三奶猫纸牌局', en: 'Cat Poker Night' },
        duration: '00:11',
        src: './media/videos/meow-cards.mp4',
        poster: './media/posters/meow-cards.webp',
        caption: { zh: 'EP.04 深夜书桌三奶猫纸牌对决', en: 'EP.04 Late-Night Desk 3-Cat Poker Showdown' },
      },
      {
        id: 'meow-domino',
        title: { zh: '工程队多米诺', en: 'Domino Crew' },
        duration: '00:12',
        src: './media/videos/meow-domino.mp4',
        poster: './media/posters/meow-domino.webp',
        caption: { zh: 'EP.05 三奶猫工程队·多米诺连锁翻车现场', en: 'EP.05 3-Cat Construction Crew Domino Chain Collapse' },
      },
      {
        id: 'meow-banana',
        title: { zh: '剥出小香蕉猫', en: 'Banana Kitten' },
        duration: '00:10',
        src: './media/videos/meow-banana.mp4',
        poster: './media/posters/meow-banana.webp',
        caption: { zh: 'EP.06 手剥香蕉惊现打哈欠小奶猫', en: 'EP.06 Peeling a Banana to Reveal a Yawning Kitten' },
      },
      {
        id: 'meow-unplug',
        title: { zh: '合力拔充电线', en: 'Charger Tug-of-War' },
        duration: '00:10',
        src: './media/videos/meow-unplug.mp4',
        poster: './media/posters/meow-unplug.webp',
        caption: { zh: 'EP.07 深夜床头柜三奶猫合力拔手机充电线', en: 'EP.07 Three Kittens Playing Tug-of-War with a Phone Charger' },
      },
      {
        id: 'meow-ricecooker',
        title: { zh: '电饭煲炖三猫', en: 'Rice Cooker Spa' },
        duration: '00:10',
        src: './media/videos/meow-ricecooker.mp4',
        poster: './media/posters/meow-ricecooker.webp',
        caption: { zh: 'EP.08 打开电饭煲惊现三只小奶猫泡排骨玉米汤', en: 'EP.08 Opening the Rice Cooker to Find 3 Kittens Soaking in Soup' },
      },
      {
        id: 'meow-piano',
        title: { zh: '钢琴里藏三猫', en: 'Piano Hammer Cats' },
        duration: '00:11',
        src: './media/videos/meow-piano.mp4',
        poster: './media/posters/meow-piano.webp',
        caption: { zh: 'EP.09 掀开钢琴盖抓包三只小奶猫躺在琴槌上', en: 'EP.09 Lifting the Piano Lid to Catch 3 Kittens on the Hammers' },
      },
    ],
    gallery: [],
  },
  {
    id: 'nemovideo-reels',
    title: {
      zh: 'NemoVideo · @meowgic.vibe 海外 Reels 实战（12 条精选）',
      en: 'NemoVideo — @meowgic.vibe Global Reels (12 Clips)',
    },
    subtitle: {
      zh: '情侣双猫 Milo & Luna 角色定角 · 海外 IG Reels 模板落地 · 自建一键打包提效 Skill',
      en: 'Couple-cat IP (Milo & Luna) · Global IG Reels templates · Built 1-command packaging Skill',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视频', en: 'AIGC Video' },
    period: '2026.08 – 2026.12',
    role: { zh: 'AI 内容创作岗 · 角色资产 / Reels 制作 / 后期与宣发', en: 'AI Content Creation · Character Assets, Reels & Publishing' },
    cover: './media/posters/nemo-wire-shock.webp',
    badge: { zh: '12 条精选 · 内容创作', en: '12 Clips · Content Creation' },
    tags: ['Instagram Reels', 'Milo & Luna', 'NemoVideo 模板', 'FFmpeg 自动化', 'Agent Skill'],
    metrics: [
      { value: '12 条精选', label: { zh: '详情页可一键切换连看', en: 'Switchable Reels' } },
      { value: '2 只角色', label: { zh: 'Milo & Luna 四视图资产', en: 'Milo & Luna Sheets' } },
      { value: '25→1 min', label: { zh: '自建 Skill 单条打包提效', en: 'Packaging Skill Speedup' } },
    ],
    background: {
      zh: '在北京即剪网络科技有限公司担任 AI 内容创作岗（2026.08 - 2026.12），参与海外社媒短视频制作，完成选题、角色设定、AI 生成、剪辑与英文宣发。围绕 Instagram 账号 `@meowgic.vibe` 的 Milo 与 Luna，建立可复用角色资产，控制形象一致性与镜头节奏；自建后期打包 Skill，将片尾拼接、画质增强、文案与归档从约 25 分钟压至约 1 分钟。',
      en: 'In the AI Content Creation role at Beijing Jijian Network Technology Co., Ltd. (Aug-Dec 2026), I produced global social videos from concepts and character design through AI generation, editing and English copy. For Milo and Luna on @meowgic.vibe, I built reusable assets to maintain visual consistency and shot pacing. A custom Skill reduced post-production packaging, copywriting and archiving from approximately 25 minutes to 1 minute.',
    },
    achievements: [
      {
        title: { zh: 'Milo & Luna 双猫四视图资产：跨模板形象稳定锚定', en: 'Milo & Luna Turnaround Sheets for Cross-Template Continuity' },
        detail: {
          zh: '针对视频模板容易串脸、毛色漂移的问题，提前构建橘白猫 Milo 与奶油白猫 Luna 的「面部特写 + 正/侧/背」四视图及全身锚定图，在 12 条不同题材 Reels 中保持角色辨识度。',
          en: 'Created dedicated face + front/side/back turnaround sheets and full-body anchors for Milo and Luna to maintain recognizable characters across 12 different Reels.',
        },
      },
      {
        title: { zh: '自建 nemovideo-reels-packager 自动化打包 Skill', en: 'Built nemovideo-reels-packager Automation Skill' },
        detail: {
          zh: '传入原片、英文模板名与模板网址后，自动解析视频真实画面 → 双路径原片归档 → FFmpeg Lanczos 1080p 升清与官方搜索 CTA 音量平衡拼接 → 自动输出发布 `.md` 包，单条交付从 25 分钟压缩到 1 分钟。',
          en: 'Automated raw backup, frame inspection, FFmpeg Lanczos 1080p upscaling with audio-balanced CTA stitching, and publish-ready markdown generation—cutting turnaround from 25 min to 1 min.',
        },
      },
      {
        title: { zh: '北美本土网感文案 + 15 套置顶评论自动避重系统', en: 'Native US Reels Copywriting & 15-Variant Pinned Comment Deduper' },
        detail: {
          zh: '针对北美 Reels 观众偏好，将英文正文硬控在 4–10 词单行不折叠、只勾秒数悬念不剧透，锁定含 `#nemovideo` 共 5 个高搜精准 Tag，并跨项目自动避重选择合规置顶评论句式。',
          en: 'Enforced 4–10 word single-line curiosity hooks tailored for US Reels, locked 5 high-search hashtags including #nemovideo, and built cross-project deduplication across 15 compliant pinned-comment templates.',
        },
      },
    ],
    video: {
      src: './media/videos/nemo-wire-shock.mp4',
      poster: './media/posters/nemo-wire-shock.webp',
      aspect: '9:16',
      duration: '00:10',
      caption: { zh: 'EP.01 Wire Shock · Milo & Luna 双猫触电炸毛现场', en: 'EP.01 Wire Shock — Milo & Luna Static Hair Explosion' },
    },
    videoEpisodes: [
      {
        id: 'nemo-wire-shock',
        title: { zh: '双猫触电炸毛', en: 'Wire Shock' },
        duration: '00:10',
        src: './media/videos/nemo-wire-shock.mp4',
        poster: './media/posters/nemo-wire-shock.webp',
        caption: { zh: 'EP.01 Wire Shock · Milo & Luna 双猫触电炸毛现场', en: 'EP.01 Wire Shock — Milo & Luna Static Hair Explosion' },
      },
      {
        id: 'nemo-mischievous-pet',
        title: { zh: '粉蝴蝶结捣蛋猫', en: 'Mischievous Pet' },
        duration: '00:15',
        src: './media/videos/nemo-mischievous-pet.mp4',
        poster: './media/posters/nemo-mischievous-pet.webp',
        caption: { zh: 'EP.02 Mischievous Pet · 戴粉蝴蝶结小奶猫抱手雷反差整活', en: 'EP.02 Mischievous Pet — Pink-Bow Kitten Chaos Outside Precinct' },
      },
      {
        id: 'nemo-pretend-sleep',
        title: { zh: '凌晨玩手机装睡', en: 'Pretend Sleep' },
        duration: '00:12',
        src: './media/videos/nemo-pretend-sleep.mp4',
        poster: './media/posters/nemo-pretend-sleep.webp',
        caption: { zh: 'EP.03 Pretend Sleep · Milo 凌晨两点偷玩手机听见开门秒装睡', en: 'EP.03 Pretend Sleep — Milo Caught Scrolling at 2AM' },
      },
      {
        id: 'nemo-volcano-popcorn',
        title: { zh: '直升机火山爆米花', en: 'Volcano Popcorn' },
        duration: '00:12',
        src: './media/videos/nemo-volcano-popcorn.mp4',
        poster: './media/posters/nemo-volcano-popcorn.webp',
        caption: { zh: 'EP.04 Volcano Popcorn · Luna 租直升机往火山口倒玉米爆爆米花', en: 'EP.04 Volcano Popcorn — Luna Dropping Corn into a Volcano' },
      },
      {
        id: 'nemo-meme-dance',
        title: { zh: '海边双猫魔性舞', en: 'Meme Duo Dance' },
        duration: '00:14',
        src: './media/videos/nemo-meme-dance.mp4',
        poster: './media/posters/nemo-meme-dance.webp',
        caption: { zh: 'EP.05 Meme Duo Dance · Milo & Luna 海边晚霞双人魔性起舞', en: 'EP.05 Meme Duo Dance — Milo & Luna Sunset Beach Dance' },
      },
      {
        id: 'nemo-pet-dishwashing',
        title: { zh: '围裙小猫洗大碗', en: 'Pet Dishwashing' },
        duration: '00:15',
        src: './media/videos/nemo-pet-dishwashing.mp4',
        poster: './media/posters/nemo-pet-dishwashing.webp',
        caption: { zh: 'EP.06 Pet Dishwashing · Luna 穿围裙刷碗刷到崩溃', en: 'EP.06 Pet Dishwashing — Apron-Clad Luna Conquering a Mountain of Dishes' },
      },
      {
        id: 'nemo-cone-drop',
        title: { zh: '甜筒掉落比耶猫', en: 'Cone Drop' },
        duration: '00:10',
        src: './media/videos/nemo-cone-drop.mp4',
        poster: './media/posters/nemo-cone-drop.webp',
        caption: { zh: 'EP.07 Cone Drop · Milo 从冰淇淋机掉进甜筒比耶', en: 'EP.07 Cone Drop — Milo Dropping into a Waffle Cone with a Peace Sign' },
      },
      {
        id: 'nemo-overtime-trap',
        title: { zh: '下班前加班暴击', en: 'Overtime Trap' },
        duration: '00:13',
        src: './media/videos/nemo-overtime-trap.mp4',
        poster: './media/posters/nemo-overtime-trap.webp',
        caption: { zh: 'EP.08 Overtime Trap · Luna 下班前被塞满一摞加班文件', en: 'EP.08 Overtime Trap — Luna Hit with a Stack of Paperwork at 5:59 PM' },
      },
      {
        id: 'nemo-barista-routine',
        title: { zh: '小猫咖啡师拉花', en: 'Barista Routine' },
        duration: '00:30',
        src: './media/videos/nemo-barista-routine.mp4',
        poster: './media/posters/nemo-barista-routine.webp',
        caption: { zh: 'EP.09 Barista Routine · Luna 化身咖啡师丝滑手冲拉花', en: 'EP.09 Barista Routine — Barista Luna Pouring Crisp Latte Art' },
      },
      {
        id: 'nemo-tennis-champion',
        title: { zh: '小猫网球冠军', en: 'Tennis Champion' },
        duration: '00:20',
        src: './media/videos/nemo-tennis-champion.mp4',
        poster: './media/posters/nemo-tennis-champion.webp',
        caption: { zh: 'EP.10 Tennis Champion · Milo 在室内网球赛场挑战人类选手', en: 'EP.10 Tennis Champion — Milo Takes on a Human Tennis Player' },
      },
      {
        id: 'nemo-pizza-delivery',
        title: { zh: '小猫披萨配送', en: 'Pizza Delivery' },
        duration: '00:08',
        src: './media/videos/nemo-pizza-delivery.mp4',
        poster: './media/posters/nemo-pizza-delivery.webp',
        caption: { zh: 'EP.11 Pizza Delivery · Luna 背外卖箱骑小摩托送披萨', en: 'EP.11 Pizza Delivery — Luna Rides Out to Deliver Pizza' },
      },
      {
        id: 'nemo-zero-calorie-chips',
        title: { zh: '小猫零卡薯片', en: 'Zero Calorie Chips' },
        duration: '00:06',
        src: './media/videos/nemo-zero-calorie-chips.mp4',
        poster: './media/posters/nemo-zero-calorie-chips.webp',
        caption: { zh: 'EP.12 Zero Calorie Chips · 戴耳机的 Luna 用称重玩转薯片热量梗', en: 'EP.12 Zero Calorie Chips — Headphone-Wearing Luna Weighs Her Snack' },
      },
    ],
    gallery: [
      {
        src: './media/images/nemo-milo-sheet.webp',
        caption: { zh: 'Milo 🧡 橘白小奶猫四视图（面部特写 + 正/侧/背角色锚定资产）', en: 'Milo 🧡 Turnaround Sheet (Close-Up + Front/Side/Back Anchor)' },
      },
      {
        src: './media/images/nemo-luna-sheet.webp',
        caption: { zh: 'Luna 🤍 奶油白小奶猫四视图（面部特写 + 正/侧/背角色锚定资产）', en: 'Luna 🤍 Turnaround Sheet (Close-Up + Front/Side/Back Anchor)' },
      },
    ],
  },
  {
    id: 'raomin-naiwa',
    title: {
      zh: '《扰民的奶蛙》Seedance 2.5 一镜到底仿拍',
      en: 'Late-Night Naiwa — Seedance 2.5 One-Take Remake',
    },
    subtitle: {
      zh: 'A/桥接/B 合规拆段架构 · 零人脸参考 + 6.280s 毫秒级无缝对拍',
      en: 'Compliant 3-stage split architecture · Zero-face ref + 6.280s beat-synced one-take',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视频', en: 'AIGC Video' },
    period: '2026.11',
    role: { zh: '导演与工程管线 · 拆段生成 / 混音对拍', en: 'Director & Pipeline · Split Gen & FFmpeg Sync' },
    cover: './media/posters/raomin-naiwa-v2.webp',
    badge: { zh: '一镜到底 · 13s', en: 'One-Take · 13s' },
    tags: ['Seedance 2.5', '首尾帧桥接', '零人脸参考', 'FFmpeg 对拍', '480p 样片工作流'],
    metrics: [
      { value: '3 段合片', label: { zh: 'A 段 + 桥接 + B 段', en: 'Split & Bridged' } },
      { value: '6.280s', label: { zh: '毫秒级音画无缝切点', en: 'Beat-Sync Cut' } },
      { value: '0 拦截', label: { zh: '合规拆段规避人脸风控', en: 'Zero Policy Blocks' } },
    ],
    background: {
      zh: '将 13 秒夜拍爆款原片换角重拍为「豆姐 + 3 色奶蛙」版本时，直接上传含第三方真人脸的参考视频会触发平台隐私拦截，同时还面临跨物种形态漂移（奶蛙长出尾巴/猫耳）、画外音音色断裂与残余字幕等痛点。我基于本地工作台 `ark-cli` 与 Seedance 2.5 跑通了一套合规拆段与毫秒级对拍合片流，并沉淀为可复用 Skill。',
      en: 'Remaking a 13s viral night-shot clip with custom characters runs straight into third-party face privacy blocks, cross-species drift, voice mismatch, and baked-in subtitles. Using `ark-cli` and Seedance 2.5, I engineered a compliant 3-stage split-and-bridge pipeline with millisecond FFmpeg beat-syncing.',
    },
    achievements: [
      {
        title: { zh: '合规拆段架构：A 段 + 首尾帧桥接 + B 段', en: 'Compliant 3-Stage Split & Bridge Architecture' },
        detail: {
          zh: '放弃直传含真人脸原片，拆为「A 段私域虚拟人像双图锚定独立生成 + 纯首尾帧窗边推进桥接段 + B 段裁剪零人脸纯院子参考视频」，规避风控并稳住一镜到底空间连贯性。',
          en: 'Replaced direct face-video upload with an independent Segment A (dual-anchor portrait), a first/last-frame window transition bridge, and a zero-face Segment B yard reference.',
        },
      },
      {
        title: { zh: '跨物种防漂移与角色音色统一', en: 'Cross-Species Anti-Drift & Voice Consistency' },
        detail: {
          zh: '通过轻量参考图与边界约束消除猫耳、尾巴与结尾猫叫干扰，稳住绿/蓝/黄三色奶蛙直立形态；结合 `2.5s` 音色样本让第 10 秒抓包喊声与前段人物声线自然统一、全程零字幕。',
          en: 'Eliminated animal-feature drift and unwanted audio artifacts across all three frogs while locking voice identity with a `2.5s` audio reference and zero burned-in captions.',
        },
      },
      {
        title: { zh: 'FFmpeg 毫秒级卡点混音与节奏压缩', en: 'Millisecond FFmpeg Beat-Sync & Pacing Compression' },
        detail: {
          zh: '先以 `480p` Draft 样片低成本锁定 A/B 镜头；对前段原轨做局部 `240Hz` 低通滤除残留人声，压缩甩镜与桥接时长（`5.12s + 0.36s + 0.80s + 7.07s = 13.35s`），死卡 `6.280s` 无缝接进院子舞曲。',
          en: 'Locked shots cheaply via `480p` draft mode, applied localized `240Hz` low-pass vocal cleanup, and compressed whip-pan pacing (`13.35s` total) to hit the exact `6.280s` music drop.',
        },
      },
    ],
    video: {
      src: './media/videos/raomin-naiwa-v2.mp4',
      poster: './media/posters/raomin-naiwa-v2.webp',
      aspect: '9:16',
      duration: '00:13',
      caption: { zh: '《扰民的奶蛙》13.35s 一镜到底对拍成片（480p 样片锁定版）', en: 'Late-Night Naiwa — 13.35s Beat-Synced One-Take Final (480p Draft Lock)' },
    },
    gallery: [],
  },
  {
    id: 'bureau-sky',
    title: {
      zh: '《Bureau of Wonders · 天空物业》复古梦核短片',
      en: 'Bureau of Wonders — Sky Maintenance Dept.',
    },
    subtitle: {
      zh: '1980s 柯达反转片梦核美学 · 6 镜头首尾帧串联 · 把大自然当城市基建维护',
      en: '1980s Kodak Ektachrome dreamcore · 6 fixed-camera surreal maintenance vignettes',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视频', en: 'AIGC Video' },
    period: '2026.11',
    role: { zh: '概念导演与流水线设计 · 设定 / 首尾帧 / 音画后期', en: 'Concept Director · Art Direction, I2V & Sound' },
    cover: './media/posters/bureau-sky.webp',
    badge: { zh: '复古梦核 · 30s', en: 'Dreamcore · 30s' },
    tags: ['Seedream 5.5', 'Seedance 首尾帧', '1980s 胶片', '梦核超现实', '流水线 SOP'],
    metrics: [
      { value: '6 镜头', label: { zh: '固定机位超现实奇观', en: 'Surreal Vignettes' } },
      { value: '30 秒', label: { zh: '首尾帧高一致串联', en: 'First/Last-Frame I2V' } },
      { value: '双参考', label: { zh: '跨镜胶片色调锁定', en: 'Dual Style-Lock Refs' } },
    ],
    background: {
      zh: '《Bureau of Wonders》是我策划的复古胶片梦核超现实系列短片，核心设定是「把大自然当作老旧城市基建来维护」。系列 1《天空物业·冬季运维部》将吸走浓雾、云上筛雪、梯子补刷彩虹、遥控调极光、拧动云海发条、塞进夕阳 6 个怪诞日常串成 30 秒完整短片，并同步沉淀为可批量复用的梦核视频流水线 Skill。',
      en: 'Bureau of Wonders is a vintage dreamcore short-film series built around a surreal premise: maintaining nature like aging municipal infrastructure. Episode 1 ("Sky Maintenance Dept.") chains 6 fixed-camera vignettes—vacuuming fog, sifting snow, painting rainbows, tuning auroras, winding clouds, and slotting the sunset—into a cohesive 30-second piece.',
    },
    achievements: [
      {
        title: { zh: '双参考风格锁：跨镜头统一 1980s 胶片质感', en: 'Dual-Reference 1980s Ektachrome Style Lock' },
        detail: {
          zh: '生图阶段通过双参考图强制锚定褪色粉彩影调、柯达反转片细颗粒与微暗角，并做到一镜一独立工种角色与独立工服配色，消除长串镜头中的视觉疲劳与画风漂移。',
          en: 'Locked faded pastel tones, fine Ektachrome grain, and subtle vignetting across all 6 scenes via dual reference anchors, assigning each shot a distinct worker and uniform palette.',
        },
      },
      {
        title: { zh: 'Seedream 5.5 + Seedance 首尾帧硬控运镜', en: 'Seedream 5.5 + Seedance First/Last-Frame Control' },
        detail: {
          zh: '每个 5 秒分镜都单独产出高一致首帧与尾帧，配合固定三脚架机位约束与物理动作描写，稳住梯子补色、发条转动、云层筛雪等强因果细节，杜绝 AI 常见抽搐变形。',
          en: 'Generated paired start/end keyframes per 5-second beat under strict tripod-lock framing to keep physical causality crisp across ladder painting, sifting, and crank-winding.',
        },
      },
      {
        title: { zh: '纯环境 Foley 采样 + 后期独立配乐架构', en: 'Pure Foley Sound Design + Post-Prod Scoring' },
        detail: {
          zh: '生成阶段刻意关闭 AI 杂乱配乐，仅输出吸尘器风鸣、油漆滚筒沙沙声、机械发条咔哒声等真实拟音，再于后期统一铺设复古氛围 BGM，成片影院级听感更干净统一。',
          en: 'Suppressed chaotic AI music during generation to capture clean physical foley (vacuum hum, paint roller, mechanical clicks), then layered unified vintage ambient scoring in post.',
        },
      },
    ],
    video: {
      src: './media/videos/bureau-sky.mp4',
      poster: './media/posters/bureau-sky.webp',
      aspect: '9:16',
      duration: '00:30',
      caption: { zh: '《Bureau of Wonders》系列 1《天空物业·冬季运维部》完整终版', en: 'Bureau of Wonders Ep.1 — Sky Maintenance Dept. Final Cut' },
    },
    gallery: [],
  },
  {
    id: 'wabian',
    title: {
      zh: '《蛙变》气球爆破实拍变身短片',
      en: 'Frog Pop — 8s Balloon-Burst Transformation',
    },
    subtitle: {
      zh: 'A/B 两段式合规拆解 · 3 步二分排障绕开版权误拦 · 8 秒零卡顿爆破变身',
      en: 'A/B 2-stage split · 3-step binary isolation to bypass false copyright blocks · 8s live-action pop',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视频', en: 'AIGC Video' },
    period: '2026.11',
    role: { zh: '提示词工程与排障 · 两段式拆解 / 实拍质感控制', en: 'Prompt Engineering & Debug · 2-Stage Split' },
    cover: './media/posters/wabian-v2.webp',
    badge: { zh: 'A/B 两段式 · 8s', en: '2-Stage · 8s' },
    tags: ['Seedance 2.5', 'A/B 两段式', '版权拦截排障', '手机实拍质感', '单图锚定'],
    metrics: [
      { value: '8 秒', label: { zh: 'A 段 5s + B 段 3s 拼接', en: '5s + 3s Seamless Cut' } },
      { value: '3 步排查', label: { zh: '二分隔离定位输出侧拦截', en: 'Binary Root-Cause Debug' } },
      { value: '0 误拦', label: { zh: '绕开审核一次稳定出片', en: 'Zero Policy Blocks' } },
    ],
    background: {
      zh: '尝试用 9:16 手机近景实拍质感制作「手打气球撑爆后瞬间变出黄奶蛙比耶」的 8 秒脑洞短片时，单段直出连续触发输出侧版权拦截，且单段塞入过多拍点导致爆破瞬间节奏拥挤、负向词还引发桌面绿边色溢。我通过 3 步二分隔离定位出真因，改用 A/B 两段式结构丝滑落地成片。',
      en: 'While building an 8-second phone-shot gag—pumping a yellow balloon until it bursts into a peace-signing yellow frog—single-shot generation hit repeated output-side copyright blocks, overcrowded beat timing, and negative-prompt green bleed. A 3-step binary isolation pinpointed the cause and resolved it with an A/B 2-stage architecture.',
    },
    achievements: [
      {
        title: { zh: '3 步二分排查：精准定位输出侧版权误拦', en: '3-Step Binary Isolation of Output-Side Blocks' },
        detail: {
          zh: '通过剥离参考图、替换主体与缩减时长做对照实验，确认并非素材违规，而是「打气球爆破 + 角色凭空变身」长链路组合触发了输出侧保守风控，从根源避免盲目反复抽卡烧额度。',
          en: 'Ran controlled ablation tests on references, subjects, and durations to prove the block came from the combined balloon-pop-to-character morph rather than source assets, avoiding blind rerolls.',
        },
      },
      {
        title: { zh: 'A/B 两段式接力 + 爆破瞬间动效隐藏切点', en: 'A/B Two-Stage Split with Burst-Hidden Cut' },
        detail: {
          zh: '拆为「A 段 5s 无参考纯实拍打气爆破 + 镜头剧烈震动」与「B 段 3s 单正面图锚定黄奶蛙碎屑中比耶」，借爆破白闪与碎片飞溅自然藏住剪辑点，同时删掉负面词彻底消除绿边溢色。',
          en: 'Split into Segment A (5s zero-ref balloon pumping & camera-shake burst) and Segment B (3s single-ref frog reveal amid fragments), hiding the edit cleanly inside the burst frame while removing negative-prompt color bleed.',
        },
      },
    ],
    video: {
      src: './media/videos/wabian-v2.mp4',
      poster: './media/posters/wabian-v2.webp',
      aspect: '9:16',
      duration: '00:08',
      caption: { zh: '《蛙变》8 秒气球爆破实拍变身成片（A/B 两段式剪辑）', en: 'Frog Pop 8s Final Cut (A/B Two-Stage Split)' },
    },
    gallery: [],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nemovideo',
    org: { zh: '北京即剪网络科技有限公司', en: 'Beijing Jijian Network Technology Co., Ltd.' },
    shortCode: 'NV',
    accent: 'from-violet-500 to-indigo-600',
    role: { zh: 'AI 内容创作岗', en: 'AI Content Creation' },
    period: '2026.08 – 2026.12',
    location: { zh: '海外社媒 AI 内容生产', en: 'AI Content for Global Social Media' },
    summary: {
      zh: '负责海外 Instagram 账号（@meowgic.vibe）AI 短视频内容生产、模板落地与发布，并用 Vibe Coding 自建一键打包提效 Skill 彻底消灭重复手工劳动。',
      en: 'Produce and publish AI Reels for overseas Instagram account @meowgic.vibe, and built a one-command packaging Skill to automate post-production & copywriting.',
    },
    highlights: [
      {
        title: { zh: '海外 IG 账号实战运营（@meowgic.vibe）', en: 'Global IG Account Operations (@meowgic.vibe)' },
        desc: {
          zh: '围绕情侣双猫 Milo & Luna 设定，追踪海外短视频热点完成角色定角、模板生成、发布排期与置顶评论搜索词引流，持续打磨海外用户偏好的情绪钩子。',
          en: 'Managed couple-cat persona (Milo & Luna) across trend tracking, template generation, release cadence, and pinned-comment search funneling.',
        },
        metric: '@meowgic.vibe',
      },
      {
        title: { zh: '自建 nemovideo-reels-packager 自动化 Skill', en: 'Built nemovideo-reels-packager Skill' },
        desc: {
          zh: '丢进视频原片与模板网址，自动解析真实画面细节 → 原片归档 → FFmpeg 1080p 升清拼接官方搜索 CTA → 生成 3 版去 AI 味英文文案（锁 5 个高搜 Tag）与自动避重置顶评论。',
          en: 'Automated raw backup, visual frame parsing, FFmpeg 1080p CTA stitching, 3 human-like English captions (5 high-search tags), and deduplicated pinned comments.',
        },
        metric: '25min → 1min',
      },
    ],
    tags: ['Instagram Reels', 'FFmpeg 自动化', '英文网感文案', 'Agent Skill'],
  },
  {
    id: 'indie-builder',
    org: { zh: '独立开源 AI 产品研发（ark-cli / Toona）', en: 'Open-Source AI Products (ark-cli / Toona)' },
    shortCode: 'OS',
    accent: 'from-blue-500 to-cyan-500',
    role: { zh: '产品设计与全栈开发者 · 独立开源', en: 'Solo Product Builder & Open-Source Author' },
    period: '2026.07 – 至今',
    location: { zh: '杭州 · GitHub / Mooo70', en: 'Hangzhou · GitHub / Mooo70' },
    summary: {
      zh: '以 Codex、Antigravity、WorkBuddy 为主力引擎，围绕真实创作与素材痛点独立交付 2 款日用开源产品与 15+ 跨 Agent 共享 Skill。',
      en: 'Shipped 2 daily-driver open-source tools and 15+ cross-agent Skills solving real AIGC production and media research bottlenecks.',
    },
    highlights: [
      {
        title: { zh: 'ark-cli / Ark Studio 火山方舟本地创作工作台', en: 'ark-cli / Ark Studio Local Workbench' },
        desc: {
          zh: '零 npm 依赖 Node.js CLI + macOS 风格单文件网页台 + 无限画布，覆盖 Seedance 2.5 / Seedream 5.5 等 11+5 模型，配备 48 项不联网自动检查与 24h 防过期同步落盘。',
          en: 'Zero-dependency CLI + web studio + infinite canvas across 11+5 models with 48 offline self-tests, SigV4 billing checks, and auto local archiving.',
        },
        metric: '48 项离线自检',
      },
      {
        title: { zh: 'Toona Android 纯本地多平台素材工具', en: 'Toona Android On-Device Media Downloader' },
        desc: {
          zh: '小米 15（Android 16）真机日用，迭代 8+ 版本；Kotlin/Compose + Chaquopy（Python 3.12）+ 原生 MediaMuxer 无损合流，覆盖抖/红/B/YT/IG 5 大平台。',
          en: 'Iterated 8+ releases on Xiaomi 15 combining Kotlin/Compose, Chaquopy Python 3.12, native MediaMuxer, and MaterialKolor theming across 5 platforms.',
        },
        metric: '5 平台 · 0 云端',
      },
      {
        title: { zh: '15+ 全局 Skill 资产与 Obsidian 上下文中枢', en: '15+ Shared Agent Skills & Context OS' },
        desc: {
          zh: '沉淀 Watch to Action 本地防幻觉视频笔记管线、角色双锚定 Skill、多平台爆款文案 Skill、定向简历改版 Skill 等，实现跨 Codex / Antigravity 复用。',
          en: 'Codified Watch to Action, character anchoring, multi-platform viral copywriting, and JD-tailored resume Skills shared across Codex & Antigravity.',
        },
        metric: '15+ Skills',
      },
    ],
    tags: ['Vibe Coding', 'Node.js', 'Kotlin/Compose', 'Python', 'AGENTS 规范'],
  },
  {
    id: 'meowlogy-naiwa',
    org: { zh: '奶蛙 & Meowlogy（自营 AIGC 内容矩阵）', en: 'Naiwa & Meowlogy (Self-Run AIGC Matrix)' },
    shortCode: 'ML',
    accent: 'from-amber-500 to-orange-600',
    role: { zh: '内容主理人 · 导演 / 增长实验 / 评测', en: 'Creator · Director, Growth & Eval' },
    period: '2026.08 – 至今',
    location: { zh: '抖音 / TikTok / Instagram', en: 'Douyin / TikTok / Instagram' },
    summary: {
      zh: '从 0 验证 AIGC 短视频的自然传播力，借热门角色「奶蛙」二创跑出 400 万+ 现象级单条爆款，并系统化拆解 59 条海外竞品搭建三平台萌宠矩阵。',
      en: 'Validated organic virality of AIGC short films from scratch—hitting 4M+ views with zero ad spend via a "Naiwa" remix—and launched the 3-platform Meowlogy pet matrix.',
    },
    highlights: [
      {
        title: { zh: '《奶蛙的祝福》0 粉无投流 400 万+ 播放', en: 'Naiwa Blessing: 4M+ Organic Views' },
        desc: {
          zh: '单条自然播放 400 万+、点赞 30 万+；打通「爆款结构拆解 → 5 色角色二创替换 → HSV 脚本校色 + 3x 超分 + 30fps 补帧」完整商业化提质闭环。',
          en: 'Achieved 4M+ views and 300K+ likes organically via viral hook structure, 5-color character remix, HSV color calibration, 3x upscaling, and 30fps interpolation.',
        },
        metric: '400W+ / 30W+ 赞',
      },
      {
        title: { zh: 'Meowlogy 三平台起号与 59 条竞品拆解', en: 'Meowlogy 3-Platform Launch & 59 Teardowns' },
        desc: {
          zh: '同步运营抖音 / TikTok / IG（meowlogy.vibe）；逐帧拆解 59 条海外对标爆款，产出原创三猫双套四视图与 15 条剧情库，沉淀 6 条创作铁律。',
          en: 'Analyzed 59 viral overseas pet reels frame-by-frame, building 3 original cat turnarounds, 15 scripts, and 6 production iron rules.',
        },
        metric: '59 条竞品拆解',
      },
    ],
    tags: ['自然增长', 'IP 孵化', 'Seedance 2.5', 'Remotion', 'Badcase 归因'],
  },
  {
    id: 'tax-bureau',
    org: { zh: '桐庐县税务局第一税务所', en: 'Tonglu Tax Bureau (First Tax Office)' },
    shortCode: 'TX',
    accent: 'from-slate-500 to-slate-700',
    role: { zh: '税收辅助岗 · 线下实习', en: 'Tax Service Assistant · Intern' },
    period: '2026.03 – 2026.07',
    location: { zh: '杭州 · 桐庐', en: 'Hangzhou, China' },
    summary: {
      zh: '高频一线业务接待与流程梳理，把每天反复被问到的 7 类业务咨询沉淀为标准化答复清单，奠定了把重复动作 SOP 化的工作习惯。',
      en: 'Handled daily frontline taxpayer inquiries and codified 7 recurring question categories into a standardized response checklist.',
    },
    highlights: [
      {
        title: { zh: '高频咨询拆解与标准答复清单沉淀', en: 'Standardized FAQ & Process Playbook' },
        desc: {
          zh: '日均接待 7 类高频窗口与电话咨询，主动归纳易错材料与办理前置条件，整理成清晰的标准化答复清单，显著减少来回返工与沟通成本。',
          en: 'Synthesized 7 high-frequency inquiry categories into a clear checklist covering edge cases and required documents, reducing repeat friction.',
        },
        metric: '7 类标准 SOP',
      },
    ],
    tags: ['流程标准化', 'SOP 意识', '跨人群沟通'],
  },
]

export const SKILL_MATRIX: SkillGroupItem[] = [
  {
    category: { zh: 'Vibe Coding 与工作流自动化', en: 'Vibe Coding & Automation' },
    icon: 'cpu',
    tools: [
      { label: { zh: '开发与协作', en: 'AI tools' }, detail: 'Codex / Antigravity / Gemini / WorkBuddy' },
      { label: { zh: '上下文管理', en: 'Context' }, detail: 'AGENTS / Obsidian' },
    ],
    skills: [
      { zh: '需求拆解与快速交付', en: 'Scope tasks and ship' },
      { zh: '提示词与 Skill 开发', en: 'Prompts and reusable Skills' },
      { zh: '项目规范与跨任务接续', en: 'Project rules and handoffs' },
      { zh: '自动检查与问题排查', en: 'Automated checks and debugging' },
      { zh: '素材、后期与发布自动化', en: 'Media and publishing automation' },
    ],
  },
  {
    category: { zh: '产品开发与快速原型', en: 'Product Development & Prototyping' },
    icon: 'code',
    tools: [
      { label: { zh: '网页与服务', en: 'Web' }, detail: 'React / TypeScript / Tailwind CSS / Node.js' },
      { label: { zh: '安卓与脚本', en: 'Mobile & scripts' }, detail: 'Kotlin / Jetpack Compose / Python / Chaquopy' },
      { label: { zh: '媒体与版本', en: 'Media & versioning' }, detail: 'Remotion / FFmpeg / Whisper / Git' },
    ],
    skills: [
      { zh: '网页交互与产品原型', en: 'Interactive web prototypes' },
      { zh: '本地工作台与 CLI 工具', en: 'Local workbenches and CLI tools' },
      { zh: '安卓原生应用与真机调试', en: 'Native Android apps and device debugging' },
      { zh: '模型 API 接入与算费', en: 'Model APIs and cost estimates' },
      { zh: '音视频处理与代码动画', en: 'Media processing and code animation' },
    ],
  },
  {
    category: { zh: 'AIGC 创作与视觉控制', en: 'AIGC Creation & Visual Control' },
    icon: 'video',
    tools: [
      { label: { zh: '常用生图', en: 'Image generation' }, detail: 'Seedream 5.5 / NanoBanana Pro / GPT-Image 2.6' },
      { label: { zh: '常用视频', en: 'Video generation' }, detail: 'Seedance 2.5 / Omni 1.2 Flash' },
      { label: { zh: '尝试过', en: 'Also explored' }, detail: 'Midjourney / FLUX / MiniMax / Wan' },
      { label: { zh: '剪辑与修图', en: 'Editing & design' }, detail: { zh: '剪映 CapCut / Photoshop / Canva / Photopea', en: 'CapCut / Photoshop / Canva / Photopea' } },
    ],
    skills: [
      { zh: '创意策划与脚本分镜', en: 'Concepts and storyboards' },
      { zh: '角色一致性与参考图资产', en: 'Character consistency and reference assets' },
      { zh: '首尾帧与多参考镜头控制', en: 'First/last-frame and multi-reference control' },
      { zh: '音效配乐、字幕与剪辑', en: 'Sound, music, captions and editing' },
      { zh: '校色、超分与补帧', en: 'Color correction, upscaling and interpolation' },
      { zh: '多模型测试与质量复盘', en: 'Model testing and quality review' },
    ],
  },
  {
    category: { zh: '内容策划与账号运营', en: 'Content Strategy & Social Media' },
    icon: 'layers',
    tools: [
      { label: { zh: '运营平台', en: 'Platforms' }, detail: { zh: 'Instagram Reels / TikTok / 抖音', en: 'Instagram Reels / TikTok / Douyin' } },
      { label: { zh: '代表实践', en: 'Track record' }, detail: { zh: 'Meowlogy / @meowgic.vibe / 400 万+ 自然播放', en: 'Meowlogy / @meowgic.vibe / 4M+ organic views' } },
    ],
    skills: [
      { zh: '选题调研与对标拆解', en: 'Topic research and reference analysis' },
      { zh: '原创 IP 与系列内容策划', en: 'Original IP and series development' },
      { zh: '开场钩子与中英文文案', en: 'Opening hooks and bilingual copy' },
      { zh: '发布执行与数据复盘', en: 'Publishing and performance review' },
      { zh: '资产分类与制作 SOP', en: 'Asset organization and production SOPs' },
    ],
  },
]

export const CANVAS_ITEMS: CanvasShowcaseItem[] = []

export interface AiPresetQA {
  id: string
  chip: BiText
  keywords: string[]
  answer: BiText
  actionWindow?: 'portfolio' | 'experience' | 'about' | 'canvas' | 'pdf'
  actionLabel?: BiText
}

export const AI_PRESETS: AiPresetQA[] = [
  {
    id: 'highlights',
    chip: { zh: '核心代表作', en: 'Top Works' },
    keywords: ['作品', '代表', '项目', '什么', 'work', 'project', 'best', 'portfolio'],
    answer: {
      zh: '孟赛最能直接验证一手能力的 3 条主线：\n\n1. **开源 AI 产品**：零依赖火山方舟工作台 `ark-cli / Ark Studio`（48 项离线自检 + 无限画布）与小米 15 真机日用的 5 平台下载器 `Toona Android App`。\n2. **内容创作与增长**：《奶蛙的祝福》零投流跑出 **400 万+ 播放、30 万+ 点赞**；曾任北京即剪网络科技有限公司 AI 内容创作岗（2026.08 - 2026.12），并自营三平台原创 IP「Meowlogy」。\n3. **工作流与 Skill 资产**：自建 15+ 跨 Agent 共享 Skill（含 FFmpeg 一键拼 CTA 发布流、双图角色锚定规范、Watch to Action 防幻觉视频笔记系统）。',
      en: 'Three verifiable pillars of Sai Meng’s work:\n\n1. **Open-Source AI Products**: Zero-dependency `ark-cli / Ark Studio` (48 offline tests + infinite canvas) and `Toona` 5-platform on-device Android downloader.\n2. **Organic Content Growth**: 4M+ views & 300K+ likes with zero ad spend ("Naiwa Blessing"), plus global IG ops for NemoVideo (`@meowgic.vibe`) and 3-platform matrix `Meowlogy`.\n3. **Agent Skill Automation**: 15+ shared Skills covering FFmpeg CTA packaging, dual-anchor character locking, and Watch to Action local video-to-Obsidian notes.',
    },
    actionWindow: 'portfolio',
    actionLabel: { zh: '打开作品集窗口', en: 'Open Portfolio' },
  },
  {
    id: 'workflow',
    chip: { zh: 'Vibe Coding 工作流', en: 'Vibe Coding Flow' },
    keywords: ['codex', 'agent', 'coding', 'vibe', '工作流', '怎么写', 'skill', '防崩', 'workflow'],
    answer: {
      zh: '日常主力引擎是 **Codex + Antigravity + WorkBuddy**，核心纪律是「先立规矩再动手，人盯结果、AI 干杂活」：\n\n• **项目规范先行**：每个项目先建 `AGENTS` 规范与唯一参数事实表，防止模型凭记忆瞎猜 API 字段。\n• **不烧钱离线校验**：像 `ark-cli` 写了 **48 项不联网自动检查（--selftest）** 和 `--dry-run`，每次 AI 改完 1 秒跑校验，不报错、不重复扣费再真机调接口。\n• **高频动作 Skill 化**：把拼片尾 CTA、三平台文案、角色锚定图和定向改简历全做成可复用 Skill。',
      en: 'Powered daily by **Codex, Antigravity & WorkBuddy** with a strict engineering loop:\n\n• **Spec First**: Maintain project `AGENTS` rules & canonical parameter tables so agents never hallucinate API fields.\n• **Zero-Cost Offline Checks**: 48 offline self-tests (`--selftest`) + `--dry-run` verify every edit in 1s before calling paid APIs.\n• **Codify Repeatable Work**: Package video CTA stitching, copywriting, character anchoring, and resume tailoring into reusable Skills.',
    },
    actionWindow: 'canvas',
    actionLabel: { zh: '浏览成果无限画布', en: 'Explore Infinite Canvas' },
  },
  {
    id: 'viral',
    chip: { zh: '400W+ 爆款复盘', en: '4M+ Viral Case' },
    keywords: ['400', '350', '奶蛙', '爆款', '播放', '抖音', '流量', '增长', 'viral', 'growth'],
    answer: {
      zh: '《奶蛙的祝福》在 **10 粉新号、零付费投流** 下跑出 **400 万+ 播放、30 万+ 点赞**，核心做对了三件事：\n\n1. **情绪刚需 + 前 3 秒低门槛**：借势热门萌系角色「奶蛙」切中「送祝福」社交转发心理，固定机位让 5 色奶蛙依次端蛋糕亮相。\n2. **角色一致性控制**：用 Seedream 规范设定 + 固定提示词结构，避免生成漂移破坏代入感。\n3. **后期工程提质**：针对黄奶蛙偏橙色偏做局部 HSV 脚本校色，串接 Real-ESRGAN 3x 超分 + RIFE 30fps 补帧，一眼拉开与粗糙 AI 视频的质感差距。',
      en: '"Naiwa Birthday Blessing" hit **4M+ views & 300K+ likes** organically on a 10-follower account:\n\n1. **Shareable Emotion + Instant Hook**: Remixed the popular cute "Naiwa" character into a warm birthday-blessing format with 5 colored frogs emerging cleanly in a fixed shot.\n2. **Identity Stability**: Strict Seedream character sheets and structured prompts.\n3. **Post-Prod Craft**: Scripted HSV color calibration + Real-ESRGAN 3x upscaling + RIFE 30fps interpolation for commercial crispness.',
    },
    actionWindow: 'portfolio',
    actionLabel: { zh: '去作品集看成片', en: 'Watch Video in Portfolio' },
  },
  {
    id: 'stack',
    chip: { zh: '技术与工具栈', en: 'Tech Stack' },
    keywords: ['技术', '技能', '栈', '语言', 'stack', 'skill', 'python', 'react', 'kotlin'],
    answer: {
      zh: '我的能力覆盖产品开发、AIGC 制作与内容运营：\n\n• **产品与工具**：React / TypeScript 网页、Node.js 本地工作台、Kotlin / Jetpack Compose 安卓应用；模型 API 接入、算费与真机排查。\n• **AIGC 创作**：常用 Seedream 5.5、NanoBanana Pro、GPT-Image 2.6 生图，Seedance 2.5、Omni 1.2 Flash 生视频；尝试过 Midjourney、FLUX、MiniMax、Wan。独立完成分镜、角色一致性控制、声音与剪辑、校色和画质增强。\n• **内容与工作流**：原创 IP 策划、Instagram / TikTok / 抖音运营、中英文文案与数据复盘；将素材、后期和发布整理成可复用 Skill 与 SOP。',
      en: 'My work spans product development, AIGC production and content operations:\n\n• **Products**: React/TypeScript web apps, Node.js workbenches and native Kotlin/Jetpack Compose Android apps, with model APIs, cost estimates and device debugging.\n• **AIGC**: Regularly use Seedream 5.5, NanoBanana Pro and GPT-Image 2.6 for images; Seedance 2.5 and Omni 1.2 Flash for video. Also explored Midjourney, FLUX, MiniMax and Wan. Skills include storyboarding, character consistency, sound, editing and image enhancement.\n• **Content & Workflows**: Original IP, social publishing, bilingual copy and performance reviews; reusable Skills and production SOPs.',
    },
    actionWindow: 'about',
    actionLabel: { zh: '查看完整技能图谱', en: 'View Full Skills' },
  },
  {
    id: 'intern',
    chip: { zh: '求职与到岗', en: 'Availability' },
    keywords: ['实习', '求职', '岗位', '到岗', '联系', '邮箱', '时间', 'hire', 'intern', 'contact', 'email'],
    answer: {
      zh: '• **目标方向**：AI Builder 实习生 / AI 创作 Agent 产品实习生 / 海外 AI 内容增长实习生\n• **到岗条件**：坐标**杭州**（也支持远程协作），**每周可出勤 5 天，可连续实习 6 个月以上**（2027 届本科，GPA 3.88 / 英语六级）。\n• **公开联系邮箱**：`17805819892@163.com`\n• **GitHub**：`github.com/Mooo70`',
      en: '• **Target Roles**: AI Builder Intern / AI Creative Agent PM Intern / Global AI Content & Growth Intern\n• **Availability**: Based in **Hangzhou** (remote-friendly), **5 days/week for 6+ months** (Class of 2027, GPA 3.88, CET-6).\n• **Public Email**: `17805819892@163.com`\n• **GitHub**: `github.com/Mooo70`',
    },
    actionWindow: 'pdf',
    actionLabel: { zh: '预览 PDF 作品集', en: 'Open PDF Portfolio' },
  },
  {
    id: 'background',
    chip: { zh: '跨专业优势', en: 'Why Non-CS?' },
    keywords: ['专业', '会计', '学校', '学历', '背景', '优势', 'school', 'major', 'about'],
    answer: {
      zh: '就读于**浙江工商大学杭州商学院 · 会计学本科（2027 届）**，GPA 3.88 / 4.0（前 10%），获全国高校商业精英挑战赛全国一等奖。\n\n跨界反而是我的优势：会计背景给了我对**算费、成本边界和账目核对（比如 API 防误扣费、单条视频成本核算）**的天然敏感，而重度 Vibe Coding 实践让我能直接把想法做成开源软件与 400W+ 真实内容，不纸上谈兵。',
      en: 'B.S. Accounting at **ZJSU Hangzhou College of Commerce (Class of 2027)**, GPA 3.88/4.0 (Top 10%), National 1st Prize.\n\nCross-disciplinary rigor is an edge: accounting trained my discipline for unit economics, billing guardrails, and verification, while daily Vibe Coding lets me ship working software and 4M+ viral content directly.',
    },
    actionWindow: 'about',
    actionLabel: { zh: '打开「关于我」', en: 'Open About Me' },
  },
]
