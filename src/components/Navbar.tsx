"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Command, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "home", label: "Home" },
  { id: "bento", label: "Highlights" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certificates" },
];

interface NavbarProps {
  activeSection: string;
  onOpenPalette: () => void;
}

export function Navbar({ activeSection, onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      window.localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-ui ease-standard ${
        scrolled
          ? "border-b border-border bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-bg/60 backdrop-blur-md"
      }`}
    >
      {/* Top 2px scroll-progress bar */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: reduceMotion ? scrollYProgress : smoothProgress,
        }}
        className="h-[2px] w-full origin-left bg-accent"
      />

      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3 md:px-8 lg:px-12">
        <a
          href="#home"
          className="inline-flex min-h-[44px] items-center text-16 font-semibold tracking-[-0.02em] text-text"
        >
          {PROFILE.name}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-2 md:flex"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative inline-flex min-h-[44px] items-center px-3 text-14 font-medium transition-colors duration-micro ${
                  isActive ? "text-text" : "text-text-2 hover:text-text"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-3 bottom-2 left-3 h-[2px] rounded-pill bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open Command Palette"
            className="hidden min-h-[44px] items-center gap-2 rounded-pill border border-border bg-surface px-4 text-12 font-medium text-text-2 transition-all duration-micro ease-standard hover:border-border-strong hover:text-text active:scale-[0.98] md:inline-flex"
          >
            <Command className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span className="font-mono">K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
          >
            <Sun className="hidden h-4 w-4 dark:block" strokeWidth={1.5} />
            <Moon className="h-4 w-4 dark:hidden" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
