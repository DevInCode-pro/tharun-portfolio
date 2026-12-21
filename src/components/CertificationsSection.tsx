"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { CERTIFICATES, CertificateCategory } from "@/data/portfolio";
import { DEFAULT_VIEWPORT, revealUp, staggerContainer } from "@/lib/motion";
import { MOTION_TOKENS } from "@/lib/tokens";

type FilterOption = "All" | "GenAI & LLMs" | "Programming & Cloud";

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "GenAI & LLMs",
  "Programming & Cloud",
];

// Compact list rows for certificates with animated segmented tabs and "Show all" height transition.
export function CertificationsSection() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();

  const visibleCertificates = useMemo(() => {
    const byCategory =
      filter === "All"
        ? CERTIFICATES
        : CERTIFICATES.filter(
            (cert) => cert.category === (filter as CertificateCategory)
          );

    if (showAll) return byCategory;

    if (filter === "All") {
      return byCategory.filter((cert) => cert.featured);
    }

    return byCategory.slice(0, 6);
  }, [filter, showAll]);

  const totalForFilter = useMemo(() => {
    if (filter === "All") return CERTIFICATES.length;
    return CERTIFICATES.filter((c) => c.category === filter).length;
  }, [filter]);

  return (
    <section
      id="certifications"
      aria-labelledby="certificates-heading"
      className="mx-auto max-w-[1200px] px-5 py-24 md:px-8 lg:px-12 lg:py-40"
    >
      <motion.div
        variants={reduceMotion ? undefined : staggerContainer}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
        className="space-y-8"
      >
        <motion.div
          variants={reduceMotion ? undefined : revealUp}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="relative space-y-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-panel bg-bg/85 blur-xl"
            />
            <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
              Certificates
            </p>
            <h2
              id="certificates-heading"
              className="text-40 font-semibold tracking-[-0.02em] text-text"
            >
              Courses &amp; milestones
            </h2>
          </div>

          {/* ARIA segmented tab control with Framer Motion sliding active pill */}
          <div
            role="tablist"
            aria-label="Filter certificates"
            className="inline-flex flex-wrap gap-1 rounded-pill border border-border bg-surface p-1 backdrop-blur-sm card-depth"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`relative min-h-[44px] rounded-pill px-4 text-12 font-medium transition-colors duration-micro md:text-14 ${
                    active ? "text-bg" : "text-text-2 hover:text-text"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cert-tab-pill"
                      transition={{
                        duration: MOTION_TOKENS.duration.ui,
                        ease: MOTION_TOKENS.ease,
                      }}
                      className="absolute inset-0 rounded-pill bg-text"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Compact list rows */}
        <motion.div
          layout={!reduceMotion}
          transition={{
            duration: MOTION_TOKENS.duration.ui,
            ease: MOTION_TOKENS.ease,
          }}
          className="overflow-hidden rounded-card border border-border bg-surface backdrop-blur-sm card-depth"
        >
          <AnimatePresence initial={false} mode="popLayout">
            <ul className="divide-y divide-border" role="tabpanel">
              {visibleCertificates.map((cert) => (
                <motion.li
                  key={cert.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{
                    duration: MOTION_TOKENS.duration.micro,
                    ease: MOTION_TOKENS.ease,
                  }}
                  className="flex flex-col justify-between gap-3 px-4 py-4 transition-colors duration-micro hover:bg-surface-2 md:flex-row md:items-center md:px-6"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-mono text-12 uppercase tracking-[0.08em] text-accent">
                        {cert.issuer}
                      </span>
                      <span className="text-16 font-medium text-text">
                        {cert.title}
                      </span>
                    </div>
                    {cert.details && (
                      <p className="text-14 text-text-2">{cert.details}</p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3 md:justify-end">
                    <span className="rounded-pill border border-border bg-surface-2 px-3 py-1 font-mono text-12 text-text-3">
                      {cert.category}
                    </span>

                    {(cert.date || cert.credentialId) && (
                      <span className="tabular-nums font-mono text-12 text-text-3">
                        {cert.date && cert.credentialId
                          ? `${cert.date} · ${cert.credentialId}`
                          : cert.date
                          ? cert.date
                          : `ID ${cert.credentialId}`}
                      </span>
                    )}

                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 rounded-pill px-3 text-14 font-medium text-accent transition-colors duration-micro hover:underline"
                      >
                        Verify
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          </AnimatePresence>
        </motion.div>

        {totalForFilter > 6 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border bg-surface px-6 text-14 font-medium text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
            >
              {showAll ? (
                <>
                  Show top 6
                  <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
                </>
              ) : (
                <>
                  Show all {totalForFilter}
                  <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                </>
              )}
            </button>
          </div>
        )}
      </motion.div>
    </section>
  );
}
