import { ChevronLeft, ChevronRight, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Lang, LightboxPayload } from '../../types'

interface ImageLightboxProps {
  payload: LightboxPayload | null
  lang: Lang
  onClose: () => void
  onChangeIndex: (nextIndex: number) => void
}

export function ImageLightbox({
  payload,
  lang,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null)

  useEffect(() => {
    setScale(1)
    setOffset({ x: 0, y: 0 })
  }, [payload?.index, payload?.items])

  useEffect(() => {
    if (!payload) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && payload.items.length > 1) {
        onChangeIndex((payload.index + 1) % payload.items.length)
      }
      if (e.key === 'ArrowLeft' && payload.items.length > 1) {
        onChangeIndex((payload.index - 1 + payload.items.length) % payload.items.length)
      }
      if (e.key === '+' || e.key === '=') {
        setScale((s) => Math.min(3, +(s + 0.25).toFixed(2)))
      }
      if (e.key === '-') {
        setScale((s) => Math.max(0.5, +(s - 0.25).toFixed(2)))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [payload, onClose, onChangeIndex])

  if (!payload) return null
  const current = payload.items[payload.index]
  if (!current) return null

  const zoomIn = () => setScale((s) => Math.min(3, +(s + 0.25).toFixed(2)))
  const zoomOut = () => {
    setScale((s) => {
      const next = Math.max(0.5, +(s - 0.25).toFixed(2))
      if (next <= 1) setOffset({ x: 0, y: 0 })
      return next
    })
  }
  const resetZoom = () => {
    setScale(1)
    setOffset({ x: 0, y: 0 })
  }

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    if (e.deltaY < 0) zoomIn()
    else zoomOut()
  }

  const handlePointerDown = (e: React.PointerEvent) => {
    if (scale <= 1) return
    e.preventDefault()
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: offset.x, oy: offset.y }
    const onMove = (ev: PointerEvent) => {
      if (!dragRef.current) return
      setOffset({
        x: dragRef.current.ox + (ev.clientX - dragRef.current.sx),
        y: dragRef.current.oy + (ev.clientY - dragRef.current.sy),
      })
    }
    const onUp = () => {
      dragRef.current = null
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  return (
    <div
      onClick={onClose}
      onWheel={handleWheel}
      className="fixed inset-0 z-[90] flex flex-col bg-[#0b0c0e]/92 backdrop-blur-xl"
    >
      {/* Top Toolbar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-12 shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#121417]/90 px-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span className="rounded-md border border-[#7db096]/25 bg-[#182620] px-2 py-0.5 font-mono text-[11px] text-[#88b89f]">
            {payload.index + 1} / {payload.items.length}
          </span>
          <span className="truncate text-xs text-[#e4e4e7]">{current.caption}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={zoomOut}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#d4d4d8] transition-colors hover:bg-white/[0.10]"
            title={lang === 'zh' ? '缩小' : 'Zoom Out'}
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[48px] text-center font-mono text-xs text-[#a1a1aa]">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#d4d4d8] transition-colors hover:bg-white/[0.10]"
            title={lang === 'zh' ? '放大' : 'Zoom In'}
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={resetZoom}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-[#d4d4d8] transition-colors hover:bg-white/[0.10]"
            title={lang === 'zh' ? '重置缩放' : 'Reset'}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-2 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.10] bg-white/[0.06] text-white transition-colors hover:border-[#d95b5b]/50 hover:bg-[#d95b5b]/80"
            title="ESC"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-6">
        {payload.items.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onChangeIndex((payload.index - 1 + payload.items.length) % payload.items.length)
              }}
              className="absolute left-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#121417]/80 text-[#f4f4f5] backdrop-blur-md transition-all hover:scale-105 hover:border-[#7db096]/45 hover:bg-[#182620] hover:text-[#88b89f]"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onChangeIndex((payload.index + 1) % payload.items.length)
              }}
              className="absolute right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#121417]/80 text-[#f4f4f5] backdrop-blur-md transition-all hover:scale-105 hover:border-[#7db096]/45 hover:bg-[#182620] hover:text-[#88b89f]"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <img
          src={current.src}
          alt={current.caption}
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => e.stopPropagation()}
          onPointerDown={handlePointerDown}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            cursor: scale > 1 ? 'grab' : 'zoom-in',
          }}
          onDoubleClick={(e) => {
            e.stopPropagation()
            if (scale > 1) resetZoom()
            else setScale(2)
          }}
          className="media-protected max-h-[82vh] max-w-[88vw] rounded-xl object-contain shadow-2xl transition-transform duration-150 ease-out"
        />
      </div>

      {/* Bottom Hint */}
      <div className="flex h-9 shrink-0 items-center justify-center border-t border-white/[0.06] bg-[#0b0c0e]/70 font-mono text-[11px] text-[#71717a]">
        {lang === 'zh'
          ? '滚轮或双击缩放 · 放大后可拖拽平移 · ← → 切换图片 · ESC 关闭'
          : 'Scroll or double-click to zoom · Drag to pan · ← → to navigate · ESC to close'}
      </div>
    </div>
  )
}
