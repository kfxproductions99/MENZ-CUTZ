import React from 'react'
import { ArrowRight, Compass } from 'lucide-react'
import HeroVisual from './HeroVisual'
import FeatureHighlights from './FeatureHighlights'

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] lg:min-h-screen pt-28 pb-16 lg:py-0 flex items-center justify-center overflow-hidden bg-black"
    >
      {/* 3D AXVYN Rotating Logo as Background Element Behind Content */}
      <div className="absolute inset-0 flex items-center justify-center lg:justify-end pointer-events-none z-0 overflow-hidden pr-0 lg:pr-8">
        <HeroVisual />
      </div>

      {/* Main Content Layer (Cleanly positioned in front) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full relative z-10">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col justify-center space-y-6 sm:space-y-8">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-burgundy-950/80 border border-axvyn-darkRed/30 w-fit shadow-[0_0_15px_rgba(139,0,0,0.2)]">
            <span className="w-2 h-2 rounded-full bg-axvyn-richRed shadow-[0_0_8px_#b00000] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-tactic-bold tracking-[0.24em] uppercase text-silver-300">
              THE FUTURE OF PERSONAL TRAINING
            </span>
          </div>

          {/* Giant Bold Headline: Sans Tactic Bold + black-to-dark-red gradient */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-tactic-bold tracking-tight leading-[0.92] select-none text-gradient-red drop-shadow-[0_4px_30px_rgba(139,0,0,0.45)]">
            TRAIN.<br />
            TRACK.<br />
            <span className="text-gradient-red drop-shadow-[0_0_35px_rgba(176,0,0,0.6)]">
              EVOLVE.
            </span>
          </h1>

          {/* Supporting Text: Sans Tactic Italic */}
          <p className="max-w-xl text-base sm:text-lg font-tactic-italic text-silver-300 leading-relaxed tracking-wide">
            Build your workout. Set your pace. Track every rep. AXVYN keeps your training focused, consistent, and on time.
          </p>

          {/* Hero CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            {/* Primary Button */}
            <a
              href="#workouts"
              className="btn-burgundy-red group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-sm font-tactic-bold tracking-[0.14em] uppercase overflow-hidden"
            >
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
              <span className="relative z-10 text-silver-100 group-hover:text-white">START WORKOUT</span>
              <ArrowRight className="w-4 h-4 text-axvyn-mutedRed group-hover:text-white group-hover:translate-x-1 transition-transform duration-200 relative z-10" />
            </a>

            {/* Secondary Button */}
            <a
              href="#workouts"
              className="btn-secondary-dark group relative inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm font-tactic-bold tracking-[0.14em] uppercase"
            >
              <Compass className="w-4 h-4 text-axvyn-darkRed group-hover:text-axvyn-richRed transition-colors duration-200" />
              <span className="text-silver-300 group-hover:text-silver-100">EXPLORE EXERCISES</span>
            </a>
          </div>

          {/* Small Feature Indicators */}
          <FeatureHighlights />
        </div>
      </div>
    </section>
  )
}
