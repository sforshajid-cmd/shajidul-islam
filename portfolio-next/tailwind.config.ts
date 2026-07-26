import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050816",
        bg2: "#080b1c",
        primary: "#7C3AED",
        accent: "#00F5FF",
        accent2: "#3B82F6",
        muted: "#94A3B8",
        glass: "rgba(255,255,255,0.04)",
        glassBrd: "rgba(255,255,255,0.09)",
        line: "rgba(148,163,184,0.14)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      keyframes: {
        blink: { "50%": { opacity: "0" } },
        shine: { to: { backgroundPosition: "200% center" } },
        spin_slow: { to: { transform: "rotate(360deg)" } },
        pulse_dot: {
          "0%": { boxShadow: "0 0 0 0 rgba(34,197,94,.55)" },
          "70%": { boxShadow: "0 0 0 10px rgba(34,197,94,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(34,197,94,0)" },
        },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        scrolldown: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        shine: "shine 6s linear infinite",
        spin_slow: "spin_slow 26s linear infinite",
        pulse_dot: "pulse_dot 2s infinite",
        marquee: "marquee 42s linear infinite",
        scrolldown: "scrolldown 1.8s ease infinite",
      },
    },
  },
  plugins: [],
};
export default config;
