import { Check, Copy, FlaskConical, Layers, ShieldAlert, Terminal, Wrench } from 'lucide-react'
import { useMemo, useState } from 'react'
import { BADCASES, EVAL_DIMENSIONS } from '../data/badcases'
import type { BadcaseCategory, Lang } from '../types'
import { BeforeAfterSlider } from './BeforeAfterSlider'
import { RadarCompareChart } from './RadarCompareChart'
import { RichText } from './RichText'

interface BadcaseLabProps {
  lang: Lang
  onZoomImage: (src: string, caption: string) => void
}

const CATEGORIES: { id: 'all' | BadcaseCategory; label: { zh: string; en: string } }[] = [
  { id: 'all', label: { zh: '全部 (6)', en: 'All (6)' } },
  { id: 'consistency', label: { zh: '角色一致性', en: 'Consistency' } },
  { id: 'compliance', label: { zh: '风控与结构', en: 'Compliance' } },
  { id: 'decoupling', label: { zh: '参考解耦', en: 'Decoupling' } },
  { id: 'postprocess', label: { zh: '校色超分', en: 'Post-Process' } },
  { id: 'encoding', label: { zh: '绿幕编码', en: 'Encoding' } },
  { id: 'api-probe', label: { zh: 'API 证伪', en: 'API Probe' } },
]

function avgScore(scores: Record<string, number>) {
  const vals = EVAL_DIMENSIONS.map((d) => scores[d.key] ?? 0)
  return vals.reduce((a, b) => a + b, 0) / vals.length
}

export function BadcaseLab({ lang, onZoomImage }: BadcaseLabProps) {
  const [category, setCategory] = useState<'all' | BadcaseCategory>('all')
  const [selectedId, setSelectedId] = useState<string>(BADCASES[0].id)
  const [copiedCmd, setCopiedCmd] = useState(false)

  const filtered = useMemo(() => {
    if (category === 'all') return BADCASES
    return BADCASES.filter((b) => b.category === category)
  }, [category])

  const active = useMemo(() => {
    return filtered.find((b) => b.id === selectedId) ?? filtered[0] ?? BADCASES[0]
  }, [filtered, selectedId])

  const beforeAvg = avgScore(active.scoresBefore)
  const afterAvg = avgScore(active.scoresAfter)

  const handleCopyCli = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd)
      setCopiedCmd(true)
      setTimeout(() => setCopiedCmd(false), 1800)
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <section id="eval-lab" className="border-b border-white/[0.07] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-300">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? 'PILLAR 01 · 核心评测资产' : 'PILLAR 01 · CORE EVALUATION ASSET'}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {lang === 'zh'
                ? 'AI 视频质量评测与 Badcase 对比实验室'
                : 'AI Video Quality Eval & Badcase Attribution Lab'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              {lang === 'zh'
                ? '不讲空泛方法论——以下 6 条全部来自真实出片与工具研发的一手翻车现场，完整保留「问题画面 → 根因定位 → Prompt/参数 Diff → 10 维前后量化打分 → 沉淀资产」。'
                : 'Zero generic theory—all 6 cases come from real video production & studio builds, preserving visual evidence, root-cause diagnosis, Prompt/Payload Diffs, 10-dim score deltas, and reusable assets.'}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.id)
                    const nextList =
                      cat.id === 'all'
                        ? BADCASES
                        : BADCASES.filter((b) => b.category === cat.id)
                    if (nextList.length > 0 && !nextList.some((b) => b.id === selectedId)) {
                      setSelectedId(nextList[0].id)
                    }
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                      : 'border-white/10 bg-[#10141C] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              )
            })}
          </div>
        </div>

        {/* Master-Detail Lab Bench */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left Selector Rail */}
          <div className="space-y-2.5 lg:col-span-4">
            {filtered.map((item) => {
              const isSelected = item.id === active.id
              const bAvg = avgScore(item.scoresBefore)
              const aAvg = avgScore(item.scoresAfter)
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-amber-400/50 bg-[#141923] shadow-lg shadow-amber-500/5'
                      : 'border-white/[0.07] bg-[#0E1219] hover:border-white/20 hover:bg-[#121721]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span
                        className={`rounded px-1.5 py-0.5 font-semibold ${
                          isSelected
                            ? 'bg-amber-400 text-zinc-950'
                            : 'bg-white/[0.07] text-zinc-300'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="text-zinc-400">{item.categoryLabel[lang]}</span>
                    </div>
                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                      {bAvg.toFixed(1)}→{aAvg.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-sm font-semibold leading-snug text-white">
                    {item.title[lang]}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500">
                    <span>{item.project[lang]}</span>
                    <span className="font-mono text-zinc-400">{item.severity}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right Detailed Film Lab Inspector */}
          <div className="space-y-6 rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6 lg:col-span-8">
            {/* Case Header */}
            <div className="border-b border-white/[0.08] pb-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded bg-amber-400/20 px-2 py-0.5 font-semibold text-amber-300">
                    {active.code}
                  </span>
                  <span className="rounded bg-rose-500/15 px-2 py-0.5 text-rose-300">
                    {active.severity}
                  </span>
                  <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-zinc-300">
                    {active.model}
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                  <span>{lang === 'zh' ? '综合评分' : 'Eval Score'}:</span>
                  <span className="text-rose-300 line-through">{beforeAvg.toFixed(1)}</span>
                  <span>→</span>
                  <span className="font-bold text-emerald-200">{afterAvg.toFixed(1)} / 5.0</span>
                </div>
              </div>

              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                {active.title[lang]}
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">{active.subtitle[lang]}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.08] bg-[#0A0D13] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Evidence Comparison */}
            <BeforeAfterSlider
              key={active.id}
              mode={active.visualMode}
              beforeImage={active.beforeImage}
              afterImage={active.afterImage}
              beforeLabel={active.beforeLabel[lang]}
              afterLabel={active.afterLabel[lang]}
              lang={lang}
              onZoom={onZoomImage}
            />

            {/* Optional Measured Color Swatches (BC-04) */}
            {active.swatches && (
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4">
                <div className="mb-3 flex items-center justify-between font-mono text-xs text-amber-300">
                  <span>
                    {lang === 'zh'
                      ? '实测 IP 基准色板（取样自奶蛙参考图，替代盲抽赌色）'
                      : 'Measured Hex Palette Ground Truth (Replacing Random Rerolls)'}
                  </span>
                  <span className="text-zinc-500">HEX GROUND TRUTH</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {active.swatches.map((sw) => (
                    <div
                      key={sw.hex}
                      className="flex items-center gap-2.5 rounded-lg border border-white/[0.07] bg-[#11151E] p-2"
                    >
                      <span
                        style={{ backgroundColor: sw.hex }}
                        className="h-8 w-8 shrink-0 rounded-md border border-white/20 shadow-inner"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-white">
                          {sw.part[lang]}
                        </div>
                        <div className="font-mono text-[11px] text-zinc-400">{sw.hex}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3-Column Attribution Cards */}
            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>{lang === 'zh' ? '翻车现象' : 'Failure Symptom'}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  <RichText text={active.symptom[lang]} />
                </p>
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-950/15 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{lang === 'zh' ? '根因归因' : 'Root Cause'}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  <RichText text={active.rootCause[lang]} />
                </p>
              </div>

              <div className="rounded-xl border border-teal-500/20 bg-teal-950/15 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-300">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{lang === 'zh' ? '修复解法' : 'Verified Fix'}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  <RichText text={active.fixStrategy[lang]} />
                </p>
              </div>
            </div>

            {/* Prompt / Payload Diff Viewer */}
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080A0F]">
              <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0D1118] px-4 py-2.5">
                <span className="font-mono text-xs font-medium text-zinc-200">
                  {active.promptDiffTitle[lang]}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">DIFF VIEW</span>
              </div>
              <div className="space-y-1.5 p-4 font-mono text-xs leading-relaxed">
                {active.promptDiff.map((line, i) => (
                  <div
                    key={i}
                    className={`rounded px-2.5 py-1.5 ${
                      line.type === 'removed'
                        ? 'border-l-2 border-rose-400 bg-rose-500/10 text-rose-200/90'
                        : line.type === 'added'
                        ? 'border-l-2 border-emerald-400 bg-emerald-500/10 text-emerald-200'
                        : 'text-zinc-400'
                    }`}
                  >
                    {line.text}
                  </div>
                ))}
              </div>

              {active.cliCommand && (
                <div className="border-t border-white/[0.07] bg-[#0B0E15] px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-amber-300">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>FFmpeg Grade Command</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCli(active.cliCommand!)}
                      className="inline-flex items-center gap-1 rounded border border-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-300 hover:bg-white/10"
                    >
                      {copiedCmd ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedCmd ? (lang === 'zh' ? '已复制' : 'Copied') : (lang === 'zh' ? '复制命令' : 'Copy')}</span>
                    </button>
                  </div>
                  <pre className="mt-2 overflow-x-auto font-mono text-xs text-zinc-300">
                    {active.cliCommand}
                  </pre>
                </div>
              )}
            </div>

            {/* 10-Dimension Quantitative Radar + Delta */}
            <div className="rounded-xl border border-white/[0.08] bg-[#0C0F16] p-4 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-white">
                  {lang === 'zh'
                    ? '10 维度质量评测前后对比（1–5 分）'
                    : '10-Dimension Quality Evaluation Delta (1–5 Scale)'}
                </h4>
                <span className="font-mono text-[11px] text-zinc-500">
                  {lang === 'zh' ? '对齐 AI 内容与创作 Agent 岗位评测标准' : 'Aligned with AI Video Agent Eval Rubric'}
                </span>
              </div>
              <RadarCompareChart
                before={active.scoresBefore}
                after={active.scoresAfter}
                lang={lang}
              />
            </div>

            {/* Codified Asset Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs">
              <span className="font-semibold text-amber-300">
                {lang === 'zh' ? '沉淀可复用资产：' : 'Codified Asset:'}
              </span>
              <span className="font-mono text-zinc-200">
                <RichText text={active.reusableAsset[lang]} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
