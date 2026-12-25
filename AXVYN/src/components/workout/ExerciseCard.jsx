import React, { useEffect, useRef, useState } from 'react'
import { Play, CheckCircle2, Target, Layers } from 'lucide-react'

export default function ExerciseCard({
  exercise,
  onStart,
  onWatchVideo,
  onUpdateReps,
}) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  // IntersectionObserver to autoplay muted video while visible on screen and pause off screen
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
                console.debug('Preview autoplay note:', err)
              })
          } else {
            videoElement.pause()
            setIsPlaying(false)
          }
        })
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -40px 0px',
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

  const isCompleted = exercise.currentProgress >= exercise.dailyTarget
  const progressPercent = Math.min(
    Math.round((exercise.currentProgress / exercise.dailyTarget) * 100),
    100
  )

  const handleCardClick = () => {
    if (onWatchVideo) {
      onWatchVideo(exercise)
    }
  }

  return (
    <div
      ref={cardRef}
      onClick={handleCardClick}
      className={`group relative rounded-2xl flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-300 ${
        isCompleted
          ? 'card-selected border-axvyn-richRed shadow-[0_0_35px_rgba(176,0,0,0.5)]'
          : 'card-interactive hover:-translate-y-1'
      }`}
    >
      {/* Shiny light sweep effect across the card */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none z-20" />

      {/* Top Media Preview Section */}
      <div className="relative aspect-[16/10] sm:aspect-video w-full bg-black overflow-hidden border-b border-axvyn-darkRed/25 group/media">
        <video
          ref={videoRef}
          src={exercise.videoUrl}
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center filter brightness-[0.92] contrast-[1.05] transition-transform duration-500 group-hover:scale-105"
        />

        {/* Soft edge vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950/90 via-transparent to-black/30 pointer-events-none" />

        {/* Live indicator badge */}
        <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-burgundy-950/90 border border-axvyn-darkRed/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isPlaying
                ? 'bg-axvyn-richRed shadow-[0_0_8px_#b00000] animate-pulse'
                : 'bg-slate-600'
            }`}
          />
          <span className="text-[10px] font-tactic-bold tracking-widest text-silver-300 uppercase">
            {isPlaying ? 'LIVE PREVIEW' : 'IDLE'}
          </span>
        </div>

        {/* Completed status badge */}
        {isCompleted && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy-900/90 backdrop-blur-md border border-axvyn-richRed/50 text-silver-100 shadow-[0_0_15px_rgba(176,0,0,0.5)]">
            <CheckCircle2 className="w-3.5 h-3.5 text-axvyn-richRed" />
            <span className="text-[10px] font-tactic-bold tracking-wider uppercase">
              GOAL MET
            </span>
          </div>
        )}

        {/* WATCH FULL VIDEO Overlay Hint */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/media:opacity-100 transition-opacity duration-300">
          <div className="px-4 py-2 rounded-full bg-burgundy-950/95 border border-axvyn-richRed text-silver-100 flex items-center gap-2 text-xs font-tactic-bold tracking-widest shadow-[0_0_20px_rgba(176,0,0,0.7)]">
            <Play className="w-3.5 h-3.5 fill-current text-axvyn-richRed" />
            <span>▶ WATCH FULL VIDEO</span>
          </div>
        </div>

        {/* Permanent Bottom Hint Pill */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 border border-axvyn-darkRed/60 text-silver-200 text-[10px] font-tactic-bold tracking-wider uppercase backdrop-blur-md group-hover:border-axvyn-richRed group-hover:text-white transition-colors">
            <Play className="w-2.5 h-2.5 fill-current text-axvyn-richRed" />
            <span>WATCH FULL VIDEO</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
        <div>
          {/* Exact Exercise Title: Sans Tactic Bold + black-to-dark-red gradient */}
          <h3 className="text-xl sm:text-2xl font-tactic-bold text-gradient-red tracking-tight uppercase group-hover:text-gradient-red transition-colors">
            {exercise.name}
          </h3>

          <p className="text-xs sm:text-sm font-tactic-italic text-silver-300 mt-1">
            Target Focus:{' '}
            <span className="text-silver-100 font-tactic-bold">
              {exercise.targetMuscle}
            </span>
          </p>

          {/* Repetition & Set Information */}
          <div className="mt-4 pt-4 border-t border-axvyn-darkRed/20 grid grid-cols-2 gap-3 text-xs font-tactic-bold">
            <div className="flex items-center gap-2 text-silver-300">
              <Layers className="w-3.5 h-3.5 text-axvyn-darkRed" />
              <span>{exercise.recommendedSets}</span>
            </div>
            <div className="flex items-center gap-2 text-silver-300 justify-end">
              <Target className="w-3.5 h-3.5 text-axvyn-richRed" />
              <span>Target: {exercise.dailyTargetLabel}</span>
            </div>
          </div>
        </div>

        {/* Progress & CTA Area */}
        <div className="space-y-4 pt-2">
          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between text-xs font-tactic-bold mb-1.5">
              <span className="text-silver-500 uppercase tracking-wider text-[11px]">
                TODAY'S PROGRESS
              </span>
              <span className="text-silver-100 font-bold">
                {exercise.currentProgress} / {exercise.dailyTargetLabel}
              </span>
            </div>
            <div className="w-full h-1.5 bg-burgundy-950 rounded-full overflow-hidden border border-axvyn-darkRed/25 shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]">
              <div
                className="h-full bg-gradient-to-r from-[#3A0505] via-[#8B0000] to-[#B00000] transition-all duration-500 shadow-[0_0_8px_rgba(176,0,0,0.5)]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Fast Rep Logging Controls (-5, RESET, +5, +10) */}
          {!exercise.isPlank && onUpdateReps && (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[10px] font-tactic-bold text-silver-400 uppercase tracking-wider">
                <span>QUICK LOG:</span>
                <span>
                  {exercise.currentProgress >= exercise.dailyTarget
                    ? '✓ 50 / 50 COMPLETED'
                    : `${Math.max(0, exercise.dailyTarget - exercise.currentProgress)} REPS REMAINING`}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateReps(exercise.id, -5)
                  }}
                  disabled={exercise.currentProgress <= 0}
                  className="card-secondary hover:border-axvyn-darkRed/60 py-2 rounded-lg text-xs font-tactic-bold uppercase text-silver-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all"
                  title="Subtract 5 reps"
                >
                  -5
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateReps(exercise.id, -exercise.currentProgress)
                  }}
                  disabled={exercise.currentProgress <= 0}
                  className="card-secondary hover:border-axvyn-darkRed/60 py-2 rounded-lg text-[10px] font-tactic-bold uppercase text-silver-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all"
                  title="Reset reps to 0"
                >
                  RESET
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateReps(exercise.id, 5)
                  }}
                  className="btn-burgundy-red py-2 rounded-lg text-xs font-tactic-bold uppercase text-white shadow-[0_0_10px_rgba(176,0,0,0.4)] cursor-pointer transition-all active:scale-95"
                  title="Add 5 reps"
                >
                  +5
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateReps(exercise.id, 10)
                  }}
                  className="btn-burgundy-red py-2 rounded-lg text-xs font-tactic-bold uppercase text-white shadow-[0_0_12px_rgba(176,0,0,0.6)] cursor-pointer transition-all active:scale-95"
                  title="Add 10 reps"
                >
                  +10
                </button>
              </div>
            </div>
          )}

          {/* START WORKOUT BUTTON */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onStart(exercise)
            }}
            className="btn-burgundy-red w-full relative group/btn py-3.5 px-6 rounded-xl font-tactic-bold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 overflow-hidden cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current text-silver-100" />
            <span className="text-silver-100 group-hover/btn:text-white">
              START {exercise.isPlank ? 'PLANK' : 'WORKOUT'}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
