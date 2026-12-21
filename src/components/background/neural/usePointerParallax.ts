"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { NEURAL_CONFIG } from "./config";

export interface PointerState {
  // Smoothed normalized device coordinates (-1..1).
  x: number;
  y: number;
  // 0 when pointer has not interacted yet or on disabled devices, 1 when active.
  active: number;
}

/**
 * Tracks smoothed pointer NDC (-1..1) with zero React re-renders.
 * Disabled automatically on small/touch screens and under reduced motion.
 */
export function usePointerParallax(
  disabled: boolean
): MutableRefObject<PointerState> {
  const pointerRef = useRef<PointerState>({ x: 0, y: 0, active: 0 });

  useEffect(() => {
    if (disabled) {
      pointerRef.current = { x: 0, y: 0, active: 0 };
      return;
    }

    let targetX = 0;
    let targetY = 0;
    let targetActive = 0;
    let curX = 0;
    let curY = 0;
    let curActive = 0;
    let rafId: number | null = null;

    const tick = () => {
      const ease = NEURAL_CONFIG.pointer.ease;
      curX += (targetX - curX) * ease;
      curY += (targetY - curY) * ease;
      curActive += (targetActive - curActive) * ease;

      pointerRef.current = { x: curX, y: curY, active: curActive };

      const done =
        Math.abs(targetX - curX) < 0.001 &&
        Math.abs(targetY - curY) < 0.001 &&
        Math.abs(targetActive - curActive) < 0.005;

      if (done) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (document.hidden || rafId !== null) return;
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetY = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
      targetActive = 1;
      schedule();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      targetActive = 0;
      schedule();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  return pointerRef;
}
