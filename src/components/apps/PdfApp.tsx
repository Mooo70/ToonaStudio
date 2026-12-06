import { Download, ExternalLink, FileText, ShieldCheck } from 'lucide-react'
import { OS_PROFILE } from '../../data/osData'
import type { Lang, ThemeMode } from '../../types'

interface PdfAppProps {
  theme: ThemeMode
  lang: Lang
}

export function PdfApp({ theme, lang }: PdfAppProps) {
  const isDark = theme === 'dark'

  return (
    <div className="flex h-full min-h-[520px] flex-col">
      {/* Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 ${
          isDark
            ? 'border-white/[0.08] bg-[#121417]'
            : 'border-zinc-900/[0.08] bg-[#f7f6f2]'
        }`}
      >
        <div className="flex items-center gap-2">
          <FileText className={`h-4 w-4 ${isDark ? 'text-[#7db096]' : 'text-[#356950]'}`} />
          <span
            className={`font-mono text-xs font-medium ${
              isDark ? 'text-[#e4e4e7]' : 'text-zinc-800'
            }`}
          >
            toona-portfolio.pdf
          </span>
          <span
            className={`hidden items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] sm:inline-flex ${
              isDark
                ? 'border-[#7db096]/25 bg-[#182620] text-[#88b89f]'
                : 'border-[#3e785d]/20 bg-[#e3efe8] text-[#2f634c]'
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            {lang === 'zh' ? '已脱敏公开版' : 'Privacy-Safe Copy'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={OS_PROFILE.portfolioPdf}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              isDark
                ? 'border-white/[0.10] bg-white/[0.03] text-[#d4d4d8] hover:border-[#7db096]/45 hover:text-white'
                : 'border-zinc-900/[0.10] bg-white text-zinc-700 hover:border-[#3e785d]/45 hover:text-zinc-950'
            }`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '新标签打开' : 'Open Tab'}</span>
          </a>
          <a
            href={OS_PROFILE.portfolioPdf}
            download="孟赛-AI-Builder-作品集.pdf"
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
              isDark
                ? 'bg-[#88b89f] text-[#0b0c0e] hover:bg-[#9bc7b0]'
                : 'bg-[#3e785d] text-white hover:bg-[#33664e]'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '下载 PDF' : 'Download'}</span>
          </a>
        </div>
      </div>

      {/* Inline PDF Viewer */}
      <div className={`flex-1 ${isDark ? 'bg-[#0b0c0e]' : 'bg-[#efece6]'}`}>
        <iframe
          src={`${OS_PROFILE.portfolioPdf}#toolbar=1&view=FitH`}
          title="Toona AI Builder Portfolio PDF"
          className="h-full w-full"
        />
      </div>
    </div>
  )
}
