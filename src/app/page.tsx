"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { NumbersStrip } from "@/components/NumbersStrip";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { FooterSection } from "@/components/FooterSection";

// Main portfolio page assembling all 7 sections in order.
export default function HomePage() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        <HeroSection copied={copied} onCopyEmail={handleCopyEmail} />
        <NumbersStrip />
        <ProjectsSection />
        <AboutSection />
        <SkillsSection />
        <CertificationsSection />
      </main>

      <FooterSection copied={copied} onCopyEmail={handleCopyEmail} />

      {/* Copy-email confirmation toast */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-2.5 text-xs font-medium text-[#0F172A] shadow-lg dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#22D3EE]"
          >
            <CheckCircle2 className="h-4 w-4 text-[#0E7490] dark:text-[#22D3EE]" />
            <span>Copied {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
