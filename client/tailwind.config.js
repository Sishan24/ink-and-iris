/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)", surf: "var(--surf)", ink: "var(--text)", mut: "var(--mut)",
        gold: "var(--gold)", coral: "var(--coral)", teal: "var(--teal)", plum: "var(--plum)", line: "var(--line)"
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        read: ["Newsreader", "Georgia", "serif"],
        ui: ["Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
