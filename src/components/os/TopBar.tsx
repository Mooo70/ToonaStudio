import { Globe, Moon, Sparkles, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { OS_PROFILE } from '../../data/osData'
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
          ? 'border-white/[0.08] bg-[#040814]/65 text-slate-200'
          : 'border-slate-900/[0.08] bg-white/70 text-slate-800'
      }`}
    >
      {/* Left OS Signature */}
      <div className="flex items-center gap-2.5">
        <span className="flex h-4 w-4 items-center justify-center rounded-md bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-sm">
          <Sparkles className="h-2.5 w-2.5" />
        </span>
        <span className="font-mono text-[11px] font-semibold tracking-[0.16em]">
          {OS_PROFILE.osName}
        </span>
        {activeWindow && (
          <>
            <span className={`text-xs ${isDark ? 'text-white/20' : 'text-slate-300'}`}>/</span>
            <span
              className={`text-xs font-medium ${isDark ? 'text-sky-300/90' : 'text-blue-600'}`}
            >
              {WINDOW_LABELS[activeWindow][lang]}
            </span>
          </>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          title={lang === 'zh' ? '切换浅色/深色模式' : 'Toggle Theme'}
          className={`flex h-6 w-6 items-center justify-center rounded-md border transition ${
            isDark
              ? 'border-white/10 bg-white/[0.05] text-slate-300 hover:border-sky-400/40 hover:text-white'
              : 'border-slate-900/10 bg-slate-900/[0.04] text-slate-700 hover:border-blue-500/40 hover:text-blue-600'
          }`}
        >
          {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className={`inline-flex h-6 items-center gap-1 rounded-md border px-2 font-mono text-[10px] font-medium tracking-wider transition ${
            isDark
              ? 'border-white/10 bg-white/[0.05] text-slate-200 hover:border-sky-400/40 hover:text-white'
              : 'border-slate-900/10 bg-slate-900/[0.04] text-slate-700 hover:border-blue-500/40 hover:text-blue-600'
          }`}
        >
          <Globe className="h-3 w-3" />
          <span>{lang === 'zh' ? 'ENGLISH' : '中文'}</span>
        </button>

        <span
          className={`ml-1 font-mono text-[11px] tabular-nums ${
            isDark ? 'text-slate-300' : 'text-slate-700'
          }`}
        >
          {clock}
        </span>
      </div>
    </header>
  )
}
