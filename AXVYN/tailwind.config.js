/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          950: '#000000',
          900: '#060606',
          850: '#0b0b0b',
          800: '#121212',
          700: '#181818',
        },
        axvyn: {
          richRed: '#b00000',
          darkRed: '#8b0000',
          deepRed: '#5a0000',
          blackRed: '#200000',
          mutedRed: '#b84d4d',
          subtleRed: '#822e2e',
        },
        burgundy: {
          950: '#0a0202',
          900: '#140303',
          850: '#1c0404',
          800: '#280505',
          700: '#380707',
          600: '#4e0b0b',
        },
        silver: {
          100: '#E5E5E5', // Primary text
          300: '#A8A0A0', // Secondary text
          500: '#756B6B', // Muted text
          700: '#423b3b',
        }
      },
      fontFamily: {
        sans: ['"Sans Tactic"', '"Tactic Sans"', 'system-ui', 'sans-serif'],
        display: ['"Sans Tactic"', '"Tactic Sans"', 'sans-serif'],
      },
      boxShadow: {
        'glow-red': '0 0 35px -5px rgba(139, 0, 0, 0.45)',
        'glow-button': '0 0 25px -3px rgba(139, 0, 0, 0.55)',
        'glow-card': '0 15px 45px -5px rgba(0, 0, 0, 0.9), 0 0 30px -5px rgba(139, 0, 0, 0.25)',
        'glow-card-hover': '0 20px 50px -5px rgba(0, 0, 0, 0.95), 0 0 35px 0 rgba(176, 0, 0, 0.35)',
        'inner-highlight': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.08), inset 0 0 20px 0 rgba(139, 0, 0, 0.12)',
        'btn-depth': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.2), inset 0 -1px 0 0 rgba(0, 0, 0, 0.5), 0 6px 20px rgba(139, 0, 0, 0.35)',
      },
      animation: {
        'float-slow': 'float 10s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      }
    },
  },
  plugins: [],
}
