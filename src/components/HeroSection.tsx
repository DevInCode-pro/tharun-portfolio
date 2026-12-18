"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Check, Code2, Copy, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface HeroSectionProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function HeroSection({ copied, onCopyEmail }: HeroSectionProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [avatarFailed, setAvatarFailed] = useState(false);

  // Cycle through the playful action verb in the hero heading every 2.4s.
  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % PROFILE.rotatingWords.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const activeWord = PROFILE.rotatingWords[wordIndex];

  return (
    <section
      id="top"
      className="mx-auto max-w-5xl px-5 pt-8 pb-14 sm:px-8 sm:pt-14 sm:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-stretch justify-between gap-8 md:flex-row md:items-center md:gap-10"
      >
        {/* Left: Main greeting, 2-line desktop heading, CTAs, and icon-only social buttons */}
        <div className="min-w-0 flex-1 space-y-5">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#475569] dark:text-[#94A3B8]">
            {PROFILE.location} · CIT Chennai
          </p>

          <h1 className="font-display text-3xl font-bold leading-[1.14] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem] dark:text-[#F4F4F4]">
            Hey, I&apos;m {PROFILE.firstName} 👋
            <span className="mt-1.5 block">
              I{" "}
              <span className="inline-block min-w-[4.4ch] text-center text-[#0E7490] dark:text-[#22D3EE]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeWord}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block"
                  >
                    {activeWord}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              things with code.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-[17px] dark:text-[#CBD5E1]">
            {PROFILE.heroSubtitle}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 dark:bg-[#22D3EE] dark:text-[#0F172A]"
            >
              See my work
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumePath}
              download="Tharun_Dev_D_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-transform hover:-translate-y-0.5 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F4F4F4]"
            >
              <FileText className="h-4 w-4 text-[#0E7490] dark:text-[#22D3EE]" />
              Resume
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:text-[#22D3EE]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#0E7490] dark:text-[#22D3EE]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          {/* Icon-only social links with tooltips */}
          <div className="flex items-center gap-2.5 pt-1">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#22D3EE]/50 dark:hover:text-[#22D3EE]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#22D3EE]/50 dark:hover:text-[#22D3EE]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              title="LeetCode"
              aria-label="LeetCode"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:border-[#22D3EE]/50 dark:hover:text-[#22D3EE]"
            >
              <Code2 className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right (stacks below text on mobile): Vertically centered profile card with 3 quick stats */}
        <div className="w-full shrink-0 md:w-72">
          <div className="flex flex-col items-center justify-center rounded-[20px] border border-[#E2E8F0] bg-white p-6 text-center shadow-[0_4px_20px_rgba(15,23,42,0.05)] dark:border-[#334155] dark:bg-[#1E293B]">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#0F172A] dark:border-[#334155]">
              {PROFILE.avatarPath && !avatarFailed ? (
                <Image
                  src={PROFILE.avatarPath}
                  alt={PROFILE.name}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                <span className="font-display text-2xl font-bold tracking-tight text-white dark:text-[#22D3EE]">
                  TD
                </span>
              )}
            </div>

            <p className="mt-4 font-display text-base font-semibold text-[#0F172A] dark:text-[#F4F4F4]">
              {PROFILE.name}
            </p>

            <div className="mt-3 grid w-full grid-cols-3 gap-2 border-t border-[#F1F5F9] pt-3.5 dark:border-[#334155]">
              <div>
                <p className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F4F4F4]">
                  2,064
                </p>
                <p className="font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                  LeetCode
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0E7490] dark:text-[#22D3EE]">
                  Top 1.89%
                </p>
                <p className="font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                  Global
                </p>
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F4F4F4]">
                  50+ days
                </p>
                <p className="font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                  Streak
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
