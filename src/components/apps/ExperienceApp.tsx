import { ArrowLeft, ChevronRight, MapPin } from 'lucide-react'
import { useState } from 'react'
import { EXPERIENCES } from '../../data/osData'
import type { ExperienceItem, Lang, ThemeMode } from '../../types'

interface ExperienceAppProps {
  theme: ThemeMode
  lang: Lang
}

export function ExperienceApp({ theme, lang }: ExperienceAppProps) {
  const isDark = theme === 'dark'
  const [selected, setSelected] = useState<ExperienceItem | null>(null)

  if (selected) {
    return (
      <div className="p-5 sm:p-7">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
            isDark
              ? 'border-white/12 bg-white/[0.06] text-slate-200 hover:border-sky-400/45 hover:bg-white/[0.12]'
              : 'border-slate-900/12 bg-slate-900/[0.04] text-slate-700 hover:border-blue-500/40 hover:bg-blue-50'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === 'zh' ? '返回经历列表' : 'Back to List'}</span>
        </button>

        {/* Header */}
        <div
          className={`flex flex-wrap items-center gap-4 rounded-2xl border p-5 ${
            isDark
              ? 'border-white/10 bg-white/[0.03]'
              : 'border-slate-900/10 bg-slate-50'
          }`}
        >
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${selected.accent} font-display text-lg font-bold text-white shadow-lg`}
          >
            {selected.shortCode}
          </div>
          <div className="min-w-0 flex-1">
            <h2 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {selected.org[lang]}
            </h2>
            <p className={`text-xs font-medium ${isDark ? 'text-sky-300' : 'text-blue-600'}`}>
              {selected.role[lang]}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-400">
              <span>{selected.period}</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {selected.location[lang]}
              </span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <p
          className={`mt-4 text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {selected.summary[lang]}
        </p>

        {/* Highlight Cards */}
        <div className="mt-5 space-y-3.5">
          {selected.highlights.map((item, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-4 transition ${
                isDark
                  ? 'border-white/10 bg-white/[0.035] hover:border-sky-400/35'
                  : 'border-slate-900/10 bg-white shadow-sm hover:border-blue-500/35'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-sky-400" />
                  <h3 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {item.title[lang]}
                  </h3>
                </div>
                {item.metric && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      isDark
                        ? 'bg-sky-400/15 text-sky-300'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {item.metric}
                  </span>
                )}
              </div>
              <p
                className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {item.desc[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {selected.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] text-slate-300'
                  : 'border-slate-900/10 bg-slate-100 text-slate-700'
              }`}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    )
  }

  // List View (matching the video's sleek macOS experience list)
  return (
    <div className="p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {lang === 'zh'
            ? '点击任意经历卡片，展开查看具体产出与核心指标'
            : 'Select any card to view detailed outcomes and key metrics'}
        </p>
      </div>

      <div className="space-y-3">
        {EXPERIENCES.map((exp) => (
          <button
            key={exp.id}
            type="button"
            onClick={() => setSelected(exp)}
            className={`group flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 ${
              isDark
                ? 'border-white/10 bg-white/[0.03] hover:border-sky-400/45 hover:bg-white/[0.06]'
                : 'border-slate-900/10 bg-white shadow-sm hover:border-blue-500/45 hover:bg-blue-50/30'
            }`}
          >
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${exp.accent} font-display text-sm font-bold text-white shadow-md transition-transform group-hover:scale-105`}
            >
              {exp.shortCode}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3
                  className={`truncate text-sm font-semibold sm:text-base ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {exp.org[lang]}
                </h3>
                <span className="font-mono text-[11px] text-slate-400">{exp.period}</span>
              </div>
              <p className={`mt-0.5 text-xs ${isDark ? 'text-sky-300/90' : 'text-blue-600'}`}>
                {exp.role[lang]}
              </p>
              <p
                className={`mt-1.5 line-clamp-1 text-xs ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {exp.summary[lang]}
              </p>
            </div>

            <ChevronRight
              className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${
                isDark ? 'text-slate-500 group-hover:text-sky-300' : 'text-slate-400 group-hover:text-blue-600'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
