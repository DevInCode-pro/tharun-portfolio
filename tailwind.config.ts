import type { Config } from "tailwindcss";

// Tailwind CSS token mapping synced with CSS variables in src/app/globals.css.
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        text: "var(--text)",
        "text-2": "var(--text-2)",
        "text-3": "var(--text-3)",
        accent: "var(--accent)",
        "accent-soft": "var(--accent-soft)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "12": ["12px", { lineHeight: "1.4" }],
        "14": ["14px", { lineHeight: "1.5" }],
        "16": ["16px", { lineHeight: "1.6" }],
        "18": ["18px", { lineHeight: "1.6" }],
        "20": ["20px", { lineHeight: "1.5" }],
        "28": ["28px", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "40": ["40px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        display: [
          "clamp(44px, 7vw, 72px)",
          { lineHeight: "1.08", letterSpacing: "-0.03em" },
        ],
        hero: [
          "clamp(56px, 9vw, 96px)",
          { lineHeight: "1.05", letterSpacing: "-0.04em" },
        ],
      },
      borderRadius: {
        sm: "8px",
        card: "16px",
        panel: "24px",
        pill: "999px",
      },
      transitionTimingFunction: {
        standard: "var(--ease)",
      },
      transitionDuration: {
        micro: "150ms",
        ui: "300ms",
        reveal: "600ms",
        hero: "900ms",
      },
    },
  },
};

export default config;
