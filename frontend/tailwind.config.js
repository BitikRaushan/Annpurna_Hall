/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          DEFAULT: "#3B0714",
          light: "#591022",
          dark: "#26040C"
        },
        gold: {
          DEFAULT: "#C99A35",
          light: "#DFB85C",
          dark: "#A67B20"
        },
        cream: "#FFF1CC",
        ivory: "#FFFDF7",
        brown: {
          DEFAULT: "#2D1510",
          muted: "#5C3D35"
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif Devanagari"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
