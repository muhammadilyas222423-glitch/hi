/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1A2B3C',
          steel: '#2E4A6B',
          cream: '#F5F2EC',
          amber: '#FE5442',
          charcoal: '#1D1D1B',
          mist: '#DDD9D0',
          trust: '#059EA8',
          'warm-white': '#FDFAF5'
        }
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        outfit: ['"Outfit"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      }
    },
  },
  plugins: [],
}
