/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        whiteish: '#F2F2F2',
        grayish: '#D4D4D4',
        solidgray: '#B3B3B3',
        prettydark: '#2B2B2B'
      }
    },
  },
  plugins: [],
}

