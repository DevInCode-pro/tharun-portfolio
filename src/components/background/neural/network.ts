import { NEURAL_CONFIG } from "./config";

export interface NeuralNode {
  index: number;
  layerIndex: number;
  // Normalized 0..1 layer depth from input (0) to output (1).
  layerNorm: number;
  x: number;
  y: number;
  z: number;
  // Base resting activation (0.2..0.8) reflected in subtle size/brightness.
  baseActivation: number;
  seed: number;
}

export interface NeuralEdge {
  fromIndex: number;
  toIndex: number;
  startX: number;
  startY: number;
  startZ: number;
  endX: number;
  endY: number;
  endZ: number;
  layerNormFrom: number;
  layerNormTo: number;
  // Weight (0.25..1.0) controls thickness and opacity of the connection.
  weight: number;
  seed: number;
}

export interface NeuralNetworkData {
  nodes: NeuralNode[];
  edges: NeuralEdge[];
  layerCount: number;
}

// Deterministic Mulberry32 PRNG so SSR fallback and client WebGL match identically.
function createSeededRng(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a sparse, layered feed-forward 3D neural network.
 * Adjacent layers connect primarily to nearby neighbors so signals flow cleanly
 * without looking like a messy random spiderweb.
 */
export function buildNeuralNetwork(
  layerSizes: readonly number[],
  seed: number = NEURAL_CONFIG.seed
): NeuralNetworkData {
  const rng = createSeededRng(seed);
  const nodes: NeuralNode[] = [];
  const layerBuckets: NeuralNode[][] = [];
  const totalLayers = layerSizes.length;

  for (let l = 0; l < totalLayers; l++) {
    const count = layerSizes[l];
    const layerNorm = totalLayers > 1 ? l / (totalLayers - 1) : 0;
    const z = NEURAL_CONFIG.startZ - l * NEURAL_CONFIG.layerSpacingZ;
    const bucket: NeuralNode[] = [];

    // Arrange each layer in a calm, sparse 2D lattice with slight organic jitter.
    const cols = Math.ceil(Math.sqrt(count * 1.45));
    const rows = Math.ceil(count / cols);

    for (let i = 0; i < count; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);

      const nx = cols > 1 ? col / (cols - 1) - 0.5 : 0;
      const ny = rows > 1 ? row / (rows - 1) - 0.5 : 0;

      // Slight radial taper toward input and output layers for a classic feed-forward silhouette.
      const envelope = 0.72 + Math.sin(layerNorm * Math.PI) * 0.34;
      const jitterX = (rng() * 2 - 1) * NEURAL_CONFIG.organicJitter;
      const jitterY = (rng() * 2 - 1) * NEURAL_CONFIG.organicJitter * 0.75;
      const jitterZ = (rng() * 2 - 1) * 0.55;

      const node: NeuralNode = {
        index: nodes.length,
        layerIndex: l,
        layerNorm,
        x: nx * NEURAL_CONFIG.spreadX * envelope + jitterX,
        y: ny * NEURAL_CONFIG.spreadY * envelope + jitterY,
        z: z + jitterZ,
        baseActivation: 0.25 + rng() * 0.55,
        seed: rng(),
      };

      nodes.push(node);
      bucket.push(node);
    }

    layerBuckets.push(bucket);
  }

  // Build sparse weighted feed-forward edges between consecutive layers.
  const edges: NeuralEdge[] = [];
  for (let l = 0; l < totalLayers - 1; l++) {
    const currentLayer = layerBuckets[l];
    const nextLayer = layerBuckets[l + 1];

    for (const src of currentLayer) {
      // Score candidates by transverse distance so connections stay clean and directional.
      const ranked = nextLayer
        .map((dst) => {
          const dx = dst.x - src.x;
          const dy = dst.y - src.y;
          const dist = Math.hypot(dx, dy) + rng() * 2.4;
          return { dst, dist };
        })
        .sort((a, b) => a.dist - b.dist);

      const edgeCount = Math.min(
        ranked.length,
        2 + Math.floor(rng() * (NEURAL_CONFIG.maxConnectionsPerNode - 1))
      );

      for (let k = 0; k < edgeCount; k++) {
        const dst = ranked[k].dst;
        const weight =
          NEURAL_CONFIG.minWeight +
          rng() * (NEURAL_CONFIG.maxWeight - NEURAL_CONFIG.minWeight);

        edges.push({
          fromIndex: src.index,
          toIndex: dst.index,
          startX: src.x,
          startY: src.y,
          startZ: src.z,
          endX: dst.x,
          endY: dst.y,
          endZ: dst.z,
          layerNormFrom: src.layerNorm,
          layerNormTo: dst.layerNorm,
          weight,
          seed: rng(),
        });
      }
    }
  }

  return { nodes, edges, layerCount: totalLayers };
}
