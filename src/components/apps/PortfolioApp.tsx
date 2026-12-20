import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Download,
  FileText,
  Film,
  Images,
  Layers,
  Play,
  VolumeX,
  ZoomIn,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { FilmPlayer } from './FilmPlayer'
import { PROJECT_CATEGORIES, PROJECTS, SOCIAL_PROFILES } from '../../data/osData'
import { SHORT_FILM_PROJECTS } from '../../data/shortFilms'
import type { SocialProfileLink } from '../../data/osData'
import type {
  Lang,
  LightboxPayload,
  PortfolioProject,
  ProjectCategory,
  ThemeMode,
} from '../../types'

interface PortfolioAppProps {
  theme: ThemeMode
  lang: Lang
  selectedProjectId: string | null
  onSelectProject: (projectId: string | null) => void
  onOpenLightbox: (payload: LightboxPayload) => void
  onOpenPdfWindow: () => void
}

function SocialIcon({ id }: { id: SocialProfileLink['id'] }) {
  if (id === 'douyin' || id === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true">
        <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
      </svg>
    )
  }
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function SocialProfilesBar({ isDark, lang }: { isDark: boolean; lang: Lang }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!openId) return
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpenId(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenId(null)
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [openId])

  const pillClass = isDark
    ? 'border-white/[0.09] bg-white/[0.03] text-[#d4d4d8] hover:border-[#8eb8a2]/40 hover:bg-[#182620]/70 hover:text-[#f4f4f5]'
    : 'border-zinc-900/[0.1] bg-zinc-900/[0.025] text-zinc-700 hover:border-[#3d7a5e]/35 hover:bg-[#e8f2ec] hover:text-zinc-950'

  const menuClass = isDark
    ? 'border-white/[0.1] bg-[#131917]/95 text-[#e4e4e7] shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
    : 'border-zinc-900/[0.1] bg-white/95 text-zinc-800 shadow-[0_12px_32px_rgba(15,23,42,0.12)]'

  const itemHoverClass = isDark ? 'hover:bg-white/[0.07]' : 'hover:bg-zinc-900/[0.05]'

  return (
    <div ref={containerRef} className="flex flex-wrap items-center gap-1.5">
      {SOCIAL_PROFILES.map((profile) => {
        const hasMultiple = profile.accounts.length > 1
        if (!hasMultiple) {
          const account = profile.accounts[0]
          return (
            <a
              key={profile.id}
              href={account.url}
              target="_blank"
              rel="noreferrer"
              title={account.handle}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.97] ${pillClass}`}
            >
              <SocialIcon id={profile.id} />
              <span>{profile.label[lang]}</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
          )
        }

        const isOpen = openId === profile.id
        return (
          <div key={profile.id} className="relative">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : profile.id)}
              aria-expanded={isOpen}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.97] ${pillClass}`}
            >
              <SocialIcon id={profile.id} />
              <span>{profile.label[lang]}</span>
              <ChevronDown className={`h-3 w-3 opacity-65 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
              <div
                className={`absolute right-0 z-30 mt-1.5 min-w-[172px] overflow-hidden rounded-xl border p-1 backdrop-blur-md ${menuClass}`}
              >
                {profile.accounts.map((account) => (
                  <a
                    key={account.url}
                    href={account.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setOpenId(null)}
                    className={`flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${itemHoverClass}`}
                  >
                    <span className="truncate">{account.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

function renderInlineCode(text: string, isDark: boolean) {
  const parts = text.split(/(`[^`]+`)/g)
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className={`mx-0.5 rounded px-1.5 py-0.5 font-mono text-xs ${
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

interface VideoReelCardProps {
  project: PortfolioProject
  isDark: boolean
  lang: Lang
  delayMs?: number
  onSelect: () => void
}

function VideoReelCard({
  project,
  isDark,
  lang,
  delayMs = 0,
  onSelect,
}: VideoReelCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const backdropCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const previewActiveRef = useRef(false)
  const [nearViewport, setNearViewport] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [ready, setReady] = useState(false)

  const handleEnter = () => {
    if (project.previewOnHover === false) return
    previewActiveRef.current = true
    setReady(false)
    setHovering(true)
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    video.play().then(() => {
      if (!previewActiveRef.current) video.pause()
    }).catch(() => {
      // Keep the cover visible when autoplay is unavailable.
    })
  }

  const handleLeave = () => {
    previewActiveRef.current = false
    setHovering(false)
    setReady(false)
    // Avoid an extra seek and range request while the preview fades out.
    videoRef.current?.pause()
  }

  const accentText = isDark ? 'text-[#7db096]' : 'text-[#356950]'
  const episodeCount = project.videoEpisodes?.length ?? 0
  const isCollection = episodeCount > 1
  const isLandscape = project.video?.aspect === '16:9'
  const needsBackdrop = isLandscape && project.coverAspect != null && project.coverAspect !== '16:9'
  const frameAspect = project.coverAspect === '3:4'
    ? 'aspect-[3/4]'
    : project.coverAspect === '4:3'
      ? 'aspect-[4/3]'
      : isLandscape ? 'aspect-video' : 'aspect-[9/16]'

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true)
      return
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      setNearViewport(true)
      observer.disconnect()
    }, { rootMargin: '160px' })
    observer.observe(card)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!needsBackdrop || !hovering || !ready) return
    const canvas = backdropCanvasRef.current
    const video = videoRef.current
    const context = canvas?.getContext('2d', { alpha: false })
    if (!canvas || !video || !context) return
    // Reuse the decoded foreground frame; a blurred backdrop needs only 160px / 10fps.
    canvas.width = 160
    canvas.height = project.coverAspect === '3:4' ? 213 : 120
    let animationFrame = 0
    let lastDraw = -Infinity
    const draw = (now: number) => {
      if (now - lastDraw >= 100 && video.readyState >= 2 && video.videoWidth > 0) {
        const scale = Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight)
        const width = video.videoWidth * scale
        const height = video.videoHeight * scale
        context.drawImage(video, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height)
        lastDraw = now
      }
      animationFrame = requestAnimationFrame(draw)
    }
    draw(performance.now())
    return () => cancelAnimationFrame(animationFrame)
  }, [needsBackdrop, hovering, ready, project.coverAspect])

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onSelect}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ animationDelay: `${delayMs}ms` }}
      className="editorial-reveal group flex flex-col text-left"
    >
      {/* Frame cover artwork at its own ratio; video previews keep the film's ratio. */}
      <div
        className={`relative ${frameAspect} w-full overflow-hidden rounded-xl border transition-colors duration-200 ${
          isCollection
            ? isDark
              ? 'border-[#7db096]/45 bg-[#0b0c0e] shadow-[0_0_0_1px_rgba(125,176,150,0.14)] group-hover:border-[#9bc7b0]'
              : 'border-[#3e785d]/45 bg-[#efece6] shadow-[0_0_0_1px_rgba(62,120,93,0.12)] group-hover:border-[#2f634c]'
            : isDark
              ? 'border-white/[0.09] bg-[#0b0c0e] group-hover:border-[#7db096]/50'
              : 'border-zinc-900/[0.10] bg-[#efece6] group-hover:border-[#3e785d]/50'
        }`}
      >
        <img
          src={project.cover}
          alt={project.title[lang]}
          loading="lazy"
          draggable={false}
          onContextMenu={(e) => e.preventDefault()}
          className={`media-protected h-full w-full ${project.coverFit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-500 ${
            hovering && ready ? 'scale-[1.01]' : project.previewOnHover !== false ? 'group-hover:scale-[1.03]' : ''
          }`}
        />

        {project.video && project.previewOnHover !== false && (
          <div
            className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#0b0c0e] transition-opacity duration-300 ${
              hovering && ready ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {needsBackdrop && (
              <canvas
                ref={backdropCanvasRef}
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl brightness-75"
              />
            )}
            <video
              ref={videoRef}
              src={project.video.previewSrc ?? project.video.src}
              poster={project.video.poster}
              muted
              loop
              playsInline
              preload={nearViewport ? 'metadata' : 'none'}
              onPlaying={() => {
                if (!previewActiveRef.current) return
                setReady(true)
              }}
              onContextMenu={(e) => e.preventDefault()}
              className={`relative h-full w-full ${isLandscape ? 'object-contain' : 'object-cover'}`}
            />
          </div>
        )}

        {/* Prominent top-left collection badge for multi-episode series */}
        {isCollection && (
          <span className="absolute top-3 left-3 z-10 flex items-center gap-2.5 rounded-xl border border-[#c7ebd7] bg-[#b9e0ca] px-3 py-2.5 text-[#11281c] shadow-lg sm:px-3.5 sm:py-3">
            <Layers className="h-5 w-5 shrink-0" strokeWidth={1.8} />
            <span className="flex flex-col gap-1">
              <span className="text-[10px] font-bold leading-none tracking-widest">{lang === 'zh' ? '视频合集' : 'COLLECTION'}</span>
              <span className="flex items-baseline gap-1.5 leading-none">
                <strong className="text-3xl font-bold tabular-nums sm:text-4xl">{episodeCount}</strong>
                <span className="text-xs font-semibold sm:text-sm">{lang === 'zh' ? '条视频' : 'videos'}</span>
              </span>
            </span>
          </span>
        )}

        {/* Top-right duration / playing status pill */}
        {project.video && (
          <span className={`absolute right-2.5 flex items-center gap-1 rounded-md border border-white/15 bg-[#0b0c0e]/75 px-2 py-0.5 font-mono text-[10px] text-[#f4f4f5] backdrop-blur-md ${isCollection ? 'bottom-2.5' : 'top-2.5'}`}>
            {hovering ? (
              <>
                <VolumeX className="h-2.5 w-2.5 text-[#88b89f]" />
                <span>{lang === 'zh' ? '静音预览' : 'Muted'}</span>
              </>
            ) : (
              <>
                <Film className="h-2.5 w-2.5 text-[#88b89f]" />
                <span>{project.video.duration}</span>
              </>
            )}
          </span>
        )}

        {/* Subtle bottom-left hover play hint (fades out once preview starts) */}
        {project.video && !isCollection && (
          <span
            className={`absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#0b0c0e]/75 px-2.5 py-1 font-mono text-[10px] text-[#e4e4e7] backdrop-blur-md transition-opacity duration-200 ${
              hovering ? 'opacity-0' : 'opacity-90 group-hover:opacity-100'
            }`}
          >
            <Play className="h-2.5 w-2.5 fill-current text-[#88b89f]" />
            <span>
              {isCollection
                ? lang === 'zh'
                  ? `点进看全部 ${episodeCount} 条`
                  : `Watch all ${episodeCount}`
                : project.video.aspect}
            </span>
          </span>
        )}
      </div>

      {/* Separated Editorial Caption */}
      <div className="mt-3 flex flex-1 flex-col">
        <div className={`flex flex-wrap items-center gap-1.5 font-mono text-[11px] ${accentText}`}>
          {isCollection && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-bold ${
                isDark
                  ? 'border border-[#7db096]/40 bg-[#152820] text-[#a7dec1]'
                  : 'border border-[#3e785d]/35 bg-[#e3f1ea] text-[#285a43]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              {lang === 'zh' ? `合集 · ${episodeCount} 条视频` : `Collection · ${episodeCount} videos`}
            </span>
          )}
          {!isCollection && <span>{project.categoryLabel[lang]}</span>}
          {!isCollection && project.badge && (
            <>
              <span className={isDark ? 'text-white/20' : 'text-zinc-300'}>·</span>
              <span>{project.badge[lang]}</span>
            </>
          )}
        </div>

        <h3
          className={`mt-1.5 line-clamp-2 font-display text-sm font-semibold leading-snug tracking-tight transition-colors sm:text-[15px] ${
            isDark
              ? 'text-[#f4f4f5] group-hover:text-[#9bc7b0]'
              : 'text-zinc-900 group-hover:text-[#356950]'
          }`}
        >
          {project.title[lang]}
        </h3>

        <p
          className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
            isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
          }`}
        >
          {project.subtitle[lang]}
        </p>

        <div
          className={`mt-2.5 inline-flex items-center gap-1 transition-colors ${isCollection ? 'text-sm font-semibold' : 'font-mono text-[11px] font-medium'} ${
            isCollection
              ? isDark
                ? 'text-[#9bc7b0] group-hover:text-[#c4ebd7]'
                : 'text-[#2f634c] group-hover:text-[#1f4936]'
              : isDark
                ? 'text-[#d4d4d8] group-hover:text-[#88b89f]'
                : 'text-zinc-700 group-hover:text-[#356950]'
          }`}
        >
          <span>
            {isCollection
              ? lang === 'zh'
                ? `点击查看全部 ${episodeCount} 条`
                : `View all ${episodeCount} videos`
              : lang === 'zh'
                ? '查看详情'
                : 'View Case Study'}
          </span>
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  )
}

export function PortfolioApp({
  theme,
  lang,
  selectedProjectId,
  onSelectProject,
  onOpenLightbox,
  onOpenPdfWindow,
}: PortfolioAppProps) {
  const isDark = theme === 'dark'
  const [category, setCategory] = useState<ProjectCategory>('aigc')
  const [activeEpisodeIdx, setActiveEpisodeIdx] = useState(0)
  const selected = selectedProjectId
    ? PROJECTS.find((p) => p.id === selectedProjectId) ?? null
    : null

  useEffect(() => {
    setActiveEpisodeIdx(0)
  }, [selectedProjectId])

  const filtered =
    category === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === category)

  const borderLine = isDark ? 'border-white/[0.08]' : 'border-zinc-900/[0.09]'
  const divideLine = isDark ? 'divide-white/[0.08]' : 'divide-zinc-900/[0.09]'
  const accentText = isDark ? 'text-[#7db096]' : 'text-[#356950]'
  const primaryBtn = isDark
    ? 'bg-[#88b89f] text-[#0b0c0e] hover:bg-[#9bc7b0]'
    : 'bg-[#3e785d] text-white hover:bg-[#33664e]'
  const ghostBtn = isDark
    ? 'border-white/[0.10] bg-white/[0.03] text-[#d4d4d8] hover:border-[#7db096]/40 hover:text-white'
    : 'border-zinc-900/[0.10] bg-white text-zinc-700 hover:border-[#3e785d]/45 hover:text-zinc-950'

  if (selected) {
    const heroImage = selected.detailCover ?? selected.cover
    const galleryItems = selected.gallery ?? []
    const showcaseBlocks = selected.showcase ?? []
    const allShowcaseImages = showcaseBlocks.flatMap((block) =>
      block.images.map((img) => ({ src: img.src, caption: img.caption[lang] })),
    )

    const openShowcaseImage = (src: string) => {
      const idx = Math.max(0, allShowcaseImages.findIndex((item) => item.src === src))
      onOpenLightbox({ items: allShowcaseImages, index: idx })
    }

    return (
      <div className="editorial-reveal mx-auto max-w-4xl px-5 py-6 sm:px-8 sm:py-7">
        {/* Top Action Bar */}
        <div className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${borderLine}`}>
          <button
            type="button"
            onClick={() => onSelectProject(null)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] ${ghostBtn}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '返回作品集' : 'Back to Portfolio'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {selected.links?.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors active:scale-[0.98] ${primaryBtn}`}
              >
                <span>{link.label[lang]}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Editorial Header (Separated cleanly above artwork) */}
        <div className="pt-6 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className={`font-medium ${accentText}`}>
                {selected.categoryLabel[lang]}
              </span>
              {selected.badge && (
                <>
                  <span className={isDark ? 'text-white/20' : 'text-zinc-300'}>·</span>
                  <span className={isDark ? 'text-[#a1a1aa]' : 'text-zinc-500'}>
                    {selected.badge[lang]}
                  </span>
                </>
              )}
            </div>
            <span className="font-mono text-[11px] text-[#71717a]">{selected.period}</span>
          </div>

          <h2
            className={`mt-2.5 font-display text-2xl font-semibold tracking-tight sm:text-[28px] ${
              isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
            }`}
          >
            {selected.title[lang]}
          </h2>

          <p
            className={`mt-2 max-w-[65ch] text-sm leading-relaxed ${
              isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
            }`}
          >
            {selected.subtitle[lang]}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {selected.tags.map((t) => (
              <span
                key={t}
                className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                  isDark
                    ? 'border-white/[0.08] bg-[#171a1f] text-[#a1a1aa]'
                    : 'border-zinc-900/[0.08] bg-[#efece6] text-zinc-700'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Play each film at the top of its case study in its native aspect ratio. */}
        {selected.video ? (
          (() => {
            const episodes = selected.videoEpisodes ?? []
            const activeEp = episodes.length > 0 ? episodes[Math.min(activeEpisodeIdx, episodes.length - 1)] : null
            const activeSrc = activeEp ? activeEp.src : selected.video.src
            const activePoster = activeEp ? activeEp.poster : selected.video.poster
            const activeDuration = activeEp ? activeEp.duration : selected.video.duration
            const activeCaption = activeEp ? activeEp.caption[lang] : selected.video.caption[lang]

            return (
              <div
                className={`flex flex-col items-center rounded-xl border px-4 py-6 ${
                  isDark ? 'border-white/[0.08] bg-[#0b0c0e]' : 'border-zinc-900/[0.09] bg-[#efece6]'
                }`}
              >
                <FilmPlayer
                  key={activeSrc}
                  src={activeSrc}
                  hlsSrc={activeEp ? undefined : selected.video.hlsSrc}
                  poster={activePoster}
                  aspect={selected.video.aspect}
                />
                <p className="mt-3 text-center text-xs text-[#8a8a93]">
                  {activeCaption} · {selected.video.aspect} · {activeDuration}
                </p>

                {episodes.length > 1 && (
                  <div className="mt-5 w-full max-w-3xl border-t border-white/[0.07] pt-4">
                    <div className="mb-2.5 flex items-center justify-between">
                      <span className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${accentText}`}>
                        {lang === 'zh'
                          ? `系列剧集切换 · ${episodes.length} 条精选`
                          : `Series Episodes · ${episodes.length} Clips`}
                      </span>
                      <span className="font-mono text-[11px] text-[#71717a]">
                        {String(activeEpisodeIdx + 1).padStart(2, '0')} / {String(episodes.length).padStart(2, '0')}
                      </span>
                    </div>
                    <div
                      className={`grid grid-cols-3 gap-2.5 ${
                        episodes.length === 5 ? 'sm:grid-cols-5' : 'sm:grid-cols-6'
                      }`}
                    >
                      {episodes.map((ep, idx) => {
                        const isActive = idx === activeEpisodeIdx
                        return (
                          <button
                            key={ep.id}
                            type="button"
                            onClick={() => setActiveEpisodeIdx(idx)}
                            className={`group flex flex-col overflow-hidden rounded-lg border text-left transition-all ${
                              isActive
                                ? isDark
                                  ? 'border-[#7db096] bg-[#182620]/70 ring-1 ring-[#7db096]/40'
                                  : 'border-[#3e785d] bg-[#e3efe8] ring-1 ring-[#3e785d]/30'
                                : isDark
                                  ? 'border-white/[0.08] bg-[#121417] hover:border-white/[0.22]'
                                  : 'border-zinc-900/[0.08] bg-white hover:border-zinc-900/[0.22]'
                            }`}
                          >
                            <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0b0c0e]">
                              <img
                                src={ep.poster}
                                alt={ep.title[lang]}
                                draggable={false}
                                className="media-protected h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                              />
                              <span className="absolute right-1.5 bottom-1.5 rounded bg-[#0b0c0e]/80 px-1.5 py-0.5 font-mono text-[9px] text-white backdrop-blur-sm">
                                {ep.duration}
                              </span>
                            </div>
                            <div className="px-2 py-1.5">
                              <div
                                className={`truncate text-[11px] font-medium ${
                                  isActive
                                    ? isDark
                                      ? 'text-[#9ecab3]'
                                      : 'text-[#2f634c]'
                                    : isDark
                                      ? 'text-[#d4d4d8]'
                                      : 'text-zinc-800'
                                }`}
                              >
                                {ep.title[lang]}
                              </div>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            )
          })()
        ) : (
          <div
            onClick={() =>
              onOpenLightbox({
                items: [{ src: heroImage, caption: selected.title[lang] }],
                index: 0,
              })
            }
            className={`group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-xl border ${
              isDark ? 'border-white/[0.08] bg-[#0b0c0e]' : 'border-zinc-900/[0.09] bg-[#efece6]'
            }`}
          >
            <img
              src={heroImage}
              alt={selected.title[lang]}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              className={`media-protected h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                (selected.detailCoverFit ?? selected.coverFit) === 'contain'
                  ? 'object-contain p-5'
                  : 'object-cover'
              }`}
            />
            <div className="absolute right-3.5 bottom-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#0b0c0e]/75 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
              <ZoomIn className="h-3.5 w-3.5" />
            </div>
          </div>
        )}

        {/* Hairline Metrics Ledger */}
        <div className={`mt-6 grid grid-cols-3 divide-x border-y py-4 ${borderLine} ${divideLine}`}>
          {selected.metrics.map((m) => (
            <div key={m.value} className="px-3 text-center sm:px-5">
              <div
                className={`font-mono text-lg font-semibold tracking-tight sm:text-xl ${
                  isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                }`}
              >
                {m.value}
              </div>
              <div className="mt-1 text-xs text-[#8a8a93]">{m.label[lang]}</div>
            </div>
          ))}
        </div>

        {/* Background (Clean Full-Width Editorial Overview) */}
        <div className={`border-b py-6 ${borderLine}`}>
          <h3 className={`font-mono text-xs font-semibold tracking-wider uppercase ${accentText}`}>
            {lang === 'zh' ? '项目背景' : 'Background'}
          </h3>
          <p
            className={`mt-2.5 max-w-3xl text-sm leading-[1.8] sm:text-[15px] ${
              isDark ? 'text-[#d4d4d8]' : 'text-zinc-700'
            }`}
          >
            {renderInlineCode(selected.background[lang], isDark)}
          </p>
        </div>

        {selected.productionProcess && (
          <section className={`border-b py-6 ${borderLine}`} aria-label={lang === 'zh' ? '完整制作流程' : 'Production Workflow'}>
            <h3 className={`mb-4 text-base font-semibold ${accentText}`}>
              {(selected.videoEpisodes?.length ?? 0) > 1
                ? lang === 'zh' ? '这个系列如何持续开发与更新' : 'How the Series Evolves'
                : lang === 'zh' ? '从创意到成片：我如何完成这部短片' : 'From Concept to Final Cut: How I Made the Film'}
            </h3>
            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {selected.productionProcess.map((step, index) => (
                <li key={step.title.en} className={`rounded-xl border p-4 ${isDark ? 'border-white/[0.08] bg-[#171a1f]/60' : 'border-zinc-900/[0.08] bg-[#f7f6f2]'}`}>
                  <div className="flex items-start gap-3">
                    <span className={`font-mono text-sm ${accentText}`}>{String(index + 1).padStart(2, '0')}</span>
                    <h4 className={`text-base font-semibold ${isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'}`}>{step.title[lang]}</h4>
                  </div>
                  <p className={`mt-3 text-sm leading-[1.8] ${isDark ? 'text-[#b4b4bc]' : 'text-zinc-600'}`}>{renderInlineCode(step.detail[lang], isDark)}</p>
                  <p className={`mt-3 text-sm ${accentText}`}>{step.tools.join(' · ')}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Core Achievements (Clean Multi-Column Architectural Grid) */}
        <div className={`border-b py-6 ${borderLine}`}>
          <h3 className={`mb-4 font-mono text-xs font-semibold tracking-wider uppercase ${accentText}`}>
            {lang === 'zh' ? '核心实践' : 'Key Work'}
          </h3>
          <div
            className={`grid grid-cols-1 gap-4 ${
              selected.achievements.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'
            }`}
          >
            {selected.achievements.map((a, idx) => (
              <div
                key={idx}
                className={`rounded-xl border p-4 sm:p-5 ${
                  isDark
                    ? 'border-white/[0.08] bg-[#171a1f]/75'
                    : 'border-zinc-900/[0.08] bg-[#f7f6f2]'
                }`}
              >
                <div className={`font-mono text-xs font-semibold ${accentText}`}>
                  0{idx + 1}
                </div>
                <h4
                  className={`mt-2 font-display text-[15px] font-semibold leading-snug ${
                    isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                  }`}
                >
                  {a.title[lang]}
                </h4>
                <p
                  className={`mt-2 text-xs leading-[1.75] sm:text-[13.5px] ${
                    isDark ? 'text-[#b4b4bc]' : 'text-zinc-600'
                  }`}
                >
                  {renderInlineCode(a.detail[lang], isDark)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Editorial Workbench Image-Text Feature Showcase */}
        {showcaseBlocks.length > 0 && (
          <div className={`border-b py-6 ${borderLine}`}>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider uppercase text-[#8a8a93]">
                <Images className={`h-4 w-4 ${accentText}`} />
                <span>
                  {lang === 'zh'
                    ? selected.category === 'aigc' ? '视觉开发与制作过程（点击放大）' : '界面与功能拆解（点击任意截图放大）'
                    : selected.category === 'aigc' ? 'Visual Development & Production (Click to Zoom)' : 'Interface Walkthrough (Click Any Screenshot to Zoom)'}
                </span>
              </h3>
              <span className="font-mono text-xs text-[#71717a]">
                {allShowcaseImages.length} {lang === 'zh' ? selected.category === 'aigc' ? '张制作素材' : '张实拍界面' : selected.category === 'aigc' ? 'Production Images' : 'Screens'}
              </span>
            </div>

            <div className={`divide-y ${divideLine}`}>
              {showcaseBlocks.map((block, bIdx) => {
                const isWide = block.layout === 'wide' || block.layout === 'grid'
                const reverseOrder = !isWide && bIdx % 2 === 1

                const stageCardClass = isDark
                  ? 'border-white/[0.08] bg-[#0b0c0e]'
                  : 'border-zinc-900/[0.09] bg-[#efece6]'

                const renderClickableImage = (
                  img: { src: string; caption: { zh: string; en: string } },
                  extraClass = '',
                ) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => openShowcaseImage(img.src)}
                    title={img.caption[lang]}
                    className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-lg border transition-all duration-200 ${
                      isDark
                        ? 'border-white/[0.08] bg-[#171a1f] hover:border-[#7db096]/50'
                        : 'border-zinc-900/[0.08] bg-white hover:border-[#3e785d]/50'
                    } ${extraClass}`}
                  >
                    <img
                      src={img.src}
                      alt={img.caption[lang]}
                      loading="lazy"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="media-protected block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#0b0c0e]/75 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </button>
                )

                const visualNode = (
                  <div className={`rounded-xl border p-3 sm:p-4 ${stageCardClass}`}>
                    {block.layout === 'grid' && (
                      <div className={`grid grid-cols-1 items-start gap-4 ${block.imageColumns === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
                        {block.images.map((img) => (
                          <div key={img.src} className="space-y-2">
                            {renderClickableImage(img)}
                            <p className="text-xs leading-relaxed text-[#8a8a93]">{img.caption[lang]}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    {block.layout === 'dual-portrait' && block.images.length >= 2 && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 items-start gap-3">
                          {block.images.slice(0, 2).map((img) => renderClickableImage(img))}
                        </div>
                        {block.images.length > 2 && (
                          <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
                            {block.images.slice(2).map((img) => (
                              <div key={img.src} className="space-y-1.5">
                                {renderClickableImage(img)}
                                <p className="px-0.5 text-xs leading-snug text-[#8a8a93]">
                                  {img.caption[lang]}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {block.layout === 'portrait-split' && block.images[0] && (
                      <div className="mx-auto max-w-[320px] space-y-3">
                        {renderClickableImage(block.images[0])}
                        {block.images.slice(1).map((img) => (
                          <div key={img.src} className="space-y-1.5">
                            {renderClickableImage(img)}
                            <p className="px-0.5 text-xs leading-snug text-[#8a8a93]">
                              {img.caption[lang]}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {(block.layout === 'split' || block.layout === 'wide' || !block.layout) &&
                      block.images[0] &&
                      renderClickableImage(block.images[0])}
                  </div>
                )

                const textNode = (
                  <div className="flex flex-col justify-center">
                    <div className={`font-mono text-xs font-semibold tracking-wide ${accentText}`}>
                      {block.eyebrow[lang]}
                    </div>
                    <h4
                      className={`mt-2.5 font-display text-xl font-semibold leading-snug tracking-tight sm:text-[22px] ${
                        isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                      }`}
                    >
                      {block.title[lang]}
                    </h4>
                    <p
                      className={`mt-3 text-sm leading-[1.75] sm:text-[15px] ${
                        isDark ? 'text-[#b4b4bc]' : 'text-zinc-600'
                      }`}
                    >
                      {renderInlineCode(block.description[lang], isDark)}
                    </p>
                    {block.bullets && block.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2.5">
                        {block.bullets.map((item, i) => (
                          <li
                            key={i}
                            className={`flex items-start gap-2.5 text-sm leading-[1.7] ${
                              isDark ? 'text-[#e4e4e7]' : 'text-zinc-700'
                            }`}
                          >
                            <span
                              className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                isDark ? 'bg-[#88b89f]' : 'bg-[#3e785d]'
                              }`}
                            />
                            <span>{renderInlineCode(item[lang], isDark)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )

                if (block.layout === 'grid') {
                  return (
                    <section key={bIdx} className={bIdx === 0 ? 'pb-7' : 'py-7 last:pb-0'}>
                      {textNode}
                      <div className="mt-5">{visualNode}</div>
                    </section>
                  )
                }

                if (isWide) {
                  return (
                    <div key={bIdx} className={bIdx === 0 ? 'pb-7' : 'py-7 last:pb-0'}>
                      {visualNode}
                      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
                        <div className="lg:col-span-5">
                          <div className={`font-mono text-xs font-semibold tracking-wide ${accentText}`}>
                            {block.eyebrow[lang]}
                          </div>
                          <h4
                            className={`mt-2.5 font-display text-xl font-semibold leading-snug tracking-tight sm:text-[22px] ${
                              isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                            }`}
                          >
                            {block.title[lang]}
                          </h4>
                          <p
                            className={`mt-2.5 text-sm leading-[1.75] sm:text-[15px] ${
                              isDark ? 'text-[#b4b4bc]' : 'text-zinc-600'
                            }`}
                          >
                            {renderInlineCode(block.description[lang], isDark)}
                          </p>
                        </div>
                        {block.bullets && block.bullets.length > 0 && (
                          <ul className="flex flex-col justify-center space-y-3 lg:col-span-7">
                            {block.bullets.map((item, i) => (
                              <li
                                key={i}
                                className={`flex items-start gap-2.5 text-sm leading-[1.7] sm:text-[15px] ${
                                  isDark ? 'text-[#e4e4e7]' : 'text-zinc-700'
                                }`}
                              >
                                <span
                                  className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                                    isDark ? 'bg-[#88b89f]' : 'bg-[#3e785d]'
                                  }`}
                                />
                                <span>{renderInlineCode(item[lang], isDark)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  )
                }

                const isPortraitSplit = block.layout === 'portrait-split'
                const visualSpan = isPortraitSplit ? 'lg:col-span-5' : 'lg:col-span-7'
                const textSpan = isPortraitSplit ? 'lg:col-span-7' : 'lg:col-span-5'

                return (
                  <div
                    key={bIdx}
                    className={`grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8 ${
                      bIdx === 0 ? 'pb-7' : 'py-7 last:pb-0'
                    }`}
                  >
                    <div
                      className={
                        reverseOrder
                          ? `lg:order-2 ${visualSpan}`
                          : `lg:order-1 ${visualSpan}`
                      }
                    >
                      {visualNode}
                    </div>
                    <div
                      className={
                        reverseOrder
                          ? `lg:order-1 ${textSpan}`
                          : `lg:order-2 ${textSpan}`
                      }
                    >
                      {textNode}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Click-to-Zoom Visual Gallery */}
        {galleryItems.length > 0 && (
          <div className={`border-b py-6 ${borderLine}`}>
            <h3 className="mb-4 flex items-center gap-2 font-mono text-[11px] font-medium tracking-wider uppercase text-[#71717a]">
              <Images className={`h-3.5 w-3.5 ${accentText}`} />
              <span>
                {lang === 'zh'
                  ? `视觉对比与细节（点击放大 · ${galleryItems.length} 张）`
                  : `Visual Gallery (Click to Zoom · ${galleryItems.length})`}
              </span>
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {galleryItems.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      items: galleryItems.map((g) => ({ src: g.src, caption: g.caption[lang] })),
                      index: i,
                    })
                  }
                  className="group text-left"
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border transition-colors ${
                      isDark
                        ? 'border-white/[0.08] bg-[#0b0c0e] group-hover:border-[#7db096]/45'
                        : 'border-zinc-900/[0.09] bg-[#efece6] group-hover:border-[#3e785d]/45'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.caption[lang]}
                      loading="lazy"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className="media-protected h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#0b0c0e]/75 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
                    }`}
                  >
                    {img.caption[lang]}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {selected.credits && (
          <section className={`border-b py-6 ${borderLine}`} aria-label={lang === 'zh' ? '制作署名' : 'Production Credits'}>
            <h3 className={`mb-4 text-base font-semibold ${accentText}`}>{lang === 'zh' ? '制作署名与灵感来源' : 'Production Credits & Inspiration'}</h3>
            <dl className={`divide-y ${divideLine}`}>
              {selected.credits.map((credit) => (
                <div key={credit.label.en} className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[150px_1fr] sm:gap-5">
                  <dt className={`text-sm ${isDark ? 'text-[#8a8a93]' : 'text-zinc-500'}`}>{credit.label[lang]}</dt>
                  <dd className={`text-sm leading-relaxed ${isDark ? 'text-[#d4d4d8]' : 'text-zinc-700'}`}>{credit.value[lang]}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Clean PDF Strip */}
        {selected.pdfDoc && (
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                  isDark
                    ? 'border-[#7db096]/25 bg-[#182620] text-[#88b89f]'
                    : 'border-[#3e785d]/20 bg-[#e3efe8] text-[#2f634c]'
                }`}
              >
                <FileText className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div
                  className={`truncate text-sm font-medium ${
                    isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                  }`}
                >
                  {selected.pdfDoc.title[lang]}
                </div>
                <div className="font-mono text-[11px] text-[#71717a]">
                  PDF · toona-portfolio.pdf
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenPdfWindow}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${ghostBtn}`}
              >
                <span>{lang === 'zh' ? '窗口预览' : 'Preview'}</span>
              </button>
              <a
                href={selected.pdfDoc.src}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${primaryBtn}`}
              >
                <span>{lang === 'zh' ? '打开 PDF' : 'Open PDF'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={selected.pdfDoc.src}
                download="孟赛-AI-Builder-作品集.pdf"
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${ghostBtn}`}
                title={lang === 'zh' ? '下载 PDF' : 'Download PDF'}
              >
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    )
  }

  // Keep films in AIGC and give each aspect ratio its own grid.
  const videoProjects = filtered.filter(
    (p) => p.category === 'aigc' || p.video?.aspect === '9:16',
  )
  const productProjects = filtered.filter((p) => !videoProjects.includes(p))
  const shortFilmIds = new Set(SHORT_FILM_PROJECTS.map((p) => p.id))
  const featuredShortFilms = videoProjects.filter((p) => shortFilmIds.has(p.id))
  const verticalReels = videoProjects.filter((p) => !shortFilmIds.has(p.id))

  const showSplitLead = productProjects.length === 1 || productProjects.length >= 3
  const leadProject = showSplitLead ? productProjects[0] : null
  const gridProducts = showSplitLead ? productProjects.slice(1) : productProjects

  return (
    <div className="px-5 py-5 sm:px-7 sm:py-6">
      {/* Filter Bar with Crisp Hairline Bottom Divider */}
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${borderLine}`}>
        <div className="flex flex-wrap items-center gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.97] ${
                  active
                    ? primaryBtn
                    : isDark
                      ? 'text-[#a1a1aa] hover:bg-white/[0.05] hover:text-[#f4f4f5]'
                      : 'text-zinc-600 hover:bg-zinc-900/[0.05] hover:text-zinc-950'
                }`}
              >
                {cat.label[lang]}
              </button>
            )
          })}
        </div>

        <SocialProfilesBar isDark={isDark} lang={lang} />
      </div>

      {/* Landscape AI Products Section */}
      {productProjects.length > 0 && (
        <div className={videoProjects.length > 0 ? `border-b pb-7 ${borderLine}` : ''}>
          {category === 'all' && videoProjects.length > 0 && (
            <div className="flex items-center justify-between pt-5">
              <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-[#71717a]">
                {lang === 'zh' ? 'AI 产品与工程工具' : 'AI Products & Tools'}
              </span>
              <span className="font-mono text-[11px] text-[#71717a]">
                {productProjects.length}
              </span>
            </div>
          )}

          {/* Lead Featured Project: 60/40 Split (when 1 or 3+ products) */}
          {leadProject && (
            <article
              className={`editorial-reveal grid grid-cols-1 items-center gap-6 py-6 lg:grid-cols-12 lg:gap-8 ${
                gridProducts.length > 0 ? `border-b ${borderLine}` : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(leadProject.id)}
                className={`group relative aspect-[16/9] w-full overflow-hidden rounded-xl border text-left transition-colors lg:col-span-7 ${
                  isDark
                    ? 'border-white/[0.08] bg-[#0b0c0e] hover:border-[#7db096]/45'
                    : 'border-zinc-900/[0.09] bg-[#efece6] hover:border-[#3e785d]/45'
                }`}
              >
                <img
                  src={leadProject.cover}
                  alt={leadProject.title[lang]}
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`media-protected h-full w-full transition-transform duration-500 group-hover:scale-[1.025] ${
                    leadProject.coverFit === 'contain' ? 'object-contain p-4' : 'object-cover'
                  }`}
                />
              </button>

              <div className="flex flex-col justify-center lg:col-span-5">
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <span className={`font-medium ${accentText}`}>
                    {leadProject.categoryLabel[lang]}
                  </span>
                  {leadProject.badge && (
                    <>
                      <span className={isDark ? 'text-white/20' : 'text-zinc-300'}>·</span>
                      <span className={accentText}>{leadProject.badge[lang]}</span>
                    </>
                  )}
                </div>

                <h2
                  onClick={() => onSelectProject(leadProject.id)}
                  className={`mt-2.5 cursor-pointer font-display text-xl font-semibold leading-snug tracking-tight transition-colors sm:text-2xl ${
                    isDark
                      ? 'text-[#f4f4f5] hover:text-[#9bc7b0]'
                      : 'text-zinc-900 hover:text-[#356950]'
                  }`}
                >
                  {leadProject.title[lang]}
                </h2>

                <p
                  className={`mt-2.5 text-xs leading-[1.65] sm:text-sm ${
                    isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
                  }`}
                >
                  {leadProject.subtitle[lang]}
                </p>

                <div
                  className={`mt-5 grid grid-cols-3 divide-x border-y py-3 ${borderLine} ${divideLine}`}
                >
                  {leadProject.metrics.map((m, idx) => (
                    <div key={m.value} className={idx === 0 ? 'pr-3' : 'px-3'}>
                      <div
                        className={`font-mono text-sm font-semibold ${
                          isDark ? 'text-[#f4f4f5]' : 'text-zinc-900'
                        }`}
                      >
                        {m.value}
                      </div>
                      <div className="mt-0.5 line-clamp-1 text-[10px] text-[#71717a]">
                        {m.label[lang]}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(leadProject.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 active:scale-[0.98] ${primaryBtn}`}
                  >
                    <span>{lang === 'zh' ? '查看案例详情' : 'Explore Case Study'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Balanced 2-Column Landscape Product Grid */}
          {gridProducts.length > 0 && (
            <div className="grid grid-cols-1 gap-6 pt-5 sm:grid-cols-2">
              {gridProducts.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  style={{ animationDelay: `${idx * 50}ms` }}
                  className="editorial-reveal group flex flex-col text-left"
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-xl border transition-colors duration-200 ${
                      isDark
                        ? 'border-white/[0.08] bg-[#0b0c0e] group-hover:border-[#7db096]/45'
                        : 'border-zinc-900/[0.09] bg-[#efece6] group-hover:border-[#3e785d]/45'
                    }`}
                  >
                    <img
                      src={project.cover}
                      alt={project.title[lang]}
                      loading="lazy"
                      draggable={false}
                      onContextMenu={(e) => e.preventDefault()}
                      className={`media-protected h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        project.coverFit === 'contain' ? 'object-contain p-3.5' : 'object-cover'
                      }`}
                    />
                  </div>

                  <div className="mt-3.5 flex flex-1 flex-col">
                    <div className={`flex items-center gap-1.5 font-mono text-[11px] ${accentText}`}>
                      <span>{project.categoryLabel[lang]}</span>
                      {project.badge && (
                        <>
                          <span className={isDark ? 'text-white/20' : 'text-zinc-300'}>·</span>
                          <span>{project.badge[lang]}</span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`mt-1.5 font-display text-base font-semibold tracking-tight transition-colors ${
                        isDark
                          ? 'text-[#f4f4f5] group-hover:text-[#9bc7b0]'
                          : 'text-zinc-900 group-hover:text-[#356950]'
                      }`}
                    >
                      {project.title[lang]}
                    </h3>

                    <p
                      className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                        isDark ? 'text-[#a1a1aa]' : 'text-zinc-600'
                      }`}
                    >
                      {project.subtitle[lang]}
                    </p>

                    <div
                      className={`mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-medium transition-colors ${
                        isDark
                          ? 'text-[#d4d4d8] group-hover:text-[#88b89f]'
                          : 'text-zinc-700 group-hover:text-[#356950]'
                      }`}
                    >
                      <span>{lang === 'zh' ? '查看详情' : 'View Case Study'}</span>
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* AIGC films and reels share a count, with separate grids for native framing. */}
      {videoProjects.length > 0 && (
        <div className="pt-5">
          <p className={`mb-5 flex flex-wrap items-baseline gap-x-2 gap-y-1 ${isDark ? 'text-[#d4d4d8]' : 'text-zinc-700'}`}>
            <span className="text-sm">{lang === 'zh' ? `${videoProjects.length} 个项目，共` : `${videoProjects.length} projects featuring`}</span>
            <strong className={`text-2xl font-bold tabular-nums ${accentText}`}>{videoProjects.reduce((total, project) => total + Math.max(1, project.videoEpisodes?.length ?? 0), 0)}</strong>
            <span className="text-sm">{lang === 'zh' ? '条视频 · 合集内可切换观看' : 'videos · Open collections to watch more'}</span>
          </p>

          {[
            {
              projects: featuredShortFilms,
              title: lang === 'zh' ? '原创短片 · 电影海报墙' : 'Original Short Films',
              layoutMode: featuredShortFilms.length === 7
                ? 'centered-seven'
                : featuredShortFilms.length === 5
                  ? 'centered-five'
                  : 'standard',
              grid: featuredShortFilms.length === 7
                ? 'grid-cols-2 sm:grid-cols-8'
                : featuredShortFilms.length === 5
                  ? 'grid-cols-1 sm:grid-cols-6'
                  : featuredShortFilms.length === 4
                    ? 'grid-cols-2 lg:grid-cols-4'
                    : featuredShortFilms.length >= 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2',
            },
            {
              projects: verticalReels,
              title: lang === 'zh' ? '竖屏成片与合集 · 9:16' : 'Vertical Reels & Collections · 9:16',
              layoutMode: 'standard',
              grid: 'grid-cols-2 sm:grid-cols-3',
            },
          ].filter((group) => group.projects.length > 0).map((group) => (
            <section key={group.title} className="mb-7 last:mb-0" aria-label={group.title}>
              <h3 className={`mb-3 text-sm font-medium ${isDark ? 'text-[#d4d4d8]' : 'text-zinc-700'}`}>{group.title}</h3>
              <div className={`grid gap-5 ${group.grid}`}>
                {group.projects.map((project, idx) => {
                  const spanClass = group.layoutMode === 'centered-seven'
                    ? idx === 4
                      ? 'sm:col-span-2 sm:col-start-2'
                      : idx === 5
                        ? 'sm:col-span-2 sm:col-start-4'
                        : idx === 6
                          ? 'sm:col-span-2 sm:col-start-6'
                          : 'sm:col-span-2'
                    : group.layoutMode === 'centered-five'
                      ? idx === 3
                        ? 'sm:col-span-2 sm:col-start-2'
                        : idx === 4
                          ? 'sm:col-span-2 sm:col-start-4'
                          : 'sm:col-span-2'
                      : ''
                  return (
                    <div key={project.id} className={spanClass}>
                      <VideoReelCard
                        project={project}
                        isDark={isDark}
                        lang={lang}
                        delayMs={idx * 55}
                        onSelect={() => onSelectProject(project.id)}
                      />
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
