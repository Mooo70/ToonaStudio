import type { PortfolioProject } from '../types'

export const SHORT_FILM_PROJECTS: PortfolioProject[] = [
  {
    id: '199-4',
    title: { zh: '《199.4》美式公路叙事短片', en: '199.4 — A Salt-Flats Short Film' },
    subtitle: {
      zh: '一辆老车、一场三十年前的赌约 · 77 秒胶片质感 AI 叙事',
      en: 'An aging muscle car, a thirty-year-old promise · A 77-second cinematic AI story',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 叙事短片', en: 'AIGC Narrative Film' },
    period: '2026.12',
    role: { zh: '独立创作 · 剧情 / 分镜 / 资产设定 / AI 生成 / 后期', en: 'Solo Creator · Story, Storyboards, Assets, AI Generation & Editing' },
    cover: './media/posters/199-4.webp',
    badge: { zh: '叙事短片 · 77s', en: 'Narrative · 77s' },
    tags: ['Seedance 2.5', 'Seedream 5.5', '角色一致性', '35mm 胶片', '音画叙事'],
    metrics: [
      { value: '77s', label: { zh: '完整叙事成片', en: 'Complete Narrative Film' } },
      { value: '6', label: { zh: '分段生成与连续剪辑', en: 'Generated Sequences' } },
      { value: '16:9', label: { zh: '横屏电影构图', en: 'Widescreen Composition' } },
    ],
    background: {
      zh: '老修车工汉克驾驶 77 号肌肉车，在犹他州盐滩挑战 200 英里时速。一次看似逞强的极速冲刺，逐渐揭开他与妻子三十年前的约定。我从故事、分镜和角色设定出发，以六段 AI 视频串起现实与回忆，再通过剪辑、数字仪表、双语字幕与声音完成这部约 77 秒的横屏短片。',
      en: 'Hank, an aging mechanic, takes his number 77 muscle car onto the Utah salt flats to chase 200 mph. What begins as a reckless speed attempt reveals a promise he made to his wife thirty years earlier. I developed the story, storyboards and character assets, generated six sequences, then brought the film together through editing, digital speed displays, bilingual subtitles and sound.',
    },
    achievements: [
      {
        title: { zh: '把速度悬念转化为人物情绪', en: 'Turning Speed into an Emotional Story' },
        detail: {
          zh: '用不断攀升的时速建立紧迫感，以仪表台刻痕与红丝巾连接现实和回忆；暖金车库与冷白盐滩的色彩切换，让一场极速挑战逐步显露为关于陪伴和告别的故事。',
          en: 'Rising speed creates urgency, while a dashboard inscription and a red scarf connect the present to a memory. Warm garage scenes contrast with the stark salt flats, gradually revealing a story about companionship and farewell.',
        },
      },
      {
        title: { zh: '角色、车辆与车舱的跨镜头资产锚定', en: 'Continuity across Characters, Car & Interior' },
        detail: {
          zh: '分别建立年轻与年老汉克、妻子、77 号肌肉车及左舵车舱的参考资产，按镜头分配参考职责。用分段生成与局部修正维持人物衣着、车辆外观和关键道具的连续性。',
          en: 'Built reference assets for young and older Hank, his wife, the number 77 car and its left-hand-drive interior. Assigned references per shot and used sequence-level iteration to maintain wardrobe, vehicle and prop continuity.',
        },
      },
      {
        title: { zh: '生成与后期分工，控制精确叙事信息', en: 'Precise Storytelling through Post-Production' },
        detail: {
          zh: '生成阶段预留测速显示屏，后期叠加点阵 LED 数字并制作中英字幕；将引擎、机械声、音乐切换与结尾留白放回统一时间线处理，让数字与声音都服务于剧情节奏。',
          en: 'Reserved blank speed displays during generation, then added dot-matrix LED numbers and bilingual subtitles in post. Edited engine sounds, mechanical details, music transitions and the final pause on one timeline to support the story.',
        },
      },
    ],
    video: {
      src: './media/videos/199-4.mp4',
      poster: './media/posters/199-4.webp',
      aspect: '16:9',
      duration: '01:17',
      caption: { zh: '《199.4》完整成片', en: '199.4 — Complete Film' },
    },
    showcase: [
      {
        eyebrow: { zh: '前期视觉开发', en: 'Visual Development' },
        title: { zh: '先锁定人和车，再进入多镜头叙事', en: 'Define the Characters and Car before Generating Shots' },
        description: {
          zh: '从人物身份、服装和车辆三视图建立可重复引用的视觉基准，配合独立车舱设定，支撑跨年龄闪回与多机位剪辑。以下为项目实际使用的前期参考资产。',
          en: 'Reusable character and vehicle references, together with a dedicated interior design, support the age transition and multi-angle editing. These are reference assets from the production.',
        },
        layout: 'grid',
        images: [
          { src: './media/images/199-4-hank.webp', caption: { zh: '老年汉克 · 人物与服装基准', en: 'Older Hank · Character & Wardrobe Reference' } },
          { src: './media/images/199-4-car.webp', caption: { zh: '77 号肌肉车 · 外观多视图基准', en: 'Number 77 Muscle Car · Multi-View Reference' } },
        ],
      },
    ],
    gallery: [
      { src: './media/images/199-4-memory.webp', caption: { zh: '成片剧照 · 暖金色回忆', en: 'Film Still · A Warm Memory' } },
      { src: './media/images/199-4-finish.webp', caption: { zh: '成片剧照 · 盐滩上的告别', en: 'Film Still · Farewell on the Salt Flats' } },
    ],
  },
  {
    id: 'veins',
    title: { zh: '《脉络》视觉匹配实验短片', en: 'Veins — A Visual Match-Cut Study' },
    subtitle: {
      zh: '从叶脉到城市、从材质到闪电 · 用同一条分支结构串联不同世界',
      en: 'From leaf veins to cities, textures and lightning · One branching structure across different worlds',
    },
    category: 'aigc',
    categoryLabel: { zh: 'AIGC 视觉实验', en: 'AIGC Visual Experiment' },
    period: '2026.12',
    role: { zh: '独立创作 · 概念 / 构图控制 / AI 生图 / 快切与声音后期', en: 'Solo Creator · Concept, Composition, AI Images, Editing & Sound' },
    cover: './media/posters/veins.webp',
    badge: { zh: '视觉实验 · 12s', en: 'Visual Study · 12s' },
    tags: ['AI 生图', 'GPT Image', '构图匹配', '材质迁移', 'Match Cut'],
    metrics: [
      { value: '12s', label: { zh: '高密度视觉短片', en: 'Visual Montage' } },
      { value: 'Match Cut', label: { zh: '主干与分支位置锚定', en: 'Branching Composition Lock' } },
      { value: '16:9', label: { zh: '横屏材质与光影实验', en: 'Widescreen Texture Study' } },
    ],
    background: {
      zh: '《脉络》从一张叶脉图出发，把相近的主干与分支构图迁移到树枝、河流、城市、昆虫翅膀、金缮与日常材质中。不同尺度与质感的画面在约 12 秒内密集切换，最后落到闪电；它尝试让观众在内容不断变化时，仍能认出贯穿始终的结构。',
      en: 'Veins begins with a leaf and carries its branching composition into trees, rivers, cities, insect wings, kintsugi and everyday materials. A dense twelve-second montage moves across scales and textures before ending on lightning, exploring how a shared structure remains recognizable as the subject changes.',
    },
    achievements: [
      {
        title: { zh: '分离结构参考与材质参考', en: 'Separate Structure from Material' },
        detail: {
          zh: '提示词明确只借用参考图的主干路线与关键分叉位置，材质、颜色和微观细节由新主体决定。让蜻蜓翅脉、金缮裂纹等画面共享构图，同时保留各自合理的物理质感。',
          en: 'Prompts reuse the reference’s main route and branch positions while letting each new subject determine its material, color and microtexture. Wing veins and repaired ceramic cracks can share a composition while retaining their own physical character.',
        },
      },
      {
        title: { zh: '用明暗、冷暖与材质差异组织快切', en: 'Sequence Cuts through Light, Color & Texture' },
        detail: {
          zh: '多轮调整素材排序与停留时长：开头留出识别结构的时间，随后以更密集的静帧切换放大明暗、冷暖与软硬材质的对比，最后由静态纹理过渡到动态闪电。',
          en: 'Iterated the order and duration of images, giving the opening time to establish the structure before accelerating through contrasts in brightness, temperature and texture, then transitioning from still patterns to moving lightning.',
        },
      },
      {
        title: { zh: '声音与终点画面共同收束', en: 'Bring Sound and the Final Image Together' },
        detail: {
          zh: '制作不同版本的音乐与雷声试配，通过声音的进入和收束强化闪电段落，完成从单张构图实验到有节奏、有终点的视觉短片。',
          en: 'Auditioned several music and thunder arrangements to shape the lightning ending, turning a series of composition studies into a short film with a deliberate rhythm and finish.',
        },
      },
    ],
    video: {
      src: './media/videos/veins.mp4',
      poster: './media/posters/veins.webp',
      aspect: '16:9',
      duration: '00:12',
      caption: { zh: '《脉络》完整成片', en: 'Veins — Complete Film' },
    },
    showcase: [
      {
        eyebrow: { zh: '构图与材质', en: 'Composition & Material' },
        title: { zh: '同一条脉络，不同的世界', en: 'One Structure, Different Worlds' },
        description: {
          zh: '主干和分支承担视觉连续性，材质变化制造每次切换的冲击。这组项目素材展示从自然结构到微观纹理、再到人工材质的构图呼应。',
          en: 'The trunk and branches provide continuity while changing materials create the impact of each cut. These production images trace the composition from nature to microscopic textures and crafted surfaces.',
        },
        layout: 'grid',
        images: [
          { src: './media/images/veins-leaf.webp', caption: { zh: '叶脉 · 结构起点', en: 'Leaf Veins · The Starting Structure' } },
          { src: './media/images/veins-wing.webp', caption: { zh: '蜻蜓翅膀 · 微观材质迁移', en: 'Dragonfly Wing · A Microscopic Translation' } },
          { src: './media/images/veins-kintsugi.webp', caption: { zh: '黑瓷金缮 · 人工材质呼应', en: 'Kintsugi · An Echo in Crafted Material' } },
          { src: './media/images/veins-city.webp', caption: { zh: '城市 · 尺度转换', en: 'City · A Shift in Scale' } },
        ],
      },
    ],
    gallery: [],
  },
]
