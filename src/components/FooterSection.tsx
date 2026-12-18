"use client";

import React from "react";
import { Check, Code2, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface FooterSectionProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function FooterSection({ copied, onCopyEmail }: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="mx-auto max-w-5xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
    >
      <div className="flex flex-col items-start justify-between gap-8 rounded-[20px] border border-[#E2E8F0] bg-white p-8 shadow-[0_2px_14px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:p-10 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="space-y-2">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F4F4F4]">
            Let&apos;s build something.
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            {PROFILE.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 dark:bg-[#22D3EE] dark:text-[#0F172A]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied email
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy email
              </>
            )}
          </button>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] text-[#0F172A] transition-colors hover:border-[#0F172A] dark:border-[#334155] dark:text-[#F4F4F4] dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
          >
            <GithubIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] text-[#0F172A] transition-colors hover:border-[#0F172A] dark:border-[#334155] dark:text-[#F4F4F4] dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] text-[#0F172A] transition-colors hover:border-[#0F172A] dark:border-[#334155] dark:text-[#F4F4F4] dark:hover:border-[#22D3EE] dark:hover:text-[#22D3EE]"
          >
            <Code2 className="h-4 w-4" />
          </a>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
        © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
      </p>
    </footer>
  );
}
