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
        <strong
          key={idx}
          className={isDark ? 'font-semibold text-[#f4f4f5]' : 'font-semibold text-zinc-950'}
        >
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
            isDark
              ? 'bg-[#182620] text-[#9ecab3]'
              : 'bg-[#e3efe8] text-[#2f634c]'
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
          ? `关于「${q}」：我是孟赛的本地知识分身 Toona AI。\n\n你可以直接点击下方快捷标签了解他的 **400W+ 爆款复盘**、**开源产品（ark-cli / Toona App）**、**Vibe Coding 48 项自检工作流** 与 **实习到岗信息**，或直接打开作品集查看真实视频与界面实测。`
          : `Regarding "${q}": I am Toona AI, Sai Meng's portfolio assistant.\n\nTry the quick topics below to explore his **4M+ viral case**, **open-source tools (ark-cli / Toona)**, **Vibe Coding workflow**, or **internship availability**.`,
        'portfolio',
        lang === 'zh' ? '去看看作品集' : 'Open Portfolio',
      )
    }
  }

  const borderLine = isDark ? 'border-white/[0.08]' : 'border-zinc-900/[0.09]'
  const accentText = isDark ? 'text-[#7db096]' : 'text-[#356950]'
  const primaryBtn = isDark
    ? 'bg-[#88b89f] text-[#0b0c0e] hover:bg-[#9bc7b0]'
    : 'bg-[#3e785d] text-white hover:bg-[#33664e]'

  return (
    <div className="mx-auto flex h-full min-h-[460px] max-w-2xl flex-col justify-between px-5 py-6 sm:px-8 sm:py-7">
      {/* Calm Studio Command Header (Zero Pulsing Neon Orb) */}
      <div className={`flex items-center justify-between border-b pb-4 ${borderLine}`}>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
              isDark
                ? 'border-[#7db096]/25 bg-[#182620] text-[#88b89f]'
                : 'border-[#3e785d]/20 bg-[#e3efe8] text-[#2f634c]'
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h2
              className={`font-display text-sm font-semibold ${
                isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
              }`}
            >
              Toona AI
            </h2>
            <p className="font-mono text-[11px] text-[#71717a]">
              {lang === 'zh' ? '孟赛本地作品集知识分身' : "Sai Meng's Local Portfolio Assistant"}
            </p>
          </div>
        </div>
        <span className="font-mono text-[10px] text-[#71717a]">
          {AI_PRESETS.length} {lang === 'zh' ? '个预设主题' : 'Topics'}
        </span>
      </div>

      {/* Answer Display Area */}
      <div className="my-6 flex flex-1 items-center justify-center">
        {!activeAnswer ? (
          <div className="w-full py-6 text-center">
            <p
              className={`font-display text-base font-medium ${
                isDark ? 'text-[#e4e4e7]' : 'text-zinc-800'
              }`}
            >
              {lang === 'zh' ? '你想了解孟赛哪方面的实践？' : 'What would you like to know about Sai Meng?'}
            </p>
            <p className="mt-1.5 text-xs text-[#71717a]">
              {lang === 'zh'
                ? '选择下方快捷主题，或直接输入关键词开始对话。'
                : 'Pick a quick topic below or ask a question directly.'}
            </p>
          </div>
        ) : (
          <div
            className={`editorial-reveal w-full rounded-xl border p-5 text-left ${
              isDark
                ? 'border-white/[0.09] bg-[#171a1f]/90 text-[#d4d4d8]'
                : 'border-zinc-900/[0.09] bg-[#f7f6f2] text-zinc-700'
            }`}
          >
            <div className={`mb-3 flex items-center justify-between gap-2 border-b pb-2.5 ${borderLine}`}>
              <span className={`font-mono text-[11px] font-medium ${accentText}`}>
                Q: {activeAnswer.question}
              </span>
            </div>
            <div className="whitespace-pre-line text-xs leading-[1.75] sm:text-sm">
              {renderBoldText(displayed, isDark)}
            </div>
            {activeAnswer.actionWindow && displayed === activeAnswer.fullText && (
              <div className="mt-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenWindow(activeAnswer.actionWindow!)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors active:scale-[0.98] ${primaryBtn}`}
                >
                  <span>{activeAnswer.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Chips + Command Input */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap justify-center gap-1.5">
          {AI_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handlePresetClick(preset)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors active:scale-[0.97] ${
                isDark
                  ? 'border-white/[0.09] bg-[#171a1f] text-[#d4d4d8] hover:border-[#7db096]/45 hover:bg-[#182620] hover:text-[#9ecab3]'
                  : 'border-zinc-900/[0.09] bg-white text-zinc-700 hover:border-[#3e785d]/45 hover:bg-[#e3efe8] hover:text-[#2f634c]'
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
                ? '输入你想问的，例如：400W爆款怎么做的？ark-cli有哪些亮点？'
                : 'Ask about 4M+ viral reel, ark-cli, Toona App, or availability...'
            }
            className={`w-full rounded-full border py-3 pr-12 pl-4 text-xs outline-none transition-colors sm:text-sm ${
              isDark
                ? 'border-white/[0.11] bg-[#171a1f] text-[#f4f4f5] placeholder:text-[#71717a] focus:border-[#7db096]/60'
                : 'border-zinc-900/[0.12] bg-white text-zinc-900 placeholder:text-zinc-400 focus:border-[#3e785d]/60'
            }`}
          />
          <button
            type="submit"
            className={`absolute right-1.5 flex h-8 w-8 items-center justify-center rounded-full transition-colors active:scale-95 ${primaryBtn}`}
            aria-label="Send"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </div>
  )
}
