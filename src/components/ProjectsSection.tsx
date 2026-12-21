"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Code2, Cpu, Radio } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import {
  DEFAULT_VIEWPORT,
  revealUp,
  staggerContainer,
} from "@/lib/motion";

// Designed placeholder panel for projects without an uploaded photo yet.
function ProjectPlaceholder({ project }: { project: ProjectItem }) {
  const Icon =
    project.id === "leetcode-journey"
      ? Code2
      : project.id === "manhole-tilt-detection"
      ? Radio
      : Cpu;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-surface-2 p-8 text-center">
      {/* Faint grid backdrop */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0 opacity-80"
      />
      {/* Soft accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-40 w-40 rounded-pill bg-accent-soft blur-2xl"
      />
      <div className="relative z-10 flex flex-col items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-card border border-border bg-surface text-accent card-depth">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <span className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
          {project.status}
        </span>
      </div>
    </div>
  );
}

function ProjectSplitRow({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const [imageMissing, setImageMissing] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const flipDesktop = index % 2 === 1;

  return (
    <motion.article
      variants={reduceMotion ? undefined : revealUp}
      className="grid grid-cols-4 items-center gap-6 rounded-panel border border-border bg-surface p-4 backdrop-blur-sm card-depth transition-colors duration-ui ease-standard hover:border-border-strong md:p-6 lg:grid-cols-12 lg:gap-12 lg:p-8"
    >
      {/* Consistent 16:10 media slot (always first on mobile, alternating on desktop) */}
      <div
        className={`relative col-span-4 aspect-[16/10] w-full overflow-hidden rounded-card border border-border bg-surface-2 lg:col-span-6 ${
          flipDesktop ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {project.imagePath && !imageMissing ? (
          <>
            {!imageLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse bg-surface-2"
              />
            )}
            <Image
              src={project.imagePath}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className={`${
                project.id === "leetcode-journey"
                  ? "bg-white object-contain p-6"
                  : project.id === "smart-dustbin"
                  ? "bg-surface-2 object-contain p-2"
                  : "object-cover"
              } transition-opacity duration-ui ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageMissing(true)}
            />
          </>
        ) : (
          <ProjectPlaceholder project={project} />
        )}
      </div>

      {/* Text & metadata */}
      <div
        className={`col-span-4 flex flex-col justify-between gap-6 lg:col-span-6 ${
          flipDesktop ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-12 uppercase tracking-[0.08em] text-accent">
              {project.status}
            </span>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border bg-surface-2 px-4 text-14 font-medium text-text transition-all duration-micro ease-standard hover:border-border-strong active:scale-[0.98]"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
            )}
          </div>

          <h3 className="text-28 font-semibold tracking-[-0.02em] text-text">
            {project.title}
          </h3>

          <p className="max-w-[65ch] text-16 font-medium text-text">
            {project.problem}
          </p>

          <p className="max-w-[65ch] text-16 text-text-2">{project.built}</p>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-pill border border-border bg-surface-2 px-3 py-1 font-mono text-12 text-text-2"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1200px] px-5 py-24 md:px-8 lg:px-12 lg:py-40"
    >
      <motion.div
        variants={reduceMotion ? undefined : staggerContainer}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={DEFAULT_VIEWPORT}
        className="space-y-12"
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
            Selected work
          </p>
          <h2
            id="projects-heading"
            className="text-40 font-semibold tracking-[-0.02em] text-text"
          >
            Projects &amp; prototypes
          </h2>
        </motion.div>

        <div className="space-y-8">
          {PROJECTS.map((project, index) => (
            <ProjectSplitRow
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
