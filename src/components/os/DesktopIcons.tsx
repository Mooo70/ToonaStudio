import { Briefcase, FolderKanban, Sparkles, UserRound } from 'lucide-react'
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
}[] = [
  {
    id: 'portfolio',
    label: { zh: '作品集', en: 'Portfolio' },
    icon: FolderKanban,
  },
  {
    id: 'experience',
    label: { zh: '实践经历', en: 'Experience' },
    icon: Briefcase,
  },
  {
    id: 'ai',
    label: { zh: 'Toona AI', en: 'Toona AI' },
    icon: Sparkles,
  },
  {
    id: 'about',
    label: { zh: '关于我', en: 'About Me' },
    icon: UserRound,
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
      className="fixed top-14 left-4 z-20 hidden sm:block"
    >
      <div
        className={`flex flex-col gap-1.5 rounded-2xl border p-1.5 backdrop-blur-2xl transition-colors duration-300 ${
          isDark
            ? 'border-white/[0.08] bg-[#121417]/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_36px_rgba(0,0,0,0.42)]'
            : 'border-zinc-900/[0.09] bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_12px_32px_rgba(24,24,27,0.08)]'
        }`}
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
              className={`group relative flex w-[76px] flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-center transition-all duration-200 active:scale-[0.97] ${
                isActive
                  ? isDark
                    ? 'border-[#7db096]/30 bg-[#182620] text-[#88b89f]'
                    : 'border-[#3e785d]/25 bg-[#e3efe8] text-[#2f634c]'
                  : isDark
                    ? 'border-transparent text-[#a1a1aa] hover:bg-white/[0.05] hover:text-[#f4f4f5]'
                    : 'border-transparent text-zinc-600 hover:bg-zinc-900/[0.04] hover:text-zinc-950'
              }`}
            >
              <Icon className="h-5 w-5 transition-transform duration-200 group-hover:scale-105" />
              <span className="font-mono text-[12px] font-medium leading-none tracking-tight">
                {item.label[lang]}
              </span>
              {isOpen && !isActive && (
                <span
                  className={`absolute right-2 top-2 h-1 w-1 rounded-full ${
                    isDark ? 'bg-[#7db096]' : 'bg-[#3e785d]'
                  }`}
                />
              )}
            </button>
          )
        })}
      </div>
    </aside>
  )
}
