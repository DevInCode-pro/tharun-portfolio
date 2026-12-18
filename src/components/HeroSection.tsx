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
        className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center"
      >
        {/* Left: Main greeting, rotating verb, buttons, and social links */}
        <div className="max-w-2xl space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8]">
            {PROFILE.location} · CIT Chennai
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl dark:text-[#F4F4F4]">
            Hey, I&apos;m {PROFILE.firstName} 👋
            <span className="mt-2 block">
              I{" "}
              <span className="inline-block text-[#0E7490] dark:text-[#22D3EE]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeWord}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="inline-block"
                  >
                    {activeWord}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              things with code.
            </span>
          </h1>

          <p className="text-base leading-relaxed text-[#475569] sm:text-lg dark:text-[#CBD5E1]">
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

          {/* Social links */}
          <div className="flex items-center gap-3 pt-1">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:text-[#22D3EE]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:text-[#22D3EE]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>

            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:text-[#22D3EE]"
            >
              <Code2 className="h-3.5 w-3.5" />
              LeetCode
            </a>
          </div>
        </div>

        {/* Right: Clean photo / avatar slot (shows initials fallback until /public/avatar.jpg is added) */}
        <div className="shrink-0">
          <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.06)] sm:h-36 sm:w-36 dark:border-[#334155] dark:bg-[#1E293B]">
            {PROFILE.avatarPath && !avatarFailed ? (
              <Image
                src={PROFILE.avatarPath}
                alt={PROFILE.name}
                width={144}
                height={144}
                className="h-full w-full object-cover"
                onError={() => setAvatarFailed(true)}
              />
            ) : (
              <span className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#22D3EE]">
                TD
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
