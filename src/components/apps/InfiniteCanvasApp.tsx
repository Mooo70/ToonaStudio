import { Hand, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'
import { useRef, useState } from 'react'
import { CANVAS_ITEMS } from '../../data/osData'
import type { Lang, LightboxPayload, ThemeMode } from '../../types'

interface InfiniteCanvasAppProps {
  theme: ThemeMode
  lang: Lang
  onOpenLightbox: (payload: LightboxPayload) => void
}

export function InfiniteCanvasApp({
  theme,
  lang,
  onOpenLightbox,
}: InfiniteCanvasAppProps) {
  const isDark = theme === 'dark'
  const [scale, setScale] = useState(0.74)
  const [pan, setPan] = useState({ x: 24, y: 18 })
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null)
  const movedRef = useRef(false)

  const imageItems = CANVAS_ITEMS.filter((c) => c.kind === 'image' && c.src)

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return
    setDragging(true)
    movedRef.current = false
    dragRef.current = { sx: e.clientX, sy: e.clientY, ox: pan.x, oy: pan.y }

    const onMove = (ev: PointerEvent) => {
      if (!dragRef.current) return
      const dx = ev.clientX - dragRef.current.sx
      const dy = ev.clientY - dragRef.current.sy
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) movedRef.current = true
      setPan({ x: dragRef.current.ox + dx, y: dragRef.current.oy + dy })
    }

    const onUp = () => {
      setDragging(false)
      dragRef.current = null
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault()
    const delta = e.deltaY < 0 ? 0.08 : -0.08
    setScale((s) => Math.max(0.45, Math.min(1.8, +(s + delta).toFixed(2))))
  }

  const resetView = () => {
    setScale(0.74)
    setPan({ x: 24, y: 18 })
  }

  return (
    <div className="relative flex h-full min-h-[500px] w-full flex-col overflow-hidden">
      {/* Floating Canvas Controls */}
      <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex flex-wrap items-center justify-between gap-2">
        <div
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] backdrop-blur-xl ${
            isDark
              ? 'border-white/12 bg-[#070E1D]/85 text-slate-300'
              : 'border-slate-900/12 bg-white/85 text-slate-700 shadow-sm'
          }`}
        >
          <Hand className="h-3.5 w-3.5 text-sky-400" />
          <span>
            {lang === 'zh'
              ? '按住空白处拖拽平移 · 滚轮缩放 · 点击图片高清查看'
              : 'Drag to pan · Scroll to zoom · Click any image to inspect'}
          </span>
        </div>

        <div
          className={`pointer-events-auto flex items-center gap-1 rounded-full border p-1 backdrop-blur-xl ${
            isDark
              ? 'border-white/12 bg-[#070E1D]/85 text-slate-200'
              : 'border-slate-900/12 bg-white/85 text-slate-700 shadow-sm'
          }`}
        >
          <button
            type="button"
            onClick={() => setScale((s) => Math.max(0.45, +(s - 0.12).toFixed(2)))}
            className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-blue-500/20"
            title={lang === 'zh' ? '缩小' : 'Zoom Out'}
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[44px] text-center font-mono text-[11px]">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => Math.min(1.8, +(s + 0.12).toFixed(2)))}
            className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-blue-500/20"
            title={lang === 'zh' ? '放大' : 'Zoom In'}
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetView}
            className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-blue-500/20"
            title={lang === 'zh' ? '重置视角' : 'Reset View'}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Infinite Canvas Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onWheel={handleWheel}
        className={`relative flex-1 overflow-hidden select-none ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        } ${isDark ? 'bg-[#040812]' : 'bg-[#F3F7FF]'}`}
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(rgba(148,163,184,0.22) 1px, transparent 1px)'
            : 'radial-gradient(rgba(37,99,235,0.2) 1px, transparent 1px)',
          backgroundSize: `${Math.round(28 * scale)}px ${Math.round(28 * scale)}px`,
          backgroundPosition: `${pan.x}px ${pan.y}px`,
        }}
      >
        {CANVAS_ITEMS.length === 0 ? (
          <div className="pointer-events-none flex h-full w-full items-center justify-center p-6">
            <div
              className={`max-w-md rounded-2xl border px-7 py-6 text-center backdrop-blur-xl ${
                isDark
                  ? 'border-white/10 bg-[#081021]/80 text-slate-300'
                  : 'border-slate-900/10 bg-white/85 text-slate-700 shadow-sm'
              }`}
            >
              <div className="font-mono text-[11px] tracking-[0.2em] text-sky-400">
                SPATIAL_BOARD // EMPTY
              </div>
              <div
                className={`mt-2 text-sm font-semibold ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {lang === 'zh' ? '成果与证书画布已留白' : 'Canvas Ready for Your Artifacts'}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                {lang === 'zh'
                  ? '后续上传荣誉证书或精选展板后，这里将以可自由拖拽、缩放的无限画布呈现。'
                  : 'Add certificates or featured visuals anytime to populate this interactive pan & zoom board.'}
              </p>
            </div>
          </div>
        ) : (
        <div
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
            transformOrigin: '0 0',
          }}
          className="relative h-[1180px] w-[1420px] will-change-transform"
        >
          {CANVAS_ITEMS.map((item) => {
            if (item.kind === 'milestone') {
              return (
                <div
                  key={item.id}
                  style={{ left: item.x, top: item.y, width: item.width }}
                  className={`absolute rounded-2xl border bg-gradient-to-br p-5 backdrop-blur-xl shadow-xl ${
                    item.accent ?? 'from-blue-500/20 to-transparent border-sky-400/30'
                  } ${isDark ? 'bg-[#0A1326]/90' : 'bg-white/95'}`}
                >
                  <div className="font-mono text-[10px] tracking-[0.18em] text-sky-400">
                    {item.tag[lang]}
                  </div>
                  <div
                    className={`mt-2 font-display text-2xl font-bold ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {item.metric}
                  </div>
                  <div
                    className={`mt-1 text-sm font-semibold ${
                      isDark ? 'text-slate-100' : 'text-slate-800'
                    }`}
                  >
                    {item.title[lang]}
                  </div>
                  <div className={`mt-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {item.subtitle[lang]}
                  </div>
                </div>
              )
            }

            const imgIndex = imageItems.findIndex((x) => x.id === item.id)
            return (
              <div
                key={item.id}
                style={{ left: item.x, top: item.y, width: item.width }}
                onClick={() => {
                  if (movedRef.current) return
                  if (imgIndex >= 0) {
                    onOpenLightbox({
                      items: imageItems.map((img) => ({
                        src: img.src!,
                        caption: `${img.title[lang]} — ${img.subtitle[lang]}`,
                      })),
                      index: imgIndex,
                    })
                  }
                }}
                className={`group absolute cursor-zoom-in overflow-hidden rounded-2xl border shadow-xl transition-all duration-200 hover:scale-[1.02] ${
                  isDark
                    ? 'border-white/12 bg-[#0A1222] hover:border-sky-400/55'
                    : 'border-slate-900/12 bg-white hover:border-blue-500/55'
                }`}
              >
                <div className="relative overflow-hidden bg-slate-950">
                  <img
                    src={item.src}
                    alt={item.title[lang]}
                    loading="lazy"
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="media-protected w-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full border border-white/15 bg-black/60 px-2 py-0.5 font-mono text-[9px] text-sky-300 backdrop-blur-md">
                    {item.tag[lang]}
                  </span>
                </div>
                <div className="p-3">
                  <div
                    className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}
                  >
                    {item.title[lang]}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{item.subtitle[lang]}</div>
                </div>
              </div>
            )
          })}
        </div>
        )}
      </div>
    </div>
  )
}
