"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FileText,
  Compass,
  Target,
  Mic,
  Sparkles,
  LayoutDashboard,
  Settings,
  Building2,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
  X,
  Command
} from "lucide-react";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Resume & ATS" | "Career & Jobs" | "Interview Arena" | "Enterprise";
  icon: React.ElementType;
  href?: string;
  action?: () => void;
  badge?: string;
}

export default function GlobalCommandPalette({
  isOpen,
  onClose,
  onOpenHelix,
}: {
  isOpen: boolean;
  onClose: () => void;
  onOpenHelix?: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const COMMANDS: CommandItem[] = [
    { id: "dash", title: "Career Command Center Dashboard", category: "Navigation", icon: LayoutDashboard, href: "/dashboard" },
    { id: "helix", title: "Ask Helix AI Career Copilot", category: "Navigation", icon: Sparkles, badge: "AI Copilot", action: () => { onClose(); onOpenHelix?.(); } },
    { id: "radar", title: "Open Career Path & 5-Year Trajectories", category: "Career & Jobs", icon: Compass, href: "/career-path" },
    { id: "jobs", title: "Scan High-Match Jobs", category: "Career & Jobs", icon: Target, href: "/job-match", badge: "Live Index" },
    { id: "resume_ai", title: "28-Point Deterministic ATS Resume Audit", category: "Resume & ATS", icon: ShieldCheck, href: "/resume-ai" },
    { id: "resume_builder", title: "Resume Forge Builder", category: "Resume & ATS", icon: FileText, href: "/resume/builder" },
    { id: "interview", title: "Enter 15 Multi-Turn AI Interview Arenas", category: "Interview Arena", icon: Mic, href: "/interview" },
    { id: "growth", title: "Skill DNA & Milestone Roadmap", category: "Career & Jobs", icon: GraduationCap, href: "/learning-hub" },
    { id: "institution", title: "University & Cohort Placement Intelligence", category: "Enterprise", icon: Building2, href: "/institution" },
    { id: "admin", title: "Enterprise Admin & AI Cost Center", category: "Enterprise", icon: Command, href: "/admin" },
    { id: "settings", title: "Account Security & Privacy Settings", category: "Navigation", icon: Settings, href: "/settings" },
  ];

  const filtered = COMMANDS.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSelect = (item: CommandItem) => {
    onClose();
    if (item.action) {
      item.action();
    } else if (item.href) {
      router.push(item.href);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 px-4 bg-black/40 backdrop-blur-[8px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full max-w-2xl rounded-[28px] bg-[var(--surface)] border border-[var(--hairline)] shadow-modal overflow-hidden flex flex-col"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--hairline)] bg-[var(--bg-alt)]/60">
              <Search size={18} className="text-wine-600 stroke-[1.5] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
                placeholder="Search commands, jobs, resumes, interview arenas, or type a query... (⌘K)"
                className="w-full bg-transparent border-none outline-none text-[15px] text-[var(--text)] placeholder:[var(--text-3)] font-normal"
              />
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-[var(--text-3)] hover:text-[var(--text)] border-none bg-transparent cursor-pointer transition-colors"
                aria-label="Close command palette"
              >
                <X size={16} className="stroke-[1.5]" />
              </button>
            </div>

            {/* Filtered Commands List */}
            <div className="max-h-[380px] overflow-y-auto p-2 divide-y divide-[var(--hairline)]">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-[var(--text-3)] text-sm">
                  No matching commands or destinations found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = selectedIdx === idx;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIdx(idx)}
                      className={`flex items-center justify-between px-4 py-3 rounded-2xl cursor-pointer transition-all ${
                        isSelected
                          ? "bg-wine-50 dark:bg-wine-950/40 text-wine-700 dark:text-wine-300"
                          : "text-[var(--text)] hover:bg-[var(--bg-alt)]"
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-wine-600 text-white"
                            : "bg-[var(--bg-alt)] text-[var(--text-2)] border border-[var(--hairline)]"
                        }`}>
                          <Icon size={16} strokeWidth={1.5} />
                        </div>
                        <div>
                          <div className="text-[14px] font-medium leading-tight">{item.title}</div>
                          <div className="text-[11px] font-mono text-[var(--text-3)] mt-0.5">{item.category}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        {item.badge && (
                          <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-wine-50 text-wine-700 border border-wine-100 dark:bg-wine-950/40 dark:text-wine-300 dark:border-wine-900/30">
                            {item.badge}
                          </span>
                        )}
                        <ArrowRight size={14} className={`stroke-[1.5] ${isSelected ? "text-wine-600 dark:text-wine-400" : "text-[var(--disabled)]"}`} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Keyboard Shortcut Hints */}
            <div className="flex items-center justify-between px-5 py-2.5 bg-[var(--bg-alt)] border-t border-[var(--hairline)] text-[11px] font-mono text-[var(--text-3)]">
              <span>Navigate with <strong className="text-[var(--text)] font-semibold">↑ / ↓</strong></span>
              <span>Select with <strong className="text-[var(--text)] font-semibold">↵ Enter</strong></span>
              <span>Close with <strong className="text-[var(--text)] font-semibold">Esc</strong></span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
