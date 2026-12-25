import React, { useState, useEffect } from 'react'

export default function LiveClock({ className = '' }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    // Update every second so time is live and day transition is instant
    const timer = setInterval(() => {
      setNow(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' })
  const timeString = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-burgundy-950/70 border border-axvyn-darkRed/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md ${className}`}
      title={`Current system time: ${dayName}, ${timeString}`}
    >
      {/* Subtle pulsing red status light */}
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-axvyn-richRed opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-axvyn-richRed shadow-[0_0_8px_#b00000]" />
      </span>

      <div className="flex flex-col text-left leading-none">
        <span className="text-[10px] font-tactic-bold text-silver-300 uppercase tracking-widest">
          {dayName}
        </span>
        <span className="text-xs sm:text-sm font-tactic-bold text-axvyn-richRed tracking-wider mt-0.5 font-mono">
          {timeString}
        </span>
      </div>
    </div>
  )
}
