import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#090B12',
        secondary: '#10131D',
        ivory: '#ECEEF6',
        muted: '#9097AD',
        gold: {
          DEFAULT: '#9C8CFF',
          light: '#BFB4FF',
          dark: '#7663F0',
        },
        signal: '#4FD8F2',
      },
      fontFamily: {
        serif: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'Consolas', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        marquee: 'marquee 40s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
        'spin-slow': 'spinSlow 14s linear infinite',
        rise: 'rise 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
        reveal: 'reveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        rise: {
          from: { transform: 'translateY(16px)' },
        },
        reveal: {
          from: { transform: 'scale(0.96)', clipPath: 'inset(100% 0% 0% 0% round 28px)' },
          to: { clipPath: 'inset(0% 0% 0% 0% round 28px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
