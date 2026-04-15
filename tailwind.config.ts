import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-dm-sans)', 'sans-serif'],
        sora: ['var(--font-sora)', 'sans-serif'],
      },
      colors: {
        brand: {
          blue: '#3b5bdb',
          indigo: '#4c6ef5',
          violet: '#7950f2',
          cyan: '#22b8cf',
          green: '#40c057',
          red: '#fa5252',
          yellow: '#fab005',
          orange: '#fd7e14',
          bg: '#f2f4fb',
          surface: '#ffffff',
          border: '#e4e9f4',
          text: '#1a1f36',
          muted: '#8792b2',
          subtle: '#c4cbe8',
        },
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 2px 14px rgba(59,91,219,.09)',
        'card-lg': '0 8px 32px rgba(59,91,219,.14)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(18px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease both',
      },
    },
  },
  plugins: [],
}

export default config
