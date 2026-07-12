import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core surfaces — near-black, never pure #000 so glass has something to refract
        void: {
          DEFAULT: "#050507",
          soft: "#0A0A0F",
          raised: "#0F0F17",
        },
        // Signal colors — used sparingly, always tied to "AI is active" states
        signal: {
          cyan: "#00E5FF",
          violet: "#6C63FF",
          purple: "#8B5CF6",
          blue: "#00C8FF",
          mint: "#5EF2FF",
        },
        glass: {
          border: "rgba(255,255,255,0.08)",
          borderStrong: "rgba(255,255,255,0.16)",
          fill: "rgba(255,255,255,0.04)",
        },
        ink: {
          DEFAULT: "#F5F6F8",
          dim: "#9CA3AF",
          faint: "#6B7280",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        satoshi: ["var(--font-satoshi)", "sans-serif"],
      },
      boxShadow: {
        "glow-cyan": "0 0 40px -8px rgba(0,229,255,0.45)",
        "glow-violet": "0 0 40px -8px rgba(108,99,255,0.45)",
        "glow-purple": "0 0 40px -8px rgba(139,92,246,0.45)",
        "glass-inset": "inset 0 1px 0 0 rgba(255,255,255,0.06)",
      },
      backgroundImage: {
        "aurora-1":
          "radial-gradient(60% 50% at 20% 20%, rgba(108,99,255,0.35) 0%, transparent 70%)",
        "aurora-2":
          "radial-gradient(50% 45% at 80% 30%, rgba(0,229,255,0.28) 0%, transparent 70%)",
        "aurora-3":
          "radial-gradient(55% 50% at 50% 85%, rgba(139,92,246,0.25) 0%, transparent 70%)",
        "grid-lines":
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      keyframes: {
        "aurora-drift": {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%, -3%, 0) scale(1.05)" },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "aurora-drift": "aurora-drift 18s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
