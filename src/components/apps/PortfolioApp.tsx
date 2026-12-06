import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  FileText,
  Film,
  Images,
  ZoomIn,
} from 'lucide-react'
import { useState } from 'react'
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/osData'
import type {
  Lang,
  LightboxPayload,
  PortfolioProject,
  ProjectCategory,
  ThemeMode,
} from '../../types'

interface PortfolioAppProps {
  theme: ThemeMode
  lang: Lang
  onOpenLightbox: (payload: LightboxPayload) => void
  onOpenPdfWindow: () => void
}

export function PortfolioApp({
  theme,
  lang,
  onOpenLightbox,
  onOpenPdfWindow,
}: PortfolioAppProps) {
  const isDark = theme === 'dark'
  const [category, setCategory] = useState<ProjectCategory>('all')
  const [selected, setSelected] = useState<PortfolioProject | null>(null)

  const filtered =
    category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category)

  if (selected) {
    const galleryItems = selected.gallery ?? []
    return (
      <div className="p-5 sm:p-7">
        {/* Back bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelected(null)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
              isDark
                ? 'border-white/12 bg-white/[0.06] text-slate-200 hover:border-sky-400/45 hover:bg-white/[0.12]'
                : 'border-slate-900/12 bg-slate-900/[0.04] text-slate-700 hover:border-blue-500/40 hover:bg-blue-50'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '返回作品集' : 'Back to Portfolio'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {selected.links?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-blue-500"
              >
                <span>{link.label[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Hero visual card */}
        <div
          className={`overflow-hidden rounded-2xl border ${
            isDark ? 'border-white/10 bg-[#0B1221]' : 'border-slate-900/10 bg-slate-50'
          }`}
        >
          <div
            onClick={() =>
              onOpenLightbox({
                items: [{ src: selected.cover, caption: selected.title[lang] }],
                index: 0,
              })
            }
            className="group relative aspect-[16/8.2] w-full cursor-zoom-in overflow-hidden bg-slate-950"
          >
            <img
              src={selected.cover}
              alt={selected.title[lang]}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className={`media-protected h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                selected.coverFit === 'contain' ? 'object-contain p-4' : 'object-cover'
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050912]/90 via-[#050912]/25 to-transparent" />
            <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" />
            </div>

            <div className="absolute right-5 bottom-5 left-5">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-blue-500/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  {selected.categoryLabel[lang]}
                </span>
                {selected.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/15 bg-black/45 px-2.5 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur-md"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                {selected.title[lang]}
              </h2>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {selected.metrics.map((m) => (
            <div
              key={m.value}
              className={`rounded-xl border p-3.5 text-center ${
                isDark
                  ? 'border-white/[0.08] bg-white/[0.03]'
                  : 'border-slate-900/[0.08] bg-slate-50/90'
              }`}
            >
              <div className="font-display text-lg font-bold text-sky-400 sm:text-xl">
                {m.value}
              </div>
              <div className={`mt-0.5 text-[11px] ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {m.label[lang]}
              </div>
            </div>
          ))}
        </div>

        {/* Background */}
        <div className="mt-6">
          <h3
            className={`mb-2.5 flex items-center gap-2 text-sm font-semibold ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            <span className="h-3.5 w-1 rounded-full bg-blue-500" />
            <span>{lang === 'zh' ? '项目背景' : 'Background'}</span>
          </h3>
          <div
            className={`rounded-xl border p-4 text-sm leading-relaxed ${
              isDark
                ? 'border-white/[0.08] bg-white/[0.025] text-slate-300'
                : 'border-slate-900/[0.08] bg-white text-slate-700'
            }`}
          >
            {selected.background[lang]}
          </div>
        </div>

        {/* Core Achievements */}
        <div className="mt-6">
          <h3
            className={`mb-2.5 flex items-center gap-2 text-sm font-semibold ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            <span className="h-3.5 w-1 rounded-full bg-cyan-400" />
            <span>{lang === 'zh' ? '核心实践与成果' : 'Key Work & Outcomes'}</span>
          </h3>
          <div className="space-y-3">
            {selected.achievements.map((a, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-4 ${
                  isDark
                    ? 'border-white/[0.08] bg-white/[0.03]'
                    : 'border-slate-900/[0.08] bg-slate-50/75'
                }`}
              >
                <div
                  className={`text-sm font-semibold ${isDark ? 'text-sky-300' : 'text-blue-700'}`}
                >
                  {a.title[lang]}
                </div>
                <p
                  className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                    isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {a.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Embedded Video Section */}
        {selected.video && (
          <div className="mt-6">
            <h3
              className={`mb-2.5 flex items-center gap-2 text-sm font-semibold ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              <Film className="h-4 w-4 text-sky-400" />
              <span>{lang === 'zh' ? '成片视频播放' : 'Video Showcase'}</span>
              <span className="rounded bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] text-sky-400">
                {selected.video.aspect} · {selected.video.duration}
              </span>
            </h3>
            <div
              className={`flex flex-col items-center rounded-2xl border p-4 ${
                isDark
                  ? 'border-white/10 bg-[#050811]'
                  : 'border-slate-900/10 bg-slate-900/5'
              }`}
            >
              <video
                src={selected.video.src}
                poster={selected.video.poster}
                controls
                playsInline
                controlsList="nodownload"
                onContextMenu={(e) => e.preventDefault()}
                className={`rounded-xl bg-black shadow-2xl ${
                  selected.video.aspect === '9:16'
                    ? 'max-h-[460px] w-auto'
                    : 'aspect-video w-full max-w-3xl'
                }`}
              />
              <p className="mt-2.5 text-center text-xs text-slate-400">
                {selected.video.caption[lang]}
              </p>
            </div>
          </div>
        )}

        {/* Click-to-Zoom Image Gallery */}
        {galleryItems.length > 0 && (
          <div className="mt-6">
            <h3
              className={`mb-2.5 flex items-center gap-2 text-sm font-semibold ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              <Images className="h-4 w-4 text-sky-400" />
              <span>
                {lang === 'zh'
                  ? `详细视觉展示（点击查看大图 · 共 ${galleryItems.length} 张）`
                  : `Visual Gallery (Click to Zoom · ${galleryItems.length} items)`}
              </span>
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {galleryItems.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      items: galleryItems.map((g) => ({ src: g.src, caption: g.caption[lang] })),
                      index: i,
                    })
                  }
                  className={`group overflow-hidden rounded-xl border text-left transition hover:-translate-y-0.5 ${
                    isDark
                      ? 'border-white/10 bg-[#0B1221] hover:border-sky-400/45'
                      : 'border-slate-900/10 bg-white hover:border-blue-500/45 shadow-sm'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                    <img
                      src={img.src}
                      alt={img.caption[lang]}
                      loading="lazy"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="media-protected h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div
                    className={`p-3 text-xs leading-snug ${
                      isDark ? 'text-slate-300' : 'text-slate-700'
                    }`}
                  >
                    {img.caption[lang]}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clean PDF File Link Card */}
        {selected.pdfDoc && (
          <div className="mt-6">
            <div
              className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 transition ${
                isDark
                  ? 'border-white/10 bg-white/[0.03] hover:border-sky-400/40'
                  : 'border-slate-900/10 bg-slate-50/90 hover:border-blue-500/40'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/25 to-cyan-400/15 text-sky-400">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`truncate text-sm font-semibold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {selected.pdfDoc.title[lang]}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                    PDF · toona-portfolio.pdf
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenPdfWindow}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    isDark
                      ? 'border-white/12 bg-white/[0.05] text-slate-200 hover:border-sky-400/50 hover:text-white'
                      : 'border-slate-900/12 bg-white text-slate-700 hover:border-blue-500/50'
                  }`}
                >
                  <span>{lang === 'zh' ? '窗口预览' : 'Preview'}</span>
                </button>
                <a
                  href={selected.pdfDoc.src}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
                >
                  <span>{lang === 'zh' ? '打开 PDF 文件' : 'Open PDF'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={selected.pdfDoc.src}
                  download="孟赛-AI-Builder-作品集.pdf"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                    isDark
                      ? 'border-white/12 bg-white/[0.05] text-slate-300 hover:border-sky-400/50 hover:text-white'
                      : 'border-slate-900/12 bg-white text-slate-700 hover:border-blue-500/50'
                  }`}
                  title={lang === 'zh' ? '下载 PDF' : 'Download PDF'}
                >
                  <Download className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Portfolio Grid View (default view, mirroring the video's clean 3-col Spatial OS grid)
  return (
    <div className="p-5 sm:p-6">
      {/* Filter Pills */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? 'bg-blue-600 text-white shadow-[0_0_18px_rgba(37,99,235,0.45)]'
                    : isDark
                      ? 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-sky-400/35 hover:text-white'
                      : 'border border-slate-900/10 bg-slate-900/[0.04] text-slate-700 hover:border-blue-500/35 hover:text-blue-700'
                }`}
              >
                {cat.label[lang]}
              </button>
            )
          })}
        </div>

        <span className="font-mono text-[11px] text-slate-400">
          {filtered.length} {lang === 'zh' ? '个精选项目' : 'PROJECTS'}
        </span>
      </div>

      {/* 3-Column Bento Card Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 ${
              isDark
                ? 'border-white/10 bg-[#0A1120] hover:border-sky-400/50 hover:shadow-[0_14px_38px_rgba(37,99,235,0.22)]'
                : 'border-slate-900/10 bg-white hover:border-blue-500/45 hover:shadow-[0_14px_34px_rgba(37,99,235,0.14)]'
            }`}
          >
            <div className="relative aspect-[16/10.5] w-full overflow-hidden bg-slate-950">
              <img
                src={project.cover}
                alt={project.title[lang]}
                loading="lazy"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className={`media-protected h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                  project.coverFit === 'contain' ? 'object-contain p-3' : 'object-cover'
                }`}
              />
              {/* Bottom gradient scrim for crisp legibility */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/40 to-transparent" />

              {/* Top-left badge */}
              {project.badge && (
                <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] font-medium text-sky-300 backdrop-blur-md">
                  {project.badge[lang]}
                </span>
              )}

              {/* Video indicator */}
              {project.video && (
                <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-md">
                  <Film className="h-2.5 w-2.5 text-sky-400" />
                  <span>{project.video.duration}</span>
                </span>
              )}

              {/* Overlay Title & Category */}
              <div className="absolute right-3.5 bottom-3 left-3.5">
                <h3 className="line-clamp-1 text-sm font-semibold text-white transition-colors group-hover:text-sky-200">
                  {project.title[lang]}
                </h3>
                <div className="mt-1 flex items-center justify-between text-[11px] text-slate-300/90">
                  <span>{project.categoryLabel[lang]}</span>
                  <span className="font-mono text-[10px] text-sky-300/90 opacity-0 transition-opacity group-hover:opacity-100">
                    {lang === 'zh' ? '查看详情 →' : 'View →'}
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
