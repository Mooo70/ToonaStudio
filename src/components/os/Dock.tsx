import {
  Briefcase,
  Check,
  FileText,
  FolderKanban,
  Github,
  LayoutGrid,
  Mail,
  Sparkles,
  TerminalSquare,
} from 'lucide-react'
import { useRef, useState } from 'react'
import { OS_PROFILE } from '../../data/osData'
import type { Lang, ThemeMode, WindowId } from '../../types'

interface DockProps {
  theme: ThemeMode
  lang: Lang
  openWindows: WindowId[]
  activeWindow: WindowId | null
  onToggleWindow: (id: WindowId) => void
}

export function Dock({
  theme,
  lang,
  openWindows,
  activeWindow,
  onToggleWindow,
}: DockProps) {
  const isDark = theme === 'dark'
  const dockRef = useRef<HTMLDivElement>(null)
  const [glowX, setGlowX] = useState<number | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = dockRef.current?.getBoundingClientRect()
    if (!rect) return
    setGlowX(e.clientX - rect.left)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OS_PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      // ignore clipboard errors
    }
  }

  const appItems: { id: WindowId; label: { zh: string; en: string }; icon: typeof FolderKanban }[] = [
    { id: 'portfolio', label: { zh: '作品集', en: 'Portfolio' }, icon: FolderKanban },
    { id: 'experience', label: { zh: '实践经历', en: 'Experience' }, icon: Briefcase },
    { id: 'ai', label: { zh: 'Toona AI', en: 'Toona AI' }, icon: Sparkles },
    { id: 'about', label: { zh: '关于我', en: 'About Me' }, icon: TerminalSquare },
    { id: 'canvas', label: { zh: '成果画布', en: 'Canvas' }, icon: LayoutGrid },
    { id: 'pdf', label: { zh: 'PDF 作品集', en: 'PDF' }, icon: FileText },
  ]

  return (
    <div className="fixed right-0 bottom-3.5 left-0 z-50 flex justify-center px-3 pointer-events-none">
      <div
        ref={dockRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setGlowX(null)}
        className={`pointer-events-auto relative flex items-center gap-1.5 overflow-visible rounded-full border px-3 py-2 backdrop-blur-2xl transition-colors duration-300 ${
          isDark
            ? 'border-white/14 bg-[#080F1E]/78 shadow-[0_16px_48px_rgba(0,0,0,0.65)]'
            : 'border-slate-900/12 bg-white/82 shadow-[0_16px_44px_rgba(15,23,42,0.14)]'
        }`}
      >
        {/* Dynamic AI Spotlight Glow following mouse horizontally */}
        {glowX !== null && (
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            aria-hidden="true"
          >
            <div
              className={`absolute top-0 h-full w-32 -translate-x-1/2 blur-xl transition-opacity duration-150 ${
                isDark
                  ? 'bg-gradient-to-r from-transparent via-sky-400/30 to-transparent'
                  : 'bg-gradient-to-r from-transparent via-blue-500/20 to-transparent'
              }`}
              style={{ left: glowX }}
            />
          </div>
        )}

        {/* System Status Pill */}
        <div
          className={`hidden items-center gap-2 rounded-full border px-2.5 py-1 md:flex ${
            isDark
              ? 'border-sky-400/20 bg-sky-400/[0.08] text-sky-200'
              : 'border-blue-500/20 bg-blue-500/[0.08] text-blue-700'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.95)]" />
          <span className="font-mono text-[11px] font-medium">
            {lang === 'zh' ? '系统运行中' : 'SYSTEM LIVE'}
          </span>
        </div>

        <div
          className={`mx-1 hidden h-5 w-px md:block ${isDark ? 'bg-white/12' : 'bg-slate-900/12'}`}
        />

        {/* Core App Icons */}
        {appItems.map((item) => {
          const Icon = item.icon
          const isOpen = openWindows.includes(item.id)
          const isActive = activeWindow === item.id

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleWindow(item.id)}
              title={item.label[lang]}
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-1 hover:scale-110 active:scale-95 ${
                isActive
                  ? isDark
                    ? 'bg-blue-500/28 text-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.35)]'
                    : 'bg-blue-600 text-white shadow-md'
                  : isDark
                    ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                    : 'text-slate-700 hover:bg-slate-900/8 hover:text-slate-950'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" />
              {/* Tooltip */}
              <span
                className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 text-[11px] font-medium opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:opacity-100 ${
                  isDark
                    ? 'border-white/15 bg-[#0B1222] text-slate-100'
                    : 'border-slate-900/10 bg-white text-slate-800'
                }`}
              >
                {item.label[lang]}
              </span>
              {/* Active Window Dot */}
              {isOpen && (
                <span
                  className={`absolute -bottom-0.5 h-1 w-1 rounded-full ${
                    isDark ? 'bg-sky-400' : 'bg-blue-600'
                  }`}
                />
              )}
            </button>
          )
        })}

        <div className={`mx-1 h-5 w-px ${isDark ? 'bg-white/12' : 'bg-slate-900/12'}`} />

        {/* GitHub External Link */}
        <a
          href={OS_PROFILE.github}
          target="_blank"
          rel="noreferrer"
          title="GitHub / Mooo70"
          className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-1 hover:scale-110 ${
            isDark
              ? 'text-slate-300 hover:bg-white/10 hover:text-white'
              : 'text-slate-700 hover:bg-slate-900/8 hover:text-slate-950'
          }`}
        >
          <Github className="h-[18px] w-[18px]" />
          <span
            className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 text-[11px] font-medium opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:opacity-100 ${
              isDark
                ? 'border-white/15 bg-[#0B1222] text-slate-100'
                : 'border-slate-900/10 bg-white text-slate-800'
            }`}
          >
            GitHub
          </span>
        </a>

        {/* Copy Email */}
        <button
          type="button"
          onClick={handleCopyEmail}
          title={OS_PROFILE.email}
          className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-1 hover:scale-110 ${
            copiedEmail
              ? 'bg-emerald-500/20 text-emerald-400'
              : isDark
                ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                : 'text-slate-700 hover:bg-slate-900/8 hover:text-slate-950'
          }`}
        >
          {copiedEmail ? <Check className="h-[18px] w-[18px]" /> : <Mail className="h-[18px] w-[18px]" />}
          <span
            className={`pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 text-[11px] font-medium opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:opacity-100 ${
              isDark
                ? 'border-white/15 bg-[#0B1222] text-slate-100'
                : 'border-slate-900/10 bg-white text-slate-800'
            }`}
          >
            {copiedEmail
              ? lang === 'zh'
                ? '已复制邮箱!'
                : 'Email Copied!'
              : OS_PROFILE.email}
          </span>
        </button>
      </div>
    </div>
  )
}
