import { Check, Copy, ExternalLink, Github, Mail, Printer, ShieldCheck, X } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '../data/profile'
import type { Lang } from '../types'

interface ResumeModalProps {
  open: boolean
  lang: Lang
  onClose: () => void
}

export function ResumeModal({ open, lang, onClose }: ResumeModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false)

  if (!open) return null

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.contactEmail)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      // ignore
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={lang === 'zh' ? '零隐私简历预览' : 'Privacy-safe Resume Preview'}
        onClick={(e) => e.stopPropagation()}
        className="print-only-sheet relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#10141C] p-6 shadow-2xl sm:p-8"
      >
        {/* Top Action Bar */}
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 font-mono text-[11px] text-teal-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {lang === 'zh'
                ? '公网零隐私泄露版（不含手机号，支持直接打印/另存为 PDF）'
                : 'Public Privacy-Safe Edition (No Phone Number · Print / Save as PDF)'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-300"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{lang === 'zh' ? '打印 / 导出 PDF' : 'Print / Save PDF'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
              aria-label="Close resume"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="space-y-6">
          <div className="border-b border-white/10 pb-5 print:border-zinc-300">
            <h2 className="text-2xl font-bold text-white print:text-zinc-900">
              {PROFILE.name[lang]}
            </h2>
            <p className="mt-1 text-sm font-medium text-amber-300 print:text-zinc-700">
              {PROFILE.roleHeadline[lang]}
            </p>
            <p className="mt-2 text-xs text-zinc-300 print:text-zinc-600">
              {PROFILE.education.school[lang]} · {PROFILE.education.honors[lang]}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-teal-300 hover:underline print:text-zinc-800"
              >
                <Github className="h-3.5 w-3.5" />
                <span>github.com/Mooo70</span>
              </a>

              <a
                href={PROFILE.links.viralDouyin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-amber-300 hover:underline print:text-zinc-800"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{lang === 'zh' ? '抖音 350W+ 代表作' : 'Douyin 3.5M+ Hit'}</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="no-print inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 text-zinc-300 hover:border-white/25"
              >
                {copiedEmail ? <Check className="h-3 w-3 text-emerald-400" /> : <Mail className="h-3 w-3" />}
                <span>{PROFILE.links.contactEmail}</span>
                <Copy className="h-3 w-3 text-zinc-500" />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4 print:border-zinc-200 print:bg-zinc-50">
            <div className="font-mono text-[11px] uppercase tracking-wider text-amber-300 print:text-zinc-700">
              {lang === 'zh' ? '核心能力闭环' : 'Core Value Loop'}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-200 print:text-zinc-800">
              {PROFILE.resumeSummary[lang]}
            </p>
          </div>

          <div className="space-y-5">
            {PROFILE.resumeBullets.map((section, idx) => (
              <div key={idx}>
                <h3 className="text-sm font-bold text-white print:text-zinc-900">
                  {section.area[lang]}
                </h3>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-zinc-300 print:text-zinc-700">
                  {section.points.map((pt, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400 print:bg-zinc-600" />
                      <span>{pt[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
