import { Briefcase, FolderKanban, Sparkles, TerminalSquare } from 'lucide-react'
import type { Lang, ThemeMode, WindowId } from '../../types'

interface DesktopIconsProps {
  theme: ThemeMode
  lang: Lang
  openWindows: WindowId[]
  activeWindow: WindowId | null
  onOpen: (id: WindowId) => void
}

const ICONS: {
  id: WindowId
  label: { zh: string; en: string }
  icon: typeof FolderKanban
  gradient: string
}[] = [
  {
    id: 'portfolio',
    label: { zh: '作品集', en: 'Works' },
    icon: FolderKanban,
    gradient: 'from-blue-500/30 to-cyan-400/20 text-sky-300',
  },
  {
    id: 'experience',
    label: { zh: '实践经历', en: 'Experience' },
    icon: Briefcase,
    gradient: 'from-indigo-500/30 to-blue-500/20 text-indigo-300',
  },
  {
    id: 'ai',
    label: { zh: 'Toona AI', en: 'Toona AI' },
    icon: Sparkles,
    gradient: 'from-cyan-500/30 to-teal-400/20 text-cyan-300',
  },
  {
    id: 'about',
    label: { zh: '关于我', en: 'About Me' },
    icon: TerminalSquare,
    gradient: 'from-sky-500/30 to-violet-500/20 text-sky-200',
  },
]

export function DesktopIcons({
  theme,
  lang,
  openWindows,
  activeWindow,
  onOpen,
}: DesktopIconsProps) {
  const isDark = theme === 'dark'

  return (
    <aside
      aria-label="Desktop Shortcuts"
      className="fixed top-1/2 left-5 z-20 hidden -translate-y-1/2 flex-col gap-5 sm:flex"
    >
      {ICONS.map((item) => {
        const Icon = item.icon
        const isOpen = openWindows.includes(item.id)
        const isActive = activeWindow === item.id

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpen(item.id)}
            className="group flex w-20 flex-col items-center gap-1.5 rounded-2xl p-1.5 text-center transition-transform duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <div
              className={`relative flex h-13 w-13 items-center justify-center rounded-2xl border backdrop-blur-xl transition-all duration-200 ${
                isDark
                  ? isActive
                    ? 'border-sky-400/60 bg-gradient-to-br from-blue-500/35 to-cyan-400/20 shadow-[0_0_24px_rgba(56,189,248,0.28)]'
                    : 'border-white/12 bg-white/[0.06] group-hover:border-sky-400/40 group-hover:bg-white/[0.10]'
                  : isActive
                    ? 'border-blue-500/60 bg-blue-500/15 shadow-[0_8px_24px_rgba(37,99,235,0.18)]'
                    : 'border-slate-900/10 bg-white/75 shadow-sm group-hover:border-blue-500/35 group-hover:bg-white'
              }`}
            >
              <Icon
                className={`h-6 w-6 transition-transform duration-200 group-hover:scale-110 ${
                  isDark
                    ? isActive
                      ? 'text-sky-300'
                      : 'text-sky-200/85'
                    : isActive
                      ? 'text-blue-600'
                      : 'text-slate-700'
                }`}
              />
              {isOpen && (
                <span className="absolute -bottom-1 h-1 w-3 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
              )}
            </div>

            <span
              className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium tracking-wide transition-colors ${
                isDark
                  ? isActive
                    ? 'bg-blue-500/25 text-white'
                    : 'text-slate-200/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]'
                  : isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-800'
              }`}
            >
              {item.label[lang]}
            </span>
          </button>
        )
      })}
    </aside>
  )
}
