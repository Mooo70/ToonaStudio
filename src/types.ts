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

export interface PortfolioProject {
  id: string
  title: BiText
  subtitle: BiText
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: BiText
  period: string
  role: BiText
  cover: string
  coverFit?: 'cover' | 'contain'
  badge?: BiText
  tags: string[]
  metrics: ProjectMetric[]
  background: BiText
  achievements: ProjectAchievement[]
  video?: {
    src: string
    poster: string
    aspect: '16:9' | '9:16'
    duration: string
    caption: BiText
  }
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
  skills: string[]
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
