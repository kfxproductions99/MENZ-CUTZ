import React from 'react'
import { Dumbbell, Flame, Target, ChevronDown } from 'lucide-react'

export default function SectionPreview() {
  return (
    <section className="relative py-24 px-6 sm:px-8 border-t border-white/[0.06] bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-burgundy-950/80 border border-axvyn-darkRed/30 mb-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <span className="w-1.5 h-1.5 rounded-full bg-axvyn-richRed" />
          <span className="text-[10px] sm:text-xs font-tactic-bold uppercase tracking-[0.25em] text-silver-300">
            BUILT FOR CONSISTENCY
          </span>
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-tactic-bold tracking-tight text-silver-100 uppercase max-w-3xl leading-[1.08]">
          EVERY WORKOUT.<br />
          EVERY REP.<br />
          <span className="text-gradient-red">
            EVERY DAY.
          </span>
        </h2>

        {/* Design System Transition Container */}
        <div className="w-full max-w-4xl mt-14 relative group">
          
          {/* Dark Glass Translucent Panel */}
          <div className="card-primary relative rounded-2xl p-8 sm:p-12 overflow-hidden">
            
            {/* Top status bar */}
            <div className="flex items-center justify-between pb-6 border-b border-axvyn-darkRed/20 text-xs text-silver-500">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-axvyn-richRed animate-pulse" />
                <span className="tracking-[0.18em] text-silver-300 uppercase font-tactic-bold">SYSTEM READY</span>
              </div>
              <span className="tracking-widest uppercase text-silver-100 font-tactic-bold">AXVYN v1.0</span>
            </div>

            {/* Grid of prospective capabilities showing design language */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 text-left">
              <div className="card-secondary p-5 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-burgundy-950/80 border border-axvyn-darkRed/30 flex items-center justify-center mb-3">
                  <Dumbbell className="w-4 h-4 text-axvyn-richRed" />
                </div>
                <h3 className="text-xs font-tactic-bold tracking-wider uppercase text-silver-100">Dynamic Exercise Engine</h3>
                <p className="text-xs font-tactic-italic text-silver-300 mt-1">Discover tailored home and gym movements with precise form guidelines.</p>
              </div>

              <div className="card-secondary p-5 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-burgundy-950/80 border border-axvyn-darkRed/30 flex items-center justify-center mb-3">
                  <Flame className="w-4 h-4 text-axvyn-richRed" />
                </div>
                <h3 className="text-xs font-tactic-bold tracking-wider uppercase text-silver-100">Automated Rest Cadence</h3>
                <p className="text-xs font-tactic-italic text-silver-300 mt-1">Intelligent audio-haptic cues keep tempo and heart rate synchronized.</p>
              </div>

              <div className="card-secondary p-5 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-burgundy-950/80 border border-axvyn-darkRed/30 flex items-center justify-center mb-3">
                  <Target className="w-4 h-4 text-axvyn-richRed" />
                </div>
                <h3 className="text-xs font-tactic-bold tracking-wider uppercase text-silver-100">Evolution Analytics</h3>
                <p className="text-xs font-tactic-italic text-silver-300 mt-1">Measure volume density, rep velocity, and personal best milestones.</p>
              </div>
            </div>

            {/* Bottom Status */}
            <div className="mt-8 pt-4 flex items-center justify-center">
              <span className="text-[11px] uppercase tracking-[0.25em] text-silver-500 flex items-center gap-2 font-tactic-bold">
                <span>MODULE 02 SYSTEM EXPANSION BELOW</span>
                <ChevronDown className="w-3.5 h-3.5 animate-bounce text-axvyn-richRed" />
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
