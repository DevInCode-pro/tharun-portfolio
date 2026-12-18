"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

// Personal background, CIT education, CoE membership, and active learning topics.
export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35 }}
        className="rounded-[20px] border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:p-10 dark:border-[#334155] dark:bg-[#1E293B]"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8]">
          About
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F4F4F4]">
          A bit about me
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 text-base leading-relaxed text-[#475569] lg:col-span-7 dark:text-[#CBD5E1]">
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-2 text-sm font-medium text-[#0F172A] dark:text-[#F4F4F4]">
              {PROFILE.currentlyLine}
            </p>
          </div>

          <div className="rounded-[16px] border border-[#E2E8F0] bg-[#F4F4F4] p-5 lg:col-span-5 dark:border-[#334155] dark:bg-[#0F172A]">
            <p className="font-mono text-xs uppercase tracking-wider text-[#0E7490] dark:text-[#22D3EE]">
              Currently exploring
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0F172A] dark:text-[#E2E8F0]">
              {PROFILE.exploring.map((topic) => (
                <li key={topic} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490] dark:bg-[#22D3EE]" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-xs text-[#64748B] dark:border-[#334155] dark:text-[#94A3B8]">
              <p className="font-medium text-[#0F172A] dark:text-[#F4F4F4]">
                {PROFILE.education.degree}
              </p>
              <p className="mt-0.5">
                {PROFILE.education.institution} · {PROFILE.education.years}
              </p>
              <p className="mt-0.5">{PROFILE.education.coe}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
