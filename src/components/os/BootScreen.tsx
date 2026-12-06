import { useEffect, useState } from 'react'

interface BootScreenProps {
  onDone: () => void
}

export function BootScreen({ onDone }: BootScreenProps) {
  const [progress, setProgress] = useState(8)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(46), 140)
    const t2 = window.setTimeout(() => setProgress(84), 420)
    const t3 = window.setTimeout(() => setProgress(100), 700)
    const t4 = window.setTimeout(() => setFading(true), 880)
    const t5 = window.setTimeout(() => onDone(), 1200)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
      window.clearTimeout(t5)
    }
  }, [onDone])

  return (
    <div
      onClick={onDone}
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#02040A] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-[260px] max-w-[82vw]">
        <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-slate-400">
          <span>INITIALIZING_TOONA_OS</span>
          <span className="text-sky-400">{progress}%</span>
        </div>

        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 shadow-[0_0_16px_rgba(56,189,248,0.8)] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-slate-600">
          <span>MENG_SAI // V2.0</span>
          <span>CLICK TO SKIP</span>
        </div>
      </div>
    </div>
  )
}
