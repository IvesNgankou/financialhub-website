import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#3D6485',
          hover: '#335776',
          dark: '#2B5170',
        },
        secondary: {
          blue: '#2A4E6D',
          deep: '#274C6A',
          navy: '#234562',
        },
        background: {
          DEFAULT: '#FFFFFF',
          secondary: '#F8FAFC',
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#162233',
        },
        text: {
          primary: '#111827',
          secondary: '#6B7280',
        },
        border: {
          DEFAULT: '#D6DEE7',
        },
        success: '#16C784',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      borderRadius: {
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(61, 100, 133, 0.08)',
        'medium': '0 8px 30px rgba(61, 100, 133, 0.12)',
        'hard': '0 20px 50px rgba(61, 100, 133, 0.15)',
      },
    },
  },
  plugins: [],
}

export default config