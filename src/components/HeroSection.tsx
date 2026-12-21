"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDownRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  GitBranch,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { heroStagger, heroWordReveal } from "@/lib/motion";
import { MOTION_TOKENS } from "@/lib/tokens";
import { CountUpStat } from "./CountUpStat";

interface HeroSectionProps {
  copied: boolean;
  onCopyEmail: () => void;
}

const LINE_ONE_WORDS = ["Hey,", "I'm", "Tharun", "Dev"];

export function HeroSection({ copied, onCopyEmail }: HeroSectionProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Subtle parallax on hero glow only.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % PROFILE.rotatingWords.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const activeWord = PROFILE.rotatingWords[wordIndex];

  // Magnetic pull (max 8px) on primary CTA only, desktop only, disabled under reduced motion.
  const handleCtaMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const rect = ctaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    setMagnet({
      x: Math.max(-8, Math.min(8, dx * 8)),
      y: Math.max(-8, Math.min(8, dy * 8)),
    });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden py-24 lg:py-32"
    >
      {/* Faint masked hero grid */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0 opacity-25"
      />

      {/* Subtle radial accent glow with parallax */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: glowY }}
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[min(780px,95vw)] -translate-x-1/2 rounded-pill bg-accent-soft blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12">
        <motion.div
          variants={reduceMotion ? undefined : heroStagger}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="grid grid-cols-4 items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Giant display headline + subtitle + CTAs */}
          <div className="relative col-span-4 space-y-6 lg:col-span-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-panel bg-bg/85 blur-2xl"
            />
            <motion.p
              variants={reduceMotion ? undefined : heroWordReveal}
              className="font-mono text-12 font-medium uppercase tracking-[0.08em] text-text-3"
            >
              {PROFILE.location} · CIT Chennai
            </motion.p>

            <h1
              id="hero-heading"
              className="font-semibold tracking-[-0.04em] text-text"
            >
              <span className="inline-flex flex-nowrap items-center gap-x-[0.24em] whitespace-nowrap text-[clamp(30px,7.8vw,68px)] leading-[1.06]">
                {LINE_ONE_WORDS.map((word) => (
                  <span key={word} className="inline-block overflow-hidden">
                    <motion.span
                      variants={reduceMotion ? undefined : heroWordReveal}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
                {/* Refined animated status dot replacing emoji */}
                <motion.span
                  aria-hidden="true"
                  variants={reduceMotion ? undefined : heroWordReveal}
                  className="inline-flex h-4 w-4 shrink-0 items-center justify-center align-middle"
                >
                  <span className="relative flex h-3 w-3">
                    {!reduceMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-pill bg-accent opacity-60" />
                    )}
                    <span className="relative inline-flex h-3 w-3 rounded-pill bg-accent" />
                  </span>
                </motion.span>
              </span>

              <span className="mt-2 block text-[clamp(30px,4.5vw,48px)] font-semibold leading-[1.12] tracking-[-0.02em] text-text">
                I{" "}
                <span className="inline-block min-w-[4.4ch] text-center text-accent">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeWord}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{
                        duration: MOTION_TOKENS.duration.micro,
                        ease: MOTION_TOKENS.ease,
                      }}
                      className="inline-block"
                    >
                      {activeWord}
                    </motion.span>
                  </AnimatePresence>
                </span>{" "}
                things with code.
              </span>
            </h1>

            <motion.p
              variants={reduceMotion ? undefined : heroWordReveal}
              className="max-w-[65ch] text-16 text-text-2 md:text-18"
            >
              {PROFILE.heroSubtitle}
            </motion.p>

            {/* Primary & secondary buttons (44px min touch target, pill radius) */}
            <motion.div
              variants={reduceMotion ? undefined : heroWordReveal}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                ref={ctaRef}
                href="#projects"
                onMouseMove={handleCtaMouseMove}
                onMouseLeave={() => setMagnet({ x: 0, y: 0 })}
                style={
                  reduceMotion
                    ? undefined
                    : {
                        transform: `translate3d(${magnet.x}px, ${magnet.y}px, 0)`,
                        transition: "transform var(--dur-micro) var(--ease)",
                      }
                }
                className="inline-flex min-h-[44px] items-center gap-2 rounded-pill bg-text px-6 text-14 font-medium text-bg transition-all duration-micro ease-standard hover:opacity-90 active:scale-[0.98]"
              >
                See my work
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.resumePath}
                download="Tharun_Dev_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border bg-surface px-5 text-14 font-medium text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
              >
                <FileText className="h-4 w-4 text-accent" strokeWidth={1.5} />
                Resume
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border bg-surface px-5 text-14 font-medium text-text-2 transition-all duration-micro ease-standard hover:border-border-strong hover:text-text active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" strokeWidth={1.5} />
                    <span className="text-text">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.5} />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Icon-only social links (lucide-react 1.5 stroke, 44px target) */}
            <motion.div
              variants={reduceMotion ? undefined : heroWordReveal}
              className="flex items-center gap-3 pt-1"
            >
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface text-text-2 transition-all duration-micro ease-standard hover:border-border-strong hover:text-text active:scale-[0.98]"
              >
                <GitBranch className="h-4 w-4" strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface text-text-2 transition-all duration-micro ease-standard hover:border-border-strong hover:text-text active:scale-[0.98]"
              >
                <Briefcase className="h-4 w-4" strokeWidth={1.5} />
              </a>

              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                title="LeetCode"
                aria-label="LeetCode"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface text-text-2 transition-all duration-micro ease-standard hover:border-border-strong hover:text-text active:scale-[0.98]"
              >
                <Code2 className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </motion.div>
          </div>

          {/* Right: Identity card (stacks below text on mobile) */}
          <motion.div
            variants={reduceMotion ? undefined : heroWordReveal}
            className="col-span-4 lg:col-span-4"
          >
            <div className="flex flex-col items-center rounded-card border border-border bg-surface p-8 text-center backdrop-blur-sm card-depth">
              <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-card border border-border bg-surface-2">
                {PROFILE.avatarPath && !avatarFailed ? (
                  <Image
                    src={PROFILE.avatarPath}
                    alt={PROFILE.name}
                    width={96}
                    height={96}
                    priority
                    sizes="96px"
                    className="h-full w-full object-cover"
                    onError={() => setAvatarFailed(true)}
                  />
                ) : (
                  <span className="text-28 font-semibold text-text">TD</span>
                )}
              </div>

              <p className="mt-4 text-18 font-semibold tracking-[-0.02em] text-text">
                {PROFILE.name}
              </p>
              <p className="mt-1 font-mono text-12 uppercase tracking-[0.08em] text-text-3">
                {PROFILE.location}
              </p>

              <div className="mt-6 grid w-full grid-cols-3 gap-2 border-t border-border pt-4">
                <div>
                  <p className="tabular-nums text-16 font-semibold text-text">
                    <CountUpStat value="2,064" />
                  </p>
                  <p className="font-mono text-12 text-text-3">LeetCode</p>
                </div>
                <div>
                  <p className="tabular-nums text-16 font-semibold text-accent">
                    <CountUpStat value="Top 1.89%" />
                  </p>
                  <p className="font-mono text-12 text-text-3">Global</p>
                </div>
                <div>
                  <p className="tabular-nums text-16 font-semibold text-text">
                    <CountUpStat value="50+ days" />
                  </p>
                  <p className="font-mono text-12 text-text-3">Streak</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
