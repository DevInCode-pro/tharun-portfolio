"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, Sparkles, X } from "lucide-react";
import {
  CERTIFICATES,
  NUMBERS_STRIP,
  PROFILE,
  PROJECTS,
  SKILLS_GROUPS,
} from "@/data/portfolio";
import { modalScaleFade } from "@/lib/motion";

interface ChatMessage {
  id: string;
  role: "twin" | "user";
  text: string;
}

interface AiTwinWidgetProps {
  open: boolean;
  onToggle: (next: boolean) => void;
}

const PRESET_QUESTIONS = [
  { label: "LeetCode", query: "LeetCode rating and streak" },
  { label: "Projects", query: "Projects" },
  { label: "Certificates", query: "Certificates" },
  { label: "Contact", query: "Email and links" },
] as const;

// Grounded strictly in src/data/portfolio.ts without inventing any facts.
function getGroundedAnswer(raw: string): string {
  const q = raw.toLowerCase();

  if (
    q.includes("leetcode") ||
    q.includes("rating") ||
    q.includes("streak") ||
    q.includes("rank")
  ) {
    return `${NUMBERS_STRIP[0].label}: ${NUMBERS_STRIP[0].value} (${NUMBERS_STRIP[0].detail}), ${NUMBERS_STRIP[1].label}: ${NUMBERS_STRIP[1].value} (${NUMBERS_STRIP[1].detail}), ${NUMBERS_STRIP[2].label}: ${NUMBERS_STRIP[2].value}. Profile: ${PROFILE.links.leetcode}`;
  }

  if (
    q.includes("project") ||
    q.includes("manhole") ||
    q.includes("dustbin") ||
    q.includes("work")
  ) {
    return PROJECTS.map(
      (p) => `${p.title} (${p.status}) — ${p.built}`
    ).join(" ");
  }

  if (q.includes("cert") || q.includes("course") || q.includes("credly")) {
    const featured = CERTIFICATES.filter((c) => c.featured)
      .map((c) => `${c.title} (${c.issuer})`)
      .join(", ");
    return `${CERTIFICATES.length} total certificates & milestones. Featured: ${featured}.`;
  }

  if (
    q.includes("about") ||
    q.includes("cit") ||
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("explor")
  ) {
    const skills = SKILLS_GROUPS.flatMap((g) => g.items).join(", ");
    return `${PROFILE.education.degree} at ${PROFILE.education.institution} (${PROFILE.education.years}). ${PROFILE.education.coe}. Core stack: ${skills}. Currently exploring: ${PROFILE.exploring.join(", ")}.`;
  }

  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("mail") ||
    q.includes("resume") ||
    q.includes("github") ||
    q.includes("linkedin")
  ) {
    return `Email: ${PROFILE.email} · GitHub: ${PROFILE.links.github} · LinkedIn: ${PROFILE.links.linkedin} · LeetCode: ${PROFILE.links.leetcode}`;
  }

  return `${PROFILE.name} — ${PROFILE.heroSubtitle} Ask about LeetCode, projects, certificates, skills, or contact.`;
}

export function AiTwinWidget({ open, onToggle }: AiTwinWidgetProps) {
  const [input, setInput] = useState("");
  const counterRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      role: "twin",
      text: `${PROFILE.name} — ${PROFILE.heroSubtitle}`,
    },
  ]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const uId = `u-${++counterRef.current}`;
    const tId = `t-${++counterRef.current}`;
    const reply = getGroundedAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: uId, role: "user", text: trimmed },
      { id: tId, role: "twin", text: reply },
    ]);
    setInput("");
  };

  return (
    <div className="fixed right-4 bottom-24 z-40 md:right-6 md:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            variants={reduceMotion ? undefined : modalScaleFade}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            exit={reduceMotion ? undefined : "exit"}
            role="dialog"
            aria-label="Ask AI Twin"
            className="mb-3 flex h-[400px] w-[min(350px,calc(100vw-2rem))] flex-col overflow-hidden rounded-panel border border-border-strong bg-surface/95 card-depth backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" strokeWidth={1.5} />
                <span className="text-14 font-semibold text-text">
                  Ask AI Twin
                </span>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close Ask AI Twin"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill text-text-2 hover:text-text"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4 text-14"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${
                    m.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-card px-3 py-2 ${
                      m.role === "user"
                        ? "bg-text text-bg"
                        : "border border-border bg-surface-2 text-text-2"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 overflow-x-auto border-t border-border px-3 py-2">
              {PRESET_QUESTIONS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => send(chip.query)}
                  className="shrink-0 rounded-pill border border-border bg-surface-2 px-3 py-1 font-mono text-12 text-text-2 transition-colors duration-micro hover:border-border-strong hover:text-text"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-border px-3 py-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Ask a question"
                className="w-full bg-transparent text-14 text-text placeholder:text-text-3 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-pill bg-accent text-white transition-transform duration-micro active:scale-[0.98]"
              >
                <Send className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => onToggle(!open)}
        aria-label="Ask AI Twin"
        className="inline-flex min-h-[44px] items-center gap-2 rounded-pill border border-border-strong bg-surface/95 px-4 text-14 font-medium text-text card-depth backdrop-blur-md transition-all duration-micro ease-standard hover:border-accent active:scale-[0.98]"
      >
        <Sparkles className="h-4 w-4 text-accent" strokeWidth={1.5} />
        <span>Ask AI Twin</span>
      </button>
    </div>
  );
}
