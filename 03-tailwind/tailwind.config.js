/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      borderRadius: { 'xl2': '14px' },
      boxShadow: {
        card: '0 2px 10px rgba(2,6,23,.08)',
        cardHover: '0 6px 24px rgba(2,6,23,.12)',
        cardDark: '0 4px 16px rgba(0,0,0,.5)',
      },
      screens: {
        // EXACT breakpoints required by the task
        'xs': '481px',
        'sm2': '769px',
        'md2': '1025px',
      },
      colors: {
        bg: 'var(--bg)',
        fg: 'var(--fg)',
        border: 'var(--border)',
        card: 'var(--card)',
        primary: 'var(--primary)',
        primaryContrast: 'var(--primary-contrast)'
      }
    },
  },
  plugins: [],
}
