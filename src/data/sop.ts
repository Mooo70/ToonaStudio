import type { BiText } from '../types'

export const PRODUCTION_SOP: { step: string; title: BiText; note: BiText }[] = [
  {
    step: '01',
    title: { zh: '需求拆解与 Hook 定义', en: 'Brief & 3s Hook Design' },
    note: { zh: '先定目标受众、前 3 秒视觉钩子与情绪曲线，不做无目的炫技', en: 'Lock audience, 3-second visual hook & emotional arc before generating' },
  },
  {
    step: '02',
    title: { zh: '角色/场景资产锚定', en: 'Character & Scene Anchors' },
    note: { zh: '严格用「独立大头照 + 全身照」与实测色板锁定身份，拒绝四视图直喂', en: 'Lock identity with Headshot + Full-Body split & measured hex palettes' },
  },
  {
    step: '03',
    title: { zh: '结构化分镜与预算控制', en: 'Beat Budget & Prompt Spec' },
    note: { zh: '单条 5–8s 控制 ≤5 节拍，明确资产白名单/黑名单与禁区词去重', en: 'Cap 5–8s clips at ≤5 beats with explicit asset allow/denylists' },
  },
  {
    step: '04',
    title: { zh: '前置预检与样片验证', en: 'Preflight & Draft Validation' },
    note: { zh: '借助 ark-cli `ffprobe` 预检 + 480p 样片先跑通节奏，确认后再升 1080p', en: 'Run `ffprobe` preflight & 480p draft validation before spending on 1080p' },
  },
  {
    step: '05',
    title: { zh: '10 维量化验收与后期提质', en: '10-Dim Eval & Post Polish' },
    note: { zh: '按 10 维度打分归因；色偏用 HSV 校色、画质走 ESRGAN 3x + RIFE 补帧', en: 'Score across 10 dimensions; fix color via HSV & polish with ESRGAN + RIFE' },
  },
  {
    step: '06',
    title: { zh: '发布复盘与 Skill/Obsidian 回流', en: 'Post-Mortem & Skill Sync' },
    note: { zh: '把每次有效修复沉淀成 Prompt Diff、Badcase 卡片与全局 Skill，越做越快', en: 'Codify every winning fix into Prompt Diffs, Badcase cards & global Skills' },
  },
]

export const COMPLIANCE_CHECKLIST: { title: BiText; detail: BiText }[] = [
  {
    title: { zh: '输出侧版权相似度风控', en: 'Output-Side Similarity Check' },
    detail: { zh: '遇到版权拦截先做 3 次盲测 + 二分定位，加入唯一场景锚点与分段转场避开撞库', en: 'Run 3x determinism test + binary isolation; add unique visual anchors to avoid hash collisions' },
  },
  {
    title: { zh: '模型商用授权与标识核对', en: 'Model License & Disclosure' },
    detail: { zh: '区分各套餐商用条款，按平台规范保留/声明 AI 生成标识，明确区分“技术评测”与“商用发布”', en: 'Audit tier commercial rights and platform AI-disclosure rules between R&D eval and commercial release' },
  },
  {
    title: { zh: '数据、密钥与隐私红线', en: 'Secrets & Privacy Hygiene' },
    detail: { zh: '严禁将 API Key、Cookie、sessionid 与个人手机号写入代码库、Obsidian 或公开作品集', en: 'Never commit API keys, cookies, session IDs, or personal phone numbers to repos or public portfolios' },
  },
  {
    title: { zh: '音乐、字体与素材溯源', en: 'Audio, Font & Asset Provenance' },
    detail: { zh: '所有成片标注素材来源与参考边界，区分「原创代码/自有 IP」与「二创复刻实验」', en: 'Track provenance for audio/fonts/refs and separate original IP from remix experiments' },
  },
]
