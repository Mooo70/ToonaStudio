import { useEffect, useRef } from 'react'

interface FilmPlayerProps {
  src: string
  hlsSrc?: string
  poster: string
  aspect: '16:9' | '9:16'
}

export function FilmPlayer({ src, hlsSrc, poster, aspect }: FilmPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let cancelled = false
    let controller: import('hls.js').default | undefined
    let usingFallback = false
    const fallback = () => {
      if (cancelled || usingFallback) return
      usingFallback = true
      const resume = !video.paused
      controller?.destroy()
      controller = undefined
      video.src = src
      video.load()
      if (resume) void video.play().catch(() => {})
    }

    if (!hlsSrc) {
      video.src = src
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = hlsSrc
      video.addEventListener('error', fallback)
    } else {
      // Keep the streaming library out of the initial portfolio bundle.
      void import('hls.js').then(({ default: Hls }) => {
        if (cancelled) return
        if (!Hls.isSupported()) {
          fallback()
          return
        }
        controller = new Hls({
          startLevel: 0,
          maxBufferLength: 8,
          maxMaxBufferLength: 16,
          backBufferLength: 4,
          enableWorker: true,
        })
        controller.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) fallback()
        })
        controller.loadSource(hlsSrc)
        controller.attachMedia(video)
      }).catch(fallback)
    }

    return () => {
      cancelled = true
      video.removeEventListener('error', fallback)
      controller?.destroy()
      video.removeAttribute('src')
      video.load()
    }
  }, [src, hlsSrc])

  return (
    <video
      ref={videoRef}
      poster={poster}
      controls
      playsInline
      preload={hlsSrc ? 'auto' : 'metadata'}
      controlsList="nodownload"
      onContextMenu={(event) => event.preventDefault()}
      className={`rounded-xl bg-[#0b0c0e] shadow-2xl ${aspect === '16:9' ? 'aspect-video w-full max-w-3xl' : 'aspect-[9/16] max-h-[500px] w-auto'}`}
    />
  )
}
