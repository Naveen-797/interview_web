/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        letrify: {
          primary: {
            50: "#eef2ff",
            100: "#e0e7ff",
            200: "#c7d2fe",
            300: "#a5b4fc",
            400: "#818cf8",
            500: "#6366f1",
            600: "#4f46e5",
            700: "#4338ca",
            800: "#3730a3",
            900: "#312e81",
          },

          secondary: {
            50: "#faf5ff",
            100: "#f0e7ff",
            200: "#e0c6ff",
            300: "#d19eff",
            400: "#c084fc",
            500: "#a855f7",
            600: "#9333ea",
            700: "#7e22ce",
            800: "#6b21a8",
            900: "#581c87",
          },

          accent: "#ec4899",
          success: "#10b981",
          glow: "#ec4899",
        },
      },

      boxShadow: {
        glow:
          "0 0 0 1px rgba(236,72,153,0.5), 0 8px 30px rgba(236,72,153,0.25)",

        "glow-primary":
          "0 0 0 1px rgba(99,102,241,0.5), 0 8px 30px rgba(99,102,241,0.25)",

        "glow-success":
          "0 0 0 1px rgba(16,185,129,0.5), 0 8px 30px rgba(16,185,129,0.25)",
      },

      keyframes: {
        pulseGlow: {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(236,72,153,0.4)",
          },
          "50%": {
            boxShadow: "0 0 20px 12px rgba(236,72,153,0.25)",
          },
        },

        pulseGlowPrimary: {
          "0%, 100%": {
            boxShadow: "0 0 0 0 rgba(99,102,241,0.4)",
          },
          "50%": {
            boxShadow: "0 0 20px 12px rgba(99,102,241,0.25)",
          },
        },
      },

      animation: {
        pulseGlow: "pulseGlow 2.5s ease-in-out infinite",
        pulseGlowPrimary: "pulseGlowPrimary 2s ease-in-out infinite",
      },

      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },

  plugins: [],
};