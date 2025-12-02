/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#06b6d4',
        'neon-purple': '#8b5cf6',
        'deep-bg': '#0f172a',
        'glass-panel': 'rgba(30, 41, 59, 0.7)',
      },
    },
  },
  plugins: [],
}