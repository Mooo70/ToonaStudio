import type { ReelItem } from '../types'

export const REELS: ReelItem[] = [
  {
    id: 'naiwa-blessing',
    title: { zh: '《奶蛙的祝福》', en: 'Naiwa Birthday Blessing' },
    badge: { zh: '350W+ 现象级爆款', en: '3.5M+ Viral Hit' },
    status: 'viral',
    aspect: '9:16',
    duration: '12s',
    metrics: [
      { label: { zh: '自然播放', en: 'Organic Views' }, value: '350W+' },
      { label: { zh: '互动点赞', en: 'Likes' }, value: '30W+' },
      { label: { zh: '起号粉丝', en: 'Starting Followers' }, value: { zh: '10 (零投流)', en: '10 (Organic)' } },
    ],
    stack: ['Seedance 2.0/2.5', 'Kling', 'HSV Grade', 'Real-ESRGAN 3x', 'RIFE 30fps'],
    videoSrc: './media/videos/naiwa-blessing.mp4',
    posterSrc: './media/posters/naiwa-blessing.webp',
    problem: {
      zh: '10 粉新号如何在零投流情况下验证原创 IP「奶蛙」的破圈潜力，并解决多色角色跨帧色偏与画质偏软问题？',
      en: 'How to validate original IP "Naiwa" organically on a 10-follower account while solving multi-color character drift and soft native video quality?',
    },
    workflow: {
      zh: '拆解高完播固定机位萌宠生日结构 → 将 5 只猫替换为绿/蓝/黄/紫/红 5 色奶蛙依次端蛋糕走出 → 用脚本 HSV 精准校准偏橙黄奶蛙 → 串接 Real-ESRGAN 3x 超分 + RIFE 补帧至 30fps。',
      en: 'Deconstructed a high-retention fixed-camera pet birthday hook → swapped 5 cats for 5 colored Naiwa characters carrying cakes → calibrated yellow skin drift via HSV scripts → ran Real-ESRGAN 3x upscale + RIFE 30fps.',
    },
    outcome: {
      zh: '10 粉零投流自然跑出 350 万+ 播放、30 万+ 点赞，打通「爆款结构拆解 → IP 角色替换 → 后期工程提质」完整变现与内容闭环。',
      en: 'Generated 3.5M+ organic views and 300K+ likes with zero ad spend, proving a repeatable viral structure + IP swap + post-production polish loop.',
    },
    nextStep: {
      zh: '沉淀为奶蛙 IP 系列模板，已衍生《蛙变》与《扰民的奶蛙》持续放大账号辨识度。',
      en: 'Templatized into the ongoing Naiwa IP series ("Wabian", "Noisy Naiwa").',
    },
    externalUrl: 'https://www.douyin.com/video/7705039725698482319',
    externalLabel: { zh: '抖音原视频链接', en: 'View on Douyin' },
  },
  {
    id: 'pixel-mv',
    title: { zh: '《如果你是假的》纯代码像素 MV', en: 'If You Were Fake — Pure-Code Pixel MV' },
    badge: { zh: 'Remotion 14 镜头全片', en: 'Remotion · 14 Shots Full MV' },
    status: 'shipped',
    aspect: '16:9',
    duration: '54.5s',
    metrics: [
      { label: { zh: '渲染帧数', en: 'Rendered Frames' }, value: '1,636f' },
      { label: { zh: '镜头数量', en: 'Shots' }, value: '14 Shots' },
      { label: { zh: '漂移误差', en: 'Style Drift' }, value: { zh: '0% (纯代码)', en: '0% (Pure Code)' } },
    ],
    stack: ['Remotion 4.0', 'React 19', 'TypeScript', 'Canvas/SVG', 'FFmpeg'],
    videoSrc: './media/videos/pixel-mv.mp4',
    posterSrc: './media/posters/pixel-mv.webp',
    problem: {
      zh: '传统文生视频在做长时长、强音乐卡点、统一像素美学的 MV 时，几乎必然出现跨帧闪烁和风格崩坏。',
      en: 'Diffusion video models inevitably suffer frame-to-frame flicker and beat-sync drift on stylized, rhythm-locked music videos.',
    },
    workflow: {
      zh: '跳出抽卡思路，用 AI Coding 驱动 Remotion 4.0 + React 19 参数化渲染：先用 L01–L03 10 秒样片锁定像素规范与色盘，再批量铺完 L04–L14 共 14 个镜头并严格卡点合成 1080p 成片。',
      en: 'Pivoted to code-driven video with Remotion 4.0 + React 19: locked pixel grammar on a 10s L01–L03 style test first, then built all 14 beat-synced shots deterministically into 1080p H.264.',
    },
    outcome: {
      zh: '输出 54.53s / 1920×1080 / 1636 帧完整像素风 MV，证明“代码驱动视频（Programmatic Video）”在强一致性与精准卡点场景下的独特工程优势。',
      en: 'Delivered a complete 54.53s 1080p pixel MV with zero temporal flicker, demonstrating programmatic video as a high-control alternative to pure diffusion.',
    },
    nextStep: {
      zh: '把像素风视觉组件和音乐节拍映射方法抽象为可复用模板。',
      en: 'Abstract reusable beat-reactive React visual components for future music/product reels.',
    },
  },
  {
    id: 'wabian',
    title: { zh: '《蛙变》气球爆开实拍转场', en: 'Wabian — Balloon Burst Live-Action Reveal' },
    badge: { zh: 'v9 版权风控突破', en: 'v9 Copyright Bypass' },
    status: 'shipped',
    aspect: '9:16',
    duration: '8s',
    metrics: [
      { label: { zh: 'Prompt 迭代', en: 'Iterations' }, value: 'v1 → v9' },
      { label: { zh: '实测色板', en: 'Hex Swatches' }, value: { zh: '12 色值', en: '12 Swatches' } },
      { label: { zh: '精剪帧率', en: 'Delivery' }, value: '24 / 60fps' },
    ],
    stack: ['Seedance 2.5', 'Two-Stage Rewrite', 'Color Sampling', 'FFmpeg'],
    videoSrc: './media/videos/wabian.mp4',
    posterSrc: './media/posters/wabian.webp',
    problem: {
      zh: '想拍 8 秒真人实拍质感“黄气球爆开奶蛙登场”一镜到底，但连续撞上输出侧版权拦截和手脚发绿问题。',
      en: 'Wanted a photorealistic 8s one-take balloon-burst reveal, but repeatedly hit output-side copyright blocks and green-tinted limbs.',
    },
    workflow: {
      zh: '通过 3 步单变量二分定位锁定撞库诱因 → 改用 A 段 5s（无参考图 + 独特性焦黑烧痕/黑胶布锚点）+ B 段 3s（仅正面单图）两段式生成，并配 12 色实测色板与 FFmpeg 压绿救色。',
      en: 'Isolated the trigger via 3-step binary search → split into Stage A (5s, no ref + unique scorch/tape anchors) and Stage B (3s, front ref only) backed by 12 measured hex swatches.',
    },
    outcome: {
      zh: '稳定产出实拍电影质感精剪成片，并沉淀出可跨项目复用的「输出侧风控排障协议」与「奶蛙标准色板」。',
      en: 'Shipped photorealistic final cut and established reusable output-filter debugging & color-sheet SOPs.',
    },
    nextStep: {
      zh: '将两段式防撞库与节拍上限规则集成到提示词优化工作流。',
      en: 'Embed beat-budget caps and uniqueness anchor prompts into the prompt-optimizer workflow.',
    },
  },
  {
    id: 'raomin-naiwa',
    title: { zh: '《扰民的奶蛙》13s 实景换角复刻', en: 'Noisy Naiwa — 13s Live-Action Swap' },
    badge: { zh: 'v01→v10 解耦迭代', en: 'v01→v10 Decoupled' },
    status: 'shipped',
    aspect: '9:16',
    duration: '13s',
    metrics: [
      { label: { zh: 'Prompt 版本', en: 'Prompt Versions' }, value: { zh: '10 版迭代', en: '10 Versions' } },
      { label: { zh: '参考资产', en: 'Ref Assets' }, value: { zh: '6 图 + 1 视 + 1 音', en: '6 Img + 1 Vid + 1 Aud' } },
      { label: { zh: '对白口型', en: 'Lip-Sync' }, value: { zh: '中配替换英配', en: 'CN Dub Swap' } },
    ],
    stack: ['Seedance 2.5', 'Multi-Ref Binding', 'Pose Override', 'CN Dubbing'],
    videoSrc: './media/videos/raomin-naiwa.mp4',
    posterSrc: './media/posters/raomin-naiwa.webp',
    problem: {
      zh: '将海外爆款 13 秒“凌晨三点院子怪猫”完整本土化为豆姐 + 三色奶蛙中文版，需同时控制 8 路参考资产且不串入原片猫姿、英文字幕与男声。',
      en: 'Localize a viral 13s "3 AM weird cats" clip into Chinese with human actor + 3 Naiwa frogs across 8 reference assets without leaking cat posture, English captions, or male voice.',
    },
    workflow: {
      zh: '先造修正版院子起始帧锁定直立站位 → 经历 v01 到 v10 十轮精修：建立 `<视频1>` 白名单/黑名单、将 `<图片1>` 脸部与 `<图片2>` 服装职责剥离、去除高风险面部敏感词实现稳定过审。',
      en: 'Built corrected upright yard anchor frame → refined across v01–v10: strict `<Video1>` allowlist/denylist, split `<Image1>` face vs. `<Image2>` outfit, and stripped moderation-sensitive terms.',
    },
    outcome: {
      zh: '产出完整 13s 实拍夜拍质感换角成片，沉淀出一套成熟的「多资产参考边界声明」结构化提示词范式。',
      en: 'Delivered a cohesive 13s night-handheld swap cut and a battle-tested multi-asset boundary prompt template.',
    },
    nextStep: {
      zh: '继续优化结尾直立奔跑动作的稳定性并测试不同本土化脚本 Hook。',
      en: 'Refine closing upright-run cadence and A/B test localized opening hooks.',
    },
  },
  {
    id: 'bin-drama',
    title: { zh: '《bin剧情》6 角色电影感 AI 短剧', en: 'Bin Drama — 6-Character Cinematic Short' },
    badge: { zh: '前期 15 关键帧全锁定', en: '15 Keyframes Locked' },
    status: 'locked',
    aspect: '16:9',
    duration: '15 Shots',
    metrics: [
      { label: { zh: '锁定关键帧', en: 'Keyframes' }, value: { zh: '15 张', en: '15 Frames' } },
      { label: { zh: '角色锚定', en: 'Characters' }, value: { zh: '6 角色双图', en: '6 Dual-Anchor' } },
      { label: { zh: '衍生 Skill', en: 'Codified Skill' }, value: { zh: '1 个全局技能', en: '1 Global Skill' } },
    ],
    stack: ['Seedream 5.5', 'Seedance 2.0', 'Head+Body Anchor', 'Spatial Blocking'],
    posterSrc: './media/images/bin-kf-01b.webp',
    galleryImages: [
      { src: './media/images/bin-kf-01b.webp', caption: { zh: '01b · 电梯门开亮相（格温挽彬哥走出）', en: '01b · Elevator Reveal' } },
      { src: './media/images/bin-kf-03.webp', caption: { zh: '03 · 墙角仰拍发现门口四人（锁定空间站位）', en: '03 · Low-Angle Corridor Blocking' } },
      { src: './media/images/bin-kf-04.webp', caption: { zh: '04 · 卡蜜尔背靠左墙近景提问', en: '04 · Camille Close-Up' } },
      { src: './media/images/bin-kf-07.webp', caption: { zh: '07 · 武器大师金属面具特写（防丢面具）', en: '07 · Jax Mask Continuity' } },
      { src: './media/images/bin-kf-09b.webp', caption: { zh: '09b · 写实喜剧踹击瞬间（动作拆两镜）', en: '09b · Action Kick Beat' } },
      { src: './media/images/bin-kf-11.webp', caption: { zh: '11 · 鳄鱼流泪结尾近景', en: '11 · Renekton Teary Finale' } },
    ],
    problem: {
      zh: '6 个角色同框的封闭门廊对话短剧，如何在 AI 生成里同时守住人脸一致性、空间站位（门/墙/把手位置）和喜剧节奏？',
      en: 'How to hold 6-character face identity, tight hallway spatial geography (door/wall/handle), and comedic timing across a full AI short film?',
    },
    workflow: {
      zh: '放弃四视图直喂 → 为全部 6 名角色制作「独立大头照 + 全身照」双锚定图 → 锁定凹入封闭门廊站位规则与 TTS 同音台词本（如“彬哥”）→ 逐镜产出 15 张 16:9 电影感首帧与完整交接文档。',
      en: 'Replaced 4-view sheets with Headshot + Full-Body dual anchors for all 6 characters → locked closed-alcove geography & TTS-safe script → generated 15 16:9 cinematic keyframes + handoff spec.',
    },
    outcome: {
      zh: '全片 15 张电影级首帧、6 角色锚定资产与空间规则 100% 锁定，并沉淀出通用 Skill `character-turnaround-sheet`。',
      en: '100% of 15 keyframes, 6 dual-anchor character kits, and continuity rules locked; distilled into reusable `character-turnaround-sheet` Skill.',
    },
    nextStep: {
      zh: '按首帧驱动工作流逐镜生成动态成片、分角色 AI 配音与终剪上线。',
      en: 'Drive dynamic I2V clips from all 15 locked keyframes, apply 6-voice dubbing, and assemble final cut.',
    },
  },
]
