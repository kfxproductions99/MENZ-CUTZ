import React, { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import LiveClock from './LiveClock'
import InstallButton from './pwa/InstallButton'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeTab, setActiveTab] = useState('HOME')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = ['HOME', 'WORKOUTS', 'EXERCISES', 'PROGRESS', 'ABOUT']

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-black/90 py-3 border-b border-axvyn-darkRed/20 shadow-[0_10px_30px_rgba(0,0,0,0.95)] backdrop-blur-xl' 
          : 'bg-transparent py-5 border-b border-axvyn-darkRed/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Brand: Original Chrome Logo + Wordmark */}
        <a 
          href="#home" 
          className="flex items-center gap-3 group focus:outline-none"
          onClick={() => setActiveTab('HOME')}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg p-1 transition-transform duration-300 group-hover:scale-105">
            <div className="absolute inset-0 rounded-lg bg-axvyn-darkRed/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <img 
              src="/my logo axvyn.png" 
              alt="AXVYN Logo" 
              className="w-full h-full object-contain relative z-10 drop-shadow-[0_2px_10px_rgba(139,0,0,0.4)]"
            />
          </div>
          
          <div className="flex flex-col">
            <span className="font-tactic-bold tracking-[0.25em] text-2xl text-gradient-red uppercase">
              AXVYN
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item
            return (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault()
                  setActiveTab(item)
                }}
                className={`relative px-4 py-2 text-xs font-tactic-bold tracking-[0.18em] uppercase transition-all duration-200 group ${
                  isActive 
                    ? 'text-silver-100' 
                    : 'text-silver-300 hover:text-silver-100'
                }`}
              >
                <span className="relative z-10">{item}</span>
                {isActive && (
                  <>
                    {/* Active state dark red bar & subtle glow */}
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-axvyn-deepRed via-axvyn-darkRed to-axvyn-richRed rounded-full shadow-[0_0_12px_rgba(176,0,0,0.8)]" />
                    <span className="absolute inset-0 bg-axvyn-darkRed/[0.08] rounded-md -z-0" />
                  </>
                )}
                {!isActive && (
                  <span className="absolute bottom-0 left-4 right-4 h-[1px] bg-transparent group-hover:bg-axvyn-darkRed/40 transition-all duration-200" />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right Controls: Install AXVYN + Live Clock + Start Training */}
        <div className="flex items-center gap-2 sm:gap-3">
          <InstallButton className="hidden sm:inline-flex" />

          <LiveClock className="hidden sm:inline-flex" />

          <div className="hidden md:flex items-center gap-4">
            <a
              href="#workouts"
              className="btn-burgundy-red group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-tactic-bold tracking-[0.14em] uppercase overflow-hidden"
            >
              <span className="relative z-10 text-silver-100 group-hover:text-white">START TRAINING</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-silver-300 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 relative z-10" />
            </a>
          </div>

          <InstallButton className="sm:hidden" />
          <LiveClock className="sm:hidden" />

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden relative z-50 p-2 text-silver-300 hover:text-white rounded-lg card-secondary focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-axvyn-richRed" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] bg-black/95 backdrop-blur-2xl border-b border-axvyn-darkRed/30 px-6 py-8 flex flex-col justify-between z-40 animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = activeTab === item
              return (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => {
                    setActiveTab(item)
                    setMobileMenuOpen(false)
                  }}
                  className={`px-4 py-3 rounded-lg text-sm font-tactic-bold tracking-[0.2em] uppercase flex items-center justify-between ${
                    isActive
                      ? 'card-selected text-silver-100'
                      : 'text-silver-300 hover:bg-white/[0.03] hover:text-white'
                  }`}
                >
                  <span>{item}</span>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-axvyn-richRed shadow-[0_0_8px_#b00000]" />}
                </a>
              )
            })}
          </div>

          <div className="pt-6 border-t border-axvyn-darkRed/20">
            <a
              href="#workouts"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-burgundy-red w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-xs font-tactic-bold tracking-[0.16em] uppercase"
            >
              <span className="text-silver-100">START TRAINING</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
