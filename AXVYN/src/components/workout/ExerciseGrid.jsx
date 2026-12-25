import React from 'react'
import ExerciseCard from './ExerciseCard'

export default function ExerciseGrid({
  progress,
  onStartExercise,
  onWatchVideo,
  onUpdateReps,
}) {
  const exercises = [
    {
      id: 'pushup',
      name: 'Push-Up — Chest & Triceps',
      targetMuscle: 'Chest, Anterior Deltoids & Triceps',
      videoUrl: '/Videos/pushup.mp4',
      dailyTarget: 50,
      dailyTargetLabel: '50 reps',
      currentProgress: progress.pushup || 0,
      recommendedSets: '3-4 Sets (10-20 reps)',
      defaultSetTarget: 15,
      isPlank: false,
    },
    {
      id: 'plank',
      name: 'Plank — Core Strength',
      targetMuscle: 'Transverse Abdominis & Lumbar Stability',
      videoUrl: '/Videos/plank.mp4',
      dailyTarget: 4,
      dailyTargetLabel: '4 sets (1-min)',
      currentProgress: progress.plank || 0,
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
      currentProgress: progress.wallAngels || 0,
      recommendedSets: '3-4 Sets (10-20 reps)',
      defaultSetTarget: 15,
      isPlank: false,
    },
    {
      id: 'proneArmRaises',
      name: 'Prone Arm Raises — Upper Back & Shoulders',
      targetMuscle: 'Rhomboids, Lower Traps & Rear Deltoids',
      videoUrl: '/Videos/prone arm raises.mp4',
      dailyTarget: 50,
      dailyTargetLabel: '50 reps',
      currentProgress: progress.proneArmRaises || 0,
      recommendedSets: '3-4 Sets (10-20 reps)',
      defaultSetTarget: 15,
      isPlank: false,
    },
  ]

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            onStart={onStartExercise}
            onWatchVideo={onWatchVideo}
            onUpdateReps={onUpdateReps}
          />
        ))}
      </div>
    </div>
  )
}
