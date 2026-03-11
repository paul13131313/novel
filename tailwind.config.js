/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#010101',
        secondary: '#F1F1F1',
        accent: '#CEFF00',
      },
      fontFamily: {
        display: ['Inter', 'sans-serif'],
        body: ['"Noto Sans JP"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
