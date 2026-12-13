export type Lang = 'zh' | 'en'
export type ThemeMode = 'dark' | 'light'

export interface BiText {
  zh: string
  en: string
}

export type WindowId = 'portfolio' | 'experience' | 'ai' | 'about' | 'canvas' | 'pdf'

export type ProjectCategory = 'all' | 'product' | 'aigc' | 'growth' | 'workflow'

export interface ProjectGalleryItem {
  src: string
  caption: BiText
}

export interface ProjectMetric {
  value: string
  label: BiText
}

export interface ProjectAchievement {
  title: BiText
  detail: BiText
}

export interface ProjectShowcaseBlock {
  eyebrow: BiText
  title: BiText
  description: BiText
  bullets?: BiText[]
  layout?: 'split' | 'wide' | 'dual-portrait' | 'portrait-split' | 'grid'
  imageColumns?: 2 | 3
  images: ProjectGalleryItem[]
}

export interface ProjectVideoEpisode {
  id: string
  title: BiText
  duration: string
  src: string
  poster: string
  caption: BiText
}

export interface PortfolioProject {
  id: string
  title: BiText
  subtitle: BiText
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: BiText
  period: string
  role: BiText
  cover: string
  detailCover?: string
  coverFit?: 'cover' | 'contain'
  previewOnHover?: boolean
  coverAspect?: '16:9' | '4:3' | '3:4' | '9:16'
  detailCoverFit?: 'cover' | 'contain'
  badge?: BiText
  tags: string[]
  metrics: ProjectMetric[]
  background: BiText
  achievements: ProjectAchievement[]
  productionProcess?: {
    title: BiText
    detail: BiText
    tools: string[]
  }[]
  credits?: {
    label: BiText
    value: BiText
  }[]
  showcase?: ProjectShowcaseBlock[]
  video?: {
    src: string
    previewSrc?: string
    hlsSrc?: string
    poster: string
    aspect: '16:9' | '9:16'
    duration: string
    caption: BiText
  }
  videoEpisodes?: ProjectVideoEpisode[]
  gallery?: ProjectGalleryItem[]
  pdfDoc?: {
    src: string
    title: BiText
  }
  links?: {
    label: BiText
    url: string
  }[]
}

export interface ExperienceItem {
  id: string
  org: BiText
  shortCode: string
  accent: string
  role: BiText
  period: string
  location: BiText
  summary: BiText
  highlights: {
    title: BiText
    desc: BiText
    metric?: string
  }[]
  tags: string[]
}

export interface SkillGroupItem {
  category: BiText
  icon: 'code' | 'cpu' | 'video' | 'layers'
  tools: { label: BiText; detail: string | BiText }[]
  skills: BiText[]
}

export interface CanvasShowcaseItem {
  id: string
  kind: 'image' | 'milestone'
  title: BiText
  subtitle: BiText
  tag: BiText
  x: number
  y: number
  width: number
  src?: string
  metric?: string
  accent?: string
}

export interface LightboxPayload {
  items: { src: string; caption: string }[]
  index: number
}
