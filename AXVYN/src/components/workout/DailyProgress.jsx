import React from 'react'
import { Flame, CheckCircle, Play, Trophy } from 'lucide-react'

export default function DailyProgress({ progress, streakData, onContinueWorkout }) {
  const pushupCount = Math.min(progress.pushup || 0, 50)
  const plankSets = Math.min(progress.plank || 0, 4)
  const wallAngelsCount = Math.min(progress.wallAngels || 0, 50)
  const proneRaisesCount = Math.min(progress.proneArmRaises || 0, 50)

  // Plank: 4 sets = 50 units (12.5 per set)
  const plankUnits = Math.round(plankSets * 12.5)
  const totalCompleted = pushupCount + plankUnits + wallAngelsCount + proneRaisesCount
  const totalTarget = 200
  const percentage = Math.min(Math.round((totalCompleted / totalTarget) * 100), 100)

  const isWorkoutComplete = totalCompleted >= totalTarget
  const currentStreak = streakData?.currentStreak || 0
  const bestStreak = streakData?.bestStreak || 0
  const isCompletedToday = streakData?.completedToday || false

  return (
    <div className="w-full max-w-6xl mx-auto mb-10">
      <div className="card-primary relative rounded-2xl p-6 sm:p-8 overflow-hidden">
        
        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-axvyn-darkRed/70 to-transparent opacity-80" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-axvyn-darkRed/25">
          {/* Left Title & Status */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-axvyn-richRed shadow-[0_0_8px_#b00000] animate-pulse" />
              <span className="text-[10px] sm:text-xs font-tactic-bold tracking-[0.25em] text-silver-300 uppercase">
                DAILY PERFORMANCE MATRIX
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-tactic-bold text-gradient-red uppercase tracking-tight">
              TODAY'S WORKOUT
            </h2>
          </div>

          {/* Right Actions: Continue Workout & WORKOUT STREAK COUNTER */}
          <div className="flex flex-wrap items-center gap-3">
            {/* CONTINUE WORKOUT BUTTON */}
            {!isWorkoutComplete && totalCompleted > 0 && (
              <button
                type="button"
                onClick={onContinueWorkout}
                className="btn-burgundy-red inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-tactic-bold tracking-[0.14em] uppercase cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current text-silver-100" />
                <span>CONTINUE WORKOUT</span>
              </button>
            )}

            {/* HIGHLY VISIBLE WORKOUT STREAK COUNTER 🔥 */}
            <div className="relative group/streak flex items-center gap-3.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#180303] via-[#240505] to-[#120202] border border-axvyn-richRed/60 shadow-[0_0_30px_rgba(176,0,0,0.45)] transition-all duration-300">
              {/* Pulsing Orange/Red Flame Glow */}
              <div className="relative flex items-center justify-center">
                <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-amber-600 via-axvyn-richRed to-orange-500 blur-sm opacity-80 animate-pulse" />
                <div className="relative w-9 h-9 rounded-xl bg-black/90 border border-orange-500/70 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                  <Flame className="w-5 h-5 text-orange-500 drop-shadow-[0_0_10px_rgba(255,100,0,0.9)] animate-pulse" />
                </div>
              </div>

              <div className="flex flex-col text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm sm:text-base font-tactic-bold text-white tracking-wider uppercase drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                    {currentStreak} DAY STREAK
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-black/70 border border-axvyn-darkRed/50 text-[10px] font-tactic-bold text-silver-300 uppercase tracking-wider">
                    BEST: {bestStreak} DAYS
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-tactic-italic text-silver-400 mt-0.5">
                  {isCompletedToday
                    ? 'Completed today! Keep it up 🔥'
                    : currentStreak > 0
                    ? 'Keep going! Complete today to build streak'
                    : 'Ignite your daily streak today!'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Workout Complete Banner */}
        {isWorkoutComplete && (
          <div className="my-6 p-4 rounded-xl card-selected flex items-center justify-center gap-3 animate-pulse">
            <Flame className="w-6 h-6 text-axvyn-richRed" />
            <span className="text-base sm:text-lg font-tactic-bold text-silver-100 tracking-widest uppercase">
              🔥 WORKOUT COMPLETE — TODAY'S WORKOUT IS FINISHED
            </span>
          </div>
        )}

        {/* Main Progress Bar & Units Display */}
        <div className="py-6">
          <div className="flex items-end justify-between mb-3">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-tactic-bold text-gradient-red">
                {totalCompleted}
              </span>
              <span className="text-sm sm:text-base font-tactic-italic text-silver-300">
                / {totalTarget} UNITS COMPLETED
              </span>
            </div>
            <span className="text-sm sm:text-base font-tactic-bold text-silver-100">
              {percentage}%
            </span>
          </div>

          <div className="relative w-full h-3.5 bg-burgundy-950 rounded-full border border-axvyn-darkRed/35 overflow-hidden p-0.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3A0505] via-[#8B0000] to-[#B00000] transition-all duration-700 ease-out shadow-[0_0_15px_rgba(176,0,0,0.6)]"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Individual Exercise Progress Breakdown */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {/* Push-Up */}
          <div className="card-secondary p-3.5 rounded-xl flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-tactic-bold uppercase tracking-wider text-silver-500">PUSH-UPS</span>
              {pushupCount >= 50 && <CheckCircle className="w-3.5 h-3.5 text-axvyn-richRed" />}
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-lg font-tactic-bold text-silver-100">{pushupCount}</span>
              <span className="text-xs font-tactic-italic text-silver-500">/ 50 reps</span>
            </div>
          </div>

          {/* Plank */}
          <div className="card-secondary p-3.5 rounded-xl flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-tactic-bold uppercase tracking-wider text-silver-500">PLANK</span>
              {plankSets >= 4 && <CheckCircle className="w-3.5 h-3.5 text-axvyn-richRed" />}
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-lg font-tactic-bold text-silver-100">{plankSets}</span>
              <span className="text-xs font-tactic-italic text-silver-500">/ 4 sets</span>
            </div>
          </div>

          {/* Wall Angels */}
          <div className="card-secondary p-3.5 rounded-xl flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-tactic-bold uppercase tracking-wider text-silver-500">WALL ANGELS</span>
              {wallAngelsCount >= 50 && <CheckCircle className="w-3.5 h-3.5 text-axvyn-richRed" />}
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-lg font-tactic-bold text-silver-100">{wallAngelsCount}</span>
              <span className="text-xs font-tactic-italic text-silver-500">/ 50 reps</span>
            </div>
          </div>

          {/* Prone Arm Raises */}
          <div className="card-secondary p-3.5 rounded-xl flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-tactic-bold uppercase tracking-wider text-silver-500">PRONE RAISES</span>
              {proneRaisesCount >= 50 && <CheckCircle className="w-3.5 h-3.5 text-axvyn-richRed" />}
            </div>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-lg font-tactic-bold text-silver-100">{proneRaisesCount}</span>
              <span className="text-xs font-tactic-italic text-silver-500">/ 50 reps</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
