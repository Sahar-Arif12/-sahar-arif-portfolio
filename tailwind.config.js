/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0b14",
          900: "#0f1119",
          800: "#16192a",
          700: "#1e2235",
        },
        accent: {
          DEFAULT: "#7c3aed",
          bright: "#a78bfa",
          dim: "#5b21b6",
        },
        coral: {
          DEFAULT: "#f97366",
          muted: "#fb923c",
        },
        surface: "rgba(255,255,255,0.04)",
      },
      fontFamily: {
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        display: ["'Outfit'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(124,58,237,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.07) 1px, transparent 1px)",
        "hero-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,58,237,0.35), transparent), radial-gradient(ellipse 60% 40% at 100% 0%, rgba(249,115,102,0.12), transparent)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        marquee: "marquee 32s linear infinite",
        shimmer: "shimmer 2.5s ease-in-out infinite",
        "aurora-drift": "aurora-drift 18s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.85" },
        },
        "aurora-drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(12px, -8px) scale(1.03)" },
          "66%": { transform: "translate(-10px, 6px) scale(0.98)" },
        },
      },
    },
  },
  plugins: [
    function themeAltPlugin({ addVariant }) {
      addVariant("theme-alt", ".theme-alt &");
    },
  ],
};
