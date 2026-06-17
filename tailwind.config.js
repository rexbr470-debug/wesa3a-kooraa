/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Cairo", "Noto Sans Arabic", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Courier New", "monospace"],
      },
      colors: {
        bg: "#08111f",
        panel: "#0e1c30",
        panel2: "#122436",
        line: "#1c3349",
        brand: "#1fae64",
        brandDark: "#0f7a45",
        gold: "#d9a83b",
        live: "#e64545",
        textHi: "#f1f5f4",
        textLo: "#8aa0ad",
      },
      keyframes: {
        pulseLive: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(0.85)" },
        },
      },
      animation: {
        pulseLive: "pulseLive 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
