import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f6f8',
          100: '#ebeef2',
          200: '#cfd6df',
          300: '#aab6c4',
          400: '#7c8fa4',
          500: '#5d738e',
          600: '#485a72',
          700: '#3c4b5f',
          800: '#2f3a49',
          900: '#232c38'
        },
        gold: {
          400: '#d4af37',
          500: '#c9a227',
          600: '#b2891f'
        }
      }
    }
  },
  plugins: []
} satisfies Config
