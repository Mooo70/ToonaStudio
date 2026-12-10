import { useCallback, useEffect, useRef, useState } from 'react'
import { AboutApp } from './components/apps/AboutApp'
import { AiAssistantApp } from './components/apps/AiAssistantApp'
import { ExperienceApp } from './components/apps/ExperienceApp'
import { InfiniteCanvasApp } from './components/apps/InfiniteCanvasApp'
import { PdfApp } from './components/apps/PdfApp'
import type { PortfolioDocumentId } from './data/portfolioDocuments'
import { PortfolioApp } from './components/apps/PortfolioApp'
import { AuroraBackground } from './components/os/AuroraBackground'
import { BootScreen } from './components/os/BootScreen'
import { DesktopIcons } from './components/os/DesktopIcons'
import { Dock } from './components/os/Dock'
import { ImageLightbox } from './components/os/ImageLightbox'
import { OSWindow } from './components/os/OSWindow'
import ParticleText from './components/os/ParticleText'
import { TopBar } from './components/os/TopBar'
import { EXPERIENCES, OS_PROFILE, PROJECTS } from './data/osData'
import type { Lang, LightboxPayload, ThemeMode, WindowId } from './types'

interface NavSnapshot {
  openWindows: WindowId[]
  minimizedWindows: WindowId[]
  zOrder: WindowId[]
  selectedProjectId: string | null
  selectedExpId: string | null
  hasLightbox?: boolean
}

const VALID_WINDOWS: WindowId[] = ['portfolio', 'experience', 'ai', 'about', 'canvas', 'pdf']

function snapshotToHash(s: NavSnapshot): string {
  const visible = s.zOrder.filter(
    (w) => s.openWindows.includes(w) && !s.minimizedWindows.includes(w),
  )
  const top = visible[visible.length - 1] ?? null
  if (!top) return '#desktop'
  if (top === 'portfolio' && s.selectedProjectId) return `#portfolio/${s.selectedProjectId}`
  if (top === 'experience' && s.selectedExpId) return `#experience/${s.selectedExpId}`
  return `#${top}`
}

function parseHashToSnapshot(hash: string): NavSnapshot {
  const clean = hash.replace(/^#\/?/, '').trim()
  const empty: NavSnapshot = {
    openWindows: [],
    minimizedWindows: [],
    zOrder: [],
    selectedProjectId: null,
    selectedExpId: null,
  }
  if (!clean || clean === 'desktop') return empty

  const [winPart, subId] = clean.split('/')
  if (!VALID_WINDOWS.includes(winPart as WindowId)) return empty
  const win = winPart as WindowId

  const selectedProjectId =
    win === 'portfolio' && subId && PROJECTS.some((p) => p.id === subId) ? subId : null
  const selectedExpId =
    win === 'experience' && subId && EXPERIENCES.some((e) => e.id === subId) ? subId : null

  return {
    openWindows: [win],
    minimizedWindows: [],
    zOrder: [win],
    selectedProjectId,
    selectedExpId,
  }
}

const WINDOW_META: Record<
  WindowId,
  {
    title: { zh: string; en: string }
    subtitle: string
    width: number
    height: number
    offsetX: number
    offsetY: number
  }
> = {
  portfolio: {
    title: { zh: '作品集', en: 'Portfolio' },
    subtitle: 'Works',
    width: 1040,
    height: 670,
    offsetX: 16,
    offsetY: -4,
  },
  experience: {
    title: { zh: '实践经历', en: 'Experience' },
    subtitle: 'Experience',
    width: 840,
    height: 580,
    offsetX: 34,
    offsetY: 14,
  },
  ai: {
    title: { zh: 'Toona AI 分身', en: 'Toona AI' },
    subtitle: 'Assistant',
    width: 760,
    height: 580,
    offsetX: 48,
    offsetY: 20,
  },
  about: {
    title: { zh: '关于我', en: 'About Me' },
    subtitle: 'Profile',
    width: 900,
    height: 650,
    offsetX: 28,
    offsetY: 10,
  },
  canvas: {
    title: { zh: '成果与作品无限画布', en: 'Infinite Canvas' },
    subtitle: 'Spatial Board',
    width: 1080,
    height: 680,
    offsetX: 20,
    offsetY: 6,
  },
  pdf: {
    title: { zh: 'PDF 作品集', en: 'Portfolio PDFs' },
    subtitle: 'Document',
    width: 920,
    height: 660,
    offsetX: 32,
    offsetY: 10,
  },
}

export default function App() {
  const [pdfDocumentId, setPdfDocumentId] = useState<PortfolioDocumentId>('aigc')
  const [booted, setBooted] = useState(false)
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [lang, setLang] = useState<Lang>('zh')

  // Initial navigation state (honors deep-link hash if present)
  const [nav, setNav] = useState<NavSnapshot>(() =>
    typeof window !== 'undefined' ? parseHashToSnapshot(window.location.hash) : {
      openWindows: [],
      minimizedWindows: [],
      zOrder: [],
      selectedProjectId: null,
      selectedExpId: null,
    },
  )
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null)
  const navRef = useRef<NavSnapshot>(nav)
  navRef.current = nav

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('dark', theme === 'dark')
    html.classList.toggle('light', theme === 'light')
  }, [theme])

  // Initialize baseline history state & sync Browser Back / Forward buttons cleanly
  useEffect(() => {
    const initial = navRef.current
    window.history.replaceState(initial, '', snapshotToHash(initial))

    const onPopState = (e: PopStateEvent) => {
      const state = e.state as NavSnapshot | null
      if (!state?.hasLightbox) {
        setLightbox(null)
      }
      if (state && Array.isArray(state.openWindows)) {
        setNav({
          openWindows: state.openWindows,
          minimizedWindows: state.minimizedWindows ?? [],
          zOrder: state.zOrder ?? [],
          selectedProjectId: state.selectedProjectId ?? null,
          selectedExpId: state.selectedExpId ?? null,
        })
      } else {
        setNav(parseHashToSnapshot(window.location.hash))
      }
    }

    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const commitNav = useCallback((next: NavSnapshot, mode: 'push' | 'replace' = 'push') => {
    setNav(next)
    const nextHash = snapshotToHash(next)
    if (mode === 'push') {
      window.history.pushState(next, '', nextHash)
    } else {
      window.history.replaceState(next, '', nextHash)
    }
  }, [])

  const focusWindow = useCallback(
    (id: WindowId, pushHistory = false) => {
      const cur = navRef.current
      const next: NavSnapshot = {
        ...cur,
        minimizedWindows: cur.minimizedWindows.filter((w) => w !== id),
        zOrder: [...cur.zOrder.filter((w) => w !== id), id],
      }
      commitNav(next, pushHistory ? 'push' : 'replace')
    },
    [commitNav],
  )

  const openWindow = useCallback(
    (id: WindowId) => {
      const cur = navRef.current
      const alreadyVisibleTop =
        cur.openWindows.includes(id) &&
        !cur.minimizedWindows.includes(id) &&
        cur.zOrder[cur.zOrder.length - 1] === id
      const next: NavSnapshot = {
        ...cur,
        openWindows: cur.openWindows.includes(id) ? cur.openWindows : [...cur.openWindows, id],
        minimizedWindows: cur.minimizedWindows.filter((w) => w !== id),
        zOrder: [...cur.zOrder.filter((w) => w !== id), id],
      }
      commitNav(next, alreadyVisibleTop ? 'replace' : 'push')
    },
    [commitNav],
  )

  const selectProject = useCallback(
    (projectId: string | null) => {
      const cur = navRef.current
      if (cur.selectedProjectId === projectId) return
      const next: NavSnapshot = { ...cur, selectedProjectId: projectId }
      commitNav(next, 'push')
    },
    [commitNav],
  )

  const selectExp = useCallback(
    (expId: string | null) => {
      const cur = navRef.current
      if (cur.selectedExpId === expId) return
      const next: NavSnapshot = { ...cur, selectedExpId: expId }
      commitNav(next, 'push')
    },
    [commitNav],
  )

  // Smart 2-step close: when inside a detail subpage, clicking red × returns to the parent list first
  const closeWindow = useCallback(
    (id: WindowId) => {
      const cur = navRef.current
      if (id === 'portfolio' && cur.selectedProjectId) {
        commitNav({ ...cur, selectedProjectId: null }, 'push')
        return
      }
      if (id === 'experience' && cur.selectedExpId) {
        commitNav({ ...cur, selectedExpId: null }, 'push')
        return
      }

      const next: NavSnapshot = {
        ...cur,
        openWindows: cur.openWindows.filter((w) => w !== id),
        minimizedWindows: cur.minimizedWindows.filter((w) => w !== id),
        zOrder: cur.zOrder.filter((w) => w !== id),
        selectedProjectId: id === 'portfolio' ? null : cur.selectedProjectId,
        selectedExpId: id === 'experience' ? null : cur.selectedExpId,
      }
      commitNav(next, 'push')
    },
    [commitNav],
  )

  const minimizeWindow = useCallback(
    (id: WindowId) => {
      const cur = navRef.current
      const next: NavSnapshot = {
        ...cur,
        minimizedWindows: cur.minimizedWindows.includes(id)
          ? cur.minimizedWindows
          : [...cur.minimizedWindows, id],
      }
      commitNav(next, 'push')
    },
    [commitNav],
  )

  const toggleFromDock = useCallback(
    (id: WindowId) => {
      const cur = navRef.current
      const isOpen = cur.openWindows.includes(id)
      const isMin = cur.minimizedWindows.includes(id)
      const topVisible = [...cur.zOrder].reverse().find((w) => !cur.minimizedWindows.includes(w))

      if (!isOpen) {
        openWindow(id)
      } else if (isMin) {
        focusWindow(id, true)
      } else if (topVisible === id) {
        minimizeWindow(id)
      } else {
        focusWindow(id, true)
      }
    },
    [openWindow, focusWindow, minimizeWindow],
  )

  const openLightbox = useCallback((payload: LightboxPayload) => {
    setLightbox(payload)
    const cur = navRef.current
    window.history.pushState({ ...cur, hasLightbox: true }, '', snapshotToHash(cur))
  }, [])

  const closeLightbox = useCallback(() => {
    setLightbox(null)
    if ((window.history.state as NavSnapshot | null)?.hasLightbox) {
      window.history.back()
    }
  }, [])

  const { openWindows, minimizedWindows, zOrder, selectedProjectId, selectedExpId } = nav
  const visibleZOrder = zOrder.filter(
    (w) => openWindows.includes(w) && !minimizedWindows.includes(w),
  )
  const activeWindow = visibleZOrder[visibleZOrder.length - 1] ?? null
  const isDark = theme === 'dark'

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden">
      {!booted && <BootScreen onDone={() => setBooted(true)} />}

      <AuroraBackground theme={theme} lang={lang} />

      <TopBar
        theme={theme}
        lang={lang}
        activeWindow={activeWindow}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onToggleLang={() => setLang((l) => (l === 'zh' ? 'en' : 'zh'))}
      />

      <DesktopIcons
        theme={theme}
        lang={lang}
        openWindows={openWindows}
        activeWindow={activeWindow}
        onOpen={openWindow}
      />

      {/* Desktop Center Hero: ParticleText + Restrained Studio Identity */}
      {booted && visibleZOrder.length === 0 && (
        <div className="fixed inset-0 z-[5] flex flex-col items-center justify-center px-6 pb-28 sm:pb-36">
          <div className="h-[340px] w-full max-w-[1060px] sm:h-[400px]">
            <ParticleText
              text="Toona Studio"
              color={isDark ? '#F4F4F5' : '#18181B'}
              highlightColor={isDark ? '#88B89F' : '#3E785D'}
              highlightMode="motion"
              fontSize="clamp(46px, 8vw, 110px)"
              fontWeight={700}
              fontFamily="'Outfit', 'Geist', sans-serif"
              particleSize={2.3}
              density={4}
              intro="gather"
              clickBurst
              burstStrength={1.5}
              pointerRepel={64}
              repelRadius={150}
              idleDrift={0.6}
              glow={false}
              className="h-full w-full"
            />
          </div>

          <div className="editorial-reveal relative z-10 -mt-24 flex flex-col items-center gap-3 text-center sm:-mt-28">
            <p
              className={`font-mono text-[11px] tracking-[0.16em] uppercase sm:text-xs ${
                isDark ? 'text-[#88b89f]' : 'text-[#356950]'
              }`}
            >
              {OS_PROFILE.role[lang]}
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => openWindow('portfolio')}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.98] ${
                  isDark
                    ? 'bg-[#88b89f] text-[#0b0c0e] hover:bg-[#9bc7b0]'
                    : 'bg-[#3e785d] text-white hover:bg-[#33664e]'
                }`}
              >
                {lang === 'zh' ? '浏览作品集' : 'View Portfolio'}
              </button>
              <button
                type="button"
                onClick={() => openWindow('about')}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.98] ${
                  isDark
                    ? 'border-white/12 bg-[#121417]/75 text-[#d4d4d8] hover:border-[#7db096]/45 hover:text-white'
                    : 'border-zinc-900/12 bg-white/80 text-zinc-700 hover:border-[#3e785d]/45 hover:text-zinc-950'
                }`}
              >
                {lang === 'zh' ? '关于孟赛' : 'About Sai Meng'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Active Windows Layer */}
      {openWindows.map((id) => {
        if (minimizedWindows.includes(id)) return null
        const meta = WINDOW_META[id]
        const zIndex = 25 + Math.max(0, zOrder.indexOf(id))

        return (
          <OSWindow
            key={id}
            title={meta.title[lang]}
            subtitle={meta.subtitle}
            theme={theme}
            zIndex={zIndex}
            isActive={activeWindow === id}
            defaultWidth={meta.width}
            defaultHeight={meta.height}
            offsetX={meta.offsetX}
            offsetY={meta.offsetY}
            onFocus={() => focusWindow(id, false)}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
          >
            {id === 'portfolio' && (
              <PortfolioApp
                theme={theme}
                lang={lang}
                selectedProjectId={selectedProjectId}
                onSelectProject={selectProject}
                onOpenLightbox={openLightbox}
                onOpenPdfWindow={() => openWindow('pdf')}
              />
            )}
            {id === 'experience' && (
              <ExperienceApp
                theme={theme}
                lang={lang}
                selectedExpId={selectedExpId}
                onSelectExp={selectExp}
              />
            )}
            {id === 'ai' && (
              <AiAssistantApp theme={theme} lang={lang} onOpenWindow={openWindow} />
            )}
            {id === 'about' && (
              <AboutApp
                theme={theme}
                lang={lang}
                onOpenCanvas={() => openWindow('canvas')}
                onOpenPdf={(documentId) => { setPdfDocumentId(documentId); openWindow('pdf') }}
              />
            )}
            {id === 'canvas' && (
              <InfiniteCanvasApp
                theme={theme}
                lang={lang}
                onOpenLightbox={openLightbox}
              />
            )}
            {id === 'pdf' && <PdfApp theme={theme} lang={lang} documentId={pdfDocumentId} onSelectDocument={setPdfDocumentId} />}
          </OSWindow>
        )
      })}

      <Dock
        theme={theme}
        lang={lang}
        openWindows={openWindows}
        activeWindow={activeWindow}
        onToggleWindow={toggleFromDock}
      />

      <ImageLightbox
        payload={lightbox}
        lang={lang}
        onClose={closeLightbox}
        onChangeIndex={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  )
}
