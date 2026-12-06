import { useEffect, useState } from 'react'

interface BootScreenProps {
  onDone: () => void
}

export function BootScreen({ onDone }: BootScreenProps) {
  const [progress, setProgress] = useState(14)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(54), 120)
    const t2 = window.setTimeout(() => setProgress(100), 460)
    const t3 = window.setTimeout(() => setFading(true), 640)
    const t4 = window.setTimeout(() => onDone(), 920)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(t4)
    }
  }, [onDone])

  return (
    <div
      onClick={onDone}
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#0b0c0e] transition-opacity duration-300 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-[240px] max-w-[78vw]">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7db096]" />
            <span className="font-display text-xs font-semibold tracking-tight text-[#f4f4f5]">
              Toona Studio
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#7db096]">{progress}%</span>
        </div>

        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            className="h-full bg-[#88b89f] transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#71717a]">
          <span>Meng Sai</span>
          <span>Click to skip</span>
        </div>
      </div>
    </div>
  )
}
