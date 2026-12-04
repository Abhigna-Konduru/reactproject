/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
  blush: {
    50: '#FFF1F4',
    100: '#F8DDE5',
    200: '#F0C2D0',
    300: '#E49BB3',
    400: '#D47796',
    500: '#C45B7C',
    600: '#A94365',
    700: '#8B304F',
    800: '#68263E',
    900: '#4A2433',
  },
},
    },
  },
  plugins: [],
}
