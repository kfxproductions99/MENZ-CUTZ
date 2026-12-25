import React, { useEffect, useRef } from 'react'

export default function HeroVisual() {
  const videoRef = useRef(null)

  // Ensure continuous looping autoplay without interruption
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true
      videoRef.current.defaultMuted = true
      videoRef.current.play().catch((err) => {
        console.debug('Autoplay notice:', err)
      })
    }
  }, [])

  return (
    <div className="relative w-full max-w-[550px] sm:max-w-[650px] lg:max-w-[780px] aspect-square flex items-center justify-center select-none pointer-events-none">
      {/* Native Looping 3D AXVYN Video as Background Element */}
      <video
        ref={videoRef}
        src="/Videos/axvyn video.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-contain pointer-events-none opacity-80 sm:opacity-90 contrast-[1.06]"
        style={{
          backgroundColor: '#000000',
        }}
      />
    </div>
  )
}
