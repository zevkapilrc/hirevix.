"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  FileText,
  Upload,
  Briefcase,
  Compass,
  Mic,
  FileCheck,
  ShieldCheck,
  TrendingUp,
  Bookmark,
  Sparkles,
  ArrowRight,
  Command,
  X,
  User,
  Settings,
  Target,
  LayoutTemplate,
  Building2,
  CreditCard,
  Layers,
  GraduationCap,
} from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

interface CommandItem {
  id: string;
  category: "Resume & Documents" | "Career & Jobs" | "Interview & Skills" | "Account & Enterprise";
  title: string;
  description: string;
  icon: React.ElementType;
  href: string;
  badge?: string;
  shortcut?: string;
}

const COMMAND_LIST: CommandItem[] = [
  {
    id: "analyze-resume",
    category: "Resume & Documents",
    title: "Analyze Resume",
    description: "Deep 28-point ATS diagnostic, scoring and resume intelligence",
    icon: Upload,
    href: "/resume-ai",
    badge: "ATS 99%",
    shortcut: "A",
  },
  {
    id: "create-resume",
    category: "Resume & Documents",
    title: "Open Resume Forge",
    description: "Build an ATS-optimized resume with live canvas editor and verified layouts",
    icon: FileText,
    href: "/resume/builder",
    badge: "Live Builder",
    shortcut: "B",
  },
  {
    id: "templates",
    category: "Resume & Documents",
    title: "Browse 30+ ATS Templates",
    description: "Curated collection of executive, tech, creative and single-column formats",
    icon: LayoutTemplate,
    href: "/templates",
    badge: "Curated",
    shortcut: "T",
  },
  {
    id: "check-ats",
    category: "Resume & Documents",
    title: "Check ATS Compliance (28-Point)",
    description: "Scan formatting, tables, fonts and keyword parse rates against Taleo and Workday",
    icon: ShieldCheck,
    href: "/ats-lab",
    badge: "Diagnostic",
    shortcut: "C",
  },
  {
    id: "generate-cover-letter",
    category: "Resume & Documents",
    title: "Generate Cover Letter",
    description: "AI-tailored cover letter matched to role, company and seniority",
    icon: FileCheck,
    href: "/cover-letter",
    badge: "AI Studio",
    shortcut: "L",
  },
  {
    id: "find-jobs",
    category: "Career & Jobs",
    title: "Find Matching Jobs",
    description: "Browse verified opportunities filtered by candidate match and skill alignment",
    icon: Briefcase,
    href: "/jobs",
    badge: "Job Intelligence",
    shortcut: "J",
  },
  {
    id: "saved-jobs",
    category: "Career & Jobs",
    title: "Open Saved Jobs",
    description: "View shortlisted job applications and interview preparation pipelines",
    icon: Bookmark,
    href: "/saved-jobs",
    shortcut: "S",
  },
  {
    id: "explore-career-path",
    category: "Career & Jobs",
    title: "Continue Career Path",
    description: "Explore 5-year trajectories, stage progression and transition roadmaps",
    icon: Compass,
    href: "/career-path",
    badge: "Roadmap",
    shortcut: "P",
  },
  {
    id: "career-insights",
    category: "Career & Jobs",
    title: "Career Radar & Insights",
    description: "Profile strength, skill growth velocity and industry market demand indices",
    icon: TrendingUp,
    href: "/career-radar",
    shortcut: "R",
  },
  {
    id: "mock-interview",
    category: "Interview & Skills",
    title: "Practice Mock Interview",
    description: "Multi-turn AI interview simulation with real-time rubric feedback",
    icon: Mic,
    href: "/interview",
    badge: "Interview OS",
    shortcut: "I",
  },
  {
    id: "interview-war-room",
    category: "Interview & Skills",
    title: "Open Interview War Room",
    description: "Role-specific interview preparation, company research and defense questions",
    icon: Layers,
    href: "/interview/mock",
    badge: "War Room",
    shortcut: "W",
  },
  {
    id: "skill-gaps",
    category: "Interview & Skills",
    title: "Skill Gap Analysis",
    description: "Identify high-priority missing competencies and targeted learning resources",
    icon: Target,
    href: "/skill-gap",
    badge: "Skills",
    shortcut: "G",
  },
  {
    id: "candidate-profile",
    category: "Account & Enterprise",
    title: "Career Profile",
    description: "Manage skills, verified experience, education and career goals",
    icon: User,
    href: "/profile",
    shortcut: "U",
  },
  {
    id: "settings",
    category: "Account & Enterprise",
    title: "Account Settings",
    description: "Security, notifications, AI preferences and privacy controls",
    icon: Settings,
    href: "/settings",
    shortcut: ",",
  },
  {
    id: "pricing",
    category: "Account & Enterprise",
    title: "Pricing & Plans",
    description: "Compare Free, Pro and Enterprise plans with transparent features",
    icon: CreditCard,
    href: "/pricing",
    shortcut: "$",
  },
  {
    id: "organizations",
    category: "Account & Enterprise",
    title: "Organizations & Campus",
    description: "Enterprise portal for universities, career centers and hiring teams",
    icon: Building2,
    href: "/organizations",
    badge: "Enterprise",
    shortcut: "E",
  },
];

interface GlobalCommandCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalCommandCenter({ isOpen, onClose }: GlobalCommandCenterProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Read verified candidate intelligence from cross-page store
  const candidateProfile = useCareerProfileStore((s) => s.candidateProfile);
  const profileName = candidateProfile?.identity?.name || "Candidate";
  const profileDomain = candidateProfile?.domain?.primaryDomain || "Engineering & Technology";
  const { analysisResult } = useResumeAIStore();

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return COMMAND_LIST;
    const q = query.toLowerCase();
    return COMMAND_LIST.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [query]);

  // Focus input when opened and lock body scroll
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);

      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isOpen]);

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const selected = filteredCommands[selectedIndex];
        if (selected) {
          router.push(selected.href);
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, router, onClose]);

  const handleSelect = (item: CommandItem) => {
    router.push(item.href);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-16 sm:pt-24 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#121212]/50 backdrop-blur-sm"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="relative w-full max-w-2xl bg-white rounded-2xl border border-[#E6E4E0] shadow-2xl overflow-hidden z-10"
          >
            {/* Top Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E7E3F5] bg-[#F8FAFC]">
              <Search size={18} className="text-[#17143F] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command, tool, or search (e.g. 'Analyze resume', 'Practice interview')..."
                className="w-full text-sm text-[#0B1220] placeholder:text-[#51607A] bg-transparent outline-none border-none font-medium"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="p-1 rounded-md text-[#51607A] hover:text-[#0B1220] bg-[#E7E3F5] border-none cursor-pointer"
                  aria-label="Clear search input"
                >
                  <X size={14} />
                </button>
              )}
              <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono text-[#51607A] bg-[#E7E3F5] border border-[#E7E3F5]">
                ESC
              </div>
            </div>

            {/* Profile intelligence quick-strip if available */}
            {analysisResult && (
              <div className="px-4 py-2 bg-[#F0F5FF] border-b border-[#D1E0FF] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-[#17143F] font-medium truncate">
                  <Sparkles size={13} className="text-[#17143F] shrink-0" />
                  <span className="truncate">Active Candidate Intelligence: <strong className="font-semibold">{profileName}</strong> ({profileDomain})</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    router.push("/resume-ai");
                    onClose();
                  }}
                  className="text-[11px] font-semibold text-[#17143F] hover:text-[#6941F5] hover:underline shrink-0 bg-transparent border-none cursor-pointer"
                >
                  View Report →
                </button>
              </div>
            )}

            {/* Command Results List */}
            <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
              {filteredCommands.length === 0 ? (
                <div className="py-12 text-center text-[#51607A] text-xs">
                  No matching tools or commands found for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filteredCommands.map((item, index) => {
                  const Icon = item.icon;
                  const isSelected = index === selectedIndex;

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#EEE9E0] text-[#17143F] border border-[#E7E3F5]"
                          : "hover:bg-[#F8FAFC] text-[#0B1220] border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isSelected ? "bg-[#6941F5] text-white" : "bg-[#E7E3F5] text-[#51607A]"
                          }`}
                        >
                          <Icon size={16} />
                        </div>
                        <div className="truncate">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#0B1220]">{item.title}</span>
                            {item.badge && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-[#EEE9E0] text-[#17143F] border border-[#E7E3F5]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[#51607A] truncate mt-0.5">{item.description}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 ml-3">
                        {item.shortcut && (
                          <span className="hidden sm:inline-flex px-1.5 py-0.5 rounded text-[10px] font-mono text-[#51607A] bg-[#E7E3F5] border border-[#E7E3F5]">
                            {item.shortcut}
                          </span>
                        )}
                        <ArrowRight size={13} className={isSelected ? "text-[#17143F]" : "text-[#E7E3F5]"} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Bottom Keyboard Hint Bar */}
            <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#E7E3F5] flex items-center justify-between text-[11px] text-[#51607A]">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-white border border-[#E7E3F5] rounded font-mono text-[9px] text-[#0B1220]">↑</kbd>
                  <kbd className="px-1 py-0.5 bg-white border border-[#E7E3F5] rounded font-mono text-[9px] text-[#0B1220]">↓</kbd>
                  to navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-white border border-[#E7E3F5] rounded font-mono text-[9px] text-[#0B1220]">↵</kbd>
                  to select
                </span>
              </div>
              <span className="font-semibold text-[#17143F] flex items-center gap-1">
                <Command size={11} /> HIREVIX Command Center
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/**
 * Universal Command Center Modal for RootLayout:
 * Automatically listens for ⌘K / Ctrl+K and the 'open-command-center' custom event.
 */
export function GlobalCommandCenterUniversal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };

    const handleCustomOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-center", handleCustomOpen);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-center", handleCustomOpen);
    };
  }, []);

  return <GlobalCommandCenter isOpen={isOpen} onClose={() => setIsOpen(false)} />;
}

export default GlobalCommandCenter;
