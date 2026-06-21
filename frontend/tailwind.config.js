/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#004C97",
        navy: "#00264D",
        orange: "#F58220",
        accent: "#00AEEF",
        bgLight: "#F5F7FA",
        darkText: "#1E293B",
        mutedText: "#475569",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
