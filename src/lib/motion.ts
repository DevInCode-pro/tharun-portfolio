import type { Variants } from "framer-motion";
import { MOTION_TOKENS } from "./tokens";

// Shared Framer Motion variants grounded in tokens.ts.
// Only transform and opacity are animated to keep 60fps performance.

export const revealUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_TOKENS.duration.reveal,
      ease: MOTION_TOKENS.ease,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: MOTION_TOKENS.stagger,
    },
  },
};

export const heroStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const heroWordReveal: Variants = {
  hidden: { opacity: 0, y: "100%" },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: MOTION_TOKENS.duration.hero,
      ease: MOTION_TOKENS.ease,
    },
  },
};

export const modalScaleFade: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: MOTION_TOKENS.duration.ui,
      ease: MOTION_TOKENS.ease,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: -8,
    transition: {
      duration: MOTION_TOKENS.duration.micro,
      ease: MOTION_TOKENS.ease,
    },
  },
};

export const DEFAULT_VIEWPORT = {
  once: true,
  margin: "-80px",
} as const;
