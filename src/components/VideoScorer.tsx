import { Check, Copy, RotateCcw, Sliders, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import { EVAL_DIMENSIONS } from '../data/badcases'
import type { EvalDimensionKey, Lang } from '../types'

interface VideoScorerProps {
  lang: Lang
}

const DEFAULT_SCORES: Record<EvalDimensionKey, number> = {
  character: 4,
  motion: 3,
  continuity: 4,
  composition: 4,
  style: 4,
  lipsync: 3,
  emotion: 4,
  textAccuracy: 4,
  audioSync: 4,
  commercial: 3,
}

const PRESET_VIRAL: Record<EvalDimensionKey, number> = {
  character: 5,
  motion: 5,
  continuity: 5,
  composition: 5,
  style: 5,
  lipsync: 4,
  emotion: 5,
  textAccuracy: 5,
  audioSync: 5,
  commercial: 5,
}

const PRESET_BADCASE: Record<EvalDimensionKey, number> = {
  character: 2,
  motion: 2,
  continuity: 2,
  composition: 3,
  style: 3,
  lipsync: 3,
  emotion: 2,
  textAccuracy: 2,
  audioSync: 3,
  commercial: 1,
}

export function VideoScorer({ lang }: VideoScorerProps) {
  const [title, setTitle] = useState('Seedance 2.5 · 新角色转场样片 v1')
  const [model, setModel] = useState('Seedance 2.5 (1080p / 9:16)')
  const [scores, setScores] = useState<Record<EvalDimensionKey, number>>(DEFAULT_SCORES)
  const [copied, setCopied] = useState(false)

  const stats = useMemo(() => {
    const entries = EVAL_DIMENSIONS.map((d) => ({
      dim: d,
      val: scores[d.key],
    }))
    const total = entries.reduce((s, e) => s + e.val, 0)
    const avg = total / entries.length
    const weakest = [...entries].sort((a, b) => a.val - b.val).slice(0, 3)

    let grade: 'S' | 'A' | 'B' | 'C' = 'B'
    let gradeLabel = { zh: 'B · 需针对性修补', en: 'B · Targeted Fixes Needed' }
    let verdict = {
      zh: '核心框架可行，建议围绕下方最弱的 2–3 个维度做局部 Prompt/参考图迭代，不建议盲目全盘重抽。',
      en: 'Core structure works. Iterate specifically on the weakest 2–3 dimensions rather than blind rerolling.',
    }
    let badgeClass = 'border-amber-400/35 bg-amber-400/15 text-amber-300'

    if (avg >= 4.4 && weakest[0].val >= 4) {
      grade = 'S'
      gradeLabel = { zh: 'S · 商业发布级', en: 'S · Production Ready' }
      verdict = {
        zh: '各维度无明显木桶短板，可直接走超分/补帧终剪发布，并沉淀为成功模板。',
        en: 'No major bottlenecks. Ready for final upscale/interpolation delivery and template archiving.',
      }
      badgeClass = 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
    } else if (avg >= 3.6 && weakest[0].val >= 3) {
      grade = 'A'
      gradeLabel = { zh: 'A · 轻微后期可发', en: 'A · Publish After Light Polish' }
      verdict = {
        zh: '整体达标，优先用后期手段（HSV 校色 / 局部剪辑 / 音频重混）修补短板，性价比高于重新抽卡。',
        en: 'Solid cut. Patch minor gaps in post (HSV grading / trim / audio remix) instead of burning more gen credits.',
      }
      badgeClass = 'border-teal-400/40 bg-teal-500/15 text-teal-300'
    } else if (avg < 2.8 || weakest[0].val <= 1) {
      grade = 'C'
      gradeLabel = { zh: 'C · 建议拆段/重构', en: 'C · Split Shots / Rethink' }
      verdict = {
        zh: '存在一票否决级缺陷（风控/严重崩坏/不可商用），停止微调同版 Prompt，改做单变量二分定位或拆两段生成。',
        en: 'Contains blocker defects. Stop tweaking this prompt—run single-variable binary isolation or split into A/B segments.',
      }
      badgeClass = 'border-rose-400/40 bg-rose-500/15 text-rose-300'
    }

    return { total, avg, weakest, grade, gradeLabel, verdict, badgeClass }
  }, [scores])

  const markdownReport = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10)
    const rows = EVAL_DIMENSIONS.map(
      (d) => `| ${d.label.zh} (${d.label.en}) | ${scores[d.key]} / 5 | ${d.hint.zh} |`
    ).join('\n')

    const weakList = stats.weakest
      .map((w) => `- **${w.dim.label.zh}** (${w.val}/5): ${w.dim.hint.zh}`)
      .join('\n')

    return `---
type: video_eval
date: ${today}
model: ${model}
score_avg: ${stats.avg.toFixed(2)}
grade: ${stats.grade}
---

# 视频质量评测报告：${title}

- **综合均分**：${stats.avg.toFixed(2)} / 5.0（总分 ${stats.total} / 50）
- **评级判定**：${stats.gradeLabel.zh}
- **行动建议**：${stats.verdict.zh}

## 10 维度打分明细
| 维度 | 评分 | 判定基准 |
| :--- | :---: | :--- |
${rows}

## 优先改进短板（TOP 3）
${weakList}
`
  }, [title, model, scores, stats])

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(markdownReport)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section id="scorer" className="border-b border-white/[0.07] bg-[#0B0E14]/65 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-teal-300">
              <Sliders className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? 'INTERACTIVE TOOL · 在线评测台' : 'INTERACTIVE TOOL · LIVE SCORER'}</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {lang === 'zh'
                ? '10 维度 AI 视频质量在线评分器'
                : 'Interactive 10-Dimension AI Video Quality Scorer'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              {lang === 'zh'
                ? '把评测标准直接做成可用工具：面试官或创作者可拖动滑块模拟评估任意 AI 样片，实时生成木桶短板诊断与「是否值得继续迭代」决策，一键复制标准 Markdown 回填 Obsidian。'
                : 'Try the rubric live: score any AI video sample across 10 dimensions to get instant bottleneck diagnostics, iterate-vs-split verdict, and 1-click Obsidian Markdown export.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setTitle(lang === 'zh' ? '《奶蛙的祝福》超分补帧终版' : 'Naiwa Blessing Final Cut')
                setModel('Seedance 2.5 + ESRGAN 3x + RIFE')
                setScores(PRESET_VIRAL)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '载入爆款样本' : 'Load Viral Sample'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTitle(lang === 'zh' ? '《蛙变》v8 风控拦截草稿' : 'Wabian v8 Blocked Draft')
                setModel('Seedance 2.5 (8s Single Take)')
                setScores(PRESET_BADCASE)
              }}
              className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
            >
              {lang === 'zh' ? '载入翻车样本' : 'Load Badcase Draft'}
            </button>

            <button
              type="button"
              onClick={() => setScores(DEFAULT_SCORES)}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-[#11151E] px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '重置' : 'Reset'}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left Sliders */}
          <div className="rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6 lg:col-span-7">
            <div className="grid gap-3 border-b border-white/[0.07] pb-5 sm:grid-cols-2">
              <label className="block">
                <span className="font-mono text-[11px] uppercase text-zinc-400">
                  {lang === 'zh' ? '待测样片名称' : 'Sample Title'}
                </span>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#090B0E] px-3 py-2 text-sm text-white outline-none focus:border-amber-400/50"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] uppercase text-zinc-400">
                  {lang === 'zh' ? '模型与参数' : 'Model & Params'}
                </span>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#090B0E] px-3 py-2 text-sm text-white outline-none focus:border-amber-400/50"
                />
              </label>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {EVAL_DIMENSIONS.map((dim) => {
                const val = scores[dim.key]
                return (
                  <div
                    key={dim.key}
                    className="rounded-xl border border-white/[0.06] bg-[#0B0E14] p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">
                        {dim.label[lang]}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-xs font-bold ${
                          val >= 4
                            ? 'bg-teal-500/15 text-teal-300'
                            : val === 3
                            ? 'bg-amber-400/15 text-amber-300'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {val} / 5
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">{dim.hint[lang]}</p>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={val}
                      onChange={(e) =>
                        setScores((prev) => ({ ...prev, [dim.key]: Number(e.target.value) }))
                      }
                      className="lab-slider mt-3 w-full"
                    />
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Live Diagnosis & Obsidian Export */}
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {lang === 'zh' ? '实时综合得分' : 'Live Composite Score'}
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-bold text-white">
                      {stats.avg.toFixed(1)}
                    </span>
                    <span className="font-mono text-sm text-zinc-500">
                      / 5.0 ({stats.total}/50)
                    </span>
                  </div>
                </div>
                <span className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold ${stats.badgeClass}`}>
                  {stats.gradeLabel[lang]}
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#0B0E14] p-4">
                <div className="font-mono text-[11px] uppercase text-amber-300">
                  {lang === 'zh' ? '迭代决策建议' : 'Action Verdict'}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                  {stats.verdict[lang]}
                </p>
              </div>

              <div className="mt-4">
                <div className="font-mono text-[11px] uppercase text-zinc-400">
                  {lang === 'zh' ? '优先修复短板（最弱 TOP 3）' : 'Top 3 Bottlenecks to Fix'}
                </div>
                <div className="mt-2 space-y-2">
                  {stats.weakest.map(({ dim, val }) => (
                    <div
                      key={dim.key}
                      className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0B0E14] px-3 py-2 text-xs"
                    >
                      <span className="text-zinc-200">{dim.label[lang]}</span>
                      <span className="font-mono text-rose-300">{val} / 5</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.07] pt-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[11px] text-zinc-400">
                  Obsidian Markdown Preview
                </span>
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>
                    {copied
                      ? lang === 'zh'
                        ? '已复制 Obsidian 报告'
                        : 'Copied Markdown'
                      : lang === 'zh'
                      ? '一键复制 Obsidian 评测报告'
                      : 'Copy Obsidian Markdown'}
                  </span>
                </button>
              </div>
              <pre className="max-h-40 overflow-auto rounded-lg border border-white/[0.06] bg-[#07090D] p-3 font-mono text-[11px] leading-relaxed text-zinc-400">
                {markdownReport}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
