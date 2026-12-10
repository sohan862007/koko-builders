import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#06070A",
          900: "#0A0C11",
          850: "#0E1017",
          800: "#141821",
          700: "#1A1F2B",
        },
        line: "#1C2029",
        fog: {
          100: "#F5F6FA",
          200: "#DCDFE9",
          300: "#B7BDCD",
          400: "#8D94A8",
          500: "#7A8195",
        },
        brand: {
          300: "#C4B5FD",
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
        },
        aqua: "#22D3EE",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
      },
      letterSpacing: {
        tightest: "-0.05em",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(139, 92, 246, 0.55)",
        card: "0 24px 80px -32px rgba(0, 0, 0, 0.9)",
      },
      animation: {
        marquee: "marquee 42s linear infinite",
        "marquee-fast": "marquee 26s linear infinite",
        float: "float 8s ease-in-out infinite",
        "float-slow": "float 12s ease-in-out infinite",
        aurora: "aurora 20s ease-in-out infinite",
        "pulse-ring": "pulseRing 2.4s ease-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        aurora: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(5%, -7%, 0) scale(1.1)" },
          "66%": { transform: "translate3d(-4%, 5%, 0) scale(0.94)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(2.2)", opacity: "0" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
