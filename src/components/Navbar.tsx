"use client";

import React, { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

// Minimal top navigation bar with a Light/Dark theme toggle (Light is default).
export function Navbar() {
  useEffect(() => {
    // Restore saved theme class on mount without triggering React state updates.
    if (window.localStorage.getItem("theme") === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    window.localStorage.setItem("theme", nextDark ? "dark" : "light");
  };

  return (
    <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-6 sm:px-8">
      <a
        href="#top"
        className="font-display text-base font-semibold tracking-tight text-[#0F172A] dark:text-[#F4F4F4]"
      >
        {PROFILE.name}
      </a>

      <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6">
        <a
          href="#projects"
          className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#22D3EE]"
        >
          Work
        </a>
        <a
          href="#about"
          className="hidden text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] sm:inline dark:text-[#94A3B8] dark:hover:text-[#22D3EE]"
        >
          About
        </a>
        <a
          href="#certificates"
          className="text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#22D3EE]"
        >
          Certificates
        </a>
        <a
          href="#contact"
          className="hidden text-sm font-medium text-[#475569] transition-colors hover:text-[#0F172A] sm:inline dark:text-[#94A3B8] dark:hover:text-[#22D3EE]"
        >
          Contact
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#0F172A] shadow-xs transition-colors hover:border-[#CBD5E1] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#22D3EE] dark:hover:border-[#22D3EE]/50"
        >
          <Moon className="h-4 w-4 dark:hidden" />
          <Sun className="hidden h-4 w-4 dark:block" />
        </button>
      </nav>
    </header>
  );
}
