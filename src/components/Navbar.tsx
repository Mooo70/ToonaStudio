import { FileText, Globe, Menu, X } from 'lucide-react'
import { useState } from 'react'
import type { Lang } from '../types'
import { PROFILE } from '../data/profile'

interface NavbarProps {
  lang: Lang
  onToggleLang: () => void
  onOpenResume: () => void
}

const NAV_ITEMS = [
  { href: '#eval-lab', label: { zh: 'Badcase 评测库', en: 'Eval Lab' } },
  { href: '#scorer', label: { zh: '在线评分器', en: 'Scorer' } },
  { href: '#reels', label: { zh: '代表成片', en: 'Reels' } },
  { href: '#systems', label: { zh: '自研工具', en: 'Systems' } },
  { href: '#sop', label: { zh: 'SOP & 合规', en: 'SOP' } },
]

export function Navbar({ lang, onToggleLang, onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/[0.07] bg-[#090B0E]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-amber-400/30 bg-[#141821]">
            <img
              src="./media/images/tool-toona-icon.webp"
              alt="Toona Studio"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold tracking-wide text-white">
                {PROFILE.brand}
              </span>
              <span className="rounded bg-amber-400/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-300">
                LAB v1.0
              </span>
            </div>
            <p className="font-mono text-[11px] text-zinc-400">
              {lang === 'zh' ? 'AI 视频评测与工程工作室' : 'AI Video Eval & Builder Lab'}
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.07]"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-teal-400" />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-300 sm:text-sm"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '简历 / PDF' : 'Resume'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 p-1.5 text-zinc-300 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#0C0F14] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-zinc-200 hover:bg-white/[0.06]"
              >
                {item.label[lang]}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
