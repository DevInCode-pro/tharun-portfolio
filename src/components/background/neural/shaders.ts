// Custom GLSL shaders for instanced neural network nodes and weighted connections.
// All breathing, scroll-synced forward-pass waves, rare pulses, pointer proximity glow,
// near-camera clipping fade, and depth fog run on the GPU with zero per-frame JS loops.

export const NODE_VERTEX_SHADER = /* glsl */ `
  attribute float aLayerNorm;
  attribute float aActivation;
  attribute float aSeed;

  uniform float uTime;
  uniform float uScroll;
  uniform float uNearFadeStart;
  uniform float uNearFadeEnd;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uBreathSpeed;
  uniform float uBreathAmp;
  uniform float uPulsePeriod;
  uniform float uPulseDuration;
  uniform float uProximityRadius;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying vec2 vUv;
  varying float vNearFade;
  varying float vFog;
  varying float vDof;
  varying float vSignal;
  varying float vBaseAct;

  void main() {
    vUv = uv;
    vBaseAct = aActivation;

    // World and view coordinates of this node's center (from InstancedMesh matrix).
    vec4 worldCenter = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec4 viewCenter = viewMatrix * worldCenter;
    vec4 clipCenter = projectionMatrix * viewCenter;

    // Normalized device coordinates (-1..1) for subtle pointer proximity brightening.
    vec2 ndc = clipCenter.xy / max(0.001, clipCenter.w);
    float pointerDist = length(ndc - uPointer);
    float pointerBoost = uPointerActive * (1.0 - smoothstep(0.0, uProximityRadius, pointerDist));

    // Gentle idle breathing unique to each node.
    float breath = sin(uTime * uBreathSpeed + aSeed * 6.2831853) * uBreathAmp;

    // Scroll-synced forward pass: sweeps layer by layer from input (0) to output (1).
    float waveCenter = uScroll * 1.15 - 0.08;
    float scrollWave = exp(-pow((aLayerNorm - waveCenter) / 0.19, 2.0));

    // Rare idle signal pulse that activates selected nodes as it passes through layers.
    float cycleIdx = floor(uTime / uPulsePeriod);
    float cycleTime = mod(uTime, uPulsePeriod);
    float pNorm = cycleTime / max(0.001, uPulseDuration);
    float inPulse = step(pNorm, 1.0) * smoothstep(0.0, 0.10, pNorm) * (1.0 - smoothstep(0.84, 1.0, pNorm));
    float idleWave = inPulse * exp(-pow((aLayerNorm - (pNorm * 1.1 - 0.05)) / 0.14, 2.0));
    float nodePick = smoothstep(0.25, 0.85, fract(aSeed * 13.7 + cycleIdx * 0.37));
    float idlePulse = idleWave * nodePick;

    vSignal = clamp(scrollWave * 0.78 + idlePulse * 0.95 + pointerBoost * 0.78, 0.0, 1.0);

    // Near-camera fade prevents nodes near the lens from growing into large blurry blobs.
    float viewDepth = -viewCenter.z;
    vNearFade = smoothstep(uNearFadeStart, uNearFadeEnd, viewDepth);
    vFog = smoothstep(uFogNear, uFogFar, viewDepth);
    vDof = smoothstep(uFogNear * 0.9, uFogFar * 0.95, viewDepth);

    // Camera-facing billboard quad sized crisply by resting activation and active signal.
    float size = mix(0.14, 0.23, aActivation) * (1.0 + vSignal * 0.32 + breath + vDof * 0.25);
    vec4 viewPos = viewCenter + vec4(position.xy * size, 0.0, 0.0);
    gl_Position = projectionMatrix * viewPos;
  }
`;

export const NODE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uAccentColor;
  uniform vec3 uFogColor;
  uniform float uRestOpacity;
  uniform float uEndFade;

  varying vec2 vUv;
  varying float vNearFade;
  varying float vFog;
  varying float vDof;
  varying float vSignal;
  varying float vBaseAct;

  void main() {
    float dist = length(vUv - 0.5) * 2.0;
    if (dist > 1.0) discard;

    // Sharp geometric pinpoint core with delicate outer halo; far nodes soften naturally.
    float coreRadius = mix(0.54, 0.38, vDof);
    float coreEdge = mix(0.12, 0.42, vDof);
    float core = 1.0 - smoothstep(coreRadius - coreEdge, coreRadius + coreEdge, dist);
    float halo = (1.0 - smoothstep(0.35, 1.0, dist)) * (0.18 + 0.38 * vSignal);

    float colorMix = smoothstep(0.05, 0.65, vSignal);
    vec3 baseOrAccent = mix(uBaseColor, uAccentColor, colorMix);
    vec3 finalColor = mix(baseOrAccent, uFogColor, vFog * 0.60);

    float baseAlpha = uRestOpacity * (0.62 + 0.50 * vBaseAct);
    float activeAlpha = vSignal * 0.62;
    float shape = max(core, halo);
    float alpha = shape * (baseAlpha + activeAlpha) * vNearFade * (1.0 - vFog) * uEndFade;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const EDGE_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aLayerPair;
  attribute float aWeight;
  attribute float aSeed;

  uniform float uNearFadeStart;
  uniform float uNearFadeEnd;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uProximityRadius;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vT;
  varying float vLayerAlong;
  varying float vWeight;
  varying float vSeed;
  varying float vNearFade;
  varying float vFog;
  varying float vPointerBoost;

  void main() {
    // CylinderGeometry spans Y from -0.5 to +0.5; normalize to 0..1 from start node to end node.
    vT = clamp(position.y + 0.5, 0.0, 1.0);
    vLayerAlong = mix(aLayerPair.x, aLayerPair.y, vT);
    vWeight = aWeight;
    vSeed = aSeed;

    vec4 worldPos = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vec4 viewPos = viewMatrix * worldPos;
    vec4 clipPos = projectionMatrix * viewPos;

    float viewDepth = -viewPos.z;
    vNearFade = smoothstep(uNearFadeStart, uNearFadeEnd, viewDepth);
    vFog = smoothstep(uFogNear, uFogFar, viewDepth);

    vec2 ndc = clipPos.xy / max(0.001, clipPos.w);
    float pointerDist = length(ndc - uPointer);
    vPointerBoost = uPointerActive * (1.0 - smoothstep(0.0, uProximityRadius * 1.15, pointerDist));

    gl_Position = clipPos;
  }
`;

export const EDGE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPulsePeriod;
  uniform float uPulseDuration;
  uniform float uEdgeRestOpacity;
  uniform float uEndFade;
  uniform vec3 uEdgeColor;
  uniform vec3 uAccentColor;
  uniform vec3 uFogColor;

  varying float vT;
  varying float vLayerAlong;
  varying float vWeight;
  varying float vSeed;
  varying float vNearFade;
  varying float vFog;
  varying float vPointerBoost;

  void main() {
    // Smooth fade right at the endpoints so connections tuck softly into nodes.
    float capFade = smoothstep(0.0, 0.07, vT) * (1.0 - smoothstep(0.93, 1.0, vT));

    // Scroll-driven forward pass activation along the network layers.
    float waveCenter = uScroll * 1.15 - 0.08;
    float scrollWave = exp(-pow((vLayerAlong - waveCenter) / 0.16, 2.0));

    // Rare traveling light pulse across a sparse subset of edges each cycle.
    float cycleIdx = floor(uTime / uPulsePeriod);
    float cycleTime = mod(uTime, uPulsePeriod);
    float pNorm = cycleTime / max(0.001, uPulseDuration);

    float laneHash = fract(sin(vSeed * 91.345 + cycleIdx * 17.13) * 43758.5453);
    float selectedEdge = step(0.64, laneHash);
    float inWindow = step(pNorm, 1.0) * smoothstep(0.0, 0.10, pNorm) * (1.0 - smoothstep(0.84, 1.0, pNorm));
    float head = pNorm * 1.1 - 0.05;
    float idlePulse = selectedEdge * inWindow * exp(-pow((vLayerAlong - head) / 0.08, 2.0));

    float signal = clamp(scrollWave * 0.72 + idlePulse * 1.0 + vPointerBoost * 0.50, 0.0, 1.0);

    float colorMix = smoothstep(0.04, 0.60, signal);
    vec3 baseOrAccent = mix(uEdgeColor, uAccentColor, colorMix);
    vec3 finalColor = mix(baseOrAccent, uFogColor, vFog * 0.60);

    // Weight meaningfully drives both resting hairline opacity and pulse intensity.
    float weightFactor = 0.45 + 0.80 * vWeight;
    float alpha = capFade * (uEdgeRestOpacity * weightFactor + signal * 0.42 * weightFactor) * vNearFade * (1.0 - vFog) * uEndFade;

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(finalColor, alpha);
  }
`;
