export type Lang = 'zh' | 'en'

export interface BiText {
  zh: string
  en: string
}

export type EvalDimensionKey =
  | 'character'
  | 'motion'
  | 'continuity'
  | 'composition'
  | 'style'
  | 'lipsync'
  | 'emotion'
  | 'textAccuracy'
  | 'audioSync'
  | 'commercial'

export interface EvalDimensionMeta {
  key: EvalDimensionKey
  label: BiText
  shortLabel: BiText
  hint: BiText
}

export interface PromptDiffLine {
  type: 'removed' | 'added' | 'context'
  text: string
}

export interface ColorSwatch {
  hex: string
  part: BiText
  note: BiText
}

export type BadcaseCategory =
  | 'consistency'
  | 'compliance'
  | 'decoupling'
  | 'postprocess'
  | 'encoding'
  | 'api-probe'

export interface BadcaseItem {
  id: string
  code: string
  project: BiText
  title: BiText
  subtitle: BiText
  category: BadcaseCategory
  categoryLabel: BiText
  model: string
  severity: 'P0' | 'P1'
  tags: string[]
  symptom: BiText
  rootCause: BiText
  fixStrategy: BiText
  reusableAsset: BiText
  visualMode: 'slider' | 'side-by-side' | 'single'
  beforeLabel: BiText
  afterLabel: BiText
  beforeImage: string
  afterImage: string
  promptDiffTitle: BiText
  promptDiff: PromptDiffLine[]
  scoresBefore: Record<EvalDimensionKey, number>
  scoresAfter: Record<EvalDimensionKey, number>
  swatches?: ColorSwatch[]
  cliCommand?: string
}

export interface ReelItem {
  id: string
  title: BiText
  badge: BiText
  status: 'viral' | 'shipped' | 'locked'
  aspect: '9:16' | '16:9'
  duration: string
  metrics: { label: BiText; value: string | BiText }[]
  stack: string[]
  videoSrc?: string
  posterSrc: string
  galleryImages?: { src: string; caption: BiText }[]
  problem: BiText
  workflow: BiText
  outcome: BiText
  nextStep: BiText
  externalUrl?: string
  externalLabel?: BiText
}

export interface ToolPitfall {
  title: BiText
  symptom: BiText
  fix: BiText
}

export interface ToolItem {
  id: string
  name: string
  tagline: BiText
  status: BiText
  category: BiText
  stack: string[]
  metrics: { label: BiText; value: string | BiText }[]
  screenshot?: string
  secondaryScreenshot?: string
  screenshotAspect: 'wide' | 'phone' | 'terminal'
  repoUrl?: string
  problem: BiText
  architecture: BiText
  pitfalls: ToolPitfall[]
}

export interface SkillGroup {
  name: BiText
  count: number
  items: { name: string; custom?: boolean; desc: BiText }[]
}
