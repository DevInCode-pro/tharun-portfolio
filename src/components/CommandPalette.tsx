"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  Copy,
  FileText,
  FolderGit2,
  GitBranch,
  Home,
  Layers,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";
import { modalScaleFade } from "@/lib/motion";

type CommandGroup = "Navigate" | "Projects" | "Links" | "Theme";

interface CommandEntry {
  id: string;
  label: string;
  group: CommandGroup;
  keywords: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
  onOpenTwin: () => void;
}

// Simple fuzzy subsequence + substring matcher for instant client-side filtering.
function fuzzyMatch(query: string, text: string): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return true;
  const target = text.toLowerCase();
  if (target.includes(q)) return true;
  let qi = 0;
  for (let ti = 0; ti < target.length && qi < q.length; ti++) {
    if (target[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}

const GROUP_ORDER: CommandGroup[] = ["Navigate", "Projects", "Links", "Theme"];

export function CommandPalette({
  open,
  onClose,
  onCopyEmail,
  onOpenTwin,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const closePalette = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  const entries: CommandEntry[] = useMemo(() => {
    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      closePalette();
    };

    const setTheme = (mode: "dark" | "light" | "toggle") => {
      const nextDark =
        mode === "toggle"
          ? !document.documentElement.classList.contains("dark")
          : mode === "dark";
      document.documentElement.classList.toggle("dark", nextDark);
      try {
        window.localStorage.setItem("portfolio-theme", nextDark ? "dark" : "light");
      } catch {
        // Ignore storage errors.
      }
      closePalette();
    };

    const projectItems: CommandEntry[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      label: project.title,
      group: "Projects",
      keywords: `${project.status} ${project.stack.join(" ")}`,
      shortcut: project.githubUrl ? "Repo" : "Section",
      icon: <FolderGit2 className="h-4 w-4 text-accent" strokeWidth={1.5} />,
      run: () => {
        if (project.githubUrl) {
          window.open(project.githubUrl, "_blank", "noopener,noreferrer");
          closePalette();
        } else {
          scrollTo("projects");
        }
      },
    }));

    return [
      {
        id: "nav-home",
        label: "Home",
        group: "Navigate",
        keywords: "hero top intro",
        shortcut: "#home",
        icon: <Home className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => scrollTo("home"),
      },
      {
        id: "nav-bento",
        label: "Highlights",
        group: "Navigate",
        keywords: "bento leetcode stats education skills",
        shortcut: "#bento",
        icon: <Layers className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => scrollTo("bento"),
      },
      {
        id: "nav-projects",
        label: "Projects",
        group: "Navigate",
        keywords: "work prototypes",
        shortcut: "#projects",
        icon: <FolderGit2 className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => scrollTo("projects"),
      },
      {
        id: "nav-about",
        label: "About",
        group: "Navigate",
        keywords: "bio cit chennai exploring",
        shortcut: "#about",
        icon: <User className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => scrollTo("about"),
      },
      {
        id: "nav-certs",
        label: "Certificates",
        group: "Navigate",
        keywords: "courses credly aws cisco ibm",
        shortcut: "#certifications",
        icon: <Award className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => scrollTo("certifications"),
      },
      {
        id: "nav-contact",
        label: "Contact",
        group: "Navigate",
        keywords: "email footer",
        shortcut: "#contact",
        icon: <Mail className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => scrollTo("contact"),
      },
      ...projectItems,
      {
        id: "link-copy-email",
        label: `Copy email (${PROFILE.email})`,
        group: "Links",
        keywords: "mail contact clipboard",
        shortcut: "Copy",
        icon: <Copy className="h-4 w-4 text-accent" strokeWidth={1.5} />,
        run: () => {
          onCopyEmail();
          closePalette();
        },
      },
      {
        id: "link-resume",
        label: "Download Resume",
        group: "Links",
        keywords: "pdf cv",
        shortcut: "PDF",
        icon: <FileText className="h-4 w-4 text-accent" strokeWidth={1.5} />,
        run: () => {
          const a = document.createElement("a");
          a.href = PROFILE.resumePath;
          a.download = "Tharun_Dev_D_Resume.pdf";
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.click();
          closePalette();
        },
      },
      {
        id: "link-twin",
        label: "Ask AI Twin",
        group: "Links",
        keywords: "chat assistant questions",
        shortcut: "Open",
        icon: <Sparkles className="h-4 w-4 text-accent" strokeWidth={1.5} />,
        run: () => {
          closePalette();
          onOpenTwin();
        },
      },
      {
        id: "link-github",
        label: "GitHub",
        group: "Links",
        keywords: "DevInCode-pro code",
        shortcut: "↗",
        icon: <GitBranch className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => {
          window.open(PROFILE.links.github, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        id: "link-linkedin",
        label: "LinkedIn",
        group: "Links",
        keywords: "profile network",
        shortcut: "↗",
        icon: <Briefcase className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => {
          window.open(PROFILE.links.linkedin, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        id: "link-leetcode",
        label: "LeetCode",
        group: "Links",
        keywords: "THARUN_DEV_666 2064 knight",
        shortcut: "↗",
        icon: <Code2 className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => {
          window.open(PROFILE.links.leetcode, "_blank", "noopener,noreferrer");
          closePalette();
        },
      },
      {
        id: "theme-toggle",
        label: "Toggle dark / light mode",
        group: "Theme",
        keywords: "appearance color theme",
        shortcut: "Switch",
        icon: <Sun className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => setTheme("toggle"),
      },
      {
        id: "theme-dark",
        label: "Switch to dark mode",
        group: "Theme",
        keywords: "night",
        icon: <Moon className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => setTheme("dark"),
      },
      {
        id: "theme-light",
        label: "Switch to light mode",
        group: "Theme",
        keywords: "day",
        icon: <Sun className="h-4 w-4 text-text-2" strokeWidth={1.5} />,
        run: () => setTheme("light"),
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onCopyEmail, onOpenTwin]);

  const filtered = useMemo(
    () =>
      entries.filter((entry) =>
        fuzzyMatch(query, `${entry.group} ${entry.label} ${entry.keywords}`)
      ),
    [entries, query]
  );

  const grouped = useMemo(() => {
    const map = new Map<CommandGroup, CommandEntry[]>();
    for (const group of GROUP_ORDER) {
      const items = filtered.filter((item) => item.group === group);
      if (items.length > 0) map.set(group, items);
    }
    return map;
  }, [filtered]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 16);
    return () => clearTimeout(t);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      closePalette();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-20 backdrop-blur-md md:pt-28"
        >
          <motion.div
            variants={reduceMotion ? undefined : modalScaleFade}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            exit={reduceMotion ? undefined : "exit"}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-panel border border-border-strong bg-surface/95 card-depth backdrop-blur-md"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="h-4 w-4 text-accent" strokeWidth={1.5} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search commands, projects, links..."
                aria-label="Search commands"
                className="w-full bg-transparent text-14 text-text placeholder:text-text-3 focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close Command Palette"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-pill text-text-2 transition-colors duration-micro hover:text-text"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-3">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-12 text-text-3">
                  No results
                </p>
              ) : (
                Array.from(grouped.entries()).map(([group, groupItems]) => (
                  <div key={group} className="mb-3 last:mb-0">
                    <p className="px-3 py-1 font-mono text-12 uppercase tracking-[0.08em] text-text-3">
                      {group}
                    </p>
                    <ul className="space-y-1">
                      {groupItems.map((entry) => {
                        const idx = filtered.indexOf(entry);
                        const isSelected = idx === activeIndex;
                        return (
                          <li key={entry.id}>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveIndex(idx)}
                              onClick={entry.run}
                              className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-card px-3 text-left text-14 transition-colors duration-micro ${
                                isSelected
                                  ? "bg-accent-soft text-text"
                                  : "text-text-2 hover:bg-surface-2 hover:text-text"
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                {entry.icon}
                                <span>{entry.label}</span>
                              </span>
                              {entry.shortcut && (
                                <kbd className="rounded-sm border border-border bg-surface-2 px-2 py-0.5 font-mono text-12 text-text-3">
                                  {entry.shortcut}
                                </kbd>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-surface-2 px-4 py-2 font-mono text-12 text-text-3">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
