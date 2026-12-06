import { Maximize2, Minimize2, Minus, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { ThemeMode } from '../../types'

interface OSWindowProps {
  title: string
  subtitle?: string
  theme: ThemeMode
  zIndex: number
  isActive: boolean
  defaultWidth?: number
  defaultHeight?: number
  offsetX?: number
  offsetY?: number
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  headerExtra?: ReactNode
  children: ReactNode
}

export function OSWindow({
  title,
  theme,
  zIndex,
  isActive,
  defaultWidth = 980,
  defaultHeight = 640,
  offsetX = 0,
  offsetY = 0,
  onFocus,
  onClose,
  onMinimize,
  headerExtra,
  children,
}: OSWindowProps) {
  const isDark = theme === 'dark'
  const [maximized, setMaximized] = useState(false)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )

  const [pos, setPos] = useState(() => {
    if (typeof window === 'undefined') return { x: 120, y: 52 }
    const w = Math.min(defaultWidth, window.innerWidth - 130)
    const h = Math.min(defaultHeight, window.innerHeight - 134)
    const cx = Math.max(108, Math.round((window.innerWidth - w) / 2) + offsetX)
    const cy = Math.max(46, Math.round((window.innerHeight - h) / 2) - 10 + offsetY)
    return { x: cx, y: cy }
  })

  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null,
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (maximized || isMobile) return
    if ((e.target as HTMLElement).closest('button')) return
    onFocus()
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    }
    const onMove = (ev: PointerEvent) => {
      if (!dragRef.current) return
      const nextX = dragRef.current.origX + (ev.clientX - dragRef.current.startX)
      const nextY = dragRef.current.origY + (ev.clientY - dragRef.current.startY)
      const clampedX = Math.max(-240, Math.min(window.innerWidth - 160, nextX))
      const clampedY = Math.max(40, Math.min(window.innerHeight - 120, nextY))
      setPos({ x: clampedX, y: clampedY })
    }
    const onUp = () => {
      dragRef.current = null
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  }

  const effectiveMax = maximized || isMobile

  const style: React.CSSProperties = effectiveMax
    ? {
        zIndex,
        top: 42,
        left: isMobile ? 8 : 16,
        right: isMobile ? 8 : 16,
        bottom: isMobile ? 74 : 84,
      }
    : {
        zIndex,
        left: pos.x,
        top: pos.y,
        width: `min(${defaultWidth}px, calc(100vw - 136px))`,
        height: `min(${defaultHeight}px, calc(100dvh - 140px))`,
      }

  const inactiveLightBg = isDark ? 'bg-[#383b42]' : 'bg-[#d6d3cb]'

  return (
    <section
      onMouseDown={onFocus}
      style={style}
      className={`os-window-enter fixed flex flex-col overflow-hidden rounded-[18px] border backdrop-blur-2xl transition-[box-shadow,border-color,background-color] duration-200 ${
        isDark
          ? isActive
            ? 'glass-window-dark-active border-white/[0.13] bg-[#121417]/88'
            : 'glass-window-dark-inactive border-white/[0.07] bg-[#121417]/74'
          : isActive
            ? 'glass-window-light-active border-zinc-900/[0.12] bg-white/92'
            : 'glass-window-light-inactive border-zinc-900/[0.08] bg-white/80'
      }`}
    >
      {/* macOS Title Bar */}
      <div
        onPointerDown={handlePointerDown}
        onDoubleClick={() => !isMobile && setMaximized((m) => !m)}
        className={`group/bar flex h-11 shrink-0 select-none items-center justify-between border-b px-4 ${
          effectiveMax ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        } ${
          isDark
            ? 'border-white/[0.07] bg-white/[0.02]'
            : 'border-zinc-900/[0.07] bg-[#f7f6f2]/60'
        }`}
      >
        {/* Traffic lights: authentic desaturation on background windows */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`group flex h-3 w-3 items-center justify-center rounded-full text-[#4D0000] transition-all hover:brightness-110 ${
              isActive
                ? 'bg-[#FF5F56]'
                : `${inactiveLightBg} group-hover/bar:bg-[#FF5F56]`
            }`}
          >
            <X className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
          <button
            type="button"
            onClick={onMinimize}
            aria-label="Minimize"
            className={`group flex h-3 w-3 items-center justify-center rounded-full text-[#664100] transition-all hover:brightness-110 ${
              isActive
                ? 'bg-[#FFBD2E]'
                : `${inactiveLightBg} group-hover/bar:bg-[#FFBD2E]`
            }`}
          >
            <Minus className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
          <button
            type="button"
            onClick={() => setMaximized((m) => !m)}
            aria-label="Toggle Fullscreen"
            className={`group flex h-3 w-3 items-center justify-center rounded-full text-[#004D0F] transition-all hover:brightness-110 ${
              isActive
                ? 'bg-[#27C93F]'
                : `${inactiveLightBg} group-hover/bar:bg-[#27C93F]`
            }`}
          >
            {maximized ? (
              <Minimize2 className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" />
            ) : (
              <Maximize2 className="h-2 w-2 opacity-0 transition-opacity group-hover:opacity-100" />
            )}
          </button>
        </div>

        {/* Center Title */}
        <div className="flex items-center justify-center truncate px-3">
          <span
            className={`truncate font-display text-xs font-medium tracking-wide transition-colors ${
              isDark
                ? isActive
                  ? 'text-[#f4f4f5]'
                  : 'text-[#71717a]'
                : isActive
                  ? 'text-zinc-900'
                  : 'text-zinc-400'
            }`}
          >
            {title}
          </span>
        </div>

        {/* Right slot */}
        <div className="flex min-w-[52px] items-center justify-end gap-1.5">{headerExtra}</div>
      </div>

      {/* Window Body */}
      <div className="os-scroll relative flex-1 overflow-y-auto overflow-x-hidden">{children}</div>
    </section>
  )
}
