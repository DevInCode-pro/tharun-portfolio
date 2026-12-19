"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Command, FolderGit2, Home, Layers } from "lucide-react";

interface MobileBottomBarProps {
  activeSection: string;
  onOpenPalette: () => void;
}

const MOBILE_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "bento", label: "Grid", icon: Layers },
  { id: "projects", label: "Work", icon: FolderGit2 },
  { id: "certifications", label: "Certs", icon: Award },
] as const;

// Floating pill bottom bar for mobile viewports with safe-area padding.
export function MobileBottomBar({
  activeSection,
  onOpenPalette,
}: MobileBottomBarProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 mx-auto flex max-w-[360px] items-center justify-between gap-1 rounded-pill border border-border bg-surface/90 p-1 backdrop-blur-md md:hidden"
    >
      {MOBILE_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeSection === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.label}
            className={`relative flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-pill px-2 text-12 font-medium transition-colors duration-micro ${
              active ? "text-text" : "text-text-2"
            }`}
          >
            {active && (
              <motion.span
                layoutId="mobile-nav-active"
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 rounded-pill bg-accent-soft"
              />
            )}
            <Icon className="relative z-10 h-4 w-4" strokeWidth={1.5} />
            <span className="relative z-10">{item.label}</span>
          </a>
        );
      })}

      <button
        type="button"
        onClick={onOpenPalette}
        aria-label="Open Command Palette"
        className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface-2 text-accent transition-transform duration-micro active:scale-[0.98]"
      >
        <Command className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </nav>
  );
}
