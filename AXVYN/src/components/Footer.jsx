import React from 'react'

/**
 * Premium KFX Productions Footer Branding
 * Replaces old copyright text with signature digital agency watermark,
 * featuring prominent glowing 3D chrome logo and modern typography.
 */
export default function Footer() {
  return (
    <footer 
      className="relative z-10 bg-black border-t border-white/[0.08] overflow-hidden py-16 sm:py-20 lg:py-24 px-6"
      aria-label="Agency Branding Footer"
    >
      {/* Top subtle hairline glow divider */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[1px] bg-gradient-to-r from-transparent via-axvyn-darkRed/50 to-transparent pointer-events-none" 
        aria-hidden="true" 
      />
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-red-500/30 to-transparent blur-[1px] pointer-events-none" 
        aria-hidden="true" 
      />

      {/* Main Branding Container */}
      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center text-center relative group">
        
        {/* Logo Container with Ambient Glowing Backdrop */}
        <div className="relative flex items-center justify-center">
          {/* Layer 1: Broad subtle crimson ambient glow aura */}
          <div 
            className="absolute top-1/2 left-1/2 w-[280px] xs:w-[340px] sm:w-[440px] md:w-[540px] h-[120px] sm:h-[160px] bg-gradient-to-r from-axvyn-darkRed/30 via-red-600/25 to-axvyn-darkRed/30 rounded-full blur-3xl pointer-events-none kfx-ambient-aura"
            aria-hidden="true"
          />

          {/* Layer 2: Tight soft neon backlight core */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] sm:w-[260px] md:w-[320px] h-[70px] sm:h-[100px] bg-red-600/20 rounded-full blur-xl pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            aria-hidden="true"
          />

          {/* Layer 3: The Original KFX Productions Chrome Logo */}
          <div className="relative z-10 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
            <img 
              src="/KFX LOGO.png"
              alt="KFX Productions"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              width={3214}
              height={1312}
              style={{ aspectRatio: '3214 / 1312' }}
              className="w-[240px] xs:w-[280px] sm:w-[340px] md:w-[400px] lg:w-[440px] h-auto object-contain kfx-logo-glow transition-all duration-500 select-none pointer-events-auto"
              onError={(e) => {
                // Fail-safe URL encoding fallback if needed by particular browser/host
                if (!e.currentTarget.dataset.retried) {
                  e.currentTarget.dataset.retried = 'true'
                  e.currentTarget.src = '/KFX%20LOGO.png'
                }
              }}
            />
          </div>
        </div>

        {/* Watermark Text Directly Below Logo */}
        <div className="mt-6 sm:mt-7 relative z-10">
          <p className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.24em] uppercase font-sans text-silver-300 font-medium select-none transition-colors duration-300">
            <span>This Website Was Made By </span>
            <span className="font-bold sm:font-extrabold text-white tracking-[0.24em] sm:tracking-[0.28em] drop-shadow-[0_0_12px_rgba(255,255,255,0.35)] group-hover:text-red-100 group-hover:drop-shadow-[0_0_16px_rgba(220,38,38,0.5)] transition-all duration-300 inline-block">
              KFX Productions
            </span>
          </p>

          {/* Elegant subtle accent underline */}
          <div className="mt-3 flex items-center justify-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-r from-transparent to-axvyn-darkRed/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-axvyn-richRed shadow-[0_0_6px_rgba(176,0,0,0.8)]" />
            <span className="w-8 sm:w-12 h-[1px] bg-gradient-to-l from-transparent to-axvyn-darkRed/60" />
          </div>
        </div>

      </div>
    </footer>
  )
}
