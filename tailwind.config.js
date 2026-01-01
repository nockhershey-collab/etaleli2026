/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        livoo: {
          green: '#10B981',
          yellow: '#FCD34D',
          dark: '#065F46',
        }
      }
    },
  },
  plugins: [],
}
