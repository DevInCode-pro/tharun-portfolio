"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [imageMissing, setImageMissing] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="flex flex-col overflow-hidden rounded-[20px] border border-[#E2E8F0] bg-white shadow-[0_2px_14px_rgba(15,23,42,0.04)] transition-transform duration-200 hover:-translate-y-1 dark:border-[#334155] dark:bg-[#1E293B]"
    >
      {/* Real image slot — shows a clean visual placeholder until a photo/screenshot is uploaded */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#EAEAEA] dark:border-[#334155] dark:bg-[#0F172A]/60">
        {project.imagePath && !imageMissing ? (
          <Image
            src={project.imagePath}
            alt={project.imageAlt}
            fill
            className="object-cover"
            onError={() => setImageMissing(true)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
            <ImageIcon className="h-7 w-7 text-[#64748B] dark:text-[#94A3B8]" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
              {project.status}
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#0E7490] dark:text-[#22D3EE]">
                {project.status}
              </span>
              <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F4F4F4]">
                {project.title}
              </h3>
            </div>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#CBD5E1] px-3 py-1 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A] dark:border-[#334155] dark:text-[#F4F4F4] dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p className="text-sm font-medium text-[#0F172A] dark:text-[#E2E8F0]">
            {project.problem}
          </p>

          <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            {project.built}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[#F1F5F9] pt-4 dark:border-[#334155]/70">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-[#F4F4F4] px-3 py-1 font-mono text-[11px] text-[#475569] dark:bg-[#0F172A] dark:text-[#CBD5E1]"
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
  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16"
    >
      <div className="mb-8 space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-[#64748B] dark:text-[#94A3B8]">
          Selected work
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F4F4F4]">
          Projects &amp; prototypes
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
