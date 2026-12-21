"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { NEURAL_CONFIG } from "./config";
import { buildNeuralNetwork } from "./network";
import {
  EDGE_FRAGMENT_SHADER,
  EDGE_VERTEX_SHADER,
  NODE_FRAGMENT_SHADER,
  NODE_VERTEX_SHADER,
} from "./shaders";
import { useNeuralScroll } from "./useNeuralScroll";
import { usePointerParallax } from "./usePointerParallax";

export interface NeuralCanvasProps {
  theme: "light" | "dark";
  reducedMotion: boolean;
  onWebGLError: () => void;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Instanced WebGL feed-forward neural network ("Scroll is a Forward Pass").
 * Uses exactly 2 draw calls (one InstancedMesh for nodes, one for connections)
 * and runs all pulse/activation/fog math in GLSL shaders.
 */
export default function NeuralCanvas({
  theme,
  reducedMotion,
  onWebGLError,
}: NeuralCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<"light" | "dark">(theme);
  const renderOnceRef = useRef<(() => void) | null>(null);

  const isSmallScreen =
    typeof window !== "undefined" ? window.innerWidth < 768 : false;

  const scrollProgressRef = useNeuralScroll(reducedMotion);
  const pointerRef = usePointerParallax(reducedMotion || isSmallScreen);

  // Keep shader theme uniforms in sync without rebuilding WebGL buffers.
  const applyThemeRef = useRef<((nextTheme: "light" | "dark") => void) | null>(
    null
  );

  useEffect(() => {
    themeRef.current = theme;
    applyThemeRef.current?.(theme);
    if (reducedMotion) {
      renderOnceRef.current?.();
    }
  }, [theme, reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLError();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      NEURAL_CONFIG.camera.fov,
      Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, NEURAL_CONFIG.camera.startZ);

    const layerSizes =
      window.innerWidth < 768
        ? NEURAL_CONFIG.layersMobile
        : NEURAL_CONFIG.layersDesktop;
    const network = buildNeuralNetwork(layerSizes, NEURAL_CONFIG.seed);

    const group = new THREE.Group();
    scene.add(group);

    const initialPalette = NEURAL_CONFIG.palette[themeRef.current];

    // --- 1. Nodes InstancedMesh (1 draw call) ---
    const nodeGeo = new THREE.PlaneGeometry(1, 1);
    const nodeCount = network.nodes.length;
    const aLayerNorm = new Float32Array(nodeCount);
    const aActivation = new Float32Array(nodeCount);
    const aNodeSeed = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      const n = network.nodes[i];
      aLayerNorm[i] = n.layerNorm;
      aActivation[i] = n.baseActivation;
      aNodeSeed[i] = n.seed;
    }

    nodeGeo.setAttribute(
      "aLayerNorm",
      new THREE.InstancedBufferAttribute(aLayerNorm, 1)
    );
    nodeGeo.setAttribute(
      "aActivation",
      new THREE.InstancedBufferAttribute(aActivation, 1)
    );
    nodeGeo.setAttribute(
      "aSeed",
      new THREE.InstancedBufferAttribute(aNodeSeed, 1)
    );

    const nodeUniforms = {
      uTime: { value: reducedMotion ? 1.2 : 0 },
      uScroll: { value: 0 },
      uNearFadeStart: { value: NEURAL_CONFIG.depth.nearFadeStart },
      uNearFadeEnd: { value: NEURAL_CONFIG.depth.nearFadeEnd },
      uFogNear: { value: NEURAL_CONFIG.depth.fogNear },
      uFogFar: { value: NEURAL_CONFIG.depth.fogFar },
      uBreathSpeed: { value: NEURAL_CONFIG.motion.breathSpeed },
      uBreathAmp: { value: NEURAL_CONFIG.motion.breathAmplitude },
      uPulsePeriod: { value: NEURAL_CONFIG.motion.pulsePeriodSec },
      uPulseDuration: { value: NEURAL_CONFIG.motion.pulseDurationSec },
      uProximityRadius: { value: NEURAL_CONFIG.pointer.proximityRadius },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uBaseColor: { value: new THREE.Color(initialPalette.nodeBase) },
      uAccentColor: { value: new THREE.Color(initialPalette.accent) },
      uFogColor: { value: new THREE.Color(initialPalette.pageBg) },
      uRestOpacity: { value: initialPalette.nodeRestOpacity },
      uEndFade: { value: 1 },
    };

    const nodeMaterial = new THREE.ShaderMaterial({
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      uniforms: nodeUniforms,
      transparent: true,
      depthWrite: false,
    });

    const nodeMesh = new THREE.InstancedMesh(nodeGeo, nodeMaterial, nodeCount);
    nodeMesh.frustumCulled = false;

    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const n = network.nodes[i];
      dummy.position.set(n.x, n.y, n.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      nodeMesh.setMatrixAt(i, dummy.matrix);
    }
    nodeMesh.instanceMatrix.needsUpdate = true;
    group.add(nodeMesh);

    // --- 2. Edges InstancedMesh (1 draw call) ---
    const edgeGeo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true);
    const edgeCount = network.edges.length;
    const aLayerPair = new Float32Array(edgeCount * 2);
    const aWeight = new Float32Array(edgeCount);
    const aEdgeSeed = new Float32Array(edgeCount);

    for (let i = 0; i < edgeCount; i++) {
      const e = network.edges[i];
      aLayerPair[i * 2] = e.layerNormFrom;
      aLayerPair[i * 2 + 1] = e.layerNormTo;
      aWeight[i] = e.weight;
      aEdgeSeed[i] = e.seed;
    }

    edgeGeo.setAttribute(
      "aLayerPair",
      new THREE.InstancedBufferAttribute(aLayerPair, 2)
    );
    edgeGeo.setAttribute(
      "aWeight",
      new THREE.InstancedBufferAttribute(aWeight, 1)
    );
    edgeGeo.setAttribute(
      "aSeed",
      new THREE.InstancedBufferAttribute(aEdgeSeed, 1)
    );

    const edgeUniforms = {
      uTime: { value: reducedMotion ? 1.2 : 0 },
      uScroll: { value: 0 },
      uNearFadeStart: { value: NEURAL_CONFIG.depth.nearFadeStart },
      uNearFadeEnd: { value: NEURAL_CONFIG.depth.nearFadeEnd },
      uFogNear: { value: NEURAL_CONFIG.depth.fogNear },
      uFogFar: { value: NEURAL_CONFIG.depth.fogFar },
      uPulsePeriod: { value: NEURAL_CONFIG.motion.pulsePeriodSec },
      uPulseDuration: { value: NEURAL_CONFIG.motion.pulseDurationSec },
      uProximityRadius: { value: NEURAL_CONFIG.pointer.proximityRadius },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerActive: { value: 0 },
      uEdgeColor: { value: new THREE.Color(initialPalette.edgeBase) },
      uAccentColor: { value: new THREE.Color(initialPalette.accent) },
      uFogColor: { value: new THREE.Color(initialPalette.pageBg) },
      uEdgeRestOpacity: { value: initialPalette.edgeRestOpacity },
      uEndFade: { value: 1 },
    };

    const edgeMaterial = new THREE.ShaderMaterial({
      vertexShader: EDGE_VERTEX_SHADER,
      fragmentShader: EDGE_FRAGMENT_SHADER,
      uniforms: edgeUniforms,
      transparent: true,
      depthWrite: false,
    });

    const edgeMesh = new THREE.InstancedMesh(edgeGeo, edgeMaterial, edgeCount);
    edgeMesh.frustumCulled = false;

    const upVec = new THREE.Vector3(0, 1, 0);
    const startVec = new THREE.Vector3();
    const endVec = new THREE.Vector3();
    const dirVec = new THREE.Vector3();
    const midVec = new THREE.Vector3();
    const scaleVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const mat4 = new THREE.Matrix4();

    for (let i = 0; i < edgeCount; i++) {
      const e = network.edges[i];
      startVec.set(e.startX, e.startY, e.startZ);
      endVec.set(e.endX, e.endY, e.endZ);
      dirVec.subVectors(endVec, startVec);
      const len = dirVec.length();
      dirVec.normalize();
      midVec.addVectors(startVec, endVec).multiplyScalar(0.5);
      quat.setFromUnitVectors(upVec, dirVec);

      // Connection weight drives fine hairline thickness directly.
      const radius = 0.004 + e.weight * 0.0075;
      scaleVec.set(radius, len, radius);
      mat4.compose(midVec, quat, scaleVec);
      edgeMesh.setMatrixAt(i, mat4);
    }
    edgeMesh.instanceMatrix.needsUpdate = true;
    group.add(edgeMesh);

    applyThemeRef.current = (nextTheme: "light" | "dark") => {
      const p = NEURAL_CONFIG.palette[nextTheme];
      nodeUniforms.uBaseColor.value.set(p.nodeBase);
      nodeUniforms.uAccentColor.value.set(p.accent);
      nodeUniforms.uFogColor.value.set(p.pageBg);
      nodeUniforms.uRestOpacity.value = p.nodeRestOpacity;

      edgeUniforms.uEdgeColor.value.set(p.edgeBase);
      edgeUniforms.uAccentColor.value.set(p.accent);
      edgeUniforms.uFogColor.value.set(p.pageBg);
      edgeUniforms.uEdgeRestOpacity.value = p.edgeRestOpacity;
    };

    const handleResize = () => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h, false);
    };

    handleResize();

    let rafId: number | null = null;
    let isVisible = !document.hidden;
    let isInViewport = true;
    const startTime = performance.now();

    const maxTiltRad = (NEURAL_CONFIG.pointer.maxTiltDeg * Math.PI) / 180;

    const renderFrame = (elapsedSec: number) => {
      const p = reducedMotion ? 0 : scrollProgressRef.current;
      const ptr = pointerRef.current;

      // Glide camera along Z depth axis ("Scroll is a Forward Pass").
      camera.position.z =
        NEURAL_CONFIG.camera.startZ +
        (NEURAL_CONFIG.camera.endZ - NEURAL_CONFIG.camera.startZ) * p;
      camera.position.y = reducedMotion ? 0 : -0.45 * p;

      // Subtle whole-network parallax tilt (a few degrees at most).
      group.rotation.y = ptr.x * maxTiltRad;
      group.rotation.x = -ptr.y * maxTiltRad * 0.7;

      // Gentle end-of-page fade so footer and contact remain crisp.
      const endFade =
        1 -
        smoothstep(
          NEURAL_CONFIG.depth.endFadeStart,
          NEURAL_CONFIG.depth.endFadeEnd,
          p
        );

      nodeUniforms.uTime.value = elapsedSec;
      nodeUniforms.uScroll.value = p;
      nodeUniforms.uPointer.value.set(ptr.x, ptr.y);
      nodeUniforms.uPointerActive.value = ptr.active;
      nodeUniforms.uEndFade.value = endFade;

      edgeUniforms.uTime.value = elapsedSec;
      edgeUniforms.uScroll.value = p;
      edgeUniforms.uPointer.value.set(ptr.x, ptr.y);
      edgeUniforms.uPointerActive.value = ptr.active;
      edgeUniforms.uEndFade.value = endFade;

      renderer.render(scene, camera);
    };

    renderOnceRef.current = () => renderFrame(1.2);

    const loop = (now: number) => {
      if (!isVisible || !isInViewport || reducedMotion) {
        rafId = null;
        return;
      }
      renderFrame((now - startTime) * 0.001);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion) {
        renderFrame(1.2);
        return;
      }
      if (rafId === null && isVisible && isInViewport) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) startLoop();
      else stopLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        if (isInViewport) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      stopLoop();
      onWebGLError();
    };

    canvas.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Draw the initial frame synchronously on mount so there is never an empty flash.
    renderFrame(reducedMotion ? 1.2 : 0);
    startLoop();

    return () => {
      stopLoop();
      renderOnceRef.current = null;
      applyThemeRef.current = null;
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      nodeGeo.dispose();
      nodeMaterial.dispose();
      edgeGeo.dispose();
      edgeMaterial.dispose();
      renderer.dispose();
    };
  }, [reducedMotion, scrollProgressRef, pointerRef, onWebGLError]);

  return (
    <div ref={containerRef} className="h-full w-full">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
