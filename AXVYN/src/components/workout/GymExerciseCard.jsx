import React, { useEffect, useRef, useState } from 'react'
import {
  CheckCircle2,
  Check,
  Play,
  Volume2,
  VolumeX,
  Shield,
  Sparkles,
  Zap,
  Flame,
  Layers,
  Dumbbell,
} from 'lucide-react'
import { playBeep, playSuccessFanfare } from '../../utils/soundEffects'

// Muscle icon map
const MUSCLE_ICONS = {
  Chest: Shield,
  Shoulders: Sparkles,
  Biceps: Zap,
  Triceps: Flame,
  Back: Layers,
}

export default function GymExerciseCard({
  exercise,
  exerciseNumber,
  completedSets = 0,
  onUpdateSets,
  onCompleteExercise,
  onWatchVideo,
}) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  // IntersectionObserver for video autoplay
  useEffect(() => {
    const videoElement = videoRef.current
    const cardElement = cardRef.current
    if (!videoElement || !cardElement) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoElement.muted = true
            videoElement.defaultMuted = true
            videoElement
              .play()
              .then(() => setIsPlaying(true))
              .catch((err) => {
                console.debug('Gym video autoplay note:', err)
              })
          } else {
            videoElement.pause()
            setIsPlaying(false)
          }
        })
      },
      {
        threshold: 0.25,
        rootMargin: '0px 0px -30px 0px',
      }
    )

    observer.observe(cardElement)

    return () => {
      observer.unobserve(cardElement)
      if (videoElement) {
        videoElement.pause()
      }
    }
  }, [])

  const isCompleted = completedSets >= 3

  const handleSetClick = (setIndex) => {
    // setIndex is 1, 2, or 3
    let newSets = setIndex
    if (completedSets === setIndex) {
      // Tapping the current highest completed set toggles it back one step
      newSets = setIndex - 1
    }

    onUpdateSets(exercise.id, newSets)

    if (newSets > completedSets) {
      if (newSets === 3) {
        playSuccessFanfare()
        if (onCompleteExercise) {
          onCompleteExercise(exercise.id)
        }
      } else {
        playBeep(720, 0.08, 'sine')
      }
    }
  }

  const handleCardClick = () => {
    if (onWatchVideo) {
      onWatchVideo(exercise)
    }
  }

  const MuscleIcon = MUSCLE_ICONS[exercise.muscleGroup] || Dumbbell
  const formattedNumber = String(exerciseNumber).padStart(2, '0')

  return (
    <div
      ref={cardRef}
      id={`gym-exercise-${exercise.id}`}
      onClick={handleCardClick}
      className={`relative rounded-2xl flex flex-col justify-between overflow-hidden transition-all duration-300 cursor-pointer group ${
        isCompleted
          ? 'card-selected border-axvyn-richRed shadow-[0_0_35px_rgba(176,0,0,0.45)]'
          : 'card-interactive hover:-translate-y-1 border-axvyn-darkRed/30'
      }`}
    >
      {/* Top Media Header */}
      <div className="relative aspect-[16/10] sm:aspect-video w-full bg-black overflow-hidden border-b border-axvyn-darkRed/25 group/media">
        <video
          ref={videoRef}
          src={exercise.videoUrl}
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05] transition-transform duration-500 group-hover:scale-105"
        />

        {/* Soft edge vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/95 via-transparent to-black/40 pointer-events-none" />

        {/* Top Badges: Exercise Number & Large Muscle Icon */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy-950/90 border border-axvyn-darkRed/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
            <span className="text-[10px] font-tactic-bold tracking-widest text-silver-100 uppercase">
              #{formattedNumber}
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy-950/90 border border-axvyn-darkRed/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md">
            <MuscleIcon className="w-3.5 h-3.5 text-axvyn-richRed" />
            <span className="text-[10px] font-tactic-bold tracking-wider text-silver-300 uppercase">
              {exercise.muscleGroup}
            </span>
          </div>
        </div>

        {/* Top Right: Completed Badge */}
        {isCompleted && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-axvyn-deepRed to-axvyn-richRed border border-axvyn-richRed text-silver-100 shadow-[0_0_20px_rgba(176,0,0,0.7)] backdrop-blur-md animate-fadeIn">
            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            <span className="text-[10px] font-tactic-bold tracking-widest uppercase">
              ✓ COMPLETED
            </span>
          </div>
        )}

        {/* Hover Center Overlay: WATCH FULL VIDEO */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/media:opacity-100 transition-opacity duration-300">
          <div className="px-4 py-2 rounded-full bg-burgundy-950/95 border border-axvyn-richRed text-silver-100 flex items-center gap-2 text-xs font-tactic-bold tracking-widest shadow-[0_0_20px_rgba(176,0,0,0.7)]">
            <Play className="w-3.5 h-3.5 fill-current text-axvyn-richRed" />
            <span>▶ WATCH FULL VIDEO</span>
          </div>
        </div>

        {/* Bottom Bar: Target & WATCH FULL VIDEO hint badge */}
        <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-tactic-bold text-silver-300 z-10">
          <span className="tracking-wider uppercase text-silver-400">
            {exercise.targetReps} • {exercise.restInterval}s REST
          </span>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-axvyn-darkRed/60 text-silver-200 text-[10px] font-tactic-bold tracking-wider uppercase backdrop-blur-md group-hover:border-axvyn-richRed group-hover:text-white transition-colors">
            <Play className="w-2.5 h-2.5 fill-current text-axvyn-richRed" />
            <span>WATCH FULL VIDEO</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div>
          {/* Header Row with Muscle Icon + Exercise Name */}
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl card-secondary flex-shrink-0 text-axvyn-richRed border border-axvyn-darkRed/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <MuscleIcon className="w-5 h-5" />
            </div>

            <div className="flex-1">
              <h4 className="text-lg sm:text-xl font-tactic-bold text-gradient-red uppercase tracking-tight leading-snug">
                {exercise.name}
              </h4>
              <p className="text-xs font-tactic-italic text-silver-300 mt-0.5 leading-relaxed">
                {exercise.targetDetail}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 3 Set Buttons: 1 2 3 */}
        <div className="pt-3 border-t border-axvyn-darkRed/20 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-tactic-bold">
            <span className="text-silver-500 text-[11px] tracking-wider uppercase">
              SET PROTOCOL:
            </span>
            <span className="text-[11px] font-tactic-bold tracking-widest text-silver-300 uppercase">
              {completedSets} / 3 SETS FINISHED
            </span>
          </div>

          {/* Buttons 1, 2, 3 Grid */}
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((setNum) => {
              const isSetDone = completedSets >= setNum
              return (
                <button
                  key={setNum}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation() // Don't trigger full video modal when clicking set buttons
                    handleSetClick(setNum)
                  }}
                  className={`relative py-3 px-3 rounded-xl font-tactic-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 cursor-pointer ${
                    isSetDone
                      ? 'bg-gradient-to-br from-axvyn-deepRed via-axvyn-darkRed to-axvyn-richRed text-white border border-axvyn-richRed shadow-[0_0_20px_rgba(176,0,0,0.85)] scale-[1.02]'
                      : 'card-secondary text-silver-300 hover:text-white hover:border-axvyn-darkRed/60'
                  }`}
                  aria-label={`Set ${setNum} of ${exercise.name}`}
                >
                  {isSetDone ? (
                    <>
                      <Check className="w-4 h-4 text-white stroke-[3]" />
                      <span>SET {setNum}</span>
                    </>
                  ) : (
                    <>
                      <span className="w-1.5 h-1.5 rounded-full bg-silver-500" />
                      <span>SET {setNum}</span>
                    </>
                  )}
                </button>
              )
            })}
          </div>

          {/* Quick status feedback beneath sets */}
          <div className="flex items-center justify-between text-[11px] font-tactic-italic text-silver-500 pt-0.5">
            {completedSets === 0 && (
              <span>Tap Set 1 when you finish the first 8-12 reps.</span>
            )}
            {completedSets === 1 && (
              <span className="text-silver-300">
                Set 1 logged. Rest 60s, then perform Set 2.
              </span>
            )}
            {completedSets === 2 && (
              <span className="text-silver-300">
                Set 2 logged. Final set remaining!
              </span>
            )}
            {completedSets >= 3 && (
              <span className="text-axvyn-richRed font-tactic-bold">
                ✓ All 3 sets complete! Move to next exercise.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
