import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1C2C",
          50: "#E8EEF2",
          100: "#C5D4DF",
          200: "#9BB3C6",
          300: "#6F91AB",
          400: "#4A708F",
          500: "#2E516F",
          600: "#1E3A52",
          700: "#14283A",
          800: "#0B1C2C",
          900: "#07131E",
        },
        ivory: {
          DEFAULT: "#F8FAFC",
          50: "#FDFCFA",
          100: "#F8F6F2",
          200: "#F4F2EE",
          300: "#E8E4DC",
          400: "#D4CEC2",
        },
        brass: {
          DEFAULT: "#C8A27A",
          400: "#D4B48E",
          500: "#C8A27A",
          600: "#B08A62",
        },
        "blue-deep": "#1e3a5f",
        "blue-mid": "#3b6ba5",
        "blue-soft": "#5b8fd4",
        "blue-pale": "#e8f0fa",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
