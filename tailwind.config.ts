import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
          950: "#083344",
        },
        surface: {
          DEFAULT: "#0d1225",
          50: "#111832",
          100: "#161d3a",
          200: "#1e2a4a",
          300: "#253356",
        },
        base: {
          DEFAULT: "#060918",
          light: "#0a0f24",
        },
      },
      boxShadow: {
        glow: "0 0 20px rgba(56, 189, 248, 0.12), 0 0 4px rgba(56, 189, 248, 0.08)",
        "glow-md":
          "0 0 30px rgba(56, 189, 248, 0.2), 0 0 8px rgba(56, 189, 248, 0.12)",
        "glow-lg":
          "0 0 50px rgba(56, 189, 248, 0.25), 0 0 15px rgba(56, 189, 248, 0.15)",
        "glow-btn":
          "0 0 25px rgba(6, 182, 212, 0.35), 0 0 60px rgba(6, 182, 212, 0.15)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 25px rgba(6,182,212,0.35), 0 0 60px rgba(6,182,212,0.12)" },
          "50%": { boxShadow: "0 0 35px rgba(6,182,212,0.5), 0 0 80px rgba(6,182,212,0.2)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-8px) rotate(0.5deg)" },
          "66%": { transform: "translateY(4px) rotate(-0.3deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
