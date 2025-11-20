/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'gaming-black': '#0C0C0C',
        'gaming-green': '#00FF66',
        'gaming-green-secondary': '#1CE783',
        'gaming-gray': '#2E2E2E',
      },
      fontFamily: {
        'gaming': ['"Press Start 2P"', 'monospace'],
        'rubik': ['Rubik', 'sans-serif'],
      },
      animation: {
        'pulse-green': 'pulse-green 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 3s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        'pulse-green': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0, 255, 102, 0.7)' },
          '50%': { boxShadow: '0 0 0 10px rgba(0, 255, 102, 0)' },
        },
        'glow': {
          '0%': { boxShadow: '0 0 5px #00FF66, 0 0 10px #00FF66, 0 0 15px #00FF66' },
          '100%': { boxShadow: '0 0 10px #00FF66, 0 0 20px #00FF66, 0 0 30px #00FF66' },
        }
      }
    },
  },
  plugins: [],
};