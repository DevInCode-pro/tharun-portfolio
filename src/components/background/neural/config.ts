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
    breathSpeed: 0.32,
    breathAmplitude: 0.07,
    pulsePeriodSec: 4.2, // Time between idle signal waves
    pulseDurationSec: 2.5, // How long one pulse takes to cross a connection
  },

  // Depth fog & fade-out near bottom of page so footer/contact stay clean.
  depth: {
    nearFadeStart: 3.8, // Edges/nodes closer than this fade out smoothly (no thick foreground bars)
    nearFadeEnd: 8.0,
    fogNear: 8.5,
    fogFar: 28.0,
    endFadeStart: 0.65, // Scroll progress (0..1) where the network begins fading out
    endFadeEnd: 0.9, // Fully resolved before footer/contact at 90%-100%
  },

  // Palette: very low resting contrast on #FAFAF9 warm off-white; deep indigo aligned with UI accent.
  palette: {
    light: {
      pageBg: "#FAFAF9",
      nodeBase: "#52525B", // Refined graphite
      edgeBase: "#71717A", // Soft hairline slate
      accent: "#3B66E0", // Deep indigo matching UI accent
      nodeRestOpacity: 0.24,
      edgeRestOpacity: 0.085,
    },
    dark: {
      pageBg: "#0A0A0B",
      nodeBase: "#A1A1A8",
      edgeBase: "#71717A",
      accent: "#5B8CFF", // Crisp indigo matching dark UI accent
      nodeRestOpacity: 0.28,
      edgeRestOpacity: 0.1,
    },
  },
} as const;
