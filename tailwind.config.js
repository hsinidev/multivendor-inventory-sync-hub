/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#04060c',
        'surface-warehouse': '#0a0f1c',
        'surface-card': '#111a2f',
        'accent-cobalt': '#2563eb',
        'accent-cyan': '#06b6d4',
        'accent-emerald': '#10b981',
        'accent-rose': '#ef4444',
        'border-cobalt': '#1c2b4d',
      },
    },
  },
  plugins: [],
}
