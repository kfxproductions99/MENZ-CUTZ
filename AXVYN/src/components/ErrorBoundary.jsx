import React from 'react'
import { RotateCcw, AlertTriangle } from 'lucide-react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('[AXVYN System Error caught by ErrorBoundary]:', error, errorInfo)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="card-primary max-w-md w-full p-8 rounded-2xl border border-axvyn-richRed/60 shadow-[0_0_40px_rgba(176,0,0,0.4)]">
            <div className="w-12 h-12 rounded-full bg-burgundy-950 border border-axvyn-richRed/60 flex items-center justify-center mx-auto mb-4 text-axvyn-richRed">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <h2 className="text-xl font-tactic-bold text-white uppercase tracking-tight mb-2">
              AXVYN SESSION RECOVERY
            </h2>
            <p className="text-xs font-tactic-italic text-silver-300 mb-6">
              A temporary interface issue occurred. Tap below to reload the app with your saved workouts and streaks preserved.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="btn-burgundy-red w-full py-3.5 px-6 rounded-xl font-tactic-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 text-white cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>RELOAD AXVYN</span>
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
