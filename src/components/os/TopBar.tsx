import { Globe, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { Lang, ThemeMode, WindowId } from '../../types'

interface TopBarProps {
  theme: ThemeMode
  lang: Lang
  activeWindow: WindowId | null
  onToggleTheme: () => void
  onToggleLang: () => void
}

const WINDOW_LABELS: Record<WindowId, { zh: string; en: string }> = {
  portfolio: { zh: '作品集', en: 'Portfolio' },
  experience: { zh: '实践经历', en: 'Experience' },
  ai: { zh: 'Toona AI', en: 'Toona AI' },
  about: { zh: '关于我', en: 'About Me' },
  canvas: { zh: '成果无限画布', en: 'Infinite Canvas' },
  pdf: { zh: 'PDF 作品集', en: 'Portfolio PDF' },
}

export function TopBar({
  theme,
  lang,
  activeWindow,
  onToggleTheme,
  onToggleLang,
}: TopBarProps) {
  const [clock, setClock] = useState('')
  const isDark = theme === 'dark'

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setClock(
        now.toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }),
      )
    }
    update()
    const timer = window.setInterval(update, 15000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 flex h-9 items-center justify-between border-b px-4 backdrop-blur-xl transition-colors duration-300 ${
        isDark
          ? 'border-white/[0.07] bg-[#0d0e10]/78 text-[#f4f4f5]'
          : 'border-zinc-900/[0.08] bg-[#f7f6f2]/82 text-[#18181b]'
      }`}
    >
      {/* Left Brand Signature & Breadcrumb */}
      <div className="flex items-center gap-2.5">
        <span
          className={`h-2 w-2 rounded-full ${isDark ? 'bg-[#7db096]' : 'bg-[#3e785d]'}`}
          aria-hidden="true"
        />
        <span className="font-display text-xs font-semibold tracking-tight">
          Toona Studio
        </span>
        {activeWindow && (
          <>
            <span className={`text-xs ${isDark ? 'text-white/20' : 'text-zinc-300'}`}>/</span>
            <span
              className={`text-xs font-medium ${isDark ? 'text-[#88b89f]' : 'text-[#356950]'}`}
            >
              {WINDOW_LABELS[activeWindow][lang]}
            </span>
          </>
        )}
      </div>

      {/* Right Utility Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          title={lang === 'zh' ? '切换浅色/深色模式' : 'Toggle Theme'}
          className={`flex h-6 w-6 items-center justify-center rounded-md border transition-colors ${
            isDark
              ? 'border-white/[0.08] bg-white/[0.03] text-[#a1a1aa] hover:border-[#7db096]/40 hover:text-[#f4f4f5]'
              : 'border-zinc-900/[0.08] bg-white/70 text-zinc-600 hover:border-[#3e785d]/40 hover:text-zinc-950'
          }`}
        >
          {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className={`inline-flex h-6 items-center gap-1 rounded-md border px-2 font-mono text-[10px] font-medium tracking-wider transition-colors ${
            isDark
              ? 'border-white/[0.08] bg-white/[0.03] text-[#d4d4d8] hover:border-[#7db096]/40 hover:text-white'
              : 'border-zinc-900/[0.08] bg-white/70 text-zinc-700 hover:border-[#3e785d]/40 hover:text-zinc-950'
          }`}
        >
          <Globe className="h-3 w-3" />
          <span>{lang === 'zh' ? 'EN' : '中文'}</span>
        </button>

        <span
          className={`ml-1 font-mono text-[11px] tabular-nums ${
            isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
          }`}
        >
          {clock}
        </span>
      </div>
    </header>
  )
}
