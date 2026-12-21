import { useMemo } from "react";
import { NEURAL_CONFIG } from "./config";
import { buildNeuralNetwork } from "./network";

interface NeuralFallbackSvgProps {
  theme: "light" | "dark";
}

/**
 * Static perspective-projected SVG fallback rendered before WebGL hydrates
 * or on browsers where WebGL context creation fails. Zero animation.
 */
export function NeuralFallbackSvg({ theme }: NeuralFallbackSvgProps) {
  const palette = NEURAL_CONFIG.palette[theme];

  const projected = useMemo(() => {
    const net = buildNeuralNetwork(NEURAL_CONFIG.layersDesktop, NEURAL_CONFIG.seed);
    const camZ = NEURAL_CONFIG.camera.startZ;
    const scale = 95;

    const project = (x: number, y: number, z: number) => {
      const dz = Math.max(2.5, camZ - z);
      const factor = scale / dz;
      const sx = 500 + x * factor * 4.2;
      const sy = 300 - y * factor * 4.2;
      const depthFade = Math.max(0.15, 1 - (dz - 6) / 24);
      return { sx, sy, depthFade };
    };

    const points = net.nodes.map((node) => ({
      ...node,
      ...project(node.x, node.y, node.z),
    }));

    const lines = net.edges.map((edge, idx) => {
      const a = points[edge.fromIndex];
      const b = points[edge.toIndex];
      return {
        id: idx,
        x1: a.sx,
        y1: a.sy,
        x2: b.sx,
        y2: b.sy,
        opacity:
          palette.edgeRestOpacity *
          (0.45 + 0.75 * edge.weight) *
          Math.min(a.depthFade, b.depthFade),
        strokeWidth: 0.4 + edge.weight * 0.75,
      };
    });

    return { points, lines };
  }, [palette.edgeRestOpacity]);

  return (
    <svg
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g>
        {projected.lines.map((line) => (
          <line
            key={line.id}
            x1={line.x1.toFixed(1)}
            y1={line.y1.toFixed(1)}
            x2={line.x2.toFixed(1)}
            y2={line.y2.toFixed(1)}
            stroke={palette.edgeBase}
            strokeOpacity={line.opacity.toFixed(3)}
            strokeWidth={line.strokeWidth.toFixed(2)}
          />
        ))}
      </g>
      <g>
        {projected.points.map((pt) => (
          <circle
            key={pt.index}
            cx={pt.sx.toFixed(1)}
            cy={pt.sy.toFixed(1)}
            r={(2.2 + pt.baseActivation * 2.1).toFixed(2)}
            fill={pt.layerIndex === 0 ? palette.accent : palette.nodeBase}
            fillOpacity={(
              palette.nodeRestOpacity *
              (0.65 + 0.5 * pt.baseActivation) *
              pt.depthFade
            ).toFixed(3)}
          />
        ))}
      </g>
    </svg>
  );
}
