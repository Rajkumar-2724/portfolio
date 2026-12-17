/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette (do not add other accent colours)
        ink: { DEFAULT: "#030407", 900: "#05070c", 800: "#080b12", 700: "#0d111b" },
        cobalt: "#1558C9",
        lime: "#D4FF24",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Figtree"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        spinSlow: { to: { transform: "rotate(360deg)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        drift: { "0%,100%": { transform: "translate3d(0,0,0)" }, "50%": { transform: "translate3d(40px,-30px,0)" } },
      },
      animation: {
        "spin-slow": "spinSlow 14s linear infinite",
        float: "float 7s ease-in-out infinite",
        drift: "drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
