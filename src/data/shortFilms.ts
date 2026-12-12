import type { PortfolioProject } from '../types'
import { FILM_1994 } from './film1994'

export const SHORT_FILM_PROJECTS: PortfolioProject[] = [
  FILM_1994,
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
