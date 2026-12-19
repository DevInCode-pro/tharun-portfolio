"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CountUpStatProps {
  value: string;
  className?: string;
}

// Animates numeric portion of a stat string on viewport entry while preserving exact formatting.
export function CountUpStat({ value, className }: CountUpStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState<string>(value);

  useEffect(() => {
    if (!inView || reduceMotion) {
      return;
    }

    const match = value.match(/([\d,.]+)/);
    if (!match) return;

    const rawNum = match[1].replace(/,/g, "");
    const target = Number.parseFloat(rawNum);
    if (!Number.isFinite(target)) return;

    const decimals = rawNum.includes(".") ? rawNum.split(".")[1].length : 0;
    const hasComma = match[1].includes(",");
    const prefix = value.slice(0, match.index ?? 0);
    const suffix = value.slice((match.index ?? 0) + match[1].length);

    const durationMs = 600;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      const formatted =
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
      const withComma = hasComma
        ? Number(formatted).toLocaleString("en-US")
        : formatted;
      setDisplay(`${prefix}${withComma}${suffix}`);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className={className}>
      {reduceMotion ? value : display}
    </span>
  );
}
