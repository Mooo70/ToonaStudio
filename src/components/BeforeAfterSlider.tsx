import { MoveHorizontal, ZoomIn } from 'lucide-react'
import { useState } from 'react'
import type { Lang } from '../types'

interface BeforeAfterSliderProps {
  mode: 'slider' | 'side-by-side' | 'single'
  beforeImage: string
  afterImage: string
  beforeLabel: string
  afterLabel: string
  lang: Lang
  onZoom?: (src: string, caption: string) => void
}

export function BeforeAfterSlider({
  mode,
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  lang,
  onZoom,
}: BeforeAfterSliderProps) {
  const [split, setSplit] = useState(50)

  if (mode === 'single') {
    return (
      <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#07090C]">
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0D1017] px-3 py-2 font-mono text-[11px]">
          <span className="text-teal-300">{afterLabel}</span>
          {onZoom && (
            <button
              type="button"
              onClick={() => onZoom(afterImage, afterLabel)}
              className="inline-flex items-center gap-1 text-zinc-400 hover:text-white"
            >
              <ZoomIn className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '放大' : 'Zoom'}</span>
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => onZoom?.(afterImage, afterLabel)}
          className="block w-full cursor-zoom-in overflow-hidden bg-[#07090C]"
        >
          <img
            src={afterImage}
            alt={afterLabel}
            className="max-h-[380px] w-full object-contain"
          />
        </button>
      </div>
    )
  }

  if (mode === 'side-by-side') {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { src: beforeImage, label: beforeLabel, badge: 'STAGE A', accent: 'text-amber-300' },
          { src: afterImage, label: afterLabel, badge: 'STAGE B', accent: 'text-teal-300' },
        ].map((item, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-xl border border-white/10 bg-[#07090C]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0D1017] px-3 py-2 font-mono text-[11px]">
              <span className={item.accent}>{item.label}</span>
              <span className="text-zinc-500">{item.badge}</span>
            </div>
            <button
              type="button"
              onClick={() => onZoom?.(item.src, item.label)}
              className="block w-full cursor-zoom-in bg-[#07090C] p-2"
            >
              <img
                src={item.src}
                alt={item.label}
                className="mx-auto max-h-[340px] w-full rounded object-contain"
              />
            </button>
          </div>
        ))}
      </div>
    )
  }

  // Interactive before/after comparison slider
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#07090C]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-[#0D1017] px-3 py-2 font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300">
            {lang === 'zh' ? '修复前' : 'BEFORE'}
          </span>
          <span className="text-zinc-300">{beforeLabel}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-zinc-300">{afterLabel}</span>
          <span className="rounded bg-teal-500/15 px-1.5 py-0.5 text-teal-300">
            {lang === 'zh' ? '修复后' : 'AFTER'}
          </span>
        </div>
      </div>

      <div className="relative mx-auto flex h-[340px] w-full select-none items-center justify-center overflow-hidden bg-[#06080B] sm:h-[400px]">
        {/* After image (bottom full layer) */}
        <img
          src={afterImage}
          alt={afterLabel}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain"
        />

        {/* Before image (clipped left layer) */}
        <img
          src={beforeImage}
          alt={beforeLabel}
          draggable={false}
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain"
        />

        {/* Divider line + handle */}
        <div
          style={{ left: `${split}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.8)]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-300 bg-[#090B0E]/90 text-amber-300 shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Invisible full-area range input for effortless mouse + touch dragging */}
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={lang === 'zh' ? '拖动对比修复前后画面' : 'Drag to compare before and after'}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#0B0E14] px-3 py-2 text-[11px] text-zinc-400">
        <span>
          {lang === 'zh'
            ? '左右拖动画面滑块，实时对比问题版与修复版'
            : 'Drag horizontally across the frame to compare Before vs. After'}
        </span>
        <div className="flex items-center gap-2 font-mono">
          <button
            type="button"
            onClick={() => setSplit(100)}
            className="rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-rose-300"
          >
            {lang === 'zh' ? '纯看前' : 'Before'}
          </button>
          <button
            type="button"
            onClick={() => setSplit(50)}
            className="rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-amber-300"
          >
            50/50
          </button>
          <button
            type="button"
            onClick={() => setSplit(0)}
            className="rounded px-1.5 py-0.5 hover:bg-white/10 hover:text-teal-300"
          >
            {lang === 'zh' ? '纯看后' : 'After'}
          </button>
        </div>
      </div>
    </div>
  )
}
