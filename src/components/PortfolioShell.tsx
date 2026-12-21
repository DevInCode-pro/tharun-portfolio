"use client";

import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Navbar, NAV_SECTIONS } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { BentoGrid } from "./BentoGrid";
import { ProjectsSection } from "./ProjectsSection";
import { AboutSection } from "./AboutSection";
import { CertificationsSection } from "./CertificationsSection";
import { FooterSection } from "./FooterSection";
import { MobileBottomBar } from "./MobileBottomBar";

// Code-split heavy interactive overlays so initial page JS stays minimal.
const CommandPalette = dynamic(
  () => import("./CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);
const AiTwinWidget = dynamic(
  () => import("./AiTwinWidget").then((m) => m.AiTwinWidget),
  { ssr: false }
);

export function PortfolioShell() {
  const [copied, setCopied] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [twinOpen, setTwinOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const reduceMotion = useReducedMotion();

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, []);

  // Global Cmd/Ctrl + K shortcut for Command Palette.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Track active section with IntersectionObserver for nav and mobile bar indicators.
  useEffect(() => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-transparent text-text">
      {/* Subtle 3% static grain overlay */}
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none fixed inset-0 z-0"
      />

      <Navbar
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection copied={copied} onCopyEmail={handleCopyEmail} />
        <BentoGrid />
        <ProjectsSection />
        <AboutSection />
        <CertificationsSection />
      </main>

      <FooterSection
        copied={copied}
        onCopyEmail={handleCopyEmail}
        onOpenTwin={() => setTwinOpen(true)}
      />

      <MobileBottomBar
        activeSection={activeSection}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onCopyEmail={handleCopyEmail}
        onOpenTwin={() => setTwinOpen(true)}
      />

      <AiTwinWidget open={twinOpen} onToggle={setTwinOpen} />

      {/* Copy-email confirmation toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            role="status"
            className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded-pill border border-border-strong bg-surface px-4 py-2 text-12 font-medium text-text card-depth md:right-6"
          >
            <CheckCircle2 className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Copied {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
