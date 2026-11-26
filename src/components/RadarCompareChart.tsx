import { EVAL_DIMENSIONS } from '../data/badcases'
import type { EvalDimensionKey, Lang } from '../types'

interface RadarCompareChartProps {
  before: Record<EvalDimensionKey, number>
  after: Record<EvalDimensionKey, number>
  lang: Lang
}

export function RadarCompareChart({ before, after, lang }: RadarCompareChartProps) {
  const size = 280
  const cx = size / 2
  const cy = size / 2
  const maxR = 96
  const levels = [1, 2, 3, 4, 5]
  const count = EVAL_DIMENSIONS.length

  const pointAt = (index: number, value: number, radiusScale = 1) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2
    const r = (value / 5) * maxR * radiusScale
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    }
  }

  const polygonPoints = (scores: Record<EvalDimensionKey, number>) =>
    EVAL_DIMENSIONS.map((dim, i) => {
      const p = pointAt(i, scores[dim.key])
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    }).join(' ')

  const avgBefore =
    EVAL_DIMENSIONS.reduce((sum, d) => sum + before[d.key], 0) / count
  const avgAfter =
    EVAL_DIMENSIONS.reduce((sum, d) => sum + after[d.key], 0) / count

  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
      {/* SVG Radar */}
      <div className="flex flex-col items-center lg:col-span-5">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="h-64 w-64 max-w-full overflow-visible sm:h-72 sm:w-72"
        >
          {/* Grid rings */}
          {levels.map((lvl) => (
            <polygon
              key={lvl}
              points={EVAL_DIMENSIONS.map((_, i) => {
                const p = pointAt(i, lvl)
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
              }).join(' ')}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={lvl === 5 ? 1.2 : 0.8}
            />
          ))}

          {/* Spokes */}
          {EVAL_DIMENSIONS.map((dim, i) => {
            const p = pointAt(i, 5)
            const lp = pointAt(i, 5, 1.25)
            return (
              <g key={dim.key}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={p.x}
                  y2={p.y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth={0.8}
                />
                <text
                  x={lp.x}
                  y={lp.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-zinc-400 text-[9.5px]"
                >
                  {dim.shortLabel[lang]}
                </text>
              </g>
            )
          })}

          {/* Before polygon */}
          <polygon
            points={polygonPoints(before)}
            fill="rgba(244, 63, 94, 0.14)"
            stroke="#FB7185"
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />

          {/* After polygon */}
          <polygon
            points={polygonPoints(after)}
            fill="rgba(20, 184, 166, 0.22)"
            stroke="#2DD4BF"
            strokeWidth={2}
          />

          {/* After dots */}
          {EVAL_DIMENSIONS.map((dim, i) => {
            const p = pointAt(i, after[dim.key])
            return (
              <circle
                key={dim.key}
                cx={p.x}
                cy={p.y}
                r={2.8}
                fill="#2DD4BF"
                stroke="#090B0E"
                strokeWidth={1}
              />
            )
          })}
        </svg>

        <div className="mt-2 flex items-center gap-4 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 text-rose-300">
            <span className="inline-block h-2 w-3 rounded-sm border border-dashed border-rose-400 bg-rose-500/25" />
            {lang === 'zh' ? '修复前' : 'Before'} {avgBefore.toFixed(1)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-teal-300">
            <span className="inline-block h-2 w-3 rounded-sm border border-teal-400 bg-teal-400/30" />
            {lang === 'zh' ? '修复后' : 'After'} {avgAfter.toFixed(1)}
          </span>
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
            +{(avgAfter - avgBefore).toFixed(1)}
          </span>
        </div>
      </div>

      {/* Dimension Delta Bars */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-7">
        {EVAL_DIMENSIONS.map((dim) => {
          const b = before[dim.key]
          const a = after[dim.key]
          const diff = a - b
          return (
            <div
              key={dim.key}
              className="rounded-lg border border-white/[0.06] bg-[#0B0E14] px-3 py-2"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-200">{dim.label[lang]}</span>
                <span className="font-mono text-[11px]">
                  <span className="text-rose-300/80">{b}</span>
                  <span className="mx-1 text-zinc-600">→</span>
                  <span className="font-semibold text-teal-300">{a}</span>
                  {diff > 0 && (
                    <span className="ml-1.5 text-emerald-400">+{diff}</span>
                  )}
                </span>
              </div>
              <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  style={{ width: `${(b / 5) * 100}%` }}
                  className="bg-rose-400/50"
                />
                {diff > 0 && (
                  <div
                    style={{ width: `${(diff / 5) * 100}%` }}
                    className="bg-teal-400"
                  />
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
