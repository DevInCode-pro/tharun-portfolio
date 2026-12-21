"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { NEURAL_CONFIG } from "./config";

/**
 * Reads window scroll passively, normalizes to 0..1 across the document height,
 * and smooths it via exponential lerp inside requestAnimationFrame.
 * Writes progress into `progressRef.current` with zero React re-renders.
 */
export function useNeuralScroll(
  reducedMotion: boolean
): MutableRefObject<number> {
  const progressRef = useRef<number>(0);

  useEffect(() => {
    if (reducedMotion) {
      progressRef.current = 0;
      return;
    }

    let target = 0;
    let current = 0;
    let rafId: number | null = null;

    const readProgress = (): number => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0003) {
        current = target;
        progressRef.current = current;
        rafId = null;
        return;
      }
      current += diff * NEURAL_CONFIG.camera.scrollLerp;
      progressRef.current = current;
      rafId = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (document.hidden || rafId !== null) return;
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      schedule();
    };

    const onResize = () => {
      target = readProgress();
      schedule();
    };

    const onVisibility = () => {
      if (document.hidden && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden) {
        target = readProgress();
        schedule();
      }
    };

    target = readProgress();
    current = target;
    progressRef.current = current;

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return progressRef;
}
