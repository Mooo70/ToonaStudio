import { ArrowDownRight, ExternalLink, FileText, FlaskConical, Github, Sparkles } from 'lucide-react'
import { PROFILE } from '../data/profile'
import type { Lang } from '../types'

interface HeroProps {
  lang: Lang
  onOpenResume: () => void
}

export function Hero({ lang, onOpenResume }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.07] pt-14 pb-16 sm:pt-20 sm:pb-20">
      <div className="studio-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 font-mono text-xs text-teal-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400" />
            {lang === 'zh'
              ? '开放 2026–2027 实习 · AI 创作 Agent 产品 / AI 视频内容 / 海外增长'
              : 'Open for Internships · AI Creative Agent PM / Video / Global Growth'}
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-400">
            {PROFILE.name[lang]} · {PROFILE.location[lang]}
          </span>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.15]">
              {lang === 'zh' ? (
                <>
                  把 <span className="text-amber-300">AI 视频爆款实战</span>、
                  <br className="hidden sm:inline" />
                  <span className="text-teal-300">量化评测归因</span> 与自研工具做成闭环。
                </>
              ) : (
                <>
                  Shipping <span className="text-amber-300">Viral AI Video</span>,{' '}
                  <span className="text-teal-300">Quantitative Evals</span> & Creator Tooling.
                </>
              )}
            </h1>

            <p className="mt-4 text-sm font-medium tracking-wide text-amber-200/90 sm:text-base">
              {PROFILE.roleHeadline[lang]}
            </p>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {PROFILE.heroSubtitle[lang]}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {PROFILE.targetRoles.map((role, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#12161F] px-2.5 py-1 text-xs text-zinc-300"
                >
                  <Sparkles className="h-3 w-3 text-amber-400" />
                  {role[lang]}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#eval-lab"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/15 transition hover:bg-amber-300"
              >
                <FlaskConical className="h-4 w-4" />
                <span>{lang === 'zh' ? '进入 6 大 Badcase 评测库' : 'Explore 6 Video Badcases'}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition hover:border-amber-400/40 hover:bg-white/[0.08]"
              >
                <FileText className="h-4 w-4 text-amber-300" />
                <span>{lang === 'zh' ? '60 秒简历速览' : '60s Resume View'}</span>
              </button>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#11151D] px-4 py-2.5 text-sm text-zinc-200 transition hover:border-white/25 hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>Mooo70</span>
                <ExternalLink className="h-3.5 w-3.5 text-zinc-500" />
              </a>
            </div>
          </div>

          {/* Right interviewer 60s briefing card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/10 bg-[#10141C]/90 p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-amber-300">
                  {lang === 'zh' ? '面试官 60 秒导览' : '60-Second Reviewer Guide'}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">REC ● 24fps</span>
              </div>

              <ol className="mt-4 space-y-3 text-xs leading-relaxed text-zinc-300">
                <li className="flex gap-2.5">
                  <span className="font-mono font-semibold text-amber-400">01</span>
                  <span>
                    {lang === 'zh'
                      ? '看「Badcase 实验室」：拖滑块对比真实翻车与修复前后，检验 Prompt Diff 与 10 维量化归因。'
                      : 'Inspect the Eval Lab: drag before/after sliders, read real Prompt Diffs & 10-dim score deltas.'}
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono font-semibold text-teal-400">02</span>
                  <span>
                    {lang === 'zh'
                      ? '试「在线视频评分器」：随手拖动 10 项指标，体验一键诊断短板并导出 Obsidian 评测报告。'
                      : 'Try the Live Video Scorer: adjust 10 criteria to generate diagnostics & Obsidian Markdown.'}
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono font-semibold text-sky-400">03</span>
                  <span>
                    {lang === 'zh'
                      ? '点播成片 & 工具截图：直接播放 350 万爆款、Remotion 代码 MV，以及 ark-cli / Toona 真机界面。'
                      : 'Watch reels & inspect tools: play the 3.5M hit, Remotion code MV, and real ark-cli / Toona UIs.'}
                  </span>
                </li>
              </ol>

              <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#0A0D12] px-3 py-2.5 font-mono text-[11px] text-zinc-400">
                <div className="text-zinc-200">{PROFILE.education.school[lang]}</div>
                <div className="mt-0.5 text-zinc-500">{PROFILE.education.honors[lang]}</div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-metric HUD */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {PROFILE.heroStats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/[0.08] bg-[#10141C]/80 p-4 transition hover:border-amber-400/25"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-200 sm:text-sm">
                {stat.label[lang]}
              </div>
              <div className="mt-1 font-mono text-[11px] text-zinc-500">
                {stat.sub[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
