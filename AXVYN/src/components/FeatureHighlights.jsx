import React from 'react'
import { Timer, TrendingUp, Flame } from 'lucide-react'

export default function FeatureHighlights() {
  const features = [
    {
      icon: Timer,
      title: 'SMART TIMERS',
      desc: 'Track every set & rest',
      color: 'text-axvyn-richRed',
      glow: 'group-hover:shadow-[0_0_15px_rgba(176,0,0,0.5)]',
    },
    {
      icon: TrendingUp,
      title: 'WORKOUT TRACKING',
      desc: 'See your real progress',
      color: 'text-axvyn-darkRed',
      glow: 'group-hover:shadow-[0_0_15px_rgba(139,0,0,0.5)]',
    },
    {
      icon: Flame,
      title: 'DAILY STREAKS',
      desc: 'Build unstoppable momentum',
      color: 'text-orange-500',
      glow: 'group-hover:shadow-[0_0_15px_rgba(255,100,0,0.6)]',
    },
  ]

  return (
    <div className="pt-8 border-t border-axvyn-darkRed/20 mt-8 max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 sm:divide-x sm:divide-axvyn-darkRed/20">
        {features.map((item, index) => {
          const Icon = item.icon
          return (
            <div 
              key={item.title} 
              className={`group flex items-start gap-3.5 transition-transform duration-200 hover:-translate-y-0.5 ${
                index > 0 ? 'sm:pl-6' : ''
              }`}
            >
              <div className={`p-2 rounded-lg bg-burgundy-950/90 border border-axvyn-darkRed/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 ${item.glow}`}>
                <Icon className={`w-4 h-4 ${item.color} transition-transform duration-300 group-hover:scale-110`} strokeWidth={2.4} />
              </div>

              <div className="flex flex-col">
                <span className="text-[11px] font-tactic-bold tracking-[0.16em] uppercase text-silver-100 group-hover:text-axvyn-richRed transition-colors duration-200">
                  {item.title}
                </span>
                <span className="text-xs font-tactic-italic text-silver-300 tracking-wide mt-0.5">
                  {item.desc}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
