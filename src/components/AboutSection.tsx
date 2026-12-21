"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE, SKILLS_GROUPS } from "@/data/portfolio";
import {
  DEFAULT_VIEWPORT,
  revealUp,
  staggerContainer,
} from "@/lib/motion";

// Two-column desktop About layout: large personal statement left, details & skills right.
export function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1200px] px-5 py-24 md:px-8 lg:px-12 lg:py-40"
    >
      <motion.div
        variants={reduceMotion ? undefined : staggerContainer}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
        className="grid grid-cols-4 gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <motion.div
          variants={reduceMotion ? undefined : revealUp}
          className="relative col-span-4 space-y-6 lg:col-span-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-panel bg-bg/75 blur-lg"
          />
          <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
            About
          </p>
          <h2
            id="about-heading"
            className="text-40 font-semibold tracking-[-0.02em] text-text"
          >
            A bit about me
          </h2>

          <div className="space-y-4">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "max-w-[65ch] text-20 text-text"
                    : "max-w-[65ch] text-16 text-text-2"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <p className="max-w-[65ch] text-14 font-medium text-accent">
            {PROFILE.currentlyLine}
          </p>
        </motion.div>

        <motion.div
          variants={reduceMotion ? undefined : revealUp}
          className="col-span-4 space-y-6 lg:col-span-5"
        >
          <div className="rounded-card border border-border bg-surface p-6 backdrop-blur-sm card-depth">
            <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
              Currently exploring
            </p>
            <ul className="mt-4 space-y-3 text-16 font-medium text-text">
              {PROFILE.exploring.map((topic) => (
                <li key={topic} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-pill bg-accent" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-border bg-surface p-6 backdrop-blur-sm card-depth">
            <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
              Tools I work with
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS_GROUPS.flatMap((group) => group.items).map((skill) => (
                <span
                  key={skill}
                  className="rounded-pill border border-border bg-surface-2 px-4 py-1 text-14 font-medium text-text"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-border bg-surface p-6 card-depth">
            <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
              Education
            </p>
            <p className="mt-3 text-16 font-semibold text-text">
              {PROFILE.education.degree}
            </p>
            <p className="mt-1 text-14 text-text-2">
              {PROFILE.education.institution} · {PROFILE.education.years}
            </p>
            <p className="mt-1 text-14 text-text-3">{PROFILE.education.coe}</p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
