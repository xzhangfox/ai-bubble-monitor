/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          // The theme's accent (Nutrition's --primary), set per theme in globals.css.
          DEFAULT: 'rgb(var(--gold-rgb) / <alpha-value>)',
          light: 'var(--gold-light)',
          lighter: 'var(--gold-lighter)',
          glow: 'var(--gold-glow)',
          border: 'var(--gold-border)',
          muted: 'rgba(var(--gold-rgb), 0.1)',
        },
        surface: {
          DEFAULT: 'var(--surface)',
          card: 'var(--surface-card)',
          elevated: 'var(--surface-elevated)',
        },
        bg: 'var(--bg)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
