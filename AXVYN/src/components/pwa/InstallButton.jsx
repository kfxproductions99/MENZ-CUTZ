import React, { useState, useEffect } from 'react'
import { Check, X, Share, PlusSquare, ArrowUpRight, Smartphone, Sparkles } from 'lucide-react'

export default function InstallButton({ className = '' }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [showIosModal, setShowIosModal] = useState(false)
  const [showGenericModal, setShowGenericModal] = useState(false)

  // Check if running as installed standalone PWA
  useEffect(() => {
    const checkStandalone = () => {
      const isStandaloneMode =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true ||
        (document.referrer && document.referrer.includes('android-app://'))
      setIsInstalled(isStandaloneMode)
    }

    checkStandalone()

    const mediaQuery = window.matchMedia('(display-mode: standalone)')
    const handleChange = (e) => setIsInstalled(e.matches)
    try {
      mediaQuery.addEventListener('change', handleChange)
    } catch {
      mediaQuery.addListener(handleChange)
    }

    // Capture Android / Chrome beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }

    const handleAppInstalled = () => {
      setIsInstalled(true)
      setDeferredPrompt(null)
      setShowIosModal(false)
      setShowGenericModal(false)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    return () => {
      try {
        mediaQuery.removeEventListener('change', handleChange)
      } catch {
        mediaQuery.removeListener(handleChange)
      }
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  // Detect iOS platform
  const isIosDevice = () => {
    if (typeof window === 'undefined') return false
    return (
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
    )
  }

  const handleInstallClick = async () => {
    // 1. If running on iOS Safari, show the iOS installation instructions modal
    if (isIosDevice()) {
      setShowIosModal(true)
      return
    }

    // 2. If Android / Chrome provides native deferred prompt, trigger it directly
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt()
        const choice = await deferredPrompt.userChoice
        if (choice.outcome === 'accepted') {
          setIsInstalled(true)
        }
        setDeferredPrompt(null)
      } catch (err) {
        console.warn('Install prompt error:', err)
      }
      return
    }

    // 3. Fallback for browsers without direct prompt
    setShowGenericModal(true)
  }

  // 1. If AXVYN is already installed: Show subtle status indicator
  if (isInstalled) {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-burgundy-950/80 border border-axvyn-darkRed/40 shadow-[0_0_12px_rgba(176,0,0,0.3)] text-silver-300 text-[10px] sm:text-[11px] font-tactic-bold uppercase tracking-wider select-none ${className}`}
        title="AXVYN is running in standalone installed app mode"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-axvyn-richRed shadow-[0_0_8px_#b00000] animate-pulse" />
        <span className="text-silver-200">✓ AXVYN INSTALLED</span>
      </div>
    )
  }

  // 2. Not yet installed: Render High-Voltage Red Neon Glowing Fitness-App Control
  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        className={`relative group/install inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-black/95 border-2 border-[#ff1133] shadow-[0_0_16px_#ff0033,0_0_32px_rgba(255,0,51,0.65),0_0_48px_rgba(229,9,20,0.45),inset_0_0_14px_rgba(255,0,51,0.35)] hover:shadow-[0_0_24px_#ff0033,0_0_48px_rgba(255,0,51,0.9),0_0_70px_rgba(255,20,50,0.7),inset_0_0_18px_rgba(255,0,51,0.55)] hover:scale-105 transition-all duration-300 active:scale-95 cursor-pointer select-none ${className}`}
        title="Install AXVYN App — Tap to Add to Home Screen"
      >
        {/* Dynamic Red Neon Halo & Aura */}
        <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#ff0033] via-[#ff2247] to-[#cc0029] opacity-75 blur-[3px] group-hover/install:opacity-100 transition-opacity duration-300 animate-pulse -z-10" />

        {/* Pulsing Red Neon Beacon Light */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff0033] opacity-80" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ff1a35] shadow-[0_0_8px_#ff0033]" />
        </span>

        {/* Glowing AXVYN Logo Icon */}
        <div className="relative w-4 h-4 sm:w-5 sm:h-5 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0">
          <img
            src="/pwa-192x192.png"
            alt="AXVYN Logo"
            className="w-full h-full object-contain filter drop-shadow-[0_0_6px_#ff0033]"
          />
        </div>

        {/* Text Label: Vivid Glowing Neon Typography */}
        <span className="text-[11px] sm:text-xs font-tactic-bold text-white uppercase tracking-wider sm:tracking-[0.16em] drop-shadow-[0_0_8px_rgba(255,0,51,0.9)]">
          <span className="hidden sm:inline">INSTALL AXVYN</span>
          <span className="sm:hidden">INSTALL</span>
        </span>
      </button>

      {/* iOS Safari Install Guide Modal */}
      {showIosModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-end sm:items-center justify-center p-4 animate-fadeIn">
          <div className="card-primary w-full max-w-md p-6 sm:p-7 rounded-2xl border border-axvyn-richRed/60 shadow-[0_0_40px_rgba(176,0,0,0.5)] relative">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-axvyn-darkRed/30">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-black border border-[#ff1133]/60 p-1 flex items-center justify-center shadow-[0_0_12px_rgba(255,0,51,0.4)]">
                  <img src="/pwa-192x192.png" alt="AXVYN" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="text-sm font-tactic-bold text-white uppercase tracking-wider">
                    INSTALL ON iPHONE / iPAD
                  </h3>
                  <span className="text-[10px] font-tactic-italic text-silver-400">
                    Add AXVYN to your Home Screen
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                className="p-1.5 rounded-full card-secondary text-silver-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 3 Step Instructions */}
            <div className="py-5 space-y-4 text-left">
              {/* Step 1 */}
              <div className="flex items-start gap-3 p-3 rounded-xl card-secondary border border-axvyn-darkRed/20">
                <div className="w-7 h-7 rounded-lg bg-burgundy-950 border border-axvyn-darkRed/50 flex items-center justify-center text-axvyn-richRed flex-shrink-0">
                  <Share className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-tactic-bold text-silver-100 uppercase tracking-wide block">
                    1. Tap the Share Button
                  </span>
                  <p className="text-[11px] font-tactic-italic text-silver-400 mt-0.5">
                    Tap the square share icon with an arrow pointing up at the bottom of Safari.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-3 p-3 rounded-xl card-secondary border border-axvyn-darkRed/20">
                <div className="w-7 h-7 rounded-lg bg-burgundy-950 border border-axvyn-darkRed/50 flex items-center justify-center text-axvyn-richRed flex-shrink-0">
                  <PlusSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-tactic-bold text-silver-100 uppercase tracking-wide block">
                    2. Select "Add to Home Screen"
                  </span>
                  <p className="text-[11px] font-tactic-italic text-silver-400 mt-0.5">
                    Scroll through the options list and tap the plus icon labeled "Add to Home Screen".
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-3 p-3 rounded-xl card-secondary border border-axvyn-darkRed/20">
                <div className="w-7 h-7 rounded-lg bg-burgundy-950 border border-axvyn-darkRed/50 flex items-center justify-center text-axvyn-richRed flex-shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-tactic-bold text-silver-100 uppercase tracking-wide block">
                    3. Tap "Add" in Top Right
                  </span>
                  <p className="text-[11px] font-tactic-italic text-silver-400 mt-0.5">
                    Confirm by tapping "Add". AXVYN will launch directly as an app on your Home Screen.
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Bottom Button */}
            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              className="btn-burgundy-red w-full py-3 rounded-xl text-xs font-tactic-bold uppercase tracking-widest text-white cursor-pointer"
            >
              GOT IT
            </button>
          </div>
        </div>
      )}

      {/* Generic Browser Fallback Modal */}
      {showGenericModal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="card-primary w-full max-w-sm p-6 rounded-2xl border border-axvyn-richRed/60 shadow-[0_0_35px_rgba(176,0,0,0.45)] text-center">
            <div className="w-10 h-10 rounded-full bg-burgundy-950 border border-axvyn-richRed/50 flex items-center justify-center mx-auto mb-3 text-axvyn-richRed">
              <Smartphone className="w-5 h-5" />
            </div>

            <h3 className="text-base font-tactic-bold text-white uppercase tracking-wider mb-2">
              INSTALL AXVYN APP
            </h3>
            <p className="text-xs font-tactic-italic text-silver-300 leading-relaxed mb-5">
              To install AXVYN on your device, open your browser menu (tap the three dots <span className="text-white font-bold">⋮</span> in Chrome / Edge) and select <span className="text-white font-bold">"Install App"</span> or <span className="text-white font-bold">"Add to Home Screen"</span>.
            </p>

            <button
              type="button"
              onClick={() => setShowGenericModal(false)}
              className="btn-burgundy-red w-full py-2.5 rounded-xl text-xs font-tactic-bold uppercase tracking-widest text-white cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </>
  )
}
