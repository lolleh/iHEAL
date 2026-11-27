import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f6f4fe',
          100: '#ece7fd',
          200: '#d9d0fb',
          300: '#bfaef7',
          400: '#9d7ff0',
          500: '#7c52e6',
          600: '#6635d4',
          700: '#5628b6',
          800: '#472393',
          900: '#3c1f8e',
          950: '#28125f',
        },
        ink: {
          900: '#211a44',
          800: '#2c2452',
          700: '#403866',
          600: '#5d557d',
          500: '#7a7297',
        },
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-lora)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(60, 31, 142, 0.18)',
        card: '0 2px 12px rgba(60, 31, 142, 0.06)',
        float: '0 18px 50px -18px rgba(32, 16, 80, 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(0.72)', opacity: '0.65' },
          '50%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.4s ease both',
        'fade-in': 'fade-in 0.25s ease both',
        breathe: 'breathe 8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
