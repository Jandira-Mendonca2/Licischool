/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors:{
        primary: "#92db0b",
        secondary: "#8dcf2d",
        brandYellow: "#fdc62e",
        brandWhite: "#eeeeee",
        brandBlack: "#000000",
        brandGreen: "#2dcc6f",

      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '3rem',
        }
      }
    },
  },
  plugins: [],
}
