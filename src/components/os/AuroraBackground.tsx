import { OS_PROFILE } from '../../data/osData'
import type { Lang, ThemeMode } from '../../types'
import LightRays from './LightRays'

interface AuroraBackgroundProps {
  theme: ThemeMode
  lang: Lang
}

export function AuroraBackground({ theme }: AuroraBackgroundProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden transition-colors duration-500 ${
        isDark ? 'bg-[#0b0c0e]' : 'bg-[#f7f6f2]'
      }`}
    >
      {/* React Bits Light Rays WebGL2 Interactive Background */}
      <div className="absolute inset-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#75cc3f"
          raysSpeed={1}
          lightSpread={0.5}
          rayLength={3}
          rayDensity={1}
          tilt={0}
          raySharpness={0.35}
          glow={0.6}
          haze={0.25}
          atmosphere={1}
          intensity={1}
          fadeDistance={1}
          saturation={1}
          mouseInfluence={0.1}
          noiseAmount={0}
          distortion={0}
          pulsating={false}
          followMouse
          cursorShadow
          clickPulse
          intro
          lightMode={!isDark}
        />
      </div>

      {/* Ultra-subtle architectural grid */}
      <div
        className={`absolute inset-0 ${
          isDark ? 'spatial-grid-dark opacity-70' : 'spatial-grid-light opacity-65'
        }`}
      />

      {/* Subtle static film grain noise texture */}
      <div className={`noise-overlay absolute inset-0 ${isDark ? 'opacity-[0.03]' : 'opacity-[0.018]'}`} />

      {/* Quiet top-right studio watermark */}
      <div className="absolute top-13 right-7 hidden select-none text-right md:block">
        <div
          className={`font-display text-sm font-medium tracking-[0.26em] uppercase ${
            isDark ? 'text-white/22' : 'text-zinc-900/20'
          }`}
        >
          {OS_PROFILE.watermark}
        </div>
      </div>
    </div>
  )
}
