import { ArrowUpRight, Send, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { AI_PRESETS } from '../../data/osData'
import type { AiPresetQA } from '../../data/osData'
import type { Lang, ThemeMode, WindowId } from '../../types'

interface AiAssistantAppProps {
  theme: ThemeMode
  lang: Lang
  onOpenWindow: (id: WindowId) => void
}

function renderBoldText(text: string, isDark: boolean) {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className={isDark ? 'font-semibold text-white' : 'font-semibold text-slate-950'}>
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
            isDark ? 'bg-sky-400/15 text-sky-300' : 'bg-blue-50 text-blue-700'
          }`}
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

export function AiAssistantApp({ theme, lang, onOpenWindow }: AiAssistantAppProps) {
  const isDark = theme === 'dark'
  const [input, setInput] = useState('')
  const [activeAnswer, setActiveAnswer] = useState<{
    question: string
    fullText: string
    actionWindow?: WindowId
    actionLabel?: string
  } | null>(null)
  const [displayed, setDisplayed] = useState('')
  const timerRef = useRef<number | null>(null)

  const streamAnswer = (
    question: string,
    fullText: string,
    actionWindow?: WindowId,
    actionLabel?: string,
  ) => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    setActiveAnswer({ question, fullText, actionWindow, actionLabel })
    setDisplayed('')

    let cursor = 0
    timerRef.current = window.setInterval(() => {
      cursor += 4
      if (cursor >= fullText.length) {
        setDisplayed(fullText)
        if (timerRef.current) window.clearInterval(timerRef.current)
      } else {
        setDisplayed(fullText.slice(0, cursor))
      }
    }, 14)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [])

  const handlePresetClick = (preset: AiPresetQA) => {
    streamAnswer(
      preset.chip[lang],
      preset.answer[lang],
      preset.actionWindow,
      preset.actionLabel?.[lang],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = input.trim()
    if (!q) return
    setInput('')

    const lower = q.toLowerCase()
    const matched = AI_PRESETS.find((p) =>
      p.keywords.some((kw) => lower.includes(kw.toLowerCase())),
    )

    if (matched) {
      streamAnswer(
        q,
        matched.answer[lang],
        matched.actionWindow,
        matched.actionLabel?.[lang],
      )
    } else {
      streamAnswer(
        q,
        lang === 'zh'
          ? `关于「${q}」：我是孟赛的本地知识分身 Toona AI。\n\n你可以直接点击下方快捷标签了解他的 **350W+ 爆款复盘**、**开源产品（ark-cli / Toona App）**、**Vibe Coding 48 项自检工作流** 与 **实习到岗信息**，或直接打开作品集查看真实视频与界面实测。`
          : `Regarding "${q}": I am Toona AI, Sai Meng's portfolio assistant.\n\nTry the quick chips below to explore his **3.5M+ viral case**, **open-source tools (ark-cli / Toona)**, **Vibe Coding workflow**, or **internship availability**.`,
        'portfolio',
        lang === 'zh' ? '去看看作品集' : 'Open Portfolio',
      )
    }
  }

  return (
    <div className="flex h-full min-h-[460px] flex-col items-center justify-between px-5 py-7 sm:px-8">
      {/* Top Glowing Core Orb */}
      <div className="flex flex-col items-center">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/30 blur-xl" />
          <div
            className={`relative flex h-14 w-14 items-center justify-center rounded-full border ${
              isDark
                ? 'border-sky-400/40 bg-gradient-to-br from-blue-600/35 via-sky-500/20 to-cyan-400/10 text-sky-300 shadow-[0_0_30px_rgba(56,189,248,0.3)]'
                : 'border-blue-500/30 bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg'
            }`}
          >
            <Sparkles className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Answer Display Box */}
      <div className="my-5 w-full max-w-2xl flex-1 flex items-center justify-center">
        {!activeAnswer ? (
          <div className="w-full py-6 text-center">
            <p className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {lang === 'zh'
                ? '点击下方快捷问题，或直接输入你想了解的内容，与 Toona AI 对话…'
                : 'Pick a quick topic below or ask anything about Sai Meng’s work…'}
            </p>
          </div>
        ) : (
          <div
            className={`w-full rounded-2xl border p-5 text-left ${
              isDark
                ? 'border-sky-400/25 bg-[#091224]/90 text-slate-200'
                : 'border-blue-500/25 bg-white text-slate-700 shadow-sm'
            }`}
          >
            <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-white/[0.07] pb-2">
              <span className="font-mono text-[11px] text-sky-400">Q: {activeAnswer.question}</span>
            </div>
            <div className="whitespace-pre-line text-xs leading-relaxed sm:text-sm">
              {renderBoldText(displayed, isDark)}
            </div>
            {activeAnswer.actionWindow && displayed === activeAnswer.fullText && (
              <div className="mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenWindow(activeAnswer.actionWindow!)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
                >
                  <span>{activeAnswer.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Chips + Input */}
      <div className="w-full max-w-2xl space-y-3">
        <div className="flex flex-wrap justify-center gap-2">
          {AI_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                isDark
                  ? 'border-white/12 bg-white/[0.05] text-slate-200 hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white'
                  : 'border-slate-900/12 bg-white text-slate-700 hover:border-blue-500/50 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              {preset.chip[lang]}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '输入你想问的，例如：350W爆款怎么做的？ark-cli有哪些亮点？'
                : 'Ask about 3.5M+ viral reel, ark-cli, Toona App, or availability...'
            }
            className={`w-full rounded-full border py-3 pr-12 pl-4 text-xs outline-none transition sm:text-sm ${
              isDark
                ? 'border-white/14 bg-white/[0.06] text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:bg-white/[0.09]'
                : 'border-slate-900/15 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-500'
            }`}
          />
          <button
            type="submit"
            className="absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-500"
            aria-label="Send"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  )
}
