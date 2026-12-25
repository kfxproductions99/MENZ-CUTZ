import React, { useState, useRef, useEffect } from 'react'
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  ArrowLeft,
  CheckCircle2,
  Layers,
  Target,
  Sparkles,
  Shield,
  Zap,
  Flame,
  Dumbbell,
} from 'lucide-react'

const MUSCLE_ICONS = {
  Chest: Shield,
  Shoulders: Sparkles,
  Biceps: Zap,
  Triceps: Flame,
  Back: Layers,
}

export default function FullVideoModal({ exercise, isOpen, onClose }) {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showControls, setShowControls] = useState(true)

  // Handle escape key and body scroll lock
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault()
        togglePlay()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  // Reset & autoplay when modal opens or exercise changes
  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay policy fallback: mute and play
          if (videoRef.current) {
            videoRef.current.muted = true
            setIsMuted(true)
            videoRef.current.play().then(() => setIsPlaying(true))
          }
        })
    }
  }, [isOpen, exercise])

  if (!isOpen || !exercise) return null

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !videoRef.current.muted
    setIsMuted(videoRef.current.muted)
  }

  const toggleFullscreen = () => {
    if (!containerRef.current) return
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.warn('Fullscreen error:', err)
      })
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration)
    }
  }

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percent = Math.max(0, Math.min(1, clickX / rect.width))
    if (videoRef.current && duration > 0) {
      videoRef.current.currentTime = percent * duration
      setCurrentTime(percent * duration)
    }
  }

  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00'
    const minutes = Math.floor(secs / 60)
    const seconds = Math.floor(secs % 60)
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0
  const MuscleIcon = MUSCLE_ICONS[exercise.muscleGroup] || Dumbbell

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/95 backdrop-blur-2xl animate-fadeIn">
      {/* Click backdrop to close */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-burgundy-950/20 via-black/80 to-black pointer-events-auto"
        onClick={onClose}
      />

      {/* Main Modal Container */}
      <div
        ref={containerRef}
        className="relative z-10 w-full max-w-5xl rounded-2xl overflow-hidden card-selected border-axvyn-darkRed/50 bg-[#080202] shadow-[0_0_50px_rgba(176,0,0,0.35)] flex flex-col max-h-[92vh]"
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-axvyn-darkRed/30 bg-black/80 backdrop-blur-md">
          {/* Back Button */}
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl card-secondary hover:border-axvyn-richRed text-silver-300 hover:text-white transition-all duration-200 text-xs font-tactic-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4 text-axvyn-richRed" />
            <span className="hidden sm:inline">BACK TO WORKOUT</span>
          </button>

          {/* Exercise Title Badge */}
          <div className="flex items-center gap-2.5 max-w-[60%] sm:max-w-md truncate">
            <div className="p-1.5 rounded-lg bg-burgundy-950 border border-axvyn-darkRed/40 text-axvyn-richRed flex-shrink-0">
              <MuscleIcon className="w-4 h-4" />
            </div>
            <div className="truncate">
              <h3 className="text-sm sm:text-base font-tactic-bold text-gradient-red uppercase tracking-tight truncate">
                {exercise.name}
              </h3>
              <p className="text-[10px] font-tactic-italic text-silver-400 truncate">
                {exercise.targetDetail || exercise.targetMuscle || 'Full Demonstration'}
              </p>
            </div>
          </div>

          {/* Close Icon Button */}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl card-secondary hover:border-axvyn-richRed text-silver-400 hover:text-white transition-all duration-200"
            aria-label="Close video demonstration"
          >
            <X className="w-5 h-5 text-axvyn-richRed" />
          </button>
        </div>

        {/* Video Player Display Area */}
        <div
          className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[260px] sm:min-h-[380px] md:min-h-[440px] group/video"
          onMouseEnter={() => setShowControls(true)}
          onClick={(e) => {
            // Clicking the video area itself toggles play/pause
            if (e.target.tagName === 'VIDEO') {
              togglePlay()
            }
          }}
        >
          <video
            ref={videoRef}
            src={exercise.videoUrl}
            loop
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            className="w-full h-full max-h-[65vh] object-contain cursor-pointer"
          />

          {/* Center Play/Pause Watermark Button (Appears when paused or hovered) */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer transition-opacity duration-300"
            >
              <button
                type="button"
                className="w-20 h-20 rounded-full bg-gradient-to-br from-axvyn-deepRed to-axvyn-richRed border-2 border-white/80 shadow-[0_0_35px_rgba(176,0,0,0.9)] flex items-center justify-center text-white transform hover:scale-110 active:scale-95 transition-all duration-200"
                aria-label="Play video"
              >
                <Play className="w-8 h-8 fill-current ml-1" />
              </button>
            </div>
          )}

          {/* Floating Live Badge */}
          <div className="absolute top-4 left-4 pointer-events-none flex items-center gap-2 px-3 py-1 rounded-full bg-black/80 border border-axvyn-darkRed/50 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-axvyn-richRed animate-pulse shadow-[0_0_8px_#b00000]" />
            <span className="text-[10px] font-tactic-bold uppercase tracking-widest text-silver-200">
              FULL DEMONSTRATION
            </span>
          </div>

          {/* Bottom Video Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col gap-2">
            {/* Scrubber Progress Bar */}
            <div
              onClick={handleSeek}
              className="w-full h-2 rounded-full bg-white/10 hover:h-2.5 cursor-pointer transition-all duration-150 relative overflow-hidden"
              title="Click to seek"
            >
              <div
                className="h-full bg-gradient-to-r from-axvyn-deepRed via-axvyn-darkRed to-axvyn-richRed shadow-[0_0_10px_rgba(176,0,0,0.9)]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Control Buttons Row */}
            <div className="flex items-center justify-between text-silver-300 text-xs font-tactic-bold">
              {/* Left Controls: Play/Pause, Replay, Time Display */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="p-2 rounded-lg card-secondary hover:border-axvyn-richRed text-silver-100 hover:text-white transition-all"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current text-axvyn-richRed" />
                  ) : (
                    <Play className="w-4 h-4 fill-current text-axvyn-richRed" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (videoRef.current) {
                      videoRef.current.currentTime = 0
                      videoRef.current.play()
                      setIsPlaying(true)
                    }
                  }}
                  className="p-2 rounded-lg card-secondary hover:border-axvyn-darkRed text-silver-300 hover:text-white transition-all hidden sm:flex"
                  title="Replay from start"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <div className="text-[11px] font-mono tracking-wider text-silver-400">
                  <span className="text-silver-100 font-tactic-bold">
                    {formatTime(currentTime)}
                  </span>{' '}
                  / {formatTime(duration)}
                </div>
              </div>

              {/* Right Controls: Mute, Fullscreen */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2 rounded-lg card-secondary hover:border-axvyn-richRed text-silver-300 hover:text-white transition-all"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-silver-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-axvyn-richRed" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="p-2 rounded-lg card-secondary hover:border-axvyn-richRed text-silver-300 hover:text-white transition-all"
                  aria-label="Toggle Fullscreen"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Technical & Cue Details Card */}
        <div className="p-4 sm:p-5 bg-[#050101] border-t border-axvyn-darkRed/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-tactic-bold uppercase tracking-widest text-axvyn-richRed">
              FORM & TECHNIQUE PROTOCOL
            </span>
            <p className="text-xs font-tactic-italic text-silver-300">
              Execute each repetition through full active range of motion with strict cadence and controlled eccentric contraction.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="btn-burgundy-red w-full sm:w-auto py-2.5 px-5 rounded-xl font-tactic-bold text-xs uppercase tracking-widest text-silver-100 flex items-center justify-center gap-2"
            >
              <span>RESUME WORKOUT</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
