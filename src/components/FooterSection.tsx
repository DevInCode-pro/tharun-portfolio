"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  Briefcase,
  Check,
  Code2,
  Copy,
  GitBranch,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { DEFAULT_VIEWPORT, revealUp, staggerContainer } from "@/lib/motion";

interface FooterSectionProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenTwin: () => void;
}

export function FooterSection({
  copied,
  onCopyEmail,
  onOpenTwin,
}: FooterSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-[1200px] px-5 pt-24 pb-32 md:px-8 lg:px-12 lg:pt-32 lg:pb-24"
    >
      <motion.div
        variants={reduceMotion ? undefined : staggerContainer}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
        className="space-y-16"
      >
        {/* Large centered closing CTA */}
        <motion.div
          variants={reduceMotion ? undefined : revealUp}
          className="flex flex-col items-center rounded-panel border border-border bg-surface px-6 py-16 text-center backdrop-blur-sm card-depth md:px-12"
        >
          <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-4 text-display font-semibold text-text"
          >
            Let&apos;s build something.
          </h2>
          <p className="mt-4 text-16 text-text-2">{PROFILE.email}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-pill bg-text px-6 text-14 font-medium text-bg transition-all duration-micro ease-standard hover:opacity-90 active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={1.5} />
                  Copied email
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  Copy email
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenTwin}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border bg-surface-2 px-5 text-14 font-medium text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4 text-accent" strokeWidth={1.5} />
              Ask AI Twin
            </button>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface-2 text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
            >
              <GitBranch className="h-4 w-4" strokeWidth={1.5} />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface-2 text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
            >
              <Briefcase className="h-4 w-4" strokeWidth={1.5} />
            </a>

            <a
              href={PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              title="LeetCode"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill border border-border bg-surface-2 text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
            >
              <Code2 className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </motion.div>

        {/* Structured multi-column footer */}
        <div className="grid grid-cols-4 gap-8 border-t border-border pt-12 lg:grid-cols-12">
          <div className="col-span-4 space-y-2 lg:col-span-5">
            <p className="text-16 font-semibold text-text">{PROFILE.name}</p>
            <p className="text-14 text-text-3">
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
            </p>
          </div>

          <div className="col-span-2 space-y-3 lg:col-span-2">
            <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
              Navigation
            </p>
            <ul className="space-y-2 text-14 text-text-2">
              <li>
                <a href="#home" className="hover:text-text">
                  Home
                </a>
              </li>
              <li>
                <a href="#bento" className="hover:text-text">
                  Highlights
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-text">
                  Projects
                </a>
              </li>
              <li>
                <a href="#certifications" className="hover:text-text">
                  Certificates
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 space-y-3 lg:col-span-2">
            <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
              Links
            </p>
            <ul className="space-y-2 text-14 text-text-2">
              <li>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text"
                >
                  LeetCode
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.resumePath}
                  download="Tharun_Dev_Resume.pdf"
                  className="hover:text-text"
                >
                  Resume
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-4 flex flex-col items-start justify-between gap-4 lg:col-span-3 lg:items-end">
            <div className="space-y-2 lg:text-right">
              <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
                Contact
              </p>
              <p className="text-14 text-text-2">{PROFILE.email}</p>
            </div>

            <a
              href="#home"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border bg-surface px-4 text-14 font-medium text-text-2 transition-colors duration-micro hover:border-border-strong hover:text-text"
            >
              Back to top
              <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
