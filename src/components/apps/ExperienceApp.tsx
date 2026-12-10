import { ArrowLeft, BriefcaseBusiness, ChevronRight, Clapperboard, CodeXml, Landmark, MapPin } from 'lucide-react'
import { EXPERIENCES } from '../../data/osData'
import type { Lang, ThemeMode } from '../../types'

const EXPERIENCE_ICONS: Record<string, typeof BriefcaseBusiness> = {
  nemovideo: BriefcaseBusiness,
  'indie-builder': CodeXml,
  'meowlogy-naiwa': Clapperboard,
  'tax-bureau': Landmark,
}

function ExperienceIcon({ id }: { id: string }) {
  const Icon = EXPERIENCE_ICONS[id] ?? BriefcaseBusiness
  return <Icon className="h-[22px] w-[22px]" strokeWidth={1.65} aria-hidden="true" />
}

interface ExperienceAppProps {
  theme: ThemeMode
  lang: Lang
  selectedExpId: string | null
  onSelectExp: (expId: string | null) => void
}

export function ExperienceApp({
  theme,
  lang,
  selectedExpId,
  onSelectExp,
}: ExperienceAppProps) {
  const isDark = theme === 'dark'
  const selected = selectedExpId
    ? EXPERIENCES.find((e) => e.id === selectedExpId) ?? null
    : null

  const borderLine = isDark ? 'border-white/[0.08]' : 'border-zinc-900/[0.09]'
  const divideLine = isDark ? 'divide-white/[0.08]' : 'divide-zinc-900/[0.09]'
  const accentText = isDark ? 'text-[#7db096]' : 'text-[#356950]'

  if (selected) {
    return (
      <div className="editorial-reveal mx-auto max-w-3xl px-5 py-6 sm:px-8 sm:py-7">
        <div className={`border-b pb-4 ${borderLine}`}>
          <button
            type="button"
            onClick={() => onSelectExp(null)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] ${
              isDark
                ? 'border-white/[0.10] bg-white/[0.03] text-[#d4d4d8] hover:border-[#7db096]/45 hover:text-white'
                : 'border-zinc-900/[0.10] bg-white text-zinc-700 hover:border-[#3e785d]/45 hover:text-zinc-950'
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '返回经历列表' : 'Back to Experience'}</span>
          </button>
        </div>

        {/* Header */}
        <div className={`flex flex-wrap items-start gap-4 border-b py-6 ${borderLine}`}>
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-mono text-sm font-semibold ${
              isDark
                ? 'border-[#7db096]/25 bg-[#182620] text-[#88b89f]'
                : 'border-[#3e785d]/20 bg-[#e3efe8] text-[#2f634c]'
            }`}
          >
            <ExperienceIcon id={selected.id} />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              className={`font-display text-xl font-semibold tracking-tight ${
                isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
              }`}
            >
              {selected.org[lang]}
            </h2>
            <p className={`mt-1 text-xs font-medium ${accentText}`}>
              {selected.role[lang]}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#71717a]">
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
          className={`max-w-[65ch] border-b py-5 text-sm leading-[1.7] ${borderLine} ${
            isDark ? 'text-[#d4d4d8]' : 'text-zinc-700'
          }`}
        >
          {selected.summary[lang]}
        </p>

        {/* Highlight Editorial Rows */}
        <div className={`divide-y border-b ${borderLine} ${divideLine}`}>
          {selected.highlights.map((item, i) => (
            <div key={i} className="py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className={`font-mono text-[11px] ${accentText}`}>0{i + 1}</span>
                  <h3
                    className={`text-sm font-semibold ${
                      isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                    }`}
                  >
                    {item.title[lang]}
                  </h3>
                </div>
                {item.metric && (
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                      isDark
                        ? 'border-[#7db096]/25 bg-[#182620] text-[#88b89f]'
                        : 'border-[#3e785d]/20 bg-[#e3efe8] text-[#2f634c]'
                    }`}
                  >
                    {item.metric}
                  </span>
                )}
              </div>
              <p
                className={`mt-2 max-w-[65ch] pl-6 text-xs leading-[1.7] sm:text-sm ${
                  isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
                }`}
              >
                {item.desc[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-5">
          {selected.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] ${
                isDark
                  ? 'border-white/[0.08] bg-[#171a1f] text-[#a1a1aa]'
                  : 'border-zinc-900/[0.09] bg-[#efece6] text-zinc-700'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    )
  }

  // Hairline Editorial Timeline List View
  return (
    <div className="mx-auto max-w-3xl px-5 py-6 sm:px-8 sm:py-7">
      <div className={`flex items-center justify-between border-b pb-4 ${borderLine}`}>
        <p className="text-xs text-[#71717a]">
          {lang === 'zh'
            ? '点击任意经历，查看具体产出与量化指标'
            : 'Select any role to inspect deliverables and outcomes'}
        </p>
        <span className="font-mono text-[11px] text-[#71717a]">
          {EXPERIENCES.length} {lang === 'zh' ? '段实践' : 'Roles'}
        </span>
      </div>

      <div className={`divide-y ${divideLine}`}>
        {EXPERIENCES.map((exp, idx) => (
          <button
            key={exp.id}
            type="button"
            onClick={() => onSelectExp(exp.id)}
            style={{ animationDelay: `${idx * 45}ms` }}
            className={`editorial-reveal group flex w-full items-center gap-4 py-5 text-left transition-colors ${
              isDark ? 'hover:bg-white/[0.02]' : 'hover:bg-zinc-900/[0.02]'
            }`}
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-semibold transition-colors ${
                isDark
                  ? 'border-white/[0.09] bg-[#171a1f] text-[#d4d4d8] group-hover:border-[#7db096]/40 group-hover:bg-[#182620] group-hover:text-[#88b89f]'
                  : 'border-zinc-900/[0.09] bg-[#efece6] text-zinc-700 group-hover:border-[#3e785d]/35 group-hover:bg-[#e3efe8] group-hover:text-[#2f634c]'
              }`}
            >
              <ExperienceIcon id={exp.id} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3
                  className={`truncate font-display text-sm font-semibold sm:text-base ${
                    isDark
                      ? 'text-[#f4f4f5] group-hover:text-[#9bc7b0]'
                      : 'text-zinc-900 group-hover:text-[#356950]'
                  }`}
                >
                  {exp.org[lang]}
                </h3>
                <span className="font-mono text-[11px] text-[#71717a]">{exp.period}</span>
              </div>
              <p className={`mt-0.5 text-xs font-medium ${accentText}`}>
                {exp.role[lang]}
              </p>
              <p
                className={`mt-1.5 line-clamp-1 text-xs ${
                  isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
                }`}
              >
                {exp.summary[lang]}
              </p>
            </div>

            <ChevronRight
              className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                isDark
                  ? 'text-[#71717a] group-hover:text-[#88b89f]'
                  : 'text-zinc-400 group-hover:text-[#356950]'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
