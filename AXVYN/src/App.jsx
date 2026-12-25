import React from 'react'
import SpaceBackground from './components/SpaceBackground'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WorkoutSection from './components/workout/WorkoutSection'
import SectionPreview from './components/SectionPreview'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  return (
    <ErrorBoundary>
      <div className="relative min-h-screen bg-black text-slate-100 selection:bg-axvyn-darkRed/40 selection:text-white">
        {/* Clean Solid Pure Black Environment */}
        <SpaceBackground />

      {/* Top Fixed / Frosted Glass Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-col">
        {/* Cinematic Hero Section (Preserved 100%) */}
        <Hero />

        {/* Complete Workout System */}
        <WorkoutSection />

        {/* Next Section Transition Anchor */}
        <SectionPreview />
      </main>

      {/* Premium KFX Productions Signature Branding Footer */}
      <Footer />
      </div>
    </ErrorBoundary>
  )
}
