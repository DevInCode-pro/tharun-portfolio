"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Cpu, GraduationCap, Sparkles } from "lucide-react";
import { NUMBERS_STRIP, PROFILE, SKILLS_GROUPS } from "@/data/portfolio";
import {
  DEFAULT_VIEWPORT,
  revealUp,
  staggerContainer,
} from "@/lib/motion";
import { CountUpStat } from "./CountUpStat";
import { SpotlightCard } from "./SpotlightCard";

// Asymmetric Bento Grid (#bento) preserving cursor spotlight and 3D tilt hover.
export function BentoGrid() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="bento"
      aria-labelledby="bento-heading"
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
          className="relative inline-block space-y-3"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-panel bg-bg/85 blur-xl"
          />
          <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
            Highlights
          </p>
          <h2
            id="bento-heading"
            className="text-40 font-semibold tracking-[-0.02em] text-text"
          >
            Key milestones
          </h2>
        </motion.div>

        {/* Asymmetric 12-column Bento layout */}
        <motion.div
          variants={reduceMotion ? undefined : revealUp}
          className="grid grid-cols-4 gap-4 lg:grid-cols-12 lg:gap-6"
        >
          {/* Large 2x2 Feature Tile with 3D Tilt & Badges */}
          <div className="col-span-4 lg:col-span-6 lg:row-span-2">
            <SpotlightCard tilt className="h-full p-6 md:p-8">
              <div className="flex h-full flex-col justify-between gap-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-12 uppercase tracking-[0.08em] text-text-3">
                    <Award className="h-4 w-4 text-accent" strokeWidth={1.5} />
                    LeetCode
                  </span>
                  <div className="flex items-center gap-3">
                    {NUMBERS_STRIP.map(
                      (stat) =>
                        "badgePath" in stat &&
                        stat.badgePath && (
                          <div
                            key={stat.label}
                            className="flex h-12 w-12 items-center justify-center rounded-card border border-border bg-surface-2 p-1"
                          >
                            <Image
                              src={stat.badgePath}
                              alt={stat.detail}
                              width={40}
                              height={40}
                              sizes="40px"
                              className="h-10 w-10 object-contain"
                            />
                          </div>
                        )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {NUMBERS_STRIP.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-card border border-border bg-surface-2 p-4"
                    >
                      <p className="tabular-nums text-28 font-semibold tracking-[-0.02em] text-text">
                        <CountUpStat value={stat.value} />
                      </p>
                      <p className="mt-1 text-14 font-medium text-text-2">
                        {stat.label}
                      </p>
                      <p className="mt-1 font-mono text-12 text-text-3">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* 2x1 Tile: Education & CIT CoE */}
          <div className="col-span-4 lg:col-span-6">
            <SpotlightCard className="h-full p-6 md:p-8">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-12 uppercase tracking-[0.08em] text-text-3">
                  <GraduationCap
                    className="h-4 w-4 text-accent"
                    strokeWidth={1.5}
                  />
                  Education
                </div>
                <div className="space-y-2">
                  <h3 className="text-20 font-semibold tracking-[-0.02em] text-text">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="text-16 text-text-2">
                    {PROFILE.education.institution} · {PROFILE.education.years}
                  </p>
                  <p className="text-14 text-text-3">{PROFILE.education.coe}</p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* 1x1 Tile: Core Stack */}
          <div className="col-span-4 sm:col-span-2 lg:col-span-3">
            <SpotlightCard className="h-full p-6">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-12 uppercase tracking-[0.08em] text-text-3">
                  <Cpu className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  Core stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {SKILLS_GROUPS.flatMap((g) => g.items).map((skill) => (
                    <span
                      key={skill}
                      className="rounded-pill border border-border bg-surface-2 px-3 py-1 text-14 font-medium text-text"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* 1x1 Tile: Currently Exploring */}
          <div className="col-span-4 sm:col-span-2 lg:col-span-3">
            <SpotlightCard className="h-full p-6">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-center gap-2 font-mono text-12 uppercase tracking-[0.08em] text-text-3">
                  <Sparkles className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  Currently exploring
                </div>
                <ul className="space-y-2 text-14 font-medium text-text-2">
                  {PROFILE.exploring.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-pill bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
