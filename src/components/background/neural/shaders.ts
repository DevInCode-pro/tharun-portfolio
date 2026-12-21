// Custom GLSL shaders for instanced neural network nodes and weighted connections.
// All breathing, scroll-synced forward-pass waves, rare pulses, pointer proximity glow,
// and depth fog run on the GPU with zero per-frame JavaScript object updates.

export const NODE_VERTEX_SHADER = /* glsl */ `
  attribute float aLayerNorm;
  attribute float aActivation;
  attribute float aSeed;

  uniform float uTime;
  uniform float uScroll;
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
    float scrollWave = exp(-pow((aLayerNorm - waveCenter) / 0.20, 2.0));

    // Rare idle signal pulse that activates selected nodes as it passes through layers.
    float cycleTime = mod(uTime, uPulsePeriod);
    float pNorm = cycleTime / max(0.001, uPulseDuration);
    float inPulse = step(pNorm, 1.0) * smoothstep(0.0, 0.12, pNorm) * (1.0 - smoothstep(0.85, 1.0, pNorm));
    float idleWave = inPulse * exp(-pow((aLayerNorm - (pNorm * 1.1 - 0.05)) / 0.14, 2.0));
    float nodePick = smoothstep(0.30, 0.92, fract(aSeed * 13.7 + floor(uTime / uPulsePeriod) * 0.37));
    float idlePulse = idleWave * nodePick;

    vSignal = clamp(scrollWave * 0.72 + idlePulse * 0.78 + pointerBoost * 0.72, 0.0, 1.0);

    // Distance fog & soft depth-of-field expansion for far nodes.
    float viewDepth = -viewCenter.z;
    float fogFactor = smoothstep(uFogNear, uFogFar, viewDepth);
    vFog = fogFactor;
    vDof = smoothstep(uFogNear * 0.85, uFogFar * 0.92, viewDepth);

    // Camera-facing billboard quad scaled by resting activation, signal, and soft far-DOF.
    float size = mix(0.20, 0.34, aActivation) * (1.0 + vSignal * 0.26 + breath + vDof * 0.42);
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
  varying float vFog;
  varying float vDof;
  varying float vSignal;
  varying float vBaseAct;

  void main() {
    float dist = length(vUv - 0.5) * 2.0;
    if (dist > 1.0) discard;

    // Softer edges on far nodes simulate shallow optical depth without post-processing cost.
    float edgeSoftness = mix(0.26, 0.72, vDof);
    float circle = 1.0 - smoothstep(1.0 - edgeSoftness, 1.0, dist);
    float core = 1.0 - smoothstep(0.0, 0.55, dist);

    vec3 baseOrAccent = mix(uBaseColor, uAccentColor, vSignal);
    vec3 finalColor = mix(baseOrAccent, uFogColor, vFog * 0.55);

    float baseAlpha = uRestOpacity * (0.60 + 0.55 * vBaseAct);
    float activeAlpha = vSignal * 0.46;
    float alpha = circle * (baseAlpha + activeAlpha) * (0.50 + 0.50 * core) * (1.0 - vFog) * uEndFade;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

export const EDGE_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aLayerPair;
  attribute float aWeight;
  attribute float aSeed;

  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uProximityRadius;
  uniform vec2 uPointer;
  uniform float uPointerActive;

  varying float vT;
  varying float vLayerAlong;
  varying float vWeight;
  varying float vSeed;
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
  varying float vFog;
  varying float vPointerBoost;

  void main() {
    // Smooth fade right at the endpoints so connections tuck softly into nodes.
    float capFade = smoothstep(0.0, 0.06, vT) * (1.0 - smoothstep(0.94, 1.0, vT));

    // Scroll-driven forward pass activation along the network layers.
    float waveCenter = uScroll * 1.15 - 0.08;
    float scrollWave = exp(-pow((vLayerAlong - waveCenter) / 0.16, 2.0));

    // Rare traveling light pulse across a sparse subset of edges each cycle.
    float cycleIdx = floor(uTime / uPulsePeriod);
    float cycleTime = mod(uTime, uPulsePeriod);
    float pNorm = cycleTime / max(0.001, uPulseDuration);

    float laneHash = fract(sin(vSeed * 91.345 + cycleIdx * 17.13) * 43758.5453);
    float selectedEdge = step(0.66, laneHash);
    float inWindow = step(pNorm, 1.0) * smoothstep(0.0, 0.12, pNorm) * (1.0 - smoothstep(0.85, 1.0, pNorm));
    float head = pNorm * 1.1 - 0.05;
    float idlePulse = selectedEdge * inWindow * exp(-pow((vLayerAlong - head) / 0.08, 2.0));

    float signal = clamp(scrollWave * 0.70 + idlePulse * 0.92 + vPointerBoost * 0.45, 0.0, 1.0);

    vec3 baseOrAccent = mix(uEdgeColor, uAccentColor, signal);
    vec3 finalColor = mix(baseOrAccent, uFogColor, vFog * 0.55);

    // Weight meaningfully drives both resting and active connection visibility.
    float weightFactor = 0.45 + 0.80 * vWeight;
    float alpha = capFade * (uEdgeRestOpacity * weightFactor + signal * 0.34 * weightFactor) * (1.0 - vFog) * uEndFade;

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(finalColor, alpha);
  }
`;
