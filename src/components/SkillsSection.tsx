"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILLS_GROUPS } from "@/data/portfolio";

// Clean chip list of core tools and languages without progress bars.
export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col justify-between gap-5 rounded-[20px] border border-[#E2E8F0] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:p-8 dark:border-[#334155] dark:bg-[#1E293B]"
      >
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8]">
            Skills
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F4F4F4]">
            Tools I work with
          </h2>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {SKILLS_GROUPS.flatMap((group) => group.items).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#CBD5E1] bg-[#F4F4F4] px-4 py-2 text-sm font-medium text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#F4F4F4]"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
