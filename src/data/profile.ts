import type { BiText } from '../types'

/**
 * 公开配置：严格遵守隐私红线，不放手机号、API Key 或 Cookie。
 * 部署上线前，只需把 contactEmail 改成你希望公开的求职邮箱即可。
 */
export const PROFILE = {
  brand: 'Toona Studio',
  name: { zh: '孟赛 · Toona', en: 'Sai Meng · Toona' } as BiText,
  location: { zh: '中国 · 杭州', en: 'Hangzhou, China' } as BiText,
  education: {
    school: {
      zh: '浙江工商大学杭州商学院 · 会计学本科（2027 届）',
      en: 'ZJSU Hangzhou College of Commerce · B.S. Accounting (Class of 2027)',
    } as BiText,
    honors: {
      zh: 'GPA 3.88 / 4.0（专业前 10%）· 全国高校商业精英挑战赛全国一等奖',
      en: 'GPA 3.88 / 4.0 (Top 10%) · 1st Prize, National College Business Elite Challenge',
    } as BiText,
  },
  roleHeadline: {
    zh: 'AI 内容生产者 × AI 工作流设计者 × 创作者型 AI 产品人',
    en: 'AI Content Producer × Workflow Architect × Builder-Minded AI PM',
  } as BiText,
  heroSubtitle: {
    zh: '无传统编程科班背景，却通过 AI-First 工程与实证评测，在 10 粉零投流新号跑出 350 万+ 播放爆款，同时独立交付开源 Android App、零依赖火山方舟出片控制台与本地视频转 Obsidian 知识流水线。',
    en: 'Non-CS business student shipping end-to-end AI-first products & viral AIGC hits: 3.5M+ organic views on a 10-follower account, plus open-source Android app, zero-dependency Seedance/Seedream studio console, and local video-to-Obsidian knowledge pipeline.',
  } as BiText,
  targetRoles: [
    { zh: 'AI 创作 Agent 产品实习生', en: 'AI Creative Agent PM Intern' },
    { zh: 'AI 内容 / 视频制作实习生', en: 'AI Video & Content Intern' },
    { zh: '海外 AI 内容增长运营', en: 'Global AI Content & Growth Ops' },
  ] as BiText[],
  links: {
    github: 'https://github.com/Mooo70',
    studioRepo: 'https://github.com/Mooo70/ToonaStudio',
    arkCliRepo: 'https://github.com/Mooo70/ark-cli',
    toonaAppRepo: 'https://github.com/Mooo70/Toona',
    viralDouyin: 'https://www.douyin.com/video/7705039725698482319',
    contactEmail: '1417743337@qq.com',
    contactEmailIsPlaceholder: false,
  },
  heroStats: [
    {
      value: '350W+',
      label: { zh: '单条自然播放（10粉零投流）', en: 'Organic Views (10-Follower Acc)' } as BiText,
      sub: { zh: '30W+ 点赞 · 奶蛙 IP', en: '300K+ Likes · Naiwa IP' } as BiText,
    },
    {
      value: '6',
      label: { zh: '全链路真实评测 Badcase', en: 'Real Video Eval Badcases' } as BiText,
      sub: { zh: '含 Prompt Diff 与 10 维打分', en: 'With Prompt Diff & 10-Dim Scores' } as BiText,
    },
    {
      value: '3',
      label: { zh: '自研 AI 工程与创作系统', en: 'Shipped AI Tooling Systems' } as BiText,
      sub: { zh: 'ark-cli / Toona / Watch to Action', en: 'ark-cli / Toona / Watch to Action' } as BiText,
    },
    {
      value: '15+',
      label: { zh: '沉淀可复用 Agent Skills', en: 'Reusable Agent Skills' } as BiText,
      sub: { zh: '跨 Antigravity / Codex 共享', en: 'Shared Across Antigravity & Codex' } as BiText,
    },
  ],
  resumeSummary: {
    zh: '把内容需求拆解成 AI 工作流 → 做出稳定成片 → 建立量化质量评测与负面案例库 → 沉淀成可复用的产品工具与 SOP。',
    en: 'Decompose content briefs into AI workflows → ship consistent videos → run quantitative quality evals & badcase attribution → codify into reusable tools & SOPs.',
  } as BiText,
  resumeBullets: [
    {
      area: { zh: '爆款内容闭环与网感验证', en: 'Viral AIGC Production & Growth' } as BiText,
      points: [
        {
          zh: '独立打造「奶蛙」IP 短视频系列，代表作《奶蛙的祝福》在 10 粉新号、零投流下获 350 万+ 播放、30 万+ 点赞；结合局部色板取样 HSV 校色、Real-ESRGAN 3x 超分与 RIFE 30fps 补帧提升成片商业质感。',
          en: 'Built original "Naiwa" AIGC short-video IP; flagship clip achieved 3.5M+ views & 300K+ likes organically on a 10-follower account. Combined HSV color calibration, Real-ESRGAN 3x upscaling, and RIFE 30fps interpolation.',
        },
        {
          zh: '跳出传统文生视频漂移瓶颈，用 Remotion + React 19 纯代码渲染 54.5s 像素风 MV《如果你是假的》（14 镜头 / 1636 帧），并完成 6 角色电影感短剧《bin剧情》15 张关键帧与空间站位锁定。',
          en: 'Bypassed temporal drift by shipping a 54.5s pure-code pixel MV in Remotion + React 19 (14 shots, 1636 frames) and locked 15 cinematic keyframes + spatial continuity for 6-character comedy drama "Bin Drama".',
        },
      ],
    },
    {
      area: { zh: 'AI 视频质量评测与负面案例归因', en: 'AI Video Evaluation & Badcase Attribution' } as BiText,
      points: [
        {
          zh: '建立 10 维度 1–5 分视频质量评测体系，针对角色漂移/双胞胎、输出侧版权拦截、参考视频串味、绿幕 yuv420 溢色及 API 静默吞参数建立可复现排查协议与 Prompt Diff 知识库。',
          en: 'Designed a 10-dimension 1–5 video eval rubric and reproducible diagnostics covering character drift/twinning, output copyright filters, reference bleed, green-screen chroma spill, and silent API parameter drops.',
        },
        {
          zh: '从多图融合实战中验证「四视图直喂视频模型易出双胞胎」，提炼「独立大头照锁脸 + 全身照锁服装」规范并固化为可复用 Skill（character-turnaround-sheet）。',
          en: 'Proved 4-view turnarounds cause face drift & twinning in video models; standardized Headshot + Full-Body anchor split and packaged it into reusable Skill "character-turnaround-sheet".',
        },
      ],
    },
    {
      area: { zh: 'AI-First 工程工具与工作流建设', en: 'AI-First Tooling & Agent Workflows' } as BiText,
      points: [
        {
          zh: 'ark-cli（已开源）：零第三方依赖 Node.js CLI + 本地单页控制台 + 无限画布，手写火山签名 v4，集成 Seedance/Seedream、ffprobe 前置预检、白模/绿幕预设、防重复扣费机制与 34 项离线自检。',
          en: 'ark-cli (Open Source): Zero-dependency Node.js CLI + local Web Studio + Infinite Canvas for Seedance/Seedream with hand-rolled Volcengine SigV4, ffprobe preflight checks, anti-double-charge guard, and 34 offline assertions.',
        },
        {
          zh: 'Toona App（已开源）：Kotlin/Compose + Chaquopy 内嵌 Python 3.12 的本地 Android 多平台（抖音/小红书/B站/YouTube/Instagram）素材下载器，服务国内外内容拆解与海外研究 SOP。',
          en: 'Toona App (Open Source): On-device Android downloader (Kotlin/Compose + embedded Python 3.12 via Chaquopy) supporting Douyin, Xiaohongshu, Bilibili, YouTube & Instagram for global content research.',
        },
        {
          zh: 'Watch to Action + Obsidian Context OS：本地 Python 视频转写/抽帧/防幻觉核验流水线 + 15+ 全局 Skill 仓库，构建跨 Antigravity / Codex 共享的个人知识中枢。',
          en: 'Watch to Action + Obsidian Context OS: Local Whisper + keyframe anti-hallucination pipeline writing structured Obsidian notes, backed by 15+ shared Skills across Antigravity and Codex.',
        },
      ],
    },
  ],
}
