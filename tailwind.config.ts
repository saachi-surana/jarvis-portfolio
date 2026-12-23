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
        bg: {
          DEFAULT: "#000000",
          panel: "#090304",
          overlay: "#060203",
        },
        cyan: {
          DEFAULT: "#b80f2e",
          dim: "#7d0a22",
          ghost: "rgba(184,15,46,0.08)",
          border: "rgba(184,15,46,0.18)",
          glow: "rgba(184,15,46,0.35)",
        },
        purple: {
          DEFAULT: "#8e2a80",
          dim: "#6e2163",
          ghost: "rgba(142,42,128,0.08)",
          glow: "rgba(142,42,128,0.3)",
        },
        text: {
          primary: "#ffffff",
          secondary: "#b3a3a7",
          muted: "#63565a",
          cyan: "#b80f2e",
          purple: "#8e2a80",
        },
        status: {
          online: "#b80f2e",
          warning: "#f59e0b",
          error: "#ef4444",
          offline: "#63565a",
        },
      },
      fontFamily: {
        display: ["var(--font-orbitron)", "monospace"],
        ui: ["var(--font-rajdhani)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      fontSize: {
        hero: "clamp(3rem, 8vw, 7rem)",
        section: "clamp(0.6rem, 1vw, 0.75rem)",
        panel: "1.1rem",
        data: "0.8rem",
        micro: "0.65rem",
      },
      borderRadius: {
        none: "0px",
        sm: "2px",
        DEFAULT: "0px",
        md: "0px",
        lg: "0px",
        xl: "0px",
        "2xl": "0px",
        "3xl": "0px",
      },
      boxShadow: {
        "glow-cyan": "0 0 12px rgba(184,15,46,0.35), 0 0 40px rgba(184,15,46,0.1)",
        "glow-purple": "0 0 12px rgba(142,42,128,0.3), 0 0 40px rgba(142,42,128,0.1)",
      },
      letterSpacing: {
        widest: "0.2em",
        wider: "0.15em",
      },
    },
  },
  plugins: [],
};

export default config;
