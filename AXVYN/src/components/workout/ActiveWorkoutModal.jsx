import React, { useState, useEffect } from 'react'
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Minus,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  ArrowRight,
  Target,
} from 'lucide-react'
import PlankTimerView from './PlankTimerView'
import RestTimerView from './RestTimerView'
import { playBeep, playRepTick, playSuccessFanfare } from '../../utils/soundEffects'

export default function ActiveWorkoutModal({
  exercise,
  currentDailyTotal = 0,
  onSaveReps,
  onClose,
  allExercises,
  onSelectNextExercise,
}) {
  const dailyTarget = exercise.dailyTarget || 50

  // Reps logged in this active session
  const [currentReps, setCurrentReps] = useState(0)
  const [allowOverdrive, setAllowOverdrive] = useState(false)
  const [isResting, setIsResting] = useState(false)

  // Real Workout Timer State (Elapsed workout time)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [timerRunning, setTimerRunning] = useState(false)

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const handleStartTimer = () => setTimerRunning(true)
  const handlePauseTimer = () => setTimerRunning(false)
  const handleResetTimer = () => {
    setTimerRunning(false)
    setElapsedSeconds(0)
  }

  // Workout Timer Interval
  useEffect(() => {
    let timer = null
    if (timerRunning) {
      timer = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1)
      }, 1000)
    }
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [timerRunning])

  const totalEffectiveReps = currentDailyTotal + currentReps
  const isTargetMet = totalEffectiveReps >= dailyTarget
  const remainingReps = Math.max(0, dailyTarget - totalEffectiveReps)

  // Fast manual controls: -5, +5, +10, RESET, +1, -1
  const handleAddReps = (amount) => {
    if (!timerRunning) {
      setTimerRunning(true)
    }

    setCurrentReps((prev) => {
      const prospectiveTotal = currentDailyTotal + prev + amount
      let newReps = prev + amount

      // If overdrive is off, cap at daily target
      if (!allowOverdrive && prospectiveTotal > dailyTarget) {
        newReps = Math.max(0, dailyTarget - currentDailyTotal)
      }

      if (prospectiveTotal >= dailyTarget && currentDailyTotal + prev < dailyTarget) {
        playSuccessFanfare()
      } else {
        playRepTick()
      }

      return Math.max(0, newReps)
    })
  }

  const handleMinusReps = (amount) => {
    setCurrentReps((prev) => {
      const next = Math.max(0, prev - amount)
      playBeep(400, 0.05, 'sine')
      return next
    })
  }

  const handleResetCurrent = () => {
    setCurrentReps(0)
    playBeep(350, 0.08, 'sine')
  }

  // Save session reps & optional rest
  const handleSaveAndRest = () => {
    if (currentReps > 0) {
      onSaveReps(exercise.id, currentReps)
    }
    setIsResting(true)
  }

  const handleFinishAndClose = () => {
    if (currentReps > 0) {
      onSaveReps(exercise.id, currentReps)
    }
    onClose()
  }

  // If Plank exercise, use dedicated PlankTimerView
  if (exercise.isPlank) {
    return (
      <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 animate-fadeIn">
        <div className="w-full max-w-xl">
          <PlankTimerView
            exercise={exercise}
            onSavePlankSet={() => {
              onSaveReps(exercise.id, 1)
              setIsResting(true)
            }}
            onClose={onClose}
          />
        </div>
      </div>
    )
  }

  // Rest Timer View
  if (isResting) {
    return (
      <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 animate-fadeIn">
        <div className="w-full max-w-xl">
          <RestTimerView
            nextExerciseName={`${exercise.name} (Next Set)`}
            onFinishRest={() => {
              setIsResting(false)
              setCurrentReps(0)
              setElapsedSeconds(0)
              setTimerRunning(false)
            }}
            onExitWorkout={onClose}
          />
        </div>
      </div>
    )
  }

  // Calculate next exercise in the routine
  const currentIndex = allExercises ? allExercises.findIndex((ex) => ex.id === exercise.id) : -1
  const nextExercise = allExercises && currentIndex >= 0 && currentIndex < allExercises.length - 1
    ? allExercises[currentIndex + 1]
    : null

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8 animate-fadeIn overflow-y-auto">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between max-w-4xl mx-auto w-full pb-4 border-b border-axvyn-darkRed/25">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-axvyn-richRed animate-pulse shadow-[0_0_8px_#b00000]" />
            <span className="text-[10px] sm:text-xs font-tactic-bold tracking-[0.2em] text-silver-400 uppercase">
              ACTIVE WORKOUT SESSION
            </span>
          </div>
          <h1 className="text-lg sm:text-2xl font-tactic-bold text-gradient-red uppercase tracking-tight">
            {exercise.name}
          </h1>
          <p className="text-[11px] sm:text-xs font-tactic-italic text-silver-400 mt-0.5">
            Target Focus: <span className="text-silver-200">{exercise.targetMuscle}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleFinishAndClose}
          className="p-2.5 rounded-full card-secondary text-silver-300 hover:text-white transition-colors cursor-pointer"
          title="Save & Close"
          aria-label="Close active workout session"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col items-center justify-center my-4 max-w-md mx-auto w-full text-center space-y-6">
        {/* 1. Real Workout Timer Box */}
        <div className="card-secondary w-full p-4 rounded-2xl border border-axvyn-darkRed/30">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-tactic-bold tracking-widest uppercase text-silver-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-axvyn-richRed" />
              ACTIVE WORKOUT TIMER
            </span>
            <span
              className={`text-[10px] font-tactic-bold tracking-wider uppercase ${
                timerRunning ? 'text-axvyn-richRed animate-pulse' : 'text-silver-500'
              }`}
            >
              {timerRunning ? 'ACTIVE' : 'PAUSED'}
            </span>
          </div>

          <div className="text-4xl font-tactic-bold text-gradient-red font-mono tracking-wider my-1">
            {formatTimer(elapsedSeconds)}
          </div>

          <div className="flex items-center justify-center gap-2 mt-3">
            {!timerRunning ? (
              <button
                type="button"
                onClick={handleStartTimer}
                className="btn-burgundy-red flex-1 py-2 px-3 rounded-lg text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1.5 text-white cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current text-white" />
                <span>START TIMER</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePauseTimer}
                className="btn-secondary-dark flex-1 py-2 px-3 rounded-lg text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Pause className="w-3 h-3" />
                <span>PAUSE</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleResetTimer}
              className="btn-secondary-dark py-2 px-3 rounded-lg text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>RESET</span>
            </button>
          </div>
        </div>

        {/* 2. Rep Counter Digital Display */}
        <div className="relative w-full">
          <div
            className={`relative mx-auto w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-b from-[#140303] via-[#090202] to-[#260505] border flex flex-col items-center justify-center select-none transition-all duration-300 ${
              isTargetMet
                ? 'border-axvyn-richRed shadow-[0_0_60px_rgba(176,0,0,0.95)] ring-2 ring-axvyn-richRed/80 scale-[1.02]'
                : 'border-axvyn-darkRed/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_40px_rgba(139,0,0,0.35)]'
            }`}
          >
            <span className="text-[10px] font-tactic-bold text-silver-400 tracking-[0.22em] uppercase mb-1">
              SESSION PROGRESS
            </span>

            <div className="flex items-baseline justify-center gap-1.5">
              <span className="text-7xl sm:text-8xl font-tactic-bold text-gradient-red tracking-tight font-mono">
                {totalEffectiveReps}
              </span>
              <span className="text-2xl sm:text-3xl font-tactic-bold text-silver-500">
                / {dailyTarget}
              </span>
            </div>

            {/* Session Reps Delta indicator */}
            {currentReps > 0 && (
              <span className="text-xs font-tactic-bold tracking-widest text-axvyn-richRed uppercase mt-1">
                +{currentReps} REPS IN THIS SET
              </span>
            )}

            {/* Target Status / Feedback */}
            <div className="mt-2">
              {isTargetMet ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-axvyn-richRed text-white text-[11px] font-tactic-bold uppercase tracking-wider shadow-[0_0_15px_rgba(176,0,0,0.9)] animate-pulse">
                  <Flame className="w-3.5 h-3.5 text-white" />
                  <span>50 / 50 GOAL COMPLETED!</span>
                </div>
              ) : (
                <span className="text-xs font-tactic-bold tracking-widest uppercase text-silver-400">
                  {remainingReps} REPS TO DAILY TARGET
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 3. Fast Controls: [-5] [RESET] [+5] [+10] */}
        <div className="w-full space-y-3">
          <div className="flex items-center justify-between text-[11px] font-tactic-bold text-silver-400 uppercase tracking-wider px-1">
            <span>QUICK LOGGING CONTROLS:</span>
            <span>TARGET: {dailyTarget} REPS</span>
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {/* -5 Button */}
            <button
              type="button"
              onClick={() => handleMinusReps(5)}
              disabled={currentReps === 0}
              className={`py-3.5 px-3 rounded-xl font-tactic-bold text-sm tracking-wider uppercase transition-all duration-200 active:scale-95 cursor-pointer ${
                currentReps === 0
                  ? 'opacity-40 cursor-not-allowed card-secondary text-silver-600'
                  : 'card-secondary text-silver-300 hover:text-white hover:border-axvyn-darkRed/60'
              }`}
            >
              -5
            </button>

            {/* RESET Button */}
            <button
              type="button"
              onClick={handleResetCurrent}
              disabled={currentReps === 0}
              className={`py-3.5 px-3 rounded-xl font-tactic-bold text-xs tracking-wider uppercase transition-all duration-200 active:scale-95 flex items-center justify-center gap-1 cursor-pointer ${
                currentReps === 0
                  ? 'opacity-40 cursor-not-allowed card-secondary text-silver-600'
                  : 'card-secondary text-silver-300 hover:text-white hover:border-axvyn-darkRed/60'
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              <span>RESET</span>
            </button>

            {/* +5 Button */}
            <button
              type="button"
              onClick={() => handleAddReps(5)}
              className="btn-burgundy-red py-3.5 px-3 rounded-xl font-tactic-bold text-sm tracking-wider uppercase text-white shadow-[0_0_15px_rgba(176,0,0,0.5)] active:scale-95 cursor-pointer"
            >
              +5
            </button>

            {/* +10 Button */}
            <button
              type="button"
              onClick={() => handleAddReps(10)}
              className="btn-burgundy-red py-3.5 px-3 rounded-xl font-tactic-bold text-sm tracking-wider uppercase text-white shadow-[0_0_20px_rgba(176,0,0,0.7)] active:scale-95 cursor-pointer"
            >
              +10
            </button>
          </div>

          {/* Precision +1 and -1 adjustments */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => handleMinusReps(1)}
              disabled={currentReps === 0}
              className={`py-2.5 px-3 rounded-xl text-xs font-tactic-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                currentReps === 0
                  ? 'opacity-40 cursor-not-allowed card-secondary text-silver-600'
                  : 'card-secondary text-silver-300 hover:text-white'
              }`}
            >
              <Minus className="w-3.5 h-3.5" />
              <span>-1 REP</span>
            </button>

            <button
              type="button"
              onClick={() => handleAddReps(1)}
              className="card-interactive py-2.5 px-3 rounded-xl text-xs font-tactic-bold uppercase tracking-wider text-silver-200 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-axvyn-richRed" />
              <span>+1 REP</span>
            </button>
          </div>

          {/* Overdrive toggle if target reached */}
          {isTargetMet && (
            <div className="pt-2 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setAllowOverdrive(!allowOverdrive)}
                className={`text-[11px] font-tactic-italic px-3 py-1 rounded-full border transition-all cursor-pointer ${
                  allowOverdrive
                    ? 'border-axvyn-richRed text-axvyn-richRed bg-burgundy-950/60'
                    : 'border-white/10 text-silver-400 hover:text-white'
                }`}
              >
                {allowOverdrive ? '✓ Extra reps allowed (Overdrive Mode)' : 'Tap to unlock extra reps past 50'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Actions: Save & Rest or Next Exercise */}
      <div className="max-w-md mx-auto w-full pt-4 border-t border-axvyn-darkRed/20 flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={handleSaveAndRest}
          className="btn-burgundy-red flex-1 py-3.5 px-6 rounded-xl font-tactic-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 text-white cursor-pointer"
        >
          <Check className="w-4 h-4 text-white" />
          <span>SAVE REPS & REST</span>
        </button>

        {nextExercise && onSelectNextExercise && (
          <button
            type="button"
            onClick={() => {
              if (currentReps > 0) {
                onSaveReps(exercise.id, currentReps)
              }
              onSelectNextExercise(nextExercise)
            }}
            className="btn-secondary-dark py-3.5 px-5 rounded-xl font-tactic-bold text-xs uppercase tracking-widest text-silver-300 hover:text-white flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>NEXT EXERCISE</span>
            <ArrowRight className="w-3.5 h-3.5 text-axvyn-richRed" />
          </button>
        )}

        <button
          type="button"
          onClick={handleFinishAndClose}
          className="btn-secondary-dark py-3.5 px-5 rounded-xl font-tactic-bold text-xs uppercase tracking-widest text-silver-300 hover:text-white cursor-pointer"
        >
          FINISH
        </button>
      </div>
    </div>
  )
}

