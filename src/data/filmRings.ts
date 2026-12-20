import type { PortfolioProject, ProjectGalleryItem } from '../types'

const asset = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/rings-${name}.webp`,
  caption: { zh, en },
})

export const FILM_RINGS: PortfolioProject = {
  id: 'rings',
  title: { zh: '《环》同心圆视觉匹配短片', en: 'Rings — A Concentric Match-Cut Film' },
  subtitle: {
    zh: '30 张实拍质感静帧 · 以正中同心圆环串联东方古建、器物、自然与宇宙',
    en: '30 photorealistic stills · One concentric circle linking Eastern architecture, artifacts, nature and the cosmos',
  },
  category: 'aigc',
  categoryLabel: { zh: 'AIGC 视觉艺术短片', en: 'AIGC Visual Art Film' },
  period: '2026.12',
  role: {
    zh: '独立创作 · 创意、同心圆骨架规则、AI 生图与筛选、卡点剪辑、配乐及封面包装',
    en: 'Solo Creator · Concept, Concentric Rules, AI Images, Curation, Beat-Sync Editing, Music & Cover Design',
  },
  cover: './media/posters/rings-cover-en.webp',
  coverAspect: '3:4',
  coverFit: 'cover',
  previewOnHover: true,
  badge: { zh: '视觉实验 · 12s', en: 'Visual Study · 12s' },
  tags: ['Nano Banana 3', 'GPT Image', 'Lyria', 'Python / FFmpeg', 'Match Cut', '东方美学'],
  metrics: [
    { value: '30 镜', label: { zh: '实拍质感同心圆静帧', en: 'Photorealistic Concentric Stills' } },
    { value: '5 版', label: { zh: '配乐试配与节奏精修', en: 'Music & Cut Iterations' } },
    { value: '1080p / 60', label: { zh: '11.8s 帧精确成片', en: '11.8s Frame-Accurate Master' } },
  ],
  background: {
    zh: '从人眼虹膜、江南月亮门与殿堂藻井，到涡扇发动机、海洋大蓝洞与日环食，为什么跨越千年的器物、自然与宇宙会反复出现同心圆？《环》延续《脉络》的形态匹配实验，以画面正中 (0.50, 0.50) 的双层同心圆骨架串联中国传统古建、东方器物、自然生物、工业机械与天文奇观。全片坚持真实纪实摄影质感，严格淘汰带 CG 假感的候选图，结合 Lyria 115 BPM 极简人声断奏配乐完成五版节奏精修，最终以 11.8 秒、30 镜、60fps 帧精确硬切呈现“万物归环”的视觉律动。',
    en: 'From a human iris, Jiangnan moon gate and temple caisson ceiling to a turbofan intake, ocean blue hole and annular eclipse, concentric circles recur across craft, nature and the cosmos. Continuing the shape-match methodology of Veins, Rings locks every frame to a centered (0.50, 0.50) dual-ring skeleton spanning Eastern architecture, artifacts, biology, machinery and astronomy. Every image enforces documentary-photography realism—rejecting overly clean CG-looking drafts—and five music-sync iterations pair the 30 stills with a crisp 115 BPM Lyria vocal-chop score into a 11.8-second, 60 fps frame-accurate cut.',
  },
  productionProcess: [
    {
      title: { zh: '确立同心圆骨架与机位硬约束', en: 'Lock the Concentric Composition Skeleton' },
      detail: {
        zh: '拆解 37 镜圆弧剪辑参考的五段渐进加速结构，建立归一化构图骨架：视觉中心锁死 (0.50, 0.50)，核心内环直径占画高 28%–46%，主结构外环占画高 86%–100%，严格采用正视、正仰拍或正俯拍，杜绝透视倾斜。',
        en: 'Deconstructed a five-stage accelerating montage structure and defined a normalized skeleton: visual center at (0.50, 0.50), inner core diameter 28%–46% of frame height, outer ring 86%–100%, with strict orthographic front, upward or top-down camera angles.',
      },
      tools: ['构图骨架卡 / Composition Spec', '参考拆解 / Rhythm Study'],
    },
    {
      title: { zh: '两批定向生图与去 CG 化质检', en: 'Two-Batch Generation & Anti-CG Curation' },
      detail: {
        zh: '使用 Nano Banana 3 与 GPT Image 分两批完成 30 张正式素材，以《人眼虹膜》为满画高实拍微瑕疵标杆。严控自然光影、风化磨损与材质肌理，直接淘汰水波过于工整呈 CG 感的《水面涟漪初版》，重做《青石水缸涟漪》替换入选。',
        en: 'Generated 30 final assets across two batches with Nano Banana 3 and GPT Image, using the human iris as the benchmark for full-height framing and photographic micro-imperfections. Rejected an overly synthetic initial water-ripple draft and rebuilt it as a weathered stone basin with natural raindrops.',
      },
      tools: ['Nano Banana 3', 'GPT Image', '素材清单 / Asset Manifest'],
    },
    {
      title: { zh: '从冲击排序到多曲配乐试配', en: 'Impact Sequencing & Multi-Track Auditions' },
      detail: {
        zh: '先通过两版切换预览与《冲击排序 v01》验证 30 镜的冷暖、明暗与尺度对切，再在 Lyria 中针对预告片大鼓过重的问题迭代提示词，最终从《Lumina Pulse》《Titan’s Pulse》与《Pointillist》三首配乐中选定极简干爽人声断奏《Pointillist》。',
        en: 'Validated color, luminance and scale contrasts through two cut previews and an impact sequence, then iterated Lyria prompts to strip away heavy trailer drums. Auditioned Lumina Pulse, Titan’s Pulse and Pointillist before selecting Pointillist for its dry, articulate staccato vocal chops.',
      },
      tools: ['Google AI Flow · Lyria', 'Python / FFmpeg'],
    },
    {
      title: { zh: '五版卡点精修与混音验收', en: 'Five Sync Iterations & Frame Verification' },
      detail: {
        zh: '围绕《Pointillist》的真实重音切点，从 v03（19.60s）收紧至 v04（12.60s）再定稿 v05（11.80s / 708 帧）：开篇生宣落墨与人眼虹膜立住母题，中后段踩拍加速至 13–18 帧/镜，最终留 80 帧悬停日环食。全片通过完整解码、29 个切点前后帧与 -1.0 dBFS 限幅校验。',
        en: 'Tightened the edit against Pointillist’s real vocal accents from v03 (19.60s) to v04 (12.60s) and final v05 (11.80s / 708 frames): opening with ink wash and iris, accelerating to 13–18 frames per cut, and landing on an 80-frame annular eclipse hold. Verified full decode, all 29 cut pairs and -1.0 dBFS limiting.',
      },
      tools: ['FFmpeg', 'ffprobe', 'Cut-Sheet Verification'],
    },
    {
      title: { zh: '瞳孔 × 藻井 × 日环食系列封面', en: 'Iris × Caisson × Eclipse Key Art' },
      detail: {
        zh: '围绕“万物归环”提炼三重嵌套意象——微距人眼瞳孔包裹古建藻井，圆心嵌以日环食金环，配拉丝香槟金建筑细线体片名，同步产出中文 3:4 及英文 3:4 / 16:9 / 9:16 封面包装。',
        en: 'Distilled the theme into a triple-nested cover—an extreme macro iris framing an Eastern caisson ceiling around a glowing annular eclipse—paired with brushed champagne-gold typography across Chinese 3:4 and English 3:4, 16:9 and 9:16 release posters.',
      },
      tools: ['封面设计 / Cover Design', '中英文多画幅包装 / Multi-Aspect Art'],
    },
  ],
  achievements: [
    {
      title: { zh: '满画高同心圆的零漂移对齐', en: 'Zero-Drift Concentric Alignment' },
      detail: {
        zh: '用归一化圆心坐标与内外环比例约束 30 张跨领域静帧，配合切点前后帧校验图，确保 60fps 快切下圆心始终稳稳吸住视线。',
        en: 'Normalized center coordinates and inner/outer ring ratios across 30 disparate subjects, verified via cut-pair sheets so the eye stays locked at 60 fps.',
      },
    },
    {
      title: { zh: '纪实微瑕疵守住真实质感', en: 'Documentary Realism over Synthetic Polish' },
      detail: {
        zh: '建立“宁要真实磨损不要工整 CG”的选片红线，从生宣纤维、铜环锈迹到黑胶浮尘，让高速切换中的每一帧都经得起暂停细看。',
        en: 'Enforced a strict anti-CG bar—favoring paper fibers, patina, dust and natural reflections—so every frame holds up even when paused.',
      },
    },
    {
      title: { zh: '用干爽人声颗粒驱动渐进加速', en: 'Vocal-Chop Transients Drive the Pace' },
      detail: {
        zh: '主动舍弃厚重史诗鼓点，改用 115 BPM 极简人声断奏引导 29 次硬切，把总长从 19.6 秒压缩到 11.8 秒的高密度成片。',
        en: 'Replaced heavy epic percussion with dry 115 BPM staccato vocal chops to guide 29 hard cuts, compressing the piece from 19.6s into a taut 11.8s cut.',
      },
    },
  ],
  video: {
    src: './media/videos/rings-web-v2.mp4',
    previewSrc: './media/videos/rings-preview-v2.mp4',
    hlsSrc: './media/streams/rings-v2/master.m3u8',
    poster: './media/posters/rings.webp',
    aspect: '16:9',
    duration: '00:12',
    caption: { zh: '《环》完整成片 · 中文水印终版', en: 'Rings — Complete Film · Watermarked Final' },
  },
  showcase: [
    {
      eyebrow: { zh: '01 / 开篇定调', en: '01 / Opening Hook' },
      title: { zh: '从一滴落墨到机械镜头，四镜立住同心圆', en: 'From Ink Wash to Camera Lens: Four Cuts Set the Motif' },
      description: {
        zh: '以生宣落墨晕染留白起笔，紧接极致微距人眼虹膜建立满画高冲击，再切入江南月亮门与机械相机镜头，在 2 秒内完成“东方意境 → 生物微观 → 古建空间 → 工业光学”的圆环认知锚定。',
        en: 'Opening on absorbent Xuan-paper ink wash, cutting into an extreme macro human iris, then a Jiangnan moon gate and mechanical camera lens—anchoring the concentric motif across ink, biology, architecture and optics in two seconds.',
      },
      layout: 'grid',
      images: [
        asset('ink', '01 · 生宣落墨晕染（0.00–0.78s，留白起笔）', '01 · Xuan-Paper Ink Wash (0.00–0.78s, Opening)'),
        asset('iris', '02 · 人眼虹膜（0.78–1.30s，视觉冲击标杆）', '02 · Human Iris (0.78–1.30s, Visual Benchmark)'),
        asset('moongate', '03 · 江南月亮门（1.30–1.83s，古建正圆空间）', '03 · Jiangnan Moon Gate (1.30–1.83s, Architecture)'),
        asset('lens', '04 · 机械相机镜头（1.83–2.08s，光学机械对切）', '04 · Mechanical Lens (1.83–2.08s, Optical Contrast)'),
      ],
    },
    {
      eyebrow: { zh: '02 / 东方古建与器物', en: '02 / Eastern Architecture & Craft' },
      title: { zh: '把天圆地方的器物与建筑肌理纳入同一圆心', en: 'Eastern Artifacts & Architecture Locked to One Center' },
      description: {
        zh: '精选汝窑开片瓷碗、朱漆兽首铜环、福建土楼天井与红金殿堂藻井等东方母题，让冰裂纹天青釉、龟裂朱漆、夯土聚落与对称木构在同一构图骨架下交替浮现。',
        en: 'Ru-ware celadon crackle glaze, vermilion palace door knockers, Fujian Tulou courtyards and gilded caisson ceilings alternate within the exact same concentric frame.',
      },
      layout: 'grid',
      images: [
        asset('celadon', '汝窑开片瓷碗 · 冰裂纹天青釉与碗心茶汤', 'Ru-Ware Celadon Bowl · Crackle Glaze & Tea'),
        asset('knocker', '朱漆古门铜环 · 龟裂朱漆与青铜兽首', 'Vermilion Door Knocker · Patinated Bronze Ring'),
        asset('tulou', '福建土楼天井 · 宏大环形聚落空间', 'Fujian Tulou Courtyard · Concentric Dwelling'),
        asset('zaojing', '殿堂藻井 · 红金高密度对称木构', 'Temple Caisson Ceiling · Intricate Gilded Symmetry'),
      ],
    },
    {
      eyebrow: { zh: '03 / 去 CG 化质检对照', en: '03 / Anti-CG Quality Control' },
      title: { zh: '淘汰工整 CG 水波，重做真实雨天石缸涟漪', en: 'Rejecting Synthetic Ripples for Natural Rainwater' },
      description: {
        zh: '为保证 30 张素材统一落在真实纪实摄影语境，初版《水面涟漪》因同心波纹过于工整像 CG 渲染被直接归档淘汰，改为实拍感更强的《青石水缸涟漪》，保留苔藓石沿与雨天倒影的自然微瑕疵。',
        en: 'To keep all 30 stills anchored in documentary photography, the overly uniform initial water-ripple draft was archived and replaced by a weathered stone basin with natural rain ripples and sky reflections.',
      },
      bullets: [
        { zh: '构图骨架：圆心严格对齐 (0.50, 0.50)，内环占画高 28%–46%，外环占画高 86%–100%。', en: 'Skeleton spec: center locked at (0.50, 0.50), inner ring 28%–46% height, outer ring 86%–100%.' },
        { zh: '质感红线：优先真实风化、浮尘、湿润反光与自然不规则边缘，拒绝塑料平滑感。', en: 'Texture bar: prioritize weathering, dust, specular moisture and organic edges over CG smoothness.' },
      ],
      layout: 'grid',
      images: [
        asset('ripple-rejected', '淘汰候选 · 水面涟漪初版（波纹过于工整，呈 CG 假感）', 'Rejected Draft · Initial Water Ripple (Too Synthetic)'),
        asset('ripple-final', '正式入选 · 青石水缸涟漪（真实石沿、雨滴与自然倒影）', 'Selected Final · Stone Basin Ripple (Natural Imperfections)'),
      ],
    },
    {
      eyebrow: { zh: '04 / 跨尺度与冷暖高潮', en: '04 / Scale Shifts & Climax' },
      title: { zh: '冷蓝深海、炽烈火星与日环食的悬停落版', en: 'From Ocean Blue Hole & Sparks to an Eclipse Resolve' },
      description: {
        zh: '中后段加快跨领域跳跃：海洋大蓝洞与暗夜铁丝绒火星形成冷暖撞色，深海透明水母衔接工业涡扇与祈年殿，最终在 10.47 秒骤停落入 80 帧的静谧日环食。',
        en: 'The second half accelerates across scales—contrasting the ocean blue hole against blazing steel-wool sparks and translucent jellyfish before resolving onto an 80-frame annular eclipse at 10.47s.',
      },
      layout: 'grid',
      images: [
        asset('bluehole', '海洋大蓝洞 · 宏观地理尺度的地球之瞳', 'Ocean Blue Hole · Earth’s Macro Eye'),
        asset('sparks', '暗夜铁丝绒火星 · 高潮段炽烈动态火环', 'Steel-Wool Sparks · High-Energy Climax Ring'),
        asset('jellyfish', '深海透明水母 · 幽蓝冷调半透明生物结构', 'Deep-Sea Jellyfish · Translucent Bioluminescence'),
        asset('eclipse', '日环食 · 10.47–11.80s 静谧悬停落版', 'Annular Eclipse · 10.47–11.80s Final Hold'),
      ],
    },
    {
      eyebrow: { zh: '05 / 剪辑与配乐精修', en: '05 / Edit & Audio Verification' },
      title: { zh: '30 镜完整序列与 29 个切点帧级验收', en: '30-Shot Timeline & 29 Cut-Pair Verification' },
      description: {
        zh: '脚本自动输出 30 镜完整排序总览与 29 个切点前后帧对照图，配合五版配乐试配逐步压缩节奏冗余，确保每一个重音切换既踩准《Pointillist》的人声颗粒，也无黑帧与错位。',
        en: 'Automated contact sheets and 29 cut-pair inspections accompanied five music-sync passes, tightening pacing onto Pointillist’s vocal accents while guaranteeing zero dropped or black frames.',
      },
      bullets: [
        { zh: 'v01–v02：试配《Lumina Pulse》（17.0s）与《Titan’s Pulse》（16.0s），发现预告片大鼓过重。', en: 'v01–v02: auditioned Lumina Pulse (17.0s) and Titan’s Pulse (16.0s); found heavy drums too dense.' },
        { zh: 'v03–v04：切换 Lyria 极简人声断奏《Pointillist》，从 19.60s 锁重音版收紧至 12.60s 紧凑版。', en: 'v03–v04: switched to dry Lyria vocal-chop track Pointillist, tightening from 19.60s to 12.60s.' },
        { zh: 'v05 定稿（11.80s / 708 帧）：60fps 帧精确导出，音频 48 kHz AAC、峰值 -1.2 dBFS、尾部 0.22s 平滑淡出。', en: 'v05 Final (11.80s / 708 frames): 60 fps master with 48 kHz AAC audio, -1.2 dBFS peak and 0.22s fade-out.' },
      ],
      layout: 'grid',
      images: [
        asset('contact-v05', 'v05 精修版 · 30 镜完整排序与起止时间总览', 'v05 Final · 30-Shot Sequence Contact Sheet'),
        asset('cut-v05', 'v05 验收 · 29 个切点前后帧视觉对齐对照', 'v05 Verification · 29 Cut-Pair Alignment Sheet'),
      ],
    },
    {
      eyebrow: { zh: '06 / 发布包装', en: '06 / Release Artwork' },
      title: { zh: '瞳孔、藻井与日环食，三重嵌套成一张海报', en: 'Iris, Caisson & Eclipse Nested into One Poster' },
      description: {
        zh: '作品集采用定稿英文版 3:4 竖版电影海报（RINGS · EVERYTHING RETURNS TO THE CIRCLE）：极致微距瞳孔包裹殿堂藻井与日环食金环，下方以拉丝香槟金建筑细线体落款片名，与 16:9 横屏正片形成呼应。',
        en: 'This portfolio features the finalized English 3:4 theatrical poster (RINGS · EVERYTHING RETURNS TO THE CIRCLE)—layering a macro iris, temple caisson ceiling and solar eclipse above brushed champagne-gold typography—paired with the 16:9 widescreen film.',
      },
      layout: 'portrait-split',
      images: [{ src: './media/posters/rings-cover-en.webp', caption: { zh: '《环》英文版 3:4 电影海报 · 1152 × 1536', en: 'Rings · English 3:4 Poster · 1152 × 1536' } }],
    },
  ],
  credits: [
    { label: { zh: '创作与制作', en: 'Created & Produced by' }, value: { zh: '被叫醒的装睡人 / 孟赛', en: 'Sai Meng / 被叫醒的装睡人' } },
    { label: { zh: '图像生成', en: 'Image Generation' }, value: { zh: 'Google AI Flow · Nano Banana 3；GPT Image（两批 30 镜实拍质感素材）', en: 'Google AI Flow · Nano Banana 3 & GPT Image (30 photorealistic stills)' } },
    { label: { zh: '配乐与制作辅助', en: 'Music & Production Assistance' }, value: { zh: 'Lyria《Pointillist》（115 BPM 人声断奏）；Python、Pillow、FFmpeg', en: 'Pointillist, made with Lyria (115 BPM vocal chops); Python, Pillow & FFmpeg' } },
    { label: { zh: '交付与网页预览', en: 'Master & Web Preview' }, value: { zh: '成片：1920 × 1080 / 60fps / H.264，11.80s；网页：480p/720p 自适应 HLS，悬停为 360p 静音预览', en: 'Master: 1920 × 1080 / 60 fps / H.264, 11.80s; web: adaptive 480p/720p HLS with a silent 360p hover preview' } },
  ],
  gallery: [],
}
