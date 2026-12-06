import type {
  BiText,
  CanvasShowcaseItem,
  ExperienceItem,
  PortfolioProject,
  ProjectCategory,
  SkillGroupItem,
} from '../types'

/**
 * 公开数据层（2026-12-02 同步自 D:\简历 最新版本与 Toona Studio 实测资产）
 * 隐私红线：严格不含个人手机号、密钥或私有凭证，仅暴露公开求职邮箱与开源链接。
 */
export const OS_PROFILE = {
  osName: 'TOONA_OS_V2.0',
  watermark: 'MENG SAI',
  name: { zh: '孟赛', en: 'Sai Meng' } as BiText,
  handle: 'Toona',
  role: {
    zh: 'AI BUILDER · AIGC 创作者 · 增长工作流架构师',
    en: 'AI BUILDER · AIGC CREATOR · WORKFLOW ARCHITECT',
  } as BiText,
  bio: {
    zh: '重度 Vibe Coding 实践者，日常以 Codex、Antigravity、WorkBuddy 为主力开发与工作流引擎；独立开源 2 款真机/本地日用工具（ark-cli / Toona App），跑通 0 粉 350 万+ 播放自然增长爆款，并持续把重复内容与工程动作沉淀为 15+ 可复用 Agent Skills。',
    en: 'Hands-on AI Builder shipping daily tools and viral AIGC hits with Codex, Antigravity & WorkBuddy. Authored 2 open-source products (ark-cli studio console & Toona Android app), achieved 3.5M+ organic views on a zero-ad account, and codified 15+ reusable Agent Skills.',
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
  portfolioPdf: './docs/toona-portfolio.pdf',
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
    cover: './media/images/ark-studio-ui.webp',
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
    pdfDoc: {
      src: './docs/toona-portfolio.pdf',
      title: { zh: '孟赛 · AI Builder 完整作品集（4 页图文版 PDF）', en: 'Sai Meng · AI Builder Portfolio (4-Page PDF)' },
    },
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
    cover: './media/images/tool-toona-app.webp',
    coverFit: 'contain',
    badge: { zh: '真机 8+ 迭代', en: '8+ Releases' },
    tags: ['Kotlin', 'Jetpack Compose', 'Chaquopy', 'MediaMuxer', 'MaterialKolor'],
    metrics: [
      { value: '5 平台', label: { zh: '抖 / 红 / B / YT / IG', en: 'Supported Platforms' } },
      { value: '0 云端', label: { zh: '100% 手机本地解析', en: 'Zero Cloud Server' } },
      { value: '0.2s', label: { zh: '任务取消极速清理', en: 'Instant Cancel' } },
    ],
    background: {
      zh: '做海内外爆款拆解时，在手机刷到好内容还要导链接去电脑或用充满广告的网页解析工具，效率极低且有隐私隐患。我用 Codex 从 0 打造了这款纯本地运行、无后端服务器的 Android 素材工具，并在小米 15（Android 16）真机上边用边改迭代了 8+ 个版本。',
      en: 'Collecting reference reels across Douyin, Xiaohongshu, Bilibili, YouTube & Instagram via ad-heavy web parsers was slow and unsafe. Using Codex, I built a 100% on-device Android app iterated across 8+ live releases on Xiaomi 15.',
    },
    achievements: [
      {
        title: { zh: '端侧混合架构：不塞重型 FFmpeg 的优雅方案', en: 'Lightweight On-Device Architecture' },
        detail: {
          zh: 'Kotlin + Jetpack Compose 负责原生体验与相册写入，Chaquopy 内嵌 Python 3.12 / yt-dlp 负责多平台解析，配合 Android 原生 `MediaExtractor + MediaMuxer` 无损封装 MP4，省掉数十 MB 的 FFmpeg 体积。',
          en: 'Combined Kotlin/Compose UI, Chaquopy Python 3.12 parsing, and native Android `MediaExtractor + MediaMuxer` lossless MP4 muxing without bundling a bloated FFmpeg binary.',
        },
      },
      {
        title: { zh: '真机硬核排障：B站 CDN 超时 / 图集卡顿 / 动态主题', en: 'Real-Device Debugging & Polish' },
        detail: {
          zh: '攻克 B 站非标端口 mcdn 超时（改走已签名 WBI 备用 HTTPS 线路自动切换）、取消任务 0.2s 主动关流防残留、小红书实况图集预览降采样防卡顿，并上线极简二级设置页与 MaterialKolor 动态主题（含纯黑 AMOLED）。',
          en: 'Fixed Bilibili mcdn timeouts with signed WBI HTTPS failover, achieved 0.2s stream-abort cancellation, downsampled carousel previews for smooth scrolling, and shipped MaterialKolor dynamic theming with pure AMOLED black.',
        },
      },
    ],
    gallery: [
      {
        src: './media/images/tool-toona-app.webp',
        caption: { zh: 'Toona Android 真机主界面：粘贴或系统分享直达 5 平台识别与下载', en: 'Toona App Main UI on Android 16' },
      },
      {
        src: './media/images/tool-toona-icon.webp',
        caption: { zh: 'Toona 原创应用视觉图标设计', en: 'Toona App Icon Design' },
      },
    ],
    links: [
      { label: { zh: 'GitHub 开源仓库 (Toona)', en: 'GitHub Repo (Toona)' }, url: 'https://github.com/Mooo70/Toona' },
    ],
  },
  {
    id: 'naiwa-blessing',
    title: {
      zh: '《奶蛙的祝福》0 粉自然流量 350W+ 爆款',
      en: 'Naiwa Birthday Blessing — 3.5M+ Viral Hit',
    },
    subtitle: {
      zh: '原创萌系 IP 起号验证 · 350 万+ 播放 · 30 万+ 点赞 · 零投流',
      en: 'Original AIGC IP validation · 3.5M+ views · 300K+ likes · Zero ad spend',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视频', en: 'AIGC Video' },
    period: '2026.08 – 2026.09',
    role: { zh: '全流程导演 · IP 设定 / 生成 / 后期提质', en: 'Solo Director · Concept to Post-Prod' },
    cover: './media/posters/naiwa-blessing.webp',
    badge: { zh: '350W+ 播放', en: '3.5M+ Views' },
    tags: ['Seedance', 'Seedream', 'HSV 校色', 'Real-ESRGAN 3x', 'RIFE 30fps'],
    metrics: [
      { value: '350W+', label: { zh: '单条自然播放量', en: 'Organic Views' } },
      { value: '30W+', label: { zh: '单条互动点赞', en: 'Total Likes' } },
      { value: '0 投流', label: { zh: '10 粉新号冷启动', en: 'Zero Paid Boost' } },
    ],
    background: {
      zh: '在没有粉丝基础、不买任何抖加投流的前提下，验证原创 IP「奶蛙」能否通过高完播结构 + 强情绪价值实现自然破圈，同时解决多色角色跨帧色偏与原生 AI 视频清晰度偏软的问题。',
      en: 'Tested whether original IP "Naiwa" could break out organically from a 10-follower account with zero ad spend, while solving multi-character color drift and soft native diffusion video quality.',
    },
    achievements: [
      {
        title: { zh: '爆款结构拆解 + 原创 5 色奶蛙替换', en: 'Viral Hook Structure + 5-Color IP Swap' },
        detail: {
          zh: '抓住萌系治愈与「生日祝福」社交转发刚需，拆解固定机位依次亮相的高完播结构，将 5 色奶蛙端蛋糕走出完整落地，降低观众前 3 秒理解门槛。',
          en: 'Deconstructed a high-retention fixed-camera reveal structure around warm birthday blessings, swapping 5 distinct colored Naiwa frogs for immediate 3-second charm.',
        },
      },
      {
        title: { zh: '后期工程化提质：HSV 救色 + 超分 + 补帧', en: 'Post-Production Quality Pipeline' },
        detail: {
          zh: '针对黄奶蛙偏橙色偏问题编写脚本局部 HSV 精准校准，再串接 Real-ESRGAN 3x 超分与 RIFE 30fps 补帧，让成片呈现远超普通 AI 视频的商业质感。',
          en: 'Fixed yellow-character orange cast via targeted HSV calibration, followed by Real-ESRGAN 3x upscaling and RIFE 30fps frame interpolation.',
        },
      },
    ],
    video: {
      src: './media/videos/naiwa-blessing.mp4',
      poster: './media/posters/naiwa-blessing.webp',
      aspect: '9:16',
      duration: '00:12',
      caption: { zh: '《奶蛙的祝福》完整高清成片（抖音 350W+ 播放原片）', en: 'Naiwa Blessing Full Clip (3.5M+ Views on Douyin)' },
    },
    gallery: [
      {
        src: './media/images/blessing-before.webp',
        caption: { zh: '后期处理前：原始生成帧偏软且黄奶蛙存在明显偏橙色偏', en: 'Before: Soft native output with orange color shift' },
      },
      {
        src: './media/images/blessing-after.webp',
        caption: { zh: '后期处理后：局部 HSV 校色 + Real-ESRGAN 3x 超分 + 30fps 补帧', en: 'After: HSV calibrated + 3x upscaled + 30fps' },
      },
    ],
    links: [
      { label: { zh: '查看抖音 350W+ 原视频', en: 'Watch 3.5M+ Video on Douyin' }, url: 'https://www.douyin.com/video/7705039725698482319' },
    ],
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nemovideo',
    org: { zh: 'NemoVideo（海外 AI 内容合作）', en: 'NemoVideo (Global AI Content Ops)' },
    shortCode: 'NV',
    accent: 'from-violet-500 to-indigo-600',
    role: { zh: '海外内容生产与增长协作 · 远程兼职', en: 'Global Content Ops · Remote Part-Time' },
    period: '2026.11 – 至今',
    location: { zh: '远程 · 面向海外 IG / Reels', en: 'Remote · Global IG Reels' },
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
      zh: '从 0 验证 AIGC 原创 IP 的自然传播力，跑出 350 万+ 现象级单条爆款，并系统化拆解 59 条海外竞品搭建三平台萌宠矩阵。',
      en: 'Validated organic virality of original AIGC IPs from scratch—hitting 3.5M+ views with zero ad spend—and launched the 3-platform Meowlogy pet matrix.',
    },
    highlights: [
      {
        title: { zh: '《奶蛙的祝福》0 粉无投流 350 万+ 播放', en: 'Naiwa Blessing: 3.5M+ Organic Views' },
        desc: {
          zh: '单条自然播放 350 万+、点赞 30 万+；打通「爆款结构拆解 → 5 色 IP 替换 → HSV 脚本校色 + 3x 超分 + 30fps 补帧」完整商业化提质闭环。',
          en: 'Achieved 3.5M+ views and 300K+ likes organically via viral hook structure, 5-color IP swap, HSV color calibration, 3x upscaling, and 30fps interpolation.',
        },
        metric: '350W+ / 30W+ 赞',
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
    category: { zh: 'Vibe Coding 与 Agent 工程', en: 'Vibe Coding & Agent Engineering' },
    icon: 'cpu',
    skills: [
      'Codex / Antigravity / WorkBuddy',
      'AGENTS 规范与上下文工程',
      'Skill 开发与工作流封装',
      '离线自动校验 (--selftest)',
      'Obsidian Context OS',
    ],
  },
  {
    category: { zh: '全栈与快速原型', en: 'Full-Stack & Prototyping' },
    icon: 'code',
    skills: [
      'Node.js (零依赖服务端/CLI)',
      'React 19 / TypeScript / Tailwind',
      'Kotlin / Jetpack Compose',
      'Python / Chaquopy / Whisper',
      'Remotion / FFmpeg / Git',
    ],
  },
  {
    category: { zh: 'AIGC 视频与视觉控制', en: 'AIGC Video & Visual Control' },
    icon: 'video',
    skills: [
      'Seedance 2.5 / Seedream 5.5',
      '角色双锚定防漂移规范',
      '多资产参考边界提示词',
      'HSV 校色 / Real-ESRGAN / RIFE',
      '10 维视频评测与 Badcase 归因',
    ],
  },
  {
    category: { zh: '海外增长与内容运营', en: 'Global Growth & Content Ops' },
    icon: 'layers',
    skills: [
      'Instagram Reels / TikTok / 抖音',
      '0–1 冷启动与自然流量复盘',
      '竞品逐帧拆解 (59+ 案例)',
      '前 3 秒 Hook 与英文网感文案',
      '多平台素材归档与发布自动化',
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
      zh: '孟赛最能直接验证一手能力的 3 条主线：\n\n1. **开源 AI 产品**：零依赖火山方舟工作台 `ark-cli / Ark Studio`（48 项离线自检 + 无限画布）与小米 15 真机日用的 5 平台下载器 `Toona Android App`。\n2. **现象级内容增长**：《奶蛙的祝福》0 粉零投流跑出 **350 万+ 播放、30 万+ 点赞**；远程合作 NemoVideo 海外 IG（@meowgic.vibe）并自营三平台 IP「Meowlogy」。\n3. **工作流与 Skill 资产**：自建 15+ 跨 Agent 共享 Skill（含 FFmpeg 一键拼 CTA 发布流、双图角色锚定规范、Watch to Action 防幻觉视频笔记系统）。',
      en: 'Three verifiable pillars of Sai Meng’s work:\n\n1. **Open-Source AI Products**: Zero-dependency `ark-cli / Ark Studio` (48 offline tests + infinite canvas) and `Toona` 5-platform on-device Android downloader.\n2. **Organic Content Growth**: 3.5M+ views & 300K+ likes with zero ad spend ("Naiwa Blessing"), plus global IG ops for NemoVideo (`@meowgic.vibe`) and 3-platform IP `Meowlogy`.\n3. **Agent Skill Automation**: 15+ shared Skills covering FFmpeg CTA packaging, dual-anchor character locking, and Watch to Action local video-to-Obsidian notes.',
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
    chip: { zh: '350W+ 爆款复盘', en: '3.5M+ Viral Case' },
    keywords: ['350', '奶蛙', '爆款', '播放', '抖音', '流量', '增长', 'viral', 'growth'],
    answer: {
      zh: '《奶蛙的祝福》在 **10 粉新号、零付费投流** 下跑出 **350 万+ 播放、30 万+ 点赞**，核心做对了三件事：\n\n1. **情绪刚需 + 前 3 秒低门槛**：切中萌系治愈与「送祝福」社交转发心理，固定机位让 5 色奶蛙依次端蛋糕亮相。\n2. **角色一致性控制**：用 Seedream 规范设定 + 固定提示词结构，避免生成漂移破坏代入感。\n3. **后期工程提质**：针对黄奶蛙偏橙色偏做局部 HSV 脚本校色，串接 Real-ESRGAN 3x 超分 + RIFE 30fps 补帧，一眼拉开与粗糙 AI 视频的质感差距。',
      en: '"Naiwa Birthday Blessing" hit **3.5M+ views & 300K+ likes** organically on a 10-follower account:\n\n1. **Shareable Emotion + Instant Hook**: Warm birthday-blessing mood with 5 colored frogs emerging cleanly in a fixed shot.\n2. **Identity Stability**: Strict Seedream character sheets and structured prompts.\n3. **Post-Prod Craft**: Scripted HSV color calibration + Real-ESRGAN 3x upscaling + RIFE 30fps interpolation for commercial crispness.',
    },
    actionWindow: 'portfolio',
    actionLabel: { zh: '去作品集看成片', en: 'Watch Video in Portfolio' },
  },
  {
    id: 'stack',
    chip: { zh: '技术与工具栈', en: 'Tech Stack' },
    keywords: ['技术', '技能', '栈', '语言', 'stack', 'skill', 'python', 'react', 'kotlin'],
    answer: {
      zh: '虽然本科是会计学跨界，但通过 AI-First 工程实战已经能独立交付多端真实产品：\n\n• **前端 & 工具**：React 19、TypeScript、Tailwind CSS、零依赖 Node.js CLI / Web Studio、Remotion 4.0\n• **移动端 & 脚本**：Kotlin / Jetpack Compose、Chaquopy（Android 内嵌 Python 3.12）、FFmpeg、Local Whisper\n• **AIGC & 增长**：Seedance 2.5 / Seedream 5.5、10 维视频评测、Instagram / TikTok / 抖音 矩阵运营',
      en: 'Non-CS background, shipping end-to-end across web, mobile, and media pipelines:\n\n• **Web & Tooling**: React 19, TypeScript, Tailwind CSS, zero-dep Node.js CLI/Web Studio, Remotion 4.0\n• **Mobile & Automation**: Kotlin / Jetpack Compose, Chaquopy (embedded Python 3.12), FFmpeg, Local Whisper\n• **AIGC & Growth**: Seedance 2.5, Seedream 5.5, 10-dim video evals, IG Reels / TikTok / Douyin ops',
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
      zh: '就读于**浙江工商大学杭州商学院 · 会计学本科（2027 届）**，GPA 3.88 / 4.0（前 10%），获全国高校商业精英挑战赛全国一等奖。\n\n跨界反而是我的优势：会计背景给了我对**算费、成本边界和账目核对（比如 API 防误扣费、单条视频成本核算）**的天然敏感，而重度 Vibe Coding 实践让我能直接把想法做成开源软件与 350W+ 真实内容，不纸上谈兵。',
      en: 'B.S. Accounting at **ZJSU Hangzhou College of Commerce (Class of 2027)**, GPA 3.88/4.0 (Top 10%), National 1st Prize.\n\nCross-disciplinary rigor is an edge: accounting trained my discipline for unit economics, billing guardrails, and verification, while daily Vibe Coding lets me ship working software and 3.5M+ viral content directly.',
    },
    actionWindow: 'about',
    actionLabel: { zh: '打开「关于我」', en: 'Open About Me' },
  },
]
