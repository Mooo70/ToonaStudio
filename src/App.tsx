import { Check, Copy, ExternalLink, Github, Mail, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BadcaseLab } from './components/BadcaseLab'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ReelsShowcase } from './components/ReelsShowcase'
import { ResumeModal } from './components/ResumeModal'
import { ToolsAndSkills } from './components/ToolsAndSkills'
import { VideoScorer } from './components/VideoScorer'
import { PROFILE } from './data/profile'
import type { Lang } from './types'

export default function App() {
  const [lang, setLang] = useState<Lang>('zh')
  const [resumeOpen, setResumeOpen] = useState(false)
  const [zoomed, setZoomed] = useState<{ src: string; caption: string } | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomed(null)
        setResumeOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.contactEmail)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      // ignore
    }
  }

  return (
    <div className="film-grid-bg min-h-screen bg-[#090B0E] text-[#F1F3F6]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="no-print">
        <Hero lang={lang} onOpenResume={() => setResumeOpen(true)} />
        <BadcaseLab
          lang={lang}
          onZoomImage={(src, caption) => setZoomed({ src, caption })}
        />
        <VideoScorer lang={lang} />
        <ReelsShowcase
          lang={lang}
          onZoomImage={(src, caption) => setZoomed({ src, caption })}
        />
        <ToolsAndSkills
          lang={lang}
          onZoomImage={(src, caption) => setZoomed({ src, caption })}
        />
      </main>

      {/* Footer */}
      <footer className="no-print bg-[#07090C] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-white">{PROFILE.brand}</span>
                <span className="rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-zinc-400">
                  {PROFILE.name[lang]}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-zinc-400">
                {lang === 'zh'
                  ? 'AI 视频质量评测实验室 × 个人创作与工程作品集 · 数据与代码解耦维护'
                  : 'AI Video Evaluation Lab × Creator & Builder Portfolio · Data-Driven Static Site'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#10141C] px-3 py-2 font-mono text-zinc-200 hover:border-white/25 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub / Mooo70</span>
              </a>

              <a
                href={PROFILE.links.viralDouyin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#10141C] px-3 py-2 font-mono text-amber-300 hover:border-amber-400/40"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '抖音 350W+ 代表作' : 'Douyin 3.5M+ Reel'}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#10141C] px-3 py-2 font-mono text-zinc-200 hover:border-teal-400/40"
                title={
                  PROFILE.links.contactEmailIsPlaceholder
                    ? '上线前请在 src/data/profile.ts 替换为你的公开邮箱'
                    : ''
                }
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Mail className="h-3.5 w-3.5 text-teal-400" />
                )}
                <span>{PROFILE.links.contactEmail}</span>
                <Copy className="h-3 w-3 text-zinc-500" />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-6 font-mono text-[11px] text-zinc-500">
            <span>© 2026 Toona Studio · Built with Vite + React + Tailwind</span>
            <span>
              {lang === 'zh'
                ? '公开版已做隐私隔离（无手机号/密钥），通过 src/data/ 与 Obsidian Context OS 同步演进'
                : 'Privacy-safe public build · Synced with Obsidian Context OS via src/data/'}
            </span>
          </div>
        </div>
      </footer>

      {/* Privacy-safe Web Resume Modal */}
      <ResumeModal open={resumeOpen} lang={lang} onClose={() => setResumeOpen(false)} />

      {/* Image Zoom Lightbox */}
      {zoomed && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setZoomed(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0A0D12] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <span className="font-mono text-xs text-zinc-200">{zoomed.caption}</span>
              <button
                type="button"
                onClick={() => setZoomed(null)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                aria-label="Close image"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex max-h-[82vh] items-center justify-center bg-black p-3">
              <img
                src={zoomed.src}
                alt={zoomed.caption}
                className="max-h-[78vh] w-auto max-w-full rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
