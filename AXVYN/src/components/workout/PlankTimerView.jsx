import React, { useState, useEffect } from 'react'
import { Play, Pause, RotateCcw, CheckCircle, ArrowRight, ShieldAlert } from 'lucide-react'
import { playBeep, playSuccessFanfare } from '../../utils/soundEffects'

export default function PlankTimerView({
  exercise,
  onCompleteSet,
  onClose,
}) {
  const [secondsLeft, setSecondsLeft] = useState(60)
  const [isRunning, setIsRunning] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const totalDuration = 60

  useEffect(() => {
    let interval = null
    if (isRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          // 3, 2, 1 countdown beeps
          if (prev <= 4 && prev > 1) {
            playBeep(700, 0.08, 'sine')
          }
          if (prev <= 1) {
            clearInterval(interval)
            setIsRunning(false)
            setIsCompleted(true)
            playSuccessFanfare()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, secondsLeft])

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }

  const progressPercent = ((totalDuration - secondsLeft) / totalDuration) * 100

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setSecondsLeft(60)
    setIsCompleted(false)
  }

  return (
    <div className="flex flex-col items-center justify-center text-center py-6 px-4 max-w-lg mx-auto w-full">
      {/* Top Status */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-burgundy-950/90 border border-axvyn-darkRed/35 mb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <span className="w-1.5 h-1.5 rounded-full bg-axvyn-richRed animate-pulse" />
        <span className="text-xs font-tactic-bold uppercase tracking-widest text-silver-300">
          ISOMETRIC TIMER PROTOCOL
        </span>
      </div>

      {/* Headline */}
      <h2 className="text-3xl sm:text-4xl font-tactic-bold text-gradient-red uppercase tracking-tight mb-1">
        PLANK — CORE STRENGTH
      </h2>
      <p className="text-xs sm:text-sm text-silver-300 font-tactic-italic tracking-wider uppercase mb-8">
        TARGET: 01:00 DURATION
      </p>

      {/* Circular Progress & Huge Digital Countdown */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-8 select-none">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="44"
            className="stroke-neutral-900"
            strokeWidth="6"
            fill="transparent"
          />
          <circle
            cx="50"
            cy="50"
            r="44"
            className="stroke-axvyn-richRed transition-all duration-1000 ease-linear"
            strokeWidth="6"
            strokeDasharray={2 * Math.PI * 44}
            strokeDashoffset={2 * Math.PI * 44 * (1 - progressPercent / 100)}
            strokeLinecap="round"
            fill="transparent"
            style={{
              filter: 'drop-shadow(0 0 12px rgba(176, 0, 0, 0.7))',
            }}
          />
        </svg>

        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-5xl sm:text-6xl font-tactic-bold text-silver-100 tracking-tight">
            {formatTime(secondsLeft)}
          </span>
          <span className="text-xs font-tactic-bold tracking-widest uppercase mt-2 text-silver-300">
            {isCompleted ? '✓ PLANK COMPLETE' : isRunning ? 'HOLDING STEADY' : 'READY TO START'}
          </span>
        </div>
      </div>

      {/* Controls: START, PAUSE, RESET */}
      {!isCompleted ? (
        <div className="flex items-center justify-center gap-3 w-full max-w-sm mb-6">
          {!isRunning ? (
            <button
              type="button"
              onClick={handleStart}
              className="btn-burgundy-red flex-1 py-4 px-6 rounded-xl font-tactic-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95"
            >
              <Play className="w-4 h-4 fill-current text-silver-100" />
              <span>START TIMER</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="btn-secondary-dark flex-1 py-4 px-6 rounded-xl text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Pause className="w-4 h-4" />
              <span>PAUSE</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary-dark py-4 px-5 rounded-xl transition-colors font-tactic-bold"
            title="Reset timer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* State when 00:00 is reached: ✓ PLANK COMPLETE */
        <div className="w-full max-w-md space-y-4 animate-fadeIn">
          <div className="card-secondary p-4 rounded-xl text-center">
            <span className="text-sm font-tactic-bold text-silver-100 uppercase tracking-widest flex items-center justify-center gap-2">
              <CheckCircle className="w-4 h-4 text-axvyn-richRed" />
              ✓ PLANK COMPLETE — 1 SET LOGGED
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onCompleteSet(1, true)} // logs set and enters rest timer
              className="btn-burgundy-red flex-1 py-4 px-6 rounded-xl font-tactic-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <span>TAKE REST (00:30)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onCompleteSet(1, false)} // logs set and finishes
              className="btn-secondary-dark py-4 px-6 rounded-xl font-tactic-bold text-xs uppercase tracking-widest"
            >
              FINISH SESSION
            </button>
          </div>
        </div>
      )}

      {/* Option to pause and continue later */}
      <button
        type="button"
        onClick={onClose}
        className="text-xs font-tactic-italic uppercase tracking-wider text-silver-500 hover:text-silver-300 mt-4 transition-colors"
      >
        Pause Workout & Continue Later
      </button>
    </div>
  )
}
