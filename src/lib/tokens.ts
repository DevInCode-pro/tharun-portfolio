// Single source of truth for design tokens (mirrors CSS variables in globals.css).
// Kept strictly typed without `any`.

export const AESTHETIC = "Vercel/OpenAI minimal, dark-first" as const;

export const COLORS = {
  dark: {
    bg: "#0A0A0B",
    surface: "#111113",
    surface2: "#17171A",
    border: "rgba(255, 255, 255, 0.08)",
    borderStrong: "rgba(255, 255, 255, 0.16)",
    text: "#EDEDEF",
    text2: "#A1A1A8",
    text3: "#8B8B94",
    accent: "#5B8CFF",
    accentSoft: "rgba(91, 140, 255, 0.12)",
    innerHighlight: "inset 0 1px 0 rgba(255, 255, 255, 0.04)",
  },
  light: {
    bg: "#FAFAF9",
    surface: "#FFFFFF",
    surface2: "#F4F4F2",
    border: "rgba(0, 0, 0, 0.08)",
    borderStrong: "rgba(0, 0, 0, 0.16)",
    text: "#111113",
    text2: "#55555C",
    text3: "#64646C",
    accent: "#3B66E0",
    accentSoft: "rgba(91, 140, 255, 0.12)",
    innerHighlight: "inset 0 1px 0 rgba(255, 255, 255, 0.6)",
  },
} as const;

export const TYPE_SCALE = {
  xs: "12px",
  sm: "14px",
  base: "16px",
  lg: "18px",
  xl: "20px",
  "2xl": "28px",
  "3xl": "40px",
  display: "clamp(44px, 7vw, 72px)",
  hero: "clamp(56px, 9vw, 96px)",
} as const;

export const SPACING_SCALE = {
  1: "4px",
  2: "8px",
  3: "12px",
  4: "16px",
  6: "24px",
  8: "32px",
  12: "48px",
  16: "64px",
  24: "96px",
  32: "128px",
  40: "160px",
} as const;

export const RADIUS_SCALE = {
  sm: "8px",
  card: "16px",
  panel: "24px",
  pill: "999px",
} as const;

export const MOTION_TOKENS = {
  ease: [0.16, 1, 0.3, 1] as const,
  easeCss: "cubic-bezier(0.16, 1, 0.3, 1)",
  duration: {
    micro: 0.15,
    ui: 0.3,
    reveal: 0.6,
    hero: 0.9,
  },
  stagger: 0.06,
} as const;
