/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          900: '#06231b',
          800: '#0A382C',
          700: '#125443',
          600: '#1C7B65',
          500: '#2C9E84',
          100: '#E6F0EC',
        },
        gold: {
          700: '#A88330',
          600: '#C5A059',
          500: '#D4AF37',
          400: '#E6C86C',
          100: '#F4EBD0',
        }
      }
    },
  },
  plugins: [],
  darkMode: ['class', '[data-theme="dark"]'],
}
