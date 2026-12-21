"use client";

import React, { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tilt?: boolean;
  children: React.ReactNode;
}

// Surface card with a cursor-following spotlight and optional subtle 3D tilt hover.
export function SpotlightCard({
  tilt = false,
  className,
  children,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    setCoords({
      x,
      y,
      rx: tilt && !reduceMotion ? (0.5 - py) * 6 : 0,
      ry: tilt && !reduceMotion ? (px - 0.5) * 7 : 0,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setCoords((prev) => ({ ...prev, rx: 0, ry: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={
        tilt && !reduceMotion
          ? {
              transform: `perspective(900px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg)`,
              transition: "transform var(--dur-ui) var(--ease)",
            }
          : undefined
      }
      className={cn(
        "group relative overflow-hidden rounded-card border border-border bg-surface backdrop-blur-sm card-depth transition-colors duration-ui ease-standard hover:border-border-strong",
        className
      )}
      {...props}
    >
      {/* Subtle cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-ui group-hover:opacity-100"
        style={{
          background: hovered
            ? `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, var(--accent-soft), transparent 70%)`
            : undefined,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
