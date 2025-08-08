/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg_primary: "#0f0f23",
        bg_secondary: "#1a1a2e",
        primary_1: "#6366f1",
        primary_2: "#8b5cf6",
        text_color: "#f8fafc",
        accent: "#06b6d4",
        success: "#10b981",
        warning: "#f59e0b",
        error: "#ef4444",
      },

      spacing: {
        default: "1rem",
      },

      container: {
        center: true,
        padding: "1rem",
        screens: {
          xl: "1000px",
        },
      },
    },
  },
  plugins: [],
};
