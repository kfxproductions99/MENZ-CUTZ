// Web Audio API Synthesized Audio Engine for AXVYN Workout System
let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

// Crisp electronic countdown/warning beep
export function playBeep(freq = 880, duration = 0.18, type = 'sine') {
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime)

    gain.gain.setValueAtTime(0.2, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start()
    osc.stop(ctx.currentTime + duration)
  } catch (err) {
    console.warn('Audio playback not allowed or failed:', err)
  }
}

// Subtle high-tech rep confirmation sound
export function playRepTick() {
  try {
    const ctx = getAudioContext()
    if (!ctx) return

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(1200, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.08)

    gain.gain.setValueAtTime(0.18, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start()
    osc.stop(ctx.currentTime + 0.08)
  } catch (err) {
    console.warn('Rep tick error:', err)
  }
}

// Ascending cyberpunk chime for set completion
export function playSuccessFanfare() {
  try {
    const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        playBeep(freq, 0.22, 'sine')
      }, idx * 110)
    })
  } catch (err) {
    console.warn('Fanfare error:', err)
  }
}

// Dual alert beep for rest timer expiration
export function playRestOverAlert() {
  try {
    playBeep(987.77, 0.15, 'sine')
    setTimeout(() => {
      playBeep(1318.51, 0.35, 'sine')
    }, 180)
  } catch (err) {
    console.warn('Rest alert error:', err)
  }
}
