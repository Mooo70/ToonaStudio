import { OS_PROFILE } from '../../data/osData'
import type { Lang, ThemeMode } from '../../types'
import LiquidEther from './LiquidEther'

interface AuroraBackgroundProps {
  theme: ThemeMode
  lang: Lang
}

export function AuroraBackground({ theme }: AuroraBackgroundProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#030712]' : 'bg-[#EEF4FF]'
      }`}
    >
      {/* Official React Bits Liquid Ether WebGL2 Interactive Background */}
      <div className="absolute inset-0">
        <LiquidEther
          colors={isDark ? ['#2563EB', '#38BDF8', '#8B5CF6'] : ['#3B82F6', '#0EA5E9', '#818CF8']}
          backgroundColor={isDark ? '#030712' : '#EEF4FF'}
          lightMode={!isDark}
          intensity={isDark ? 1.15 : 0.95}
          mouseForce={24}
          cursorSize={110}
          persistence={0.97}
          viscosity={0.22}
          clickBurst
          autoDemo
          autoSpeed={0.45}
          autoIntensity={2.0}
          autoResumeDelay={2500}
          intro
        />
      </div>

      {/* Ultra-subtle spatial grid */}
      <div
        className={`absolute inset-0 ${
          isDark ? 'spatial-grid-dark opacity-45' : 'spatial-grid-light opacity-50'
        }`}
      />

      {/* Subtle film grain noise texture */}
      <div className={`noise-overlay absolute inset-0 ${isDark ? 'opacity-[0.035]' : 'opacity-[0.02]'}`} />

      {/* Top-right brand watermark */}
      <div className="absolute top-14 right-7 hidden select-none text-right md:block">
        <div
          className={`font-display text-xl font-semibold tracking-[0.22em] ${
            isDark ? 'text-white/90' : 'text-slate-800/90'
          }`}
        >
          {OS_PROFILE.watermark}
        </div>
      </div>
    </div>
  )
}
