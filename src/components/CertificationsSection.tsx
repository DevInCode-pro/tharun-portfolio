"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { CERTIFICATES, CertificateCategory } from "@/data/portfolio";

type FilterOption = "All" | "GenAI & LLMs" | "Programming & Cloud";

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "GenAI & LLMs",
  "Programming & Cloud",
];

// Compact certificates section: 6 featured by default + filter chips + "Show all 23" expander.
export function CertificationsSection() {
  const [filter, setFilter] = useState<FilterOption>("All");
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = useMemo(() => {
    const byCategory =
      filter === "All"
        ? CERTIFICATES
        : CERTIFICATES.filter(
            (cert) => cert.category === (filter as CertificateCategory)
          );

    if (showAll) return byCategory;

    // When collapsed on "All", show the 6 curated featured certificates.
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
      id="certificates"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8]">
            Certificates
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F4F4F4]">
            Courses &amp; milestones
          </h2>
        </div>

        {/* Category filter chips */}
        <div
          role="tablist"
          aria-label="Filter certificates"
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-[#E2E8F0] bg-white p-1 dark:border-[#334155] dark:bg-[#1E293B]"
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
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#0F172A] text-white dark:bg-[#22D3EE] dark:text-[#0F172A]"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-[#CBD5E1] dark:hover:text-[#F4F4F4]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {/* Certificate grid */}
      <motion.div
        key={`${filter}-${showAll}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleCertificates.map((cert) => (
          <div
            key={cert.id}
            className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#334155] dark:bg-[#1E293B]"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#0E7490] dark:text-[#22D3EE]">
                {cert.issuer}
              </p>
              <h3 className="font-display text-base font-semibold leading-snug text-[#0F172A] dark:text-[#F4F4F4]">
                {cert.title}
              </h3>
              {cert.details && (
                <p className="text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {cert.details}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3 font-mono text-[11px] text-[#64748B] dark:border-[#334155]/70 dark:text-[#94A3B8]">
              <span>
                {cert.date && cert.credentialId
                  ? `${cert.date} · ${cert.credentialId}`
                  : cert.date
                  ? cert.date
                  : cert.credentialId
                  ? `ID ${cert.credentialId}`
                  : cert.category}
              </span>

              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#0E7490] hover:underline dark:text-[#22D3EE]"
                >
                  Verify
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Expander for all 23 credentials */}
      {totalForFilter > 6 && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F4F4F4] dark:hover:border-[#22D3EE]"
          >
            {showAll ? (
              <>
                Show top 6
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show all {totalForFilter}
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
