import type { PortfolioProject, ProjectGalleryItem } from '../types'

const asset = (name: string, zh: string, en: string): ProjectGalleryItem => ({
  src: `./media/images/veins-${name}.webp`,
  caption: { zh, en },
})

// Based on mailuo-production-process.md and the archived prompts, edit and mix records.
export const FILM_VEINS: PortfolioProject = {
  id: 'veins',
  title: { zh: '《脉络》视觉匹配实验短片', en: 'Veins — A Visual Match-Cut Study' },
  subtitle: {
    zh: '35 张静帧、一段闪电 · 让叶脉、河流与日常物件共享同一种结构',
    en: '35 stills and a lightning finale · One branching structure across nature and everyday objects',
  },
  category: 'aigc',
  categoryLabel: { zh: 'AIGC 视觉艺术短片', en: 'AIGC Visual Art Film' },
  period: '2026.12',
  role: {
    zh: '独立创作 · 创意、视觉规则、AI 生图与筛选、剪辑、声音及封面包装',
    en: 'Solo Creator · Concept, Visual Rules, AI Images, Curation, Editing, Sound & Cover Design',
  },
  cover: './media/posters/veins-cover.webp',
  coverAspect: '3:4',
  coverFit: 'cover',
  previewOnHover: true,
  badge: { zh: '视觉实验 · 12s', en: 'Visual Study · 12s' },
  tags: ['Nano Banana 3', 'GPT Image', 'Lyria', 'Codex', 'Python / FFmpeg', 'Match Cut'],
  metrics: [
    { value: '35 + 1', label: { zh: '静态图像 + 动态闪电', en: 'Stills + Lightning Sequence' } },
    { value: '5', label: { zh: '粗剪版本迭代', en: 'Rough-Cut Iterations' } },
    { value: '4K / 60', label: { zh: '约 12 秒成片交付', en: '12-Second Master Export' } },
  ],
  background: {
    zh: '叶脉、树枝、河流和闪电，为什么会让人觉得似曾相识？《脉络》以“万物之间隐藏着相似的脉络”为主题，从叶脉提取主干与分叉的空间关系，再将它转译到自然景观、食物、织物、金属和玻璃中。我独立完成创意、视觉规则、AI 图像生成与筛选、剪辑节奏、配乐试配、音效混音和封面包装，结合 AI 工具与脚本，让观众先看到材质不断变化，再认出贯穿其中的同一种结构。',
    en: 'Why do leaf veins, branches, rivers and lightning feel so familiar? Veins explores the hidden structures shared by seemingly unrelated things. I extracted a leaf’s main route and branch positions, then translated them into landscapes, food, textiles, metal and glass. I led the concept, visual rules, image generation and selection, editing, music trials, sound mixing and cover design, using AI tools and scripts to reveal a persistent pattern through changing materials.',
  },
  productionProcess: [
    {
      title: { zh: '提炼主题与构图骨架', en: 'Define the Theme & Composition' },
      detail: {
        zh: '以叶脉为起点，拆解主干路线、分叉点和画面边缘的进出位置。黑白路径图或叶片参考只负责主要路径；后续提示词进一步描述关键坐标，再通过选片判断实际匹配程度。',
        en: 'Mapped the leaf’s main route, junctions and frame-edge entry points. A monochrome path reference or the leaf supplied only the composition. Later prompts specified key coordinates; selection still relied on judging the actual visual match.',
      },
      tools: ['构图参考 / Composition Reference', 'Codex'],
    },
    {
      title: { zh: '生成图像，平衡结构与材质', en: 'Generate Images with Material Logic' },
      detail: {
        zh: '首批图片在 Google AI Flow 中使用 Nano Banana 3 生成，后续用 GPT Image 补充。约束路径中心线，让粗细、纹理和局部变化服从材料：铝箔靠折痕与反射，橘络贴附果肉，水痕遵循汇流。',
        en: 'Generated the first images with Nano Banana 3 in Google AI Flow, then supplemented the series with GPT Image. Locked the principal routes while letting width and texture follow the material: folded foil reflects light, citrus fibers cling to fruit, and water trails merge naturally.',
      },
      tools: ['Google AI Flow · Nano Banana 3', 'GPT Image'],
    },
    {
      title: { zh: '一秒一图，先验证视觉衔接', en: 'Validate the Match at One Image per Second' },
      detail: {
        zh: '先做 16 秒无声测试，每图停留一秒、直接硬切，结尾回到叶脉。同步输出素材顺序与切点前后对照，检查主干跳动、分叉错位和材质辨识度，再进入快切设计。',
        en: 'Built a silent 16-second test with one-second holds and direct cuts, ending back on the leaf. Sequence lists and cut comparisons helped check trunk drift, branch alignment and material readability before accelerating the edit.',
      },
      tools: ['Python', 'Pillow', 'FFmpeg'],
    },
    {
      title: { zh: '两批扩充候选，按整片关系筛选', en: 'Expand & Curate Two Candidate Batches' },
      detail: {
        zh: '新增 12 张候选选入 7 张，再从 10 张候选中选入 8 张，共 22 选 15。筛选同时看结构、辨识度与质感，也判断新图能否带来冷暖、明暗和尺度差异；候选与入选清单分别留档。',
        en: 'Selected seven of twelve new candidates, then eight of ten: fifteen additions from twenty-two options. Evaluated structure, recognition and texture alongside each image’s contribution to color, brightness and scale. Kept candidates and selection manifests.',
      },
      tools: ['Nano Banana 3 / GPT Image', '素材清单 / Selection Manifests'],
    },
    {
      title: { zh: '五版粗剪，先识别再加速', en: 'Shape the Rhythm through Five Rough Cuts' },
      detail: {
        zh: '从 13.5 秒调整到 9.25 秒、8.2 秒，再随素材扩充到 9.95 秒和 11.95 秒。最终以叶脉、树枝、河流、城市开场，逐步进入每图 0.25 秒的快切，前十秒串联 35 张静帧，最后留 1.95 秒动态闪电。',
        en: 'Iterated from 13.5 to 9.25 and 8.2 seconds, then expanded to 9.95 and 11.95 seconds. Leaf, tree, river and city establish the pattern before quarter-second cuts carry thirty-five stills through ten seconds, followed by 1.95 seconds of moving lightning.',
      },
      tools: ['Codex', 'Python / FFmpeg', '60fps 剪辑预览 / Edit Previews'],
    },
    {
      title: { zh: 'Lyria 配乐与雷声分层试混', en: 'Audition Lyria Music & Layer Thunder' },
      detail: {
        zh: '在 Google AI Flow Music 中用 Lyria 制作《Veins》，比较音乐在十秒处收束与贯穿全片两种方案。随后将雷声放到约 10.6 秒的闪电增强处；v03 试混降低同期音乐约 7dB，并做限幅与淡出，v04 再试听更轻的雷声。',
        en: 'Created Veins with Lyria in Google AI Flow Music, comparing a ten-second music ending with a full-length bed. Placed thunder around the lightning intensification at 10.6 seconds. Test mix v03 reduced concurrent music by about 7 dB with limiting and fades; v04 auditioned lighter thunder.',
      },
      tools: ['Lyria', 'FFmpeg', 'Thunder.ogg · Bidgee'],
    },
    {
      title: { zh: '切点验收与 4K 成片交付', en: 'Check the Cuts & Export the 4K Master' },
      detail: {
        zh: '保存各版时间表、排序总览和验收结果。v05 通过完整解码、35 个切点与末帧检查。最终文件约 11.98 秒，3840 × 2160、60fps、HEVC；网页提供 480p/720p 自适应分段播放与独立轻量预览。',
        en: 'Archived timing sheets, sequence overviews and validation records. The v05 preview passed full decoding, thirty-five cut checks and an ending-frame check. The final master is about 11.98 seconds at 3840 × 2160, 60 fps in HEVC; the website provides adaptive 480p/720p streaming and a separate lightweight preview.',
      },
      tools: ['FFmpeg', 'ffprobe'],
    },
    {
      title: { zh: '将视觉主题延伸为封面', en: 'Carry the Theme into the Cover' },
      detail: {
        zh: '制作中、英文两张竖版封面，把叶脉、枝条、河流与闪电放进同一幅画面。作品集采用竖排“脉络”的中文版，保留完整构图；正片继续以 16:9 横屏展示。',
        en: 'Created Chinese and English portrait covers combining leaf veins, branches, rivers and lightning. This portfolio uses the Chinese artwork with its vertical title and full composition. The film retains its original 16:9 framing.',
      },
      tools: ['封面设计 / Cover Design', '中英文包装 / Bilingual Artwork'],
    },
  ],
  achievements: [
    {
      title: { zh: '让同一结构保留不同材料的身份', en: 'One Structure, Distinct Materials' },
      detail: {
        zh: '分离“路径位置”和“线条粗细”的约束，既控制跨图匹配，也让折痕、纤维、裂缝与水路保留各自的物理逻辑。',
        en: 'Separated route placement from line width, preserving the composition match and the physical logic of folds, fibers, cracks and water trails.',
      },
    },
    {
      title: { zh: '从单图生成走向整片视觉设计', en: 'Curate for the Whole Film' },
      detail: {
        zh: '22 张新增候选中选入 15 张，用色彩、明暗与尺度组织差异；再通过五版粗剪，平衡识别时间、切换密度与结尾停留。',
        en: 'Selected fifteen of twenty-two new candidates for contrasts in color, brightness and scale, then balanced recognition time, cut density and the ending across five rough cuts.',
      },
    },
    {
      title: { zh: '把创作判断留在可复查的流程中', en: 'Make Creative Decisions Traceable' },
      detail: {
        zh: '用脚本生成预览、总览与时间表，保留候选清单和验收记录。技术检查排除漏帧与意外黑场，人工判断聚焦于结构、节奏和声音。',
        en: 'Used scripts for previews, contact sheets and timing sheets, retaining selection and validation records. Technical checks caught missing or unintended black frames, leaving creative review focused on structure, rhythm and sound.',
      },
    },
  ],
  video: {
    src: './media/videos/veins-web-v2.mp4',
    previewSrc: './media/videos/veins-preview-v1.mp4',
    hlsSrc: './media/streams/veins-v1/master.m3u8',
    poster: './media/posters/veins.webp',
    aspect: '16:9', duration: '00:12',
    caption: { zh: '《脉络》完整成片 · 网页轻量预览', en: 'Veins — Complete Film · Web Preview' },
  },
  showcase: [
    {
      eyebrow: { zh: '01 / 构图骨架', en: '01 / Composition Backbone' },
      title: { zh: '先让观众认出脉络，再改变观察尺度', en: 'Establish the Pattern, then Change the Scale' },
      description: {
        zh: '开头四张依次为叶脉、树枝、河流和城市。由微观纹理转向地理与人造网络，主要路径保持呼应，让观众逐渐形成对同一种结构的预期。',
        en: 'The opening moves from leaf veins to branches, rivers and city roads. The shift from microtexture to geography and built networks establishes a recurring route that viewers can follow.',
      },
      layout: 'grid',
      images: [
        asset('leaf', '叶脉 · 0–0.75s，建立识别', 'Leaf · 0–0.75s, Establish the Pattern'),
        asset('tree', '树枝 · 0.75–1.25s，自然形态呼应', 'Tree · 0.75–1.25s, Echo in Nature'),
        asset('river', '河流 · 1.25–1.75s，切换观察尺度', 'River · 1.25–1.75s, Change the Scale'),
        asset('city', '城市 · 1.75–2.25s，转入人造网络', 'City · 1.75–2.25s, A Built Network'),
      ],
    },
    {
      eyebrow: { zh: '02 / 提示词与材质控制', en: '02 / Prompt & Material Control' },
      title: { zh: '迁移路径，让材料自己解释这条线', en: 'Transfer the Route, Let the Material Explain the Line' },
      description: {
        zh: '参考图只负责主要路径和分叉位置。菌丝靠细纤维与接触阴影，铝箔靠折痕两侧的明暗反射，碎屏手机靠玻璃裂缝和局部边框；相似的形态需要由不同的物理关系形成。',
        en: 'The reference supplies routes and junctions. Mycelium needs fibers and contact shadows; foil needs reflections across folded ridges; a broken phone needs glass cracks and a visible frame edge. Each material forms the shared pattern in its own way.',
      },
      bullets: [
        { zh: '构图目标：主干约从底部 38% 宽度处进入，经过约 (44%, 63%) 的分叉点，再延伸至顶部约 59% 宽度处。', en: 'Composition target: enter near 38% of the bottom edge, pass a junction near (44%, 63%), and exit near 59% of the top edge.' },
        { zh: '提示词原则：参考线条的粗细不等于目标物体的沟槽宽度；真实折叠、贴附与反射优先于机械描线。', en: 'Prompt principle: reference stroke width is not literal groove width. Plausible folds, attachment and reflections take priority over exact tracing.' },
      ],
      layout: 'grid', imageColumns: 3,
      images: [
        asset('mycelium', '菌丝 · 腐木表面的细纤维与贴附感', 'Mycelium · Fine Fibers Attached to Wood'),
        asset('foil', '铝箔 · 用真实折痕和反射构成路径', 'Foil · Routes Formed by Folds & Reflections'),
        asset('phone', '碎屏手机 · 裂缝与边框保留物体身份', 'Phone · Cracks & Frame Preserve Recognition'),
      ],
    },
    {
      eyebrow: { zh: '03 / 素材筛选', en: '03 / Candidate Selection' },
      title: { zh: '22 张候选，15 张进入后续剪辑', en: '22 Candidates, 15 Additions to the Edit' },
      description: {
        zh: '第一批 12 选 7，第二批 10 选 8。除了结构匹配与物体辨识度，还要判断它能否为现有序列补充新的颜色、明暗或材料反差。下面是项目保留的两批候选总览。',
        en: 'Selected seven of twelve candidates, then eight of ten. Beyond matching structure and recognizable subjects, each addition needed a new color, brightness or material contrast. These are the two archived candidate sheets.',
      },
      layout: 'grid',
      images: [
        asset('candidates-12', '第一批候选总览 · 12 选 7', 'First Candidate Sheet · 7 of 12 Selected'),
        asset('candidates-10', '第二批候选总览 · 10 选 8', 'Second Candidate Sheet · 8 of 10 Selected'),
      ],
    },
    {
      eyebrow: { zh: '04 / 色彩与尺度', en: '04 / Color & Scale' },
      title: { zh: '让每次切换都带来新的视觉差异', en: 'Give Each Cut a New Visual Contrast' },
      description: {
        zh: '蜻蜓翅膀保留通透微观质感，紫甘蓝带来紫白对比，泳池光纹提供冷色亮部，彩色玻璃将主路径转为人造材料中的分隔线。它们与黑瓷、织物、食物交替，扩大主题的联想范围。',
        en: 'A dragonfly wing adds translucent microtexture; cabbage brings purple-white contrast; pool caustics introduce cool highlights; stained glass turns the route into divisions in a crafted surface. Alternating these with ceramics, fabrics and food expands the associations.',
      },
      layout: 'grid',
      images: [
        asset('wing', '蜻蜓翅膀 · 通透的微观结构', 'Dragonfly Wing · Translucent Microstructure'),
        asset('cabbage', '紫甘蓝 · 紫白对比与天然纹理', 'Cabbage · Purple-White Contrast'),
        asset('pool', '泳池光纹 · 冷色亮部与折射', 'Pool Caustics · Cool Highlights & Refraction'),
        asset('glass', '彩色玻璃 · 人造材料中的结构呼应', 'Stained Glass · The Pattern in a Crafted Surface'),
      ],
    },
    {
      eyebrow: { zh: '05 / 剪辑迭代', en: '05 / Edit Iterations' },
      title: { zh: '从首版粗剪，到 11.95 秒的最终时间结构', en: 'From the First Rough Cut to the 11.95-Second Timeline' },
      description: {
        zh: '开头留出理解结构的时间，中段加密切换，结尾从静帧更换转为闪电自身的运动。五版预览逐步调整首图、黑场、闪电长度与素材数量；以下总览保留了首版与第五版的编排差异。',
        en: 'The opening allows recognition, the middle accelerates, and the ending shifts from replacing stills to movement within lightning. Five previews refined the first hold, black ending, lightning duration and image count. These overviews compare the first and fifth sequences.',
      },
      bullets: [
        { zh: 'v01 · 13.5s：首图 1.5s，片尾 3s 闪电与 0.5s 黑场。', en: 'v01 · 13.5s: a 1.5s opening hold, 3s of lightning and a 0.5s black ending.' },
        { zh: 'v02 · 9.25s → v03 · 8.2s：首图缩至 0.75s，移除黑场，再将闪电缩至 1.95s。', en: 'v02 · 9.25s → v03 · 8.2s: shortened the first hold to 0.75s, removed black, then reduced lightning to 1.95s.' },
        { zh: 'v04 · 9.95s → v05 · 11.95s：分别加入 7 张与 8 张入选素材，保留每张 0.25s 的快切速度。', en: 'v04 · 9.95s → v05 · 11.95s: added seven and eight selected images while preserving quarter-second cuts.' },
        { zh: 'v05：0.75s 首图 + 3 × 0.5s + 31 × 0.25s 静帧 + 1.95s 闪电；60fps 预览中每次快切精确为 15 帧。', en: 'v05: 0.75s opening + 3 × 0.5s + 31 × 0.25s stills + 1.95s lightning. Each fast hold is fifteen frames in the 60 fps preview.' },
      ],
      layout: 'grid',
      images: [
        asset('edit-v01', 'v01 · 首版排序总览', 'v01 · Initial Sequence Overview'),
        asset('edit-v05', 'v05 · 35 张静帧与闪电的排序总览', 'v05 · 35 Stills & Lightning Sequence Overview'),
      ],
    },
    {
      eyebrow: { zh: '06 / 发布包装', en: '06 / Release Artwork' },
      title: { zh: '把万物相连的主题，浓缩为一张封面', en: 'Bring the Shared Pattern into One Cover' },
      description: {
        zh: '采用项目已有的中文版封面：近处叶脉、贯穿画面的树枝、远处河流与天空闪电构成同一组视觉关系。竖排片名保留在完整画面中，与横屏成片共同组成作品的最终呈现。',
        en: 'The original Chinese cover connects a foreground leaf, branches, a distant river and lightning in one composition. Preserving the vertical title and full artwork makes the portrait cover a companion to the widescreen film.',
      },
      layout: 'portrait-split',
      images: [{ src: './media/posters/veins-cover.webp', caption: { zh: '《脉络》中文版封面 · 1152 × 1536', en: 'Veins · Chinese Cover · 1152 × 1536' } }],
    },
  ],
  credits: [
    { label: { zh: '创作与制作', en: 'Created & Produced by' }, value: { zh: '被叫醒的装睡人 / 孟赛', en: 'Sai Meng / 被叫醒的装睡人' } },
    { label: { zh: '图像生成', en: 'Image Generation' }, value: { zh: 'Google AI Flow · Nano Banana 3；后续部分图片使用 GPT Image', en: 'Google AI Flow · Nano Banana 3; additional images with GPT Image' } },
    { label: { zh: '配乐与制作辅助', en: 'Music & Production Assistance' }, value: { zh: 'Lyria《Veins》；Codex、Python、Pillow、FFmpeg', en: 'Veins, made with Lyria; Codex, Python, Pillow & FFmpeg' } },
    { label: { zh: '雷声音效', en: 'Thunder Sound' }, value: { zh: 'Thunder.ogg — Bidgee / Wikimedia Commons · CC BY 3.0；已裁切、调音量、淡入淡出及混音', en: 'Thunder.ogg — Bidgee / Wikimedia Commons · CC BY 3.0; cropped, gain-adjusted, faded and mixed' } },
    { label: { zh: '交付与网页预览', en: 'Master & Web Preview' }, value: { zh: '成片：3840 × 2160 / 60fps / HEVC，约 11.98s；网页：480p/720p 自适应 H.264，悬停为 360p 静音预览', en: 'Master: 3840 × 2160 / 60 fps / HEVC, approx. 11.98s; web: adaptive 480p/720p H.264, with a silent 360p hover preview' } },
  ],
  links: [
    { label: { zh: '雷声素材来源 · Bidgee', en: 'Thunder Source · Bidgee' }, url: 'https://commons.wikimedia.org/wiki/File:Thunder.ogg' },
    { label: { zh: '雷声许可 · CC BY 3.0', en: 'Thunder License · CC BY 3.0' }, url: 'https://creativecommons.org/licenses/by/3.0/' },
  ],
  gallery: [],
}
