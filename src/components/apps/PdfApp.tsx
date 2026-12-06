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
            ? 'border-white/[0.08] bg-white/[0.025]'
            : 'border-slate-900/[0.08] bg-slate-50'
        }`}
      >
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-sky-400" />
          <span className={`font-mono text-xs font-medium ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
            toona-portfolio.pdf
          </span>
          <span className="hidden items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-400 sm:inline-flex">
            <ShieldCheck className="h-3 w-3" />
            {lang === 'zh' ? '已脱敏公开版' : 'Privacy-Safe Public Copy'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={OS_PROFILE.portfolioPdf}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
              isDark
                ? 'border-white/12 bg-white/[0.05] text-slate-200 hover:border-sky-400/50'
                : 'border-slate-900/12 bg-white text-slate-700 hover:border-blue-500/50'
            }`}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '新标签打开' : 'Open Tab'}</span>
          </a>
          <a
            href={OS_PROFILE.portfolioPdf}
            download="孟赛-AI-Builder-作品集.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1 text-xs font-medium text-white transition hover:bg-blue-500"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '下载 PDF' : 'Download'}</span>
          </a>
        </div>
      </div>

      {/* Inline PDF Viewer */}
      <div className="flex-1 bg-slate-900">
        <iframe
          src={`${OS_PROFILE.portfolioPdf}#toolbar=1&view=FitH`}
          title="Toona AI Builder Portfolio PDF"
          className="h-full w-full"
        />
      </div>
    </div>
  )
}
