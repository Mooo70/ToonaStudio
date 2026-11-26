import { ExternalLink, Film, Images, Play } from 'lucide-react'
import { useState } from 'react'
import { REELS } from '../data/reels'
import type { Lang } from '../types'

interface ReelsShowcaseProps {
  lang: Lang
  onZoomImage: (src: string, caption: string) => void
}

export function ReelsShowcase({ lang, onZoomImage }: ReelsShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(REELS[0].id)
  const active = REELS.find((r) => r.id === activeId) ?? REELS[0]

  return (
    <section id="reels" className="border-b border-white/[0.07] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-300">
            <Film className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? 'PILLAR 02 · 代表成片与过程复盘' : 'PILLAR 02 · PRODUCTION REELS & CASE STUDIES'}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {lang === 'zh'
              ? 'AIGC 爆款成片、代码驱动 MV 与电影感前期锁定'
              : 'Viral AIGC Reels, Code-Driven MV & Locked Keyframe Pipeline'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            {lang === 'zh'
              ? '全部为轻量化本地压缩直出（1–2 MB/条），点击即可直接在线播放；每件作品均按「解决什么问题 → 工作流设计 → 真实结果 → 下一步迭代」完整拆解。'
              : 'All reels are web-optimized (1–2 MB each) for instant playback, documented by Problem → Workflow → Measured Result → Next Iteration.'}
          </p>
        </div>

        {/* Selector Strip */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {REELS.map((reel) => {
            const isSelected = reel.id === active.id
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveId(reel.id)}
                className={`group overflow-hidden rounded-xl border text-left transition ${
                  isSelected
                    ? 'border-amber-400/60 bg-[#151A24] shadow-lg shadow-amber-500/10'
                    : 'border-white/[0.08] bg-[#0F131B] hover:border-white/20'
                }`}
              >
                <div className="relative h-28 w-full overflow-hidden bg-[#06080B]">
                  <img
                    src={reel.posterSrc}
                    alt={reel.title[lang]}
                    className="h-full w-full object-cover opacity-80 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-transparent to-transparent" />
                  <div className="absolute top-2 left-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] text-amber-300 backdrop-blur">
                    {reel.duration} · {reel.aspect}
                  </div>
                  <div className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur">
                    {reel.videoSrc ? (
                      <Play className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Images className="h-3.5 w-3.5" />
                    )}
                  </div>
                </div>
                <div className="p-3">
                  <div className="truncate text-xs font-semibold text-white">
                    {reel.title[lang]}
                  </div>
                  <div className="mt-1 truncate font-mono text-[11px] text-teal-300">
                    {reel.badge[lang]}
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* Theater Showcase Panel */}
        <div className="mt-6 grid gap-6 rounded-2xl border border-white/10 bg-[#10141C] p-5 sm:p-6 lg:grid-cols-12">
          {/* Player / Gallery Column */}
          <div className="lg:col-span-6">
            {active.videoSrc ? (
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050608]">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0C0F16] px-3.5 py-2 font-mono text-[11px]">
                  <span className="text-amber-300">{active.title[lang]}</span>
                  <span className="text-zinc-500">
                    {active.aspect} · {active.duration}
                  </span>
                </div>
                <div className="flex items-center justify-center bg-black p-2">
                  <video
                    key={active.id}
                    src={active.videoSrc}
                    poster={active.posterSrc}
                    controls
                    playsInline
                    preload="metadata"
                    className={`rounded-lg bg-black ${
                      active.aspect === '9:16'
                        ? 'max-h-[460px] w-auto max-w-full'
                        : 'aspect-video w-full'
                    }`}
                  />
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#07090D] p-3">
                <div className="mb-3 flex items-center justify-between font-mono text-xs">
                  <span className="text-amber-300">
                    {lang === 'zh'
                      ? '已锁定 16:9 电影感关键帧精选（点击放大）'
                      : 'Locked 16:9 Cinematic Keyframe Selection (Click to Zoom)'}
                  </span>
                  <span className="text-zinc-500">6 / 15 SHOTS</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {active.galleryImages?.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => onZoomImage(img.src, img.caption[lang])}
                      className="group overflow-hidden rounded-lg border border-white/10 bg-[#0D1017] text-left transition hover:border-amber-400/50"
                    >
                      <img
                        src={img.src}
                        alt={img.caption[lang]}
                        className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="truncate px-2 py-1.5 text-[11px] text-zinc-300">
                        {img.caption[lang]}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Structured Case Breakdown Column */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs font-medium text-amber-300">
                  {active.badge[lang]}
                </span>
                {active.externalUrl && (
                  <a
                    href={active.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-teal-300 hover:text-teal-200"
                  >
                    <span>{active.externalLabel?.[lang]}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                {active.title[lang]}
              </h3>

              {/* Metrics Strip */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {active.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/[0.07] bg-[#0B0E14] p-3"
                  >
                    <div className="font-mono text-sm font-bold text-white sm:text-base">
                      {typeof m.value === 'string' ? m.value : m.value[lang]}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-400">{m.label[lang]}</div>
                  </div>
                ))}
              </div>

              {/* 4 Handbook Questions Breakdown */}
              <div className="mt-5 space-y-3 text-xs leading-relaxed">
                <div className="rounded-xl border border-white/[0.06] bg-[#0B0E14] p-3.5">
                  <div className="font-mono text-[11px] text-amber-300">
                    {lang === 'zh' ? '01 · 解决什么问题' : '01 · Problem'}
                  </div>
                  <p className="mt-1 text-zinc-300">{active.problem[lang]}</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#0B0E14] p-3.5">
                  <div className="font-mono text-[11px] text-teal-300">
                    {lang === 'zh' ? '02 · 工作流与关键设计' : '02 · Workflow Design'}
                  </div>
                  <p className="mt-1 text-zinc-300">{active.workflow[lang]}</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#0B0E14] p-3.5">
                  <div className="font-mono text-[11px] text-emerald-300">
                    {lang === 'zh' ? '03 · 真实产出与结果' : '03 · Outcome'}
                  </div>
                  <p className="mt-1 text-zinc-300">{active.outcome[lang]}</p>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-[#0B0E14] p-3.5">
                  <div className="font-mono text-[11px] text-sky-300">
                    {lang === 'zh' ? '04 · 下一步迭代' : '04 · Next Iteration'}
                  </div>
                  <p className="mt-1 text-zinc-300">{active.nextStep[lang]}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#0A0D12] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
