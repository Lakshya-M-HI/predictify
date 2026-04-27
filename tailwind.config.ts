import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        cyan: {
          400: "#00E5FF",
          500: "#00C8E0",
        },
        violet: {
          400: "#A259FF",
        },
        orange: {
          400: "#FF6B35",
        },
        emerald: {
          400: "#00FF94",
        },
        dark: {
          900: "#060810",
          800: "#0A0D1A",
          700: "#0F1220",
          600: "#141828",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        "fade-in": "fadeIn 0.5s ease forwards",
        float: "float 4s ease-in-out infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
        "bar-grow": "barGrow 1s ease forwards",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        barGrow: {
          from: { height: "0" },
          to: {},
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        "hero-glow":
          "radial-gradient(ellipse 80% 60% at 60% 20%, rgba(0,229,255,0.08) 0%, transparent 70%), radial-gradient(ellipse 60% 60% at 20% 80%, rgba(162,89,255,0.06) 0%, transparent 70%)",
      },
      backgroundSize: {
        grid: "80px 80px",
      },
    },
  },
  plugins: [],
};

export default config;
