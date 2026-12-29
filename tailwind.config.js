/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', '"Sora Fallback"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: { 950: '#07080c', 900: '#0d0f16', 800: '#141722', 700: '#1b1f2b' },
        mint: { 300: '#6ee7b7', 400: '#34d399', 500: '#10b981' },
        iris: { 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6' },
      },
    },
  },
  plugins: [],
}
