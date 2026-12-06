import { useCallback, useEffect, useState } from 'react'
import { AboutApp } from './components/apps/AboutApp'
import { AiAssistantApp } from './components/apps/AiAssistantApp'
import { ExperienceApp } from './components/apps/ExperienceApp'
import { InfiniteCanvasApp } from './components/apps/InfiniteCanvasApp'
import { PdfApp } from './components/apps/PdfApp'
import { PortfolioApp } from './components/apps/PortfolioApp'
import { AuroraBackground } from './components/os/AuroraBackground'
import { BootScreen } from './components/os/BootScreen'
import { DesktopIcons } from './components/os/DesktopIcons'
import { Dock } from './components/os/Dock'
import { ImageLightbox } from './components/os/ImageLightbox'
import { OSWindow } from './components/os/OSWindow'
import ParticleText from './components/os/ParticleText'
import { TopBar } from './components/os/TopBar'
import type { Lang, LightboxPayload, ThemeMode, WindowId } from './types'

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
    subtitle: 'SYSTEM_V2.0',
    width: 1020,
    height: 650,
    offsetX: 16,
    offsetY: 0,
  },
  experience: {
    title: { zh: '实践经历', en: 'Experience' },
    subtitle: 'CAREER_LOG',
    width: 820,
    height: 560,
    offsetX: 34,
    offsetY: 16,
  },
  ai: {
    title: { zh: 'Toona AI 分身', en: 'Toona AI' },
    subtitle: 'AGENT_CORE',
    width: 760,
    height: 580,
    offsetX: 48,
    offsetY: 22,
  },
  about: {
    title: { zh: '关于我', en: 'About Me' },
    subtitle: 'PROFILE_V2.0',
    width: 880,
    height: 640,
    offsetX: 28,
    offsetY: 12,
  },
  canvas: {
    title: { zh: '成果与作品无限画布', en: 'Infinite Canvas' },
    subtitle: 'SPATIAL_BOARD',
    width: 1080,
    height: 680,
    offsetX: 20,
    offsetY: 6,
  },
  pdf: {
    title: { zh: 'AI Builder 作品集 PDF', en: 'Portfolio PDF' },
    subtitle: 'DOC_PREVIEW',
    width: 920,
    height: 660,
    offsetX: 32,
    offsetY: 10,
  },
}

export default function App() {
  const [booted, setBooted] = useState(false)
  const [theme, setTheme] = useState<ThemeMode>('dark')
  const [lang, setLang] = useState<Lang>('zh')

  // Start on the clean desktop landing page (no window auto-opened)
  const [openWindows, setOpenWindows] = useState<WindowId[]>([])
  const [minimizedWindows, setMinimizedWindows] = useState<WindowId[]>([])
  const [zOrder, setZOrder] = useState<WindowId[]>([])
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null)

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('dark', theme === 'dark')
    html.classList.toggle('light', theme === 'light')
  }, [theme])

  const focusWindow = useCallback((id: WindowId) => {
    setMinimizedWindows((prev) => prev.filter((w) => w !== id))
    setZOrder((prev) => [...prev.filter((w) => w !== id), id])
  }, [])

  const openWindow = useCallback(
    (id: WindowId) => {
      setOpenWindows((prev) => (prev.includes(id) ? prev : [...prev, id]))
      focusWindow(id)
    },
    [focusWindow],
  )

  const closeWindow = useCallback((id: WindowId) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id))
    setMinimizedWindows((prev) => prev.filter((w) => w !== id))
    setZOrder((prev) => prev.filter((w) => w !== id))
  }, [])

  const minimizeWindow = useCallback((id: WindowId) => {
    setMinimizedWindows((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const toggleFromDock = useCallback(
    (id: WindowId) => {
      const isOpen = openWindows.includes(id)
      const isMin = minimizedWindows.includes(id)
      const topVisible = [...zOrder].reverse().find((w) => !minimizedWindows.includes(w))

      if (!isOpen) {
        openWindow(id)
      } else if (isMin) {
        focusWindow(id)
      } else if (topVisible === id) {
        minimizeWindow(id)
      } else {
        focusWindow(id)
      }
    },
    [openWindows, minimizedWindows, zOrder, openWindow, focusWindow, minimizeWindow],
  )

  const visibleZOrder = zOrder.filter(
    (w) => openWindows.includes(w) && !minimizedWindows.includes(w),
  )
  const activeWindow = visibleZOrder[visibleZOrder.length - 1] ?? null

  return (
    <div className="relative h-screen w-screen overflow-hidden">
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

      {/* Desktop Center Hero: React Bits ParticleText ("Toona Studio" only) */}
      {booted && visibleZOrder.length === 0 && (
        <div className="fixed inset-0 z-[5] flex items-center justify-center px-6">
          <div className="h-[440px] w-full max-w-[1100px]">
            <ParticleText
              text="Toona Studio"
              color={theme === 'dark' ? '#F8FAFC' : '#0F172A'}
              highlightColor={theme === 'dark' ? '#38BDF8' : '#2563EB'}
              highlightMode="motion"
              fontSize="clamp(48px, 8.2vw, 114px)"
              fontWeight={800}
              fontFamily="'Space Grotesk', 'Inter', sans-serif"
              particleSize={2.4}
              density={4}
              intro="gather"
              clickBurst
              burstStrength={1.6}
              pointerRepel={68}
              repelRadius={155}
              idleDrift={0.7}
              glow={theme === 'dark'}
              className="h-full w-full"
            />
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
            onFocus={() => focusWindow(id)}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
          >
            {id === 'portfolio' && (
              <PortfolioApp
                theme={theme}
                lang={lang}
                onOpenLightbox={setLightbox}
                onOpenPdfWindow={() => openWindow('pdf')}
              />
            )}
            {id === 'experience' && <ExperienceApp theme={theme} lang={lang} />}
            {id === 'ai' && (
              <AiAssistantApp theme={theme} lang={lang} onOpenWindow={openWindow} />
            )}
            {id === 'about' && (
              <AboutApp
                theme={theme}
                lang={lang}
                onOpenCanvas={() => openWindow('canvas')}
                onOpenPdf={() => openWindow('pdf')}
              />
            )}
            {id === 'canvas' && (
              <InfiniteCanvasApp
                theme={theme}
                lang={lang}
                onOpenLightbox={setLightbox}
              />
            )}
            {id === 'pdf' && <PdfApp theme={theme} lang={lang} />}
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
        onClose={() => setLightbox(null)}
        onChangeIndex={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  )
}
