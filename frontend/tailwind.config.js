/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        vibe: {
          cozy: '#E8927C',
          energetic: '#F4D03F',
          productive: '#85C1E9',
          nature: '#58D68D',
          creative: '#BB8FCE',
          romantic: '#F5B7B1',
          fun: '#F8C471',
          community: '#AED6F1',
          night: '#85929E',
          smart: '#76D7C4',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
