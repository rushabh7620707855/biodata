import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-fast': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-8px)', maxHeight: '0' },
          '100%': { opacity: '1', transform: 'translateY(0)', maxHeight: '500px' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.97)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out both',
        'fade-in-fast': 'fade-in-fast 0.2s ease-out both',
        'slide-down': 'slide-down 0.25s ease-out both',
        'scale-in': 'scale-in 0.3s ease-out both',
        'fade-in-1': 'fade-in 0.35s ease-out 0.05s both',
        'fade-in-2': 'fade-in 0.35s ease-out 0.1s both',
        'fade-in-3': 'fade-in 0.35s ease-out 0.15s both',
        'fade-in-4': 'fade-in 0.35s ease-out 0.2s both',
        'fade-in-5': 'fade-in 0.35s ease-out 0.25s both',
      },
    },
  },
  plugins: [],
}

export default config
