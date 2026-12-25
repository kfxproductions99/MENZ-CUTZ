import React, { useState, useEffect } from 'react'
import {
  WEEKLY_GYM_SCHEDULE,
  getTodayGymDayId,
} from './gymWorkoutData'
import GymExerciseCard from './GymExerciseCard'
import FullVideoModal from './FullVideoModal'
import {
  Calendar,
  RotateCcw,
  CheckCircle,
  Dumbbell,
  Sparkles,
  HeartPulse,
  Moon,
  Droplets,
  Flame,
  Award,
} from 'lucide-react'

// Generate daily storage key so sets persist all day
function getGymStorageKey(dayId) {
  const now = new Date()
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  return `axvyn_gym_sets_${dayId}_${dateStr}`
}

export default function GymWorkoutSection({ onWorkoutCompleted }) {
  const todayDayId = getTodayGymDayId()
  const [selectedDayId, setSelectedDayId] = useState(todayDayId)
  const [fullVideoExercise, setFullVideoExercise] = useState(null)

  // Storage of sets: { [exerciseId]: number (0, 1, 2, 3) }
  const [setsState, setSetsState] = useState(() => {
    try {
      const saved = localStorage.getItem(getGymStorageKey(todayDayId))
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  // Whenever selected day changes, load that day's saved progress
  useEffect(() => {
    try {
      const saved = localStorage.getItem(getGymStorageKey(selectedDayId))
      setSetsState(saved ? JSON.parse(saved) : {})
    } catch (e) {
      console.warn('Failed to load gym sets from storage:', e)
      setSetsState({})
    }
  }, [selectedDayId])

  // Save changes to localStorage
  const handleUpdateSets = (exerciseId, count) => {
    setSetsState((prev) => {
      const updated = {
        ...prev,
        [exerciseId]: count,
      }
      try {
        localStorage.setItem(
          getGymStorageKey(selectedDayId),
          JSON.stringify(updated)
        )
      } catch (e) {
        console.warn('Failed to persist gym sets:', e)
      }
      return updated
    })
  }

  // Reset day progress
  const handleResetDay = () => {
    if (window.confirm('Reset all completed sets for this workout day?')) {
      setSetsState({})
      try {
        localStorage.removeItem(getGymStorageKey(selectedDayId))
      } catch (e) {
        console.warn(e)
      }
    }
  }

  const currentDayData =
    WEEKLY_GYM_SCHEDULE.find((d) => d.dayId === selectedDayId) ||
    WEEKLY_GYM_SCHEDULE[0]

  // Flatten all exercises for the selected day
  const allDayExercises = currentDayData.muscleGroups.flatMap(
    (mg) => mg.exercises
  )
  const totalExercises = allDayExercises.length
  const completedExercisesCount = allDayExercises.filter(
    (ex) => (setsState[ex.id] || 0) >= 3
  ).length
  const totalSetsRequired = totalExercises * 3
  const totalSetsFinished = allDayExercises.reduce(
    (acc, ex) => acc + (setsState[ex.id] || 0),
    0
  )
  const progressPercent =
    totalSetsRequired > 0
      ? Math.round((totalSetsFinished / totalSetsRequired) * 100)
      : 0
  const isDayFullyCompleted =
    totalExercises > 0 && completedExercisesCount === totalExercises

  // Notify parent if today's scheduled gym workout is 100% completed
  useEffect(() => {
    if (selectedDayId === todayDayId && isDayFullyCompleted && onWorkoutCompleted) {
      onWorkoutCompleted()
    }
  }, [isDayFullyCompleted, selectedDayId, todayDayId, onWorkoutCompleted])

  let runningExerciseNumber = 0

  return (
    <div className="w-full animate-fadeIn space-y-10">
      {/* 1. Weekly Day Selector Tabs with Subtle Glow on Today's Day */}
      <div className="card-secondary rounded-2xl p-4 sm:p-5 border border-axvyn-darkRed/30 shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 px-1">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-axvyn-richRed" />
            <span className="text-xs font-tactic-bold tracking-widest text-silver-300 uppercase">
              WEEKLY GYM SPLIT NAVIGATION
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-tactic-italic text-silver-400">
            <span>Today's Protocol:</span>
            <span className="px-2 py-0.5 rounded-md bg-burgundy-950 border border-axvyn-richRed/50 text-axvyn-richRed font-tactic-bold uppercase tracking-wider">
              {todayDayId}
            </span>
          </div>
        </div>

        {/* 7-Day Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
          {WEEKLY_GYM_SCHEDULE.map((day) => {
            const isSelected = day.dayId === selectedDayId
            const isToday = day.dayId === todayDayId

            return (
              <button
                key={day.dayId}
                type="button"
                onClick={() => setSelectedDayId(day.dayId)}
                className={`relative py-3.5 px-2.5 rounded-xl flex flex-col items-center justify-center transition-all duration-300 text-center cursor-pointer ${
                  isToday
                    ? 'ring-2 ring-axvyn-richRed shadow-[0_0_22px_rgba(176,0,0,0.6)] border-axvyn-richRed'
                    : 'border border-axvyn-darkRed/20'
                } ${
                  isSelected
                    ? 'bg-gradient-to-b from-axvyn-deepRed via-axvyn-darkRed to-axvyn-richRed text-white shadow-[0_0_25px_rgba(176,0,0,0.8)] scale-[1.02]'
                    : 'card-interactive text-silver-300 hover:text-white hover:border-axvyn-darkRed/60'
                }`}
              >
                {/* Subtle Red Glowing Indicator for Today */}
                {isToday && (
                  <span
                    className={`absolute -top-2 px-2 py-0.5 rounded-full text-[9px] font-tactic-bold uppercase tracking-wider flex items-center gap-1 ${
                      isSelected
                        ? 'bg-white text-axvyn-black shadow-[0_0_10px_rgba(255,255,255,0.8)]'
                        : 'bg-axvyn-richRed text-white shadow-[0_0_14px_rgba(176,0,0,0.9)] animate-pulse'
                    }`}
                  >
                    <span className="w-1 h-1 rounded-full bg-current" />
                    TODAY
                  </span>
                )}

                {/* Full Day Name */}
                <span className="text-xs sm:text-sm font-tactic-bold tracking-wider uppercase">
                  {day.dayName}
                </span>

                {/* Subtitle preview */}
                <span
                  className={`text-[10px] font-tactic-italic mt-0.5 truncate max-w-full ${
                    isSelected ? 'text-silver-100' : 'text-silver-500'
                  }`}
                >
                  {day.isRestDay ? 'Recovery' : day.title.split('+')[0].trim()}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* 2. Active Day Overview Banner */}
      <div className="card-secondary relative rounded-2xl p-6 sm:p-8 overflow-hidden border border-axvyn-darkRed/40 shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
        {/* Glow ambient background */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-axvyn-richRed/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-tactic-bold uppercase tracking-widest bg-axvyn-darkRed/40 border border-axvyn-richRed/50 text-axvyn-richRed">
                {currentDayData.dayName.toUpperCase()} PROTOCOL
              </span>
              {currentDayData.dayId === todayDayId && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-tactic-bold uppercase tracking-wider bg-axvyn-richRed text-white shadow-[0_0_10px_rgba(176,0,0,0.6)]">
                  ACTIVE TODAY
                </span>
              )}
              {currentDayData.isRestDay ? (
                <span className="text-[11px] font-tactic-italic text-silver-400">
                  Active Recovery
                </span>
              ) : (
                <span className="text-[11px] font-tactic-italic text-silver-400">
                  {totalExercises} Target Exercises • 3 Sets Each
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-tactic-bold text-gradient-red uppercase tracking-tight">
              {currentDayData.title}
            </h3>
            <p className="text-xs sm:text-sm font-tactic-italic text-silver-300 max-w-2xl leading-relaxed">
              {currentDayData.subtitle}
            </p>
          </div>

          {!currentDayData.isRestDay && (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Progress Stat Pod */}
              <div className="p-4 rounded-xl card-interactive border border-axvyn-darkRed/30 min-w-[200px]">
                <div className="flex items-center justify-between text-xs font-tactic-bold text-silver-300 uppercase tracking-wider mb-2">
                  <span>Day Completion</span>
                  <span className="text-axvyn-richRed text-sm">
                    {progressPercent}%
                  </span>
                </div>
                {/* Progress bar */}
                <div className="w-full h-2.5 rounded-full bg-black/70 border border-axvyn-darkRed/30 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-axvyn-deepRed via-axvyn-darkRed to-axvyn-richRed transition-all duration-500 rounded-full shadow-[0_0_12px_rgba(176,0,0,0.8)]"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] font-tactic-italic text-silver-500 mt-2">
                  <span>
                    {completedExercisesCount}/{totalExercises} Exercises Done
                  </span>
                  <span>
                    {totalSetsFinished}/{totalSetsRequired} Sets
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleResetDay}
                  title="Reset completed sets for this day"
                  className="card-secondary hover:border-axvyn-darkRed/60 p-3 rounded-xl text-silver-400 hover:text-white transition-all duration-200 flex items-center justify-center gap-1.5 text-xs font-tactic-bold uppercase tracking-wider"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">RESET DAY</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Day Completion Banner */}
        {isDayFullyCompleted && (
          <div className="mt-6 pt-5 border-t border-axvyn-darkRed/30 flex items-center gap-3 text-axvyn-richRed animate-fadeIn">
            <Award className="w-6 h-6 flex-shrink-0 text-axvyn-richRed animate-pulse" />
            <div>
              <p className="text-sm font-tactic-bold uppercase tracking-wider text-silver-100">
                DAILY WORKOUT COMPLETED!
              </p>
              <p className="text-xs font-tactic-italic text-silver-400">
                All {totalExercises} exercises and {totalSetsRequired} sets have
                been logged. Ensure proper protein intake and recovery.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 3. Rest Day Experience (Friday) */}
      {currentDayData.isRestDay ? (
        <div className="card-secondary rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden border border-axvyn-darkRed/40">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-axvyn-deepRed/30 to-axvyn-darkRed/40 border border-axvyn-richRed/50 flex items-center justify-center mx-auto mb-6 shadow-[0_0_25px_rgba(176,0,0,0.35)]">
            <HeartPulse className="w-8 h-8 text-axvyn-richRed" />
          </div>

          <span className="text-xs font-tactic-bold uppercase tracking-[0.25em] text-silver-400">
            PHYSIOLOGICAL RECOVERY PROTOCOL
          </span>
          <h4 className="text-2xl sm:text-3xl font-tactic-bold text-gradient-red uppercase tracking-tight mt-2 mb-4">
            TODAY IS YOUR SCHEDULED REST DAY
          </h4>
          <p className="max-w-xl mx-auto text-sm font-tactic-italic text-silver-300 leading-relaxed">
            Muscle growth, tissue remodeling, and nervous system replenishment
            occur during rest. Use today to optimize nutrition, sleep, and
            mobility before Saturday's Chest + Shoulders split.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8 text-left">
            <div className="p-4 rounded-xl card-interactive border border-axvyn-darkRed/30 space-y-2">
              <div className="flex items-center gap-2 text-axvyn-richRed">
                <Moon className="w-4 h-4" />
                <span className="text-xs font-tactic-bold tracking-wider uppercase text-silver-200">
                  8+ Hours Sleep
                </span>
              </div>
              <p className="text-[11px] font-tactic-italic text-silver-400">
                Peak growth hormone and muscle tissue repair occur during deep
                REM stages.
              </p>
            </div>

            <div className="p-4 rounded-xl card-interactive border border-axvyn-darkRed/30 space-y-2">
              <div className="flex items-center gap-2 text-axvyn-richRed">
                <Droplets className="w-4 h-4" />
                <span className="text-xs font-tactic-bold tracking-wider uppercase text-silver-200">
                  Hydration & Salts
                </span>
              </div>
              <p className="text-[11px] font-tactic-italic text-silver-400">
                Replenish cellular fluid balances and electrolytes for optimal
                muscular pump.
              </p>
            </div>

            <div className="p-4 rounded-xl card-interactive border border-axvyn-darkRed/30 space-y-2">
              <div className="flex items-center gap-2 text-axvyn-richRed">
                <Flame className="w-4 h-4" />
                <span className="text-xs font-tactic-bold tracking-wider uppercase text-silver-200">
                  Active Mobility
                </span>
              </div>
              <p className="text-[11px] font-tactic-italic text-silver-400">
                Light stretching or walking increases blood flow and flushes
                metabolic waste.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* 4. Exercise Groups & Exercise Cards */
        <div className="space-y-12">
          {currentDayData.muscleGroups.map((group) => {
            return (
              <div key={group.name} className="space-y-6">
                {/* Muscle Group Subheader */}
                <div className="flex items-center justify-between pb-3 border-b border-axvyn-darkRed/30">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-axvyn-richRed shadow-[0_0_10px_rgba(176,0,0,0.9)]" />
                    <h4 className="text-xl sm:text-2xl font-tactic-bold text-silver-100 uppercase tracking-wide">
                      {group.name} FOCUS
                    </h4>
                    <span className="text-xs font-tactic-bold tracking-widest text-axvyn-richRed uppercase px-2 py-0.5 rounded-full bg-burgundy-950/80 border border-axvyn-darkRed/50">
                      {group.countLabel}
                    </span>
                  </div>

                  <span className="text-[11px] font-tactic-italic text-silver-500 hidden sm:inline">
                    Tap card to watch full demonstration • Complete all 3 sets
                  </span>
                </div>

                {/* 2x2 or 3x1 Exercise Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.exercises.map((exercise) => {
                    runningExerciseNumber += 1
                    const exerciseNum = runningExerciseNumber
                    const completedSets = setsState[exercise.id] || 0

                    return (
                      <GymExerciseCard
                        key={exercise.id}
                        exercise={exercise}
                        exerciseNumber={exerciseNum}
                        completedSets={completedSets}
                        onUpdateSets={handleUpdateSets}
                        onWatchVideo={(ex) => setFullVideoExercise(ex)}
                      />
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Full Exercise Demonstration Video Modal */}
      <FullVideoModal
        exercise={fullVideoExercise}
        isOpen={!!fullVideoExercise}
        onClose={() => setFullVideoExercise(null)}
      />
    </div>
  )
}
