import React, { useState, useEffect } from 'react'
import WorkoutTypeSelector from './WorkoutTypeSelector'
import DailyProgress from './DailyProgress'
import ExerciseGrid from './ExerciseGrid'
import ActiveWorkoutModal from './ActiveWorkoutModal'
import GymWorkoutSection from './GymWorkoutSection'
import FullVideoModal from './FullVideoModal'
import { getStreakData, recordWorkoutCompleted } from '../../utils/streakService'

// Unique date key so progress persists all day and auto-resets on a new day
function getTodayDateKey() {
  const now = new Date()
  return `axvyn_progress_${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

const WORKOUT_EXERCISES = [
  {
    id: 'pushup',
    name: 'Push-Up — Chest & Triceps',
    targetMuscle: 'Chest, Anterior Deltoids & Triceps',
    videoUrl: '/Videos/pushup.mp4',
    dailyTarget: 50,
    dailyTargetLabel: '50 reps',
    recommendedSets: '3-4 Sets (10-20 reps)',
    defaultSetTarget: 20,
    isPlank: false,
  },
  {
    id: 'plank',
    name: 'Plank — Core Strength',
    targetMuscle: 'Transverse Abdominis & Lumbar Stability',
    videoUrl: '/Videos/plank.mp4',
    dailyTarget: 4,
    dailyTargetLabel: '4 sets (1-min)',
    recommendedSets: '4 × 1-minute Plank',
    defaultSetTarget: 1,
    isPlank: true,
  },
  {
    id: 'wallAngels',
    name: 'Wall Angels — Posture & Shoulders',
    targetMuscle: 'Scapular Retractors, Rotator Cuff & Thoracic Spine',
    videoUrl: '/Videos/wall angels.mp4',
    dailyTarget: 50,
    dailyTargetLabel: '50 reps',
    recommendedSets: '3-4 Sets (10-20 reps)',
    defaultSetTarget: 20,
    isPlank: false,
  },
  {
    id: 'proneArmRaises',
    name: 'Prone Arm Raises — Upper Back & Shoulders',
    targetMuscle: 'Rhomboids, Lower Traps & Rear Deltoids',
    videoUrl: '/Videos/prone arm raises.mp4',
    dailyTarget: 50,
    dailyTargetLabel: '50 reps',
    recommendedSets: '3-4 Sets (10-20 reps)',
    defaultSetTarget: 20,
    isPlank: false,
  },
]

export default function WorkoutSection() {
  const [selectedType, setSelectedType] = useState('home')
  const [activeExercise, setActiveExercise] = useState(null)
  const [fullVideoExercise, setFullVideoExercise] = useState(null)

  // Streak Tracking State (Persistent in localStorage)
  const [streakData, setStreakData] = useState(() => getStreakData())

  // Daily Progress State (Persistent in localStorage)
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(getTodayDateKey())
      return saved ? JSON.parse(saved) : {
        pushup: 0,
        plank: 0,
        wallAngels: 0,
        proneArmRaises: 0,
      }
    } catch {
      return {
        pushup: 0,
        plank: 0,
        wallAngels: 0,
        proneArmRaises: 0,
      }
    }
  })

  // Workout completed handler: increments streak by 1 once per day
  const handleWorkoutCompleted = () => {
    const updated = recordWorkoutCompleted()
    setStreakData(updated)
  }

  // Check if Home workout is completed (200 units total)
  useEffect(() => {
    const pushupCount = Math.min(progress.pushup || 0, 50)
    const plankSets = Math.min(progress.plank || 0, 4)
    const wallAngelsCount = Math.min(progress.wallAngels || 0, 50)
    const proneRaisesCount = Math.min(progress.proneArmRaises || 0, 50)
    const plankUnits = Math.round(plankSets * 12.5)
    const totalCompleted = pushupCount + plankUnits + wallAngelsCount + proneRaisesCount

    if (totalCompleted >= 200) {
      handleWorkoutCompleted()
    }
  }, [progress])

  // Save progress changes to localStorage
  const handleSaveReps = (exerciseId, count) => {
    setProgress((prev) => {
      const current = prev[exerciseId] || 0
      const target = WORKOUT_EXERCISES.find((e) => e.id === exerciseId)?.dailyTarget || 50
      let nextVal = Math.max(0, current + count)
      if (count > 0) {
        nextVal = Math.min(target, nextVal)
      }
      const updated = {
        ...prev,
        [exerciseId]: nextVal,
      }
      try {
        localStorage.setItem(getTodayDateKey(), JSON.stringify(updated))
      } catch (e) {
        console.warn('Failed to persist progress:', e)
      }
      return updated
    })
  }

  // Continue Workout: automatically resumes the first incomplete exercise
  const handleContinueWorkout = () => {
    const pending = WORKOUT_EXERCISES.find((ex) => (progress[ex.id] || 0) < ex.dailyTarget) || WORKOUT_EXERCISES[0]
    setActiveExercise(pending)
  }

  return (
    <section id="workouts" className="relative py-24 px-6 sm:px-8 border-t border-white/[0.06] bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Step 1: Workout Type Selection */}
        <WorkoutTypeSelector
          selectedType={selectedType}
          onSelectType={(type) => setSelectedType(type)}
        />

        {/* Home Workout Mode Content */}
        {selectedType === 'home' && (
          <div className="animate-fadeIn">
            {/* Step 2: Daily Progress Dashboard with Streak Counter */}
            <DailyProgress
              progress={progress}
              streakData={streakData}
              onContinueWorkout={handleContinueWorkout}
            />

            {/* Step 3: Four Exercise Cards with Fast Manual Controls */}
            <ExerciseGrid
              progress={progress}
              onStartExercise={(exercise) => setActiveExercise(exercise)}
              onWatchVideo={(exercise) => setFullVideoExercise(exercise)}
              onUpdateReps={handleSaveReps}
            />
          </div>
        )}

        {/* Gym Workout Mode Content */}
        {selectedType === 'gym' && (
          <GymWorkoutSection onWorkoutCompleted={handleWorkoutCompleted} />
        )}

      </div>

      {/* Full Exercise Demonstration Video Modal (Home Workouts) */}
      <FullVideoModal
        exercise={fullVideoExercise}
        isOpen={!!fullVideoExercise}
        onClose={() => setFullVideoExercise(null)}
      />

      {/* Active Workout Fullscreen Focus Experience with Fast Controls */}
      {activeExercise && (
        <ActiveWorkoutModal
          exercise={activeExercise}
          currentDailyTotal={progress[activeExercise.id] || 0}
          onSaveReps={handleSaveReps}
          onClose={() => setActiveExercise(null)}
          allExercises={WORKOUT_EXERCISES}
          onSelectNextExercise={(next) => setActiveExercise(next)}
        />
      )}
    </section>
  )
}

