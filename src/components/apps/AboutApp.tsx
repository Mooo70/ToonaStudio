import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  LayoutGrid,
  Mail,
  MapPin,
} from 'lucide-react'
import { useState } from 'react'
import { PORTFOLIO_DOCUMENTS, type PortfolioDocumentId } from '../../data/portfolioDocuments'
import { CANVAS_ITEMS, OS_PROFILE, SKILL_MATRIX } from '../../data/osData'
import type { Lang, ThemeMode } from '../../types'

interface AboutAppProps {
  theme: ThemeMode
  lang: Lang
  onOpenCanvas: () => void
  onOpenPdf: (id: PortfolioDocumentId) => void
}

export function AboutApp({ theme, lang, onOpenCanvas, onOpenPdf }: AboutAppProps) {
  const isDark = theme === 'dark'
  const [copied, setCopied] = useState(false)
  const [showPortfolios, setShowPortfolios] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OS_PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore
    }
  }

  const previewImages = CANVAS_ITEMS.filter((c) => c.kind === 'image' && c.src).slice(0, 6)
  const borderLine = isDark ? 'border-white/[0.08]' : 'border-zinc-900/[0.09]'
  const accentText = isDark ? 'text-[#7db096]' : 'text-[#356950]'
  const primaryBtn = isDark
    ? 'bg-[#88b89f] text-[#0b0c0e] hover:bg-[#9bc7b0]'
    : 'bg-[#3e785d] text-white hover:bg-[#33664e]'

  return (
    <div className="editorial-reveal mx-auto max-w-4xl px-5 py-6 sm:px-8 sm:py-7">
      {/* Studio Dossier Header */}
      <div className={`flex flex-col gap-6 border-b pb-7 sm:flex-row sm:items-start sm:gap-8 ${borderLine}`}>
        {/* Curated Gallery-Matted Portrait Frame */}
        <div
          className={`w-36 shrink-0 rounded-2xl border p-2 sm:w-40 ${
            isDark
              ? 'border-white/[0.09] bg-[#171a1f]'
              : 'border-zinc-900/[0.09] bg-[#efece6]'
          }`}
        >
          <div className="relative aspect-[295/380] overflow-hidden rounded-xl bg-[#f3f1eb]">
            <img
              src={OS_PROFILE.avatar}
              alt={OS_PROFILE.name[lang]}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className="media-protected h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Editorial Identity & Utility Actions */}
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2
              className={`font-display text-2xl font-semibold tracking-tight sm:text-3xl ${
                isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
              }`}
            >
              {OS_PROFILE.name[lang]}
            </h2>
          </div>

          <div className={`mt-1.5 text-xs font-medium tracking-wide sm:text-sm ${accentText}`}>
            {OS_PROFILE.role[lang]}
          </div>

          <p
            className={`mt-3.5 max-w-[62ch] text-xs leading-[1.7] sm:text-sm ${
              isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
            }`}
          >
            {OS_PROFILE.bio[lang]}
          </p>

          {/* Clean Inline Metadata Row */}
          <div
            className={`mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs ${
              isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#71717a]" />
              <span>{OS_PROFILE.location[lang]}</span>
            </span>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 font-mono transition-colors ${
                isDark ? 'hover:text-[#f4f4f5]' : 'hover:text-zinc-950'
              }`}
            >
              {copied ? (
                <Check className={`h-3.5 w-3.5 ${accentText}`} />
              ) : (
                <Mail className="h-3.5 w-3.5 text-[#71717a]" />
              )}
              <span>{OS_PROFILE.email}</span>
              <Copy className="h-3 w-3 opacity-60" />
            </button>

            <a
              href={OS_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 font-mono transition-colors ${
                isDark ? 'hover:text-[#f4f4f5]' : 'hover:text-zinc-950'
              }`}
            >
              <Github className="h-3.5 w-3.5 text-[#71717a]" />
              <span>Mooo70</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          </div>

          {/* Single Primary CTA */}
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowPortfolios((value) => !value)}
              aria-expanded={showPortfolios}
              aria-controls="about-portfolio-options"
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.98] ${primaryBtn}`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '选择 PDF 作品集' : 'Choose Portfolio PDF'}</span>
            </button>
            {showPortfolios && (
              <div id="about-portfolio-options" className={`mt-3 grid max-w-xl gap-2 rounded-2xl border p-2 ${isDark ? 'border-white/10 bg-[#121417]' : 'border-zinc-200 bg-white'}`}>
                {PORTFOLIO_DOCUMENTS.map((document) => (
                  <button key={document.id} type="button" onClick={() => { onOpenPdf(document.id); setShowPortfolios(false) }}
                    className={`rounded-xl px-3 py-3 text-left transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-zinc-50'}`}>
                    <span className={`block text-sm font-semibold ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>{document.label[lang]}</span>
                    <span className={`mt-1 block text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{document.description[lang]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Education & Availability Ledger */}
      <div className={`grid grid-cols-1 gap-4 border-b py-6 sm:grid-cols-[120px_1fr_auto] sm:gap-6 ${borderLine}`}>
        <div
          className={`text-[15px] font-medium sm:text-base ${
            isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
          }`}
        >
          {lang === 'zh' ? '教育背景' : 'Education'}
        </div>

        <div className="space-y-3">
          {OS_PROFILE.education.map((edu) => (
            <div key={edu.period}>
              <div
                className={`text-[15px] font-medium sm:text-base ${isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'}`}
              >
                {edu.school[lang]} — {edu.degree[lang]}
              </div>
              <div
                className={`mt-1.5 font-mono text-[13px] leading-relaxed ${
                  isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
                }`}
              >
                {edu.honors[lang]}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-1.5 sm:text-right">
          {OS_PROFILE.education[0] && (
            <span className="font-mono text-[13px] text-[#8a8a93]">
              {OS_PROFILE.education[0].period}
            </span>
          )}
          <span className={`font-mono text-[13px] font-medium ${accentText}`}>
            {OS_PROFILE.availability[lang]}
          </span>
        </div>
      </div>

      {/* 2x2 Hairline-Separated Skill Matrix (Zero Nested Box Cards) */}
      <div className={`border-b py-6 ${borderLine}`}>
        <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {SKILL_MATRIX.map((group, idx) => (
            <div
              key={group.category.en}
              className={idx >= 2 ? `border-t pt-5 ${borderLine}` : ''}
            >
              <h3
                className={`text-sm font-semibold tracking-wide sm:text-[15px] ${
                  isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                }`}
              >
                {group.category[lang]}
              </h3>
              <dl className="mt-3 space-y-2.5">
                {group.tools.map((tool) => (
                  <div key={tool.label.en} className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 text-xs leading-relaxed sm:text-[13px]">
                    <dt className={isDark ? 'text-[#8e9690]' : 'text-zinc-500'}>{tool.label[lang]}</dt>
                    <dd className={`min-w-0 break-words ${isDark ? 'text-[#d4d4d8]' : 'text-zinc-700'}`}>{typeof tool.detail === 'string' ? tool.detail : tool.detail[lang]}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <span
                    key={s.en}
                    className={`rounded-md border px-2.5 py-1.5 text-xs leading-relaxed ${
                      isDark
                        ? 'border-white/[0.08] bg-[#171a1f] text-[#d4d4d8]'
                        : 'border-zinc-900/[0.09] bg-[#efece6]/80 text-zinc-800'
                    }`}
                  >
                    {s[lang]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interests Inline Strip */}
      <div className={`flex flex-wrap items-center gap-x-4 gap-y-2.5 border-b py-5 ${borderLine}`}>
        <span className="font-mono text-[13px] font-medium tracking-wider uppercase text-[#8a8a93]">
          {lang === 'zh' ? '关注方向' : 'Focus'}
        </span>
        <div className="flex flex-wrap gap-2">
          {OS_PROFILE.interests.map((item) => (
            <span
              key={item.en}
              className={`rounded-full border px-3 py-1 text-[13px] ${
                isDark
                  ? 'border-[#7db096]/25 bg-[#182620]/80 text-[#9ecab3]'
                  : 'border-[#3e785d]/20 bg-[#e3efe8] text-[#2f634c]'
              }`}
            >
              {item[lang]}
            </span>
          ))}
        </div>
      </div>

      {/* Spatial Artifacts Board Strip */}
      <div className="pt-6">
        {previewImages.length > 0 ? (
          <button
            type="button"
            onClick={onOpenCanvas}
            className={`group block w-full overflow-hidden rounded-xl border p-4 text-left transition-colors ${
              isDark
                ? 'border-white/[0.08] bg-[#171a1f]/70 hover:border-[#7db096]/45'
                : 'border-zinc-900/[0.09] bg-[#efece6]/70 hover:border-[#3e785d]/45'
            }`}
          >
            <div className="grid grid-cols-3 gap-2">
              {previewImages.map((img) => (
                <div
                  key={img.id}
                  className="aspect-[16/10] overflow-hidden rounded-lg bg-[#0b0c0e]"
                >
                  <img
                    src={img.src}
                    alt={img.title[lang]}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className={`text-sm font-medium ${isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'}`}>
                  {lang === 'zh'
                    ? `探索全部 ${CANVAS_ITEMS.length} 项荣誉与视觉成果`
                    : `Explore All ${CANVAS_ITEMS.length} Milestones & Visual Artifacts`}
                </div>
                <div className="mt-0.5 text-xs text-[#71717a]">
                  {lang === 'zh'
                    ? '独立无限画布窗口 · 支持自由拖拽平移、滚轮缩放与高清看图'
                    : 'Interactive pan & zoom spatial canvas'}
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isDark
                    ? 'border-white/[0.12] bg-[#121417] text-[#f4f4f5] group-hover:border-[#7db096]/45 group-hover:text-[#88b89f]'
                    : 'border-zinc-900/[0.12] bg-white text-zinc-800 group-hover:border-[#3e785d]/45 group-hover:text-[#356950]'
                }`}
              >
                <LayoutGrid className={`h-3.5 w-3.5 ${accentText}`} />
                <span>{lang === 'zh' ? '进入画布' : 'Open Spatial Canvas'}</span>
              </span>
            </div>
          </button>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className={`text-sm font-medium ${isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'}`}>
                {lang === 'zh' ? '成果与荣誉无限画布' : 'Spatial Artifacts Board'}
              </div>
              <p className="mt-0.5 text-xs text-[#71717a]">
                {lang === 'zh'
                  ? '可自由拖拽平移与缩放的画布空间，随时放入证书与精选视觉展板。'
                  : 'Interactive pan-and-zoom board ready for certificates, storyboards, and studio artifacts.'}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenCanvas}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] ${
                isDark
                  ? 'border-white/[0.12] bg-white/[0.03] text-[#f4f4f5] hover:border-[#7db096]/45 hover:text-[#88b89f]'
                  : 'border-zinc-900/[0.12] bg-white text-zinc-800 hover:border-[#3e785d]/45 hover:text-[#356950]'
              }`}
            >
              <LayoutGrid className={`h-3.5 w-3.5 ${accentText}`} />
              <span>{lang === 'zh' ? '打开无限画布' : 'Open Spatial Canvas'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
