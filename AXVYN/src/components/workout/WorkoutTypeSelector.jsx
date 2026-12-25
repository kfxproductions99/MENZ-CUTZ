import React from 'react'
import { Home, Dumbbell, CheckCircle2 } from 'lucide-react'

export default function WorkoutTypeSelector({ selectedType, onSelectType }) {
  return (
    <div className="w-full max-w-4xl mx-auto mb-14">
      <div className="text-center mb-6">
        <span className="text-[11px] font-tactic-bold uppercase tracking-[0.28em] text-axvyn-darkRed">
          STEP 01 // SELECT PROTOCOL
        </span>
        <h2 className="text-2xl sm:text-3xl font-tactic-bold text-gradient-red tracking-tight uppercase mt-1">
          CHOOSE YOUR TRAINING ARENA
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {/* Card 1: Home Workout */}
        <button
          type="button"
          onClick={() => onSelectType('home')}
          className={`group relative text-left p-6 sm:p-8 rounded-2xl transition-all duration-300 overflow-hidden ${
            selectedType === 'home'
              ? 'card-selected scale-[1.01]'
              : 'card-interactive hover:scale-[1.005]'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
              selectedType === 'home'
                ? 'bg-burgundy-900/90 border-axvyn-richRed/60 text-silver-100'
                : 'bg-burgundy-950/80 border-axvyn-darkRed/30 text-silver-300 group-hover:text-silver-100'
            }`}>
              <Home className="w-6 h-6" />
            </div>

            {selectedType === 'home' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy-900/80 border border-axvyn-darkRed/50 text-[10px] font-tactic-bold tracking-widest text-silver-100 uppercase shadow-[0_0_12px_rgba(176,0,0,0.3)]">
                <CheckCircle2 className="w-3.5 h-3.5 text-axvyn-richRed" /> ACTIVE
              </span>
            ) : (
              <span className="text-[10px] font-tactic-bold tracking-widest text-silver-500 uppercase">
                READY
              </span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-tactic-bold text-gradient-red uppercase tracking-tight flex items-center gap-2">
            <span>🏠 WORKOUT AT HOME</span>
          </h3>
          <p className="text-xs sm:text-sm font-tactic-italic text-silver-300 mt-2 leading-relaxed">
            Calisthenics, core stability, and upper body endurance. Zero equipment required.
          </p>

          <div className="mt-5 pt-4 border-t border-axvyn-darkRed/20 flex items-center justify-between text-xs font-tactic-bold text-silver-500">
            <span>4 ESSENTIAL MOVEMENTS</span>
            <span className="text-silver-300 font-tactic-bold">200 DAILY TARGET</span>
          </div>
        </button>

        {/* Card 2: Gym Workout */}
        <button
          type="button"
          onClick={() => onSelectType('gym')}
          className={`group relative text-left p-6 sm:p-8 rounded-2xl transition-all duration-300 overflow-hidden ${
            selectedType === 'gym'
              ? 'card-selected scale-[1.01]'
              : 'card-interactive hover:scale-[1.005]'
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.04] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
              selectedType === 'gym'
                ? 'bg-burgundy-900/90 border-axvyn-richRed/60 text-silver-100'
                : 'bg-burgundy-950/80 border-axvyn-darkRed/30 text-silver-300 group-hover:text-silver-100'
            }`}>
              <Dumbbell className="w-6 h-6" />
            </div>

            {selectedType === 'gym' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy-900/80 border border-axvyn-darkRed/50 text-[10px] font-tactic-bold tracking-widest text-silver-100 uppercase shadow-[0_0_12px_rgba(176,0,0,0.3)]">
                <CheckCircle2 className="w-3.5 h-3.5 text-axvyn-richRed" /> ACTIVE
              </span>
            ) : (
              <span className="text-[10px] font-tactic-bold tracking-widest text-silver-500 uppercase">
                EXPANSION
              </span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-tactic-bold text-gradient-red uppercase tracking-tight flex items-center gap-2">
            <span>🏋️ WORKOUT AT GYM</span>
          </h3>
          <p className="text-xs sm:text-sm font-tactic-italic text-silver-300 mt-2 leading-relaxed">
            Barbell, dumbbell, and machine protocols. Progressive overload architecture.
          </p>

          <div className="mt-5 pt-4 border-t border-axvyn-darkRed/20 flex items-center justify-between text-xs font-tactic-bold text-silver-500">
            <span>SYSTEM EXPANSION</span>
            <span className="text-silver-300 font-tactic-bold">PHASE 2 READY</span>
          </div>
        </button>
      </div>
    </div>
  )
}
