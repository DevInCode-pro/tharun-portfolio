"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { NeuralFallbackSvg } from "./neural/NeuralFallbackSvg";

// Lazy-load Three.js canvas strictly on the client after first paint.
const LazyNeuralCanvas = dynamic(() => import("./neural/NeuralCanvas"), {
  ssr: false,
});

function subscribeTheme(callback: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDarkSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getIsDarkServerSnapshot(): boolean {
  return false;
}

function subscribeReducedMotion(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

/**
 * Fixed full-viewport neural network backdrop ("Scroll is a Forward Pass").
 * Renders a zero-JS static SVG before WebGL loads post-first-paint, and falls back
 * gracefully to the static SVG if WebGL fails or is disabled.
 */
export function NeuralBackground() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getIsDarkSnapshot,
    getIsDarkServerSnapshot
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const [shouldLoadWebGL, setShouldLoadWebGL] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const theme = isDark ? "dark" : "light";

  // Defer WebGL chunk loading until after first paint / browser idle.
  useEffect(() => {
    let cancelled = false;
    const activate = () => {
      if (!cancelled) setShouldLoadWebGL(true);
    };

    const rafId = requestAnimationFrame(() => {
      if (typeof window !== "undefined" && "requestIdleCallback" in window) {
        (
          window as Window & {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
          }
        ).requestIdleCallback(activate, { timeout: 250 });
      } else {
        setTimeout(activate, 60);
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleWebGLError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none overflow-hidden"
    >
      {shouldLoadWebGL && !webglFailed ? (
        <LazyNeuralCanvas
          theme={theme}
          reducedMotion={reducedMotion}
          onWebGLError={handleWebGLError}
        />
      ) : (
        <NeuralFallbackSvg theme={theme} />
      )}
    </div>
  );
}
