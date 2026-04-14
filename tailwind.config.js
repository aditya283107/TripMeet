/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",

  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#0B1D26",
        accent: "#00A8A8",
        background: "#F8FAFC",

        darkBg: "#0F172A",
        darkCard: "#1E293B",
      },

      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },

      boxShadow: {
        soft: "0 4px 14px rgba(0,0,0,0.08)",
      },

      borderRadius: {
        xl2: "1rem",
      },

      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
    },
  },

  plugins: [],
};