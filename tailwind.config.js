/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          50: 'rgba(var(--color-canvas-50), <alpha-value>)',
          100: 'rgba(var(--color-canvas-100), <alpha-value>)',
          200: 'rgba(var(--color-canvas-200), <alpha-value>)',
          300: 'rgba(var(--color-canvas-300), <alpha-value>)',
        },
        ink: {
          900: 'rgba(var(--color-ink-900), <alpha-value>)',
          800: 'rgba(var(--color-ink-800), <alpha-value>)',
          700: 'rgba(var(--color-ink-700), <alpha-value>)',
          400: 'rgba(var(--color-ink-400), <alpha-value>)',
        },
        accent: {
          light: 'rgba(var(--color-accent-light), <alpha-value>)',
          DEFAULT: 'rgba(var(--color-accent-main), <alpha-value>)',
          dark: 'rgba(var(--color-accent-dark), <alpha-value>)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
