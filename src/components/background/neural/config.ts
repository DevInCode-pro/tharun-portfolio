// Single source of truth for all tunable Neural Background parameters.
// Adjust values here to change density, colors, pulse timing, or camera travel.

export const NEURAL_CONFIG = {
  // Deterministic seed so server fallback and client WebGL render the exact same network.
  seed: 20261221,

  // Layered feed-forward node counts: [input, hidden1, hidden2, hidden3, output]
  layersDesktop: [6, 10, 12, 8, 4] as readonly number[],
  // Fewer nodes on mobile (< 768px) for 30+ fps on mid-range phones.
  layersMobile: [4, 7, 8, 5, 3] as readonly number[],

  // Spatial layout in 3D world units along X, Y, and depth Z.
  layerSpacingZ: 5.8,
  startZ: 10.5, // Input layer Z (closest to starting camera)
  spreadX: 11.5, // Horizontal width of the layers
  spreadY: 6.8, // Vertical height of the layers
  organicJitter: 0.85, // Slight organic offset so nodes do not look rigidly grid-locked

  // Sparse feed-forward connectivity: keeps network architectural, never cluttered.
  maxConnectionsPerNode: 3,
  minWeight: 0.25,
  maxWeight: 1.0,

  // Camera glide along the Z depth axis ("Scroll is a Forward Pass").
  camera: {
    fov: 48,
    startZ: 19.5, // Top of page: wide, calm view of the input & hidden layers
    endZ: -11.5, // Bottom of page: resolves past the output layer into page fog
    scrollLerp: 0.08, // Lower = silkier, higher = tighter tracking
  },

  // Pointer parallax and proximity brightening (disabled on mobile & reduced motion).
  pointer: {
    maxTiltDeg: 2.6, // Tiny parallax tilt (a few degrees at most)
    ease: 0.07,
    proximityRadius: 0.34, // In normalized screen space (-1..1)
  },

  // Idle breathing and rare forward signal pulses.
  motion: {
    breathSpeed: 0.35,
    breathAmplitude: 0.09,
    pulsePeriodSec: 4.8, // Time between idle signal waves
    pulseDurationSec: 2.6, // How long one pulse takes to cross a connection
  },

  // Depth fog & fade-out near bottom of page so footer/contact stay clean.
  depth: {
    fogNear: 7.0,
    fogFar: 28.0,
    endFadeStart: 0.72, // Scroll progress (0..1) where the network gently fades out
  },

  // Palette: very low resting contrast on #FAFAF9 warm off-white; deep teal for rare pulses.
  palette: {
    light: {
      pageBg: "#FAFAF9",
      nodeBase: "#3F3F46", // Refined graphite
      edgeBase: "#52525B", // Soft ink-gray
      accent: "#0F766E", // Deep teal reserved for activation & pulses
      nodeRestOpacity: 0.34,
      edgeRestOpacity: 0.14,
    },
    dark: {
      pageBg: "#0A0A0B",
      nodeBase: "#A1A1A8",
      edgeBase: "#71717A",
      accent: "#2DD4BF", // Muted bright teal on dark ground
      nodeRestOpacity: 0.32,
      edgeRestOpacity: 0.14,
    },
  },
} as const;
