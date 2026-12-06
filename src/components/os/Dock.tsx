import {
  Briefcase,
  Check,
  FileText,
  FolderKanban,
  Github,
  LayoutGrid,
  Mail,
  Sparkles,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'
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
  const [copiedEmail, setCopiedEmail] = useState(false)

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
    { id: 'about', label: { zh: '关于我', en: 'About Me' }, icon: UserRound },
    { id: 'canvas', label: { zh: '成果画布', en: 'Canvas' }, icon: LayoutGrid },
    { id: 'pdf', label: { zh: 'PDF 作品集', en: 'PDF' }, icon: FileText },
  ]

  return (
    <div className="pointer-events-none fixed right-0 bottom-3.5 left-0 z-50 flex justify-center px-3">
      <nav
        aria-label="Studio Dock"
        className={`pointer-events-auto relative flex max-w-full items-center gap-1 rounded-full border px-2.5 py-1.5 backdrop-blur-2xl transition-colors duration-300 sm:gap-1.5 sm:px-3 sm:py-2 ${
          isDark
            ? 'border-white/[0.10] bg-[#121417]/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_48px_rgba(0,0,0,0.62)]'
            : 'border-zinc-900/[0.10] bg-white/88 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_38px_rgba(24,24,27,0.12)]'
        }`}
      >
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
              className={`group relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 active:scale-95 sm:h-10 sm:w-10 ${
                isActive
                  ? isDark
                    ? 'bg-[#182620] text-[#88b89f] ring-1 ring-[#7db096]/30'
                    : 'bg-[#e3efe8] text-[#2f634c] ring-1 ring-[#3e785d]/25'
                  : isDark
                    ? 'text-[#a1a1aa] hover:bg-white/[0.07] hover:text-[#f4f4f5]'
                    : 'text-zinc-600 hover:bg-zinc-900/[0.06] hover:text-zinc-950'
              }`}
            >
              <Icon className="h-[17px] w-[17px]" />
              {/* Tooltip */}
              <span
                className={`pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 font-mono text-[10px] font-medium opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:opacity-100 sm:block ${
                  isDark
                    ? 'border-white/[0.10] bg-[#171a1f] text-[#f4f4f5]'
                    : 'border-zinc-900/[0.10] bg-white text-zinc-800'
                }`}
              >
                {item.label[lang]}
              </span>
              {/* Active Window Dot */}
              {isOpen && (
                <span
                  className={`absolute -bottom-0.5 h-1 w-1 rounded-full ${
                    isDark ? 'bg-[#88b89f]' : 'bg-[#3e785d]'
                  }`}
                />
              )}
            </button>
          )
        })}

        <div className={`mx-1 h-4 w-px ${isDark ? 'bg-white/[0.10]' : 'bg-zinc-900/[0.10]'}`} />

        {/* GitHub External Link */}
        <a
          href={OS_PROFILE.github}
          target="_blank"
          rel="noreferrer"
          title="GitHub / Mooo70"
          className={`group relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 sm:h-10 sm:w-10 ${
            isDark
              ? 'text-[#a1a1aa] hover:bg-white/[0.07] hover:text-[#f4f4f5]'
              : 'text-zinc-600 hover:bg-zinc-900/[0.06] hover:text-zinc-950'
          }`}
        >
          <Github className="h-[17px] w-[17px]" />
          <span
            className={`pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 font-mono text-[10px] font-medium opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:opacity-100 sm:block ${
              isDark
                ? 'border-white/[0.10] bg-[#171a1f] text-[#f4f4f5]'
                : 'border-zinc-900/[0.10] bg-white text-zinc-800'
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
          className={`group relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 hover:-translate-y-0.5 sm:h-10 sm:w-10 ${
            copiedEmail
              ? isDark
                ? 'bg-[#182620] text-[#88b89f]'
                : 'bg-[#e3efe8] text-[#2f634c]'
              : isDark
                ? 'text-[#a1a1aa] hover:bg-white/[0.07] hover:text-[#f4f4f5]'
                : 'text-zinc-600 hover:bg-zinc-900/[0.06] hover:text-zinc-950'
          }`}
        >
          {copiedEmail ? <Check className="h-[17px] w-[17px]" /> : <Mail className="h-[17px] w-[17px]" />}
          <span
            className={`pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border px-2 py-0.5 font-mono text-[10px] font-medium opacity-0 shadow-lg transition-all duration-150 group-hover:-top-10 group-hover:opacity-100 sm:block ${
              isDark
                ? 'border-white/[0.10] bg-[#171a1f] text-[#f4f4f5]'
                : 'border-zinc-900/[0.10] bg-white text-zinc-800'
            }`}
          >
            {copiedEmail
              ? lang === 'zh'
                ? '已复制邮箱'
                : 'Copied'
              : OS_PROFILE.email}
          </span>
        </button>
      </nav>
    </div>
  )
}
