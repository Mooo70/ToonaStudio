import {
  Award,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Layers,
  LayoutGrid,
  Mail,
  MapPin,
  Sparkles,
  Video,
} from 'lucide-react'
import { useState } from 'react'
import { CANVAS_ITEMS, OS_PROFILE, SKILL_MATRIX } from '../../data/osData'
import type { Lang, ThemeMode } from '../../types'

interface AboutAppProps {
  theme: ThemeMode
  lang: Lang
  onOpenCanvas: () => void
  onOpenPdf: () => void
}

const ICON_MAP = {
  cpu: Cpu,
  code: Code2,
  video: Video,
  layers: Layers,
}

export function AboutApp({ theme, lang, onOpenCanvas, onOpenPdf }: AboutAppProps) {
  const isDark = theme === 'dark'
  const [copied, setCopied] = useState(false)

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

  return (
    <div className="space-y-6 p-5 sm:p-7">
      {/* Profile Hero Header */}
      <div
        className={`flex flex-col gap-5 rounded-2xl border p-5 sm:flex-row sm:items-center ${
          isDark
            ? 'border-white/10 bg-white/[0.03]'
            : 'border-slate-900/10 bg-slate-50/90'
        }`}
      >
        <div className="relative aspect-[295/413] w-24 shrink-0 overflow-hidden rounded-2xl border border-sky-400/35 bg-white shadow-lg sm:w-28">
          <img
            src={OS_PROFILE.avatar}
            alt={OS_PROFILE.name[lang]}
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            className="media-protected h-full w-full object-contain"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h2 className={`font-display text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {OS_PROFILE.name[lang]}
            </h2>
            <span className="font-mono text-sm text-sky-400">· {OS_PROFILE.handle}</span>
          </div>

          <div
            className={`mt-1 font-mono text-[11px] font-semibold tracking-wider ${
              isDark ? 'text-sky-300/90' : 'text-blue-600'
            }`}
          >
            {OS_PROFILE.role[lang]}
          </div>

          <p
            className={`mt-2.5 text-xs leading-relaxed sm:text-sm ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}
          >
            {OS_PROFILE.bio[lang]}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] text-slate-300'
                  : 'border-slate-900/10 bg-white text-slate-700'
              }`}
            >
              <MapPin className="h-3 w-3 text-sky-400" />
              {OS_PROFILE.location[lang]}
            </span>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-sky-400/50'
                  : 'border-slate-900/10 bg-white text-slate-700 hover:border-blue-500/50'
              }`}
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : (
                <Mail className="h-3 w-3 text-sky-400" />
              )}
              <span className="font-mono">{OS_PROFILE.email}</span>
              <Copy className="h-2.5 w-2.5 text-slate-400" />
            </button>

            <a
              href={OS_PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-sky-400/50'
                  : 'border-slate-900/10 bg-white text-slate-700 hover:border-blue-500/50'
              }`}
            >
              <Github className="h-3 w-3" />
              <span className="font-mono">Mooo70</span>
              <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
            </a>

            <button
              type="button"
              onClick={onOpenPdf}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3 py-1 font-medium text-white transition hover:bg-blue-500"
            >
              <FileText className="h-3 w-3" />
              <span>{lang === 'zh' ? '预览 PDF 作品集' : 'Preview PDF Portfolio'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Education */}
      <div>
        <h3
          className={`mb-3 flex items-center gap-2 text-sm font-semibold ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          <GraduationCap className="h-4 w-4 text-sky-400" />
          <span>{lang === 'zh' ? '教育背景与到岗信息' : 'Education & Availability'}</span>
        </h3>
        {OS_PROFILE.education.map((edu) => (
          <div
            key={edu.period}
            className={`rounded-2xl border p-4 ${
              isDark
                ? 'border-white/10 bg-white/[0.03]'
                : 'border-slate-900/10 bg-white shadow-sm'
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {edu.school[lang]}
              </div>
              <span className="rounded-full bg-sky-400/12 px-2.5 py-0.5 font-mono text-[11px] text-sky-400">
                {edu.period}
              </span>
            </div>
            <div className={`mt-1 text-xs ${isDark ? 'text-sky-300/90' : 'text-blue-600'}`}>
              {edu.degree[lang]}
            </div>
            <div className={`mt-2 flex items-start gap-1.5 text-xs ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>{edu.honors[lang]}</span>
            </div>
            <div className="mt-2 font-mono text-[11px] text-slate-400">
              {OS_PROFILE.availability[lang]}
            </div>
          </div>
        ))}
      </div>

      {/* Skills Matrix */}
      <div>
        <h3
          className={`mb-3 flex items-center gap-2 text-sm font-semibold ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          <Sparkles className="h-4 w-4 text-sky-400" />
          <span>{lang === 'zh' ? '技能图谱' : 'Skill Matrix'}</span>
        </h3>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {SKILL_MATRIX.map((group) => {
            const Icon = ICON_MAP[group.icon]
            return (
              <div
                key={group.category.en}
                className={`rounded-2xl border p-4 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.03]'
                    : 'border-slate-900/10 bg-white shadow-sm'
                }`}
              >
                <div className="mb-2.5 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {group.category[lang]}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((s) => (
                    <span
                      key={s}
                      className={`rounded-md border px-2 py-0.5 text-[11px] ${
                        isDark
                          ? 'border-white/[0.08] bg-white/[0.04] text-slate-300'
                          : 'border-slate-900/[0.08] bg-slate-50 text-slate-700'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Interests */}
      <div>
        <h3
          className={`mb-2.5 text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}
        >
          {lang === 'zh' ? '个人兴趣与关注方向' : 'Interests & Focus'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {OS_PROFILE.interests.map((item) => (
            <span
              key={item.en}
              className={`rounded-full border px-3 py-1 text-xs ${
                isDark
                  ? 'border-sky-400/20 bg-sky-400/[0.07] text-sky-200'
                  : 'border-blue-500/20 bg-blue-50 text-blue-700'
              }`}
            >
              {item[lang]}
            </span>
          ))}
        </div>
      </div>

      {/* Infinite Canvas Launcher Card (mirrors reference video's Certificate Canvas preview!) */}
      <div>
        <h3
          className={`mb-3 flex items-center gap-2 text-sm font-semibold ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          <LayoutGrid className="h-4 w-4 text-sky-400" />
          <span>{lang === 'zh' ? '荣誉与成果无限画布' : 'Achievements & Works Infinite Canvas'}</span>
        </h3>

        <button
          type="button"
          onClick={onOpenCanvas}
          className={`group relative block w-full overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 ${
            isDark
              ? 'border-white/12 bg-[#060B16] hover:border-sky-400/55 hover:shadow-[0_14px_40px_rgba(37,99,235,0.22)]'
              : 'border-slate-900/12 bg-slate-100 hover:border-blue-500/50 hover:shadow-lg'
          }`}
        >
          {previewImages.length > 0 ? (
            <>
              <div className="grid grid-cols-3 gap-2 opacity-85 transition-opacity duration-300 group-hover:opacity-100">
                {previewImages.map((img) => (
                  <div
                    key={img.id}
                    className="aspect-[16/10] overflow-hidden rounded-lg bg-slate-900"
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

              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#030712]/90 via-[#030712]/20 to-transparent p-4">
                <div>
                  <div className="text-sm font-semibold text-white">
                    {lang === 'zh'
                      ? `探索全部 ${CANVAS_ITEMS.length} 项荣誉与视觉成果`
                      : `Explore All ${CANVAS_ITEMS.length} Milestones & Visual Artifacts`}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-sky-300">
                    {lang === 'zh'
                      ? '点击打开独立无限画布窗口 · 支持自由拖拽平移、滚轮缩放与高清看图'
                      : 'Click to open interactive pan & zoom spatial canvas'}
                  </div>
                </div>
                <span className="rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-md transition group-hover:bg-blue-500">
                  {lang === 'zh' ? '进入画布 →' : 'Open Canvas →'}
                </span>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <div className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {lang === 'zh' ? '成果与荣誉无限画布（已预留）' : 'Infinite Canvas (Reserved)'}
                </div>
                <div className="mt-1 font-mono text-[11px] text-sky-400">
                  {lang === 'zh'
                    ? '画布引擎已就绪 · 后续随时填入证书与精选展板'
                    : 'Spatial pan & zoom board ready · Add items anytime'}
                </div>
              </div>
              <span className="rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-md transition group-hover:bg-blue-500">
                {lang === 'zh' ? '查看画布 →' : 'Open Board →'}
              </span>
            </div>
          )}
        </button>
      </div>
    </div>
  )
}
