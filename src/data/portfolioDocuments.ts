export const PORTFOLIO_DOCUMENTS = [
  {
    id: 'aigc',
    label: { zh: 'AIGC 内容创作', en: 'AIGC Content Creation' },
    description: { zh: '创意策划 · 角色资产 · AI 视频 · 剪辑与制作复盘', en: 'Concepts, character assets, AI video and post-production' },
    src: './docs/toona-aigc-portfolio.pdf',
    downloadName: '孟赛-AIGC内容创作作品集.pdf',
  },
  {
    id: 'builder',
    label: { zh: 'AI Builder / Vibe Coding', en: 'AI Builder / Vibe Coding' },
    description: { zh: '开源产品 · 工具开发 · Agent 与自动化工作流', en: 'Open-source products, tools and agent workflows' },
    src: './docs/toona-portfolio.pdf',
    downloadName: '孟赛-AI-Builder-作品集.pdf',
  },
] as const

export type PortfolioDocumentId = (typeof PORTFOLIO_DOCUMENTS)[number]['id']
