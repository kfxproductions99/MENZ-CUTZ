import React, { useState, useEffect } from 'react'
import { Play, Pause, FastForward, RotateCcw, Plus, CheckCircle, Clock } from 'lucide-react'
import { playBeep, playRestOverAlert } from '../../utils/soundEffects'

export default function RestTimerView({ nextExerciseName, onFinishRest, onExitWorkout }) {
  const [initialDuration, setInitialDuration] = useState(30)
  const [timeLeft, setTimeLeft] = useState(30)
  const [isRunning, setIsRunning] = useState(false) // User presses Start Rest or it starts
  const [hasStarted, setHasStarted] = useState(false)

  // Start rest countdown
  useEffect(() => {
    let timer = null
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 4 && prev > 1) {
            playBeep(660, 0.08, 'sine')
          }
          if (prev <= 1) {
            clearInterval(timer)
            setIsRunning(false)
            playRestOverAlert()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [isRunning, timeLeft])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const handleStartRest = () => {
    setIsRunning(true)
    setHasStarted(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTimeLeft(initialDuration)
    setHasStarted(false)
  }

  const handleAdd30 = () => {
    setTimeLeft((prev) => prev + 30)
  }

  const setConfiguredTime = (secs) => {
    setInitialDuration(secs)
    setTimeLeft(secs)
    setIsRunning(false)
    setHasStarted(false)
  }

  return (
    <div className="flex flex-col items-center justify-center text-center py-6 px-4 max-w-md mx-auto w-full">
      {/* Recovery Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-burgundy-950/90 border border-axvyn-darkRed/35 mb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <Clock className="w-3.5 h-3.5 text-axvyn-richRed" />
        <span className="text-xs font-tactic-bold uppercase tracking-widest text-silver-300">
          REST INTERVAL: {formatTime(initialDuration)}
        </span>
      </div>

      <h2 className="text-3xl sm:text-4xl font-tactic-bold text-gradient-red uppercase tracking-tight mb-2">
        REST
      </h2>
      <p className="text-xs text-silver-300 font-tactic-italic tracking-wider uppercase mb-6">
        Recover heart rate & prepare for next round
      </p>

      {/* Large Digital Rest Display */}
      <div className="relative w-56 h-56 rounded-full bg-gradient-to-b from-[#140303] via-[#090202] to-[#260505] border border-axvyn-darkRed/50 flex flex-col items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_50px_rgba(139,0,0,0.35)] mb-6 select-none">
        <span className="text-5xl sm:text-6xl font-tactic-bold text-silver-100 tracking-tight">
          {formatTime(timeLeft)}
        </span>
        <span className="text-[10px] font-tactic-bold tracking-widest uppercase mt-2 text-silver-300">
          {timeLeft === 0 ? 'REST FINISHED' : isRunning ? 'REST IN PROGRESS' : 'REST PAUSED'}
        </span>
      </div>

      {/* Duration Presets */}
      <div className="flex items-center justify-center gap-2 mb-6 text-xs font-tactic-bold">
        <span className="text-silver-500 mr-1 font-tactic-italic">SET REST:</span>
        {[15, 30, 45, 60].map((secs) => (
          <button
            key={secs}
            type="button"
            onClick={() => setConfiguredTime(secs)}
            className={`px-3 py-1 rounded-lg border transition-colors font-tactic-bold ${
              initialDuration === secs
                ? 'card-selected text-silver-100 font-bold'
                : 'card-secondary text-silver-300 hover:text-white'
            }`}
          >
            {secs}s
          </button>
        ))}
      </div>

      {/* Control Buttons: Start Rest, Pause, Skip, Reset */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full mb-6">
        {!isRunning ? (
          <button
            type="button"
            onClick={handleStartRest}
            className="btn-burgundy-red py-3 px-3 rounded-xl text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
          >
            <Play className="w-3.5 h-3.5 fill-current text-silver-100" />
            <span>START REST</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handlePause}
            className="btn-secondary-dark py-3 px-3 rounded-xl text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
          >
            <Pause className="w-3.5 h-3.5" />
            <span>PAUSE</span>
          </button>
        )}

        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary-dark py-3 px-3 rounded-xl text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>RESET</span>
        </button>

        <button
          type="button"
          onClick={handleAdd30}
          className="btn-secondary-dark py-3 px-3 rounded-xl text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1"
        >
          <Plus className="w-3.5 h-3.5 text-silver-300" />
          <span>+30s</span>
        </button>

        <button
          type="button"
          onClick={onFinishRest}
          className="btn-secondary-dark py-3 px-3 rounded-xl text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
        >
          <FastForward className="w-3.5 h-3.5 text-axvyn-richRed" />
          <span>SKIP</span>
        </button>
      </div>

      {/* Next Up Alert & Transition Button */}
      <div className="w-full space-y-3">
        {timeLeft === 0 ? (
          <button
            type="button"
            onClick={onFinishRest}
            className="btn-burgundy-red w-full py-4 px-6 rounded-xl font-tactic-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 animate-bounce"
          >
            <CheckCircle className="w-4 h-4" />
            <span>NEXT: {nextExerciseName}</span>
          </button>
        ) : (
          <div className="card-secondary p-3.5 rounded-xl text-xs font-tactic-italic text-silver-300">
            <span className="text-silver-500 uppercase mr-1">UPCOMING:</span>
            <span className="text-silver-100 font-tactic-bold uppercase">{nextExerciseName}</span>
          </div>
        )}

        {/* Pause & Continue Later */}
        <button
          type="button"
          onClick={onExitWorkout}
          className="text-xs font-tactic-italic uppercase tracking-wider text-silver-500 hover:text-silver-300 transition-colors"
        >
          Pause Workout & Continue Later
        </button>
      </div>
    </div>
  )
}
