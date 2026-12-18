"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { NUMBERS_STRIP } from "@/data/portfolio";

// Clean horizontal strip highlighting key competitive coding and project stats.
export function NumbersStrip() {
  return (
    <section
      aria-label="Key milestones"
      className="mx-auto max-w-5xl px-5 pb-16 sm:px-8 sm:pb-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35 }}
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {NUMBERS_STRIP.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-between gap-3 rounded-[20px] border border-[#E2E8F0] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.04)] dark:border-[#334155] dark:bg-[#1E293B]"
          >
            <div>
              <p className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F4F4F4]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#475569] dark:text-[#CBD5E1]">
                {stat.label}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                {stat.detail}
              </p>
            </div>

            {"badgePath" in stat && stat.badgePath && (
              <Image
                src={stat.badgePath}
                alt={stat.detail}
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 object-contain"
              />
            )}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
