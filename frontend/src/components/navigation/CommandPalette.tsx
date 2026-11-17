"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  FileText,
  Palette,
  Compass,
  Mic,
  Briefcase,
  GraduationCap,
  Sparkles,
  ArrowRight,
  X,
  Settings,
  User,
  CreditCard,
  Target,
  Route,
  ShieldCheck,
  BrainCircuit,
  FolderGit2,
  Send,
  Kanban,
  BookOpen,
  Wrench,
  PenTool,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  title: string;
  category: "Resume" | "Templates" | "Career" | "Interview" | "Jobs" | "Learning" | "Tools" | "Account";
  href: string;
  icon: React.ElementType;
  description: string;
}

const COMMAND_REGISTRY: CommandItem[] = [
  // ── Resume
  { id: "resume-build", title: "Build Resume", category: "Resume", href: "/resume/builder", icon: FileText, description: "Structured A4 live canvas editor with STAR bullet suggestions" },
  { id: "resume-analyze", title: "Analyze Resume (ATS Scorer)", category: "Resume", href: "/resume/analyzer", icon: FileText, description: "28-point deterministic ATS diagnostic and line-by-line feedback" },
  { id: "resume-tailor", title: "Tailor Resume to Job", category: "Resume", href: "/resume/tailor", icon: FileText, description: "Side-by-side keyword match and bullet diff suggestions" },
  { id: "resume-my", title: "My Resumes", category: "Resume", href: "/resume/my-resumes", icon: FolderGit2, description: "Manage saved resume drafts, versions, and PDF exports" },

  // ── Templates
  { id: "tpl-resume", title: "Resume Templates", category: "Templates", href: "/templates/resume", icon: Palette, description: "15 production ATS-compliant layouts across single and double columns" },
  { id: "tpl-cl", title: "Cover Letter Templates", category: "Templates", href: "/templates/cover-letter", icon: Palette, description: "Matching cover letter designs that cite genuine metrics" },
  { id: "tpl-jd", title: "Job Description Templates", category: "Templates", href: "/templates/job-description", icon: Palette, description: "Industry-standard benchmark job criteria and role taxonomies" },
  { id: "tpl-brand", title: "Professional Branding", category: "Templates", href: "/templates/professional-branding", icon: Palette, description: "LinkedIn headline, biographical, and executive summary frameworks" },

  // ── Career
  { id: "career-explorer", title: "Career Explorer", category: "Career", href: "/career/explorer", icon: Compass, description: "Compare target roles, required competencies, and salary benchmarks" },
  { id: "career-roadmap", title: "Career Roadmap", category: "Career", href: "/career/roadmap", icon: Route, description: "Milestone-driven trajectory from your current level to target position" },
  { id: "career-twin", title: "Career Twin", category: "Career", href: "/career/twin", icon: BrainCircuit, description: "Grounded AI career advisory calibrated against real hiring criteria" },
  { id: "career-passport", title: "Proof of Skill Passport", category: "Career", href: "/career/skill-passport", icon: ShieldCheck, description: "Verifiable credentials backed by project artifacts and STAR proofs" },
  { id: "career-missions", title: "Adaptive Career Missions", category: "Career", href: "/career/missions", icon: Target, description: "Weekly actionable career challenges to close skill gaps" },

  // ── Interview
  { id: "interview-overview", title: "Interview Overview", category: "Interview", href: "/interview", icon: Mic, description: "Interview readiness scores and session telemetry" },
  { id: "interview-questions", title: "Question Bank", category: "Interview", href: "/interview/questions", icon: Mic, description: "1,000+ curated technical, behavioral, and system design questions" },
  { id: "interview-prep", title: "Interview Preparation (STAR)", category: "Interview", href: "/interview/prep", icon: BookOpen, description: "Craft verifiable answers using structured STAR worksheets" },
  { id: "interview-mock", title: "Mock Interview Simulator", category: "Interview", href: "/interview/mock", icon: Mic, description: "Real-time AI voice/text evaluation loop with instant telemetry" },

  // ── Jobs
  { id: "jobs-find", title: "Find Jobs", category: "Jobs", href: "/jobs", icon: Briefcase, description: "Match-scored job openings with transparent criteria" },
  { id: "jobs-saved", title: "Saved Jobs", category: "Jobs", href: "/jobs/saved", icon: Briefcase, description: "Bookmarked opportunities and status monitoring" },
  { id: "jobs-apps", title: "My Applications", category: "Jobs", href: "/jobs/applications", icon: Send, description: "Chronological log of submitted applications and tailored versions" },
  { id: "jobs-tracker", title: "Application Tracker (Kanban)", category: "Jobs", href: "/jobs/tracker", icon: Kanban, description: "Visual drag-and-drop pipeline from Saved to Interview and Offer" },

  // ── Learning
  { id: "learning-hub", title: "Explore Learning", category: "Learning", href: "/learning", icon: GraduationCap, description: "Skill-focused directory to close identified competencies" },
  { id: "learning-courses", title: "Courses Catalog", category: "Learning", href: "/learning/courses", icon: BookOpen, description: "Verified courses and certifications across high-demand domains" },
  { id: "learning-paths", title: "Learning Paths", category: "Learning", href: "/learning/paths", icon: Route, description: "End-to-end role transition tracks designed for verified progress" },
  { id: "learning-my", title: "My Learning", category: "Learning", href: "/learning/my-learning", icon: GraduationCap, description: "Track active courses, milestones, and weekly study streak" },

  // ── Tools
  { id: "tools-all", title: "All Career Tools", category: "Tools", href: "/tools", icon: Wrench, description: "Complete directory of standalone career utilities" },
  { id: "tools-resume", title: "Resume Tools", category: "Tools", href: "/tools/resume", icon: FileText, description: "Bullet point rewriter, action verbs, and executive summary generator" },
  { id: "tools-writing", title: "Writing Tools", category: "Tools", href: "/tools/writing", icon: PenTool, description: "Outreach emails, LinkedIn bio drafter, and recommendations" },
  { id: "tools-career", title: "Career Development Tools", category: "Tools", href: "/tools/career", icon: TrendingUp, description: "Career trajectory forecaster, skill gap calculator, and rubrics" },
  { id: "tools-job", title: "Job Search Tools", category: "Tools", href: "/tools/job", icon: Briefcase, description: "Salary counter-offer drafter and offer comparison matrix" },
  { id: "tools-interview", title: "Interview Tools", category: "Tools", href: "/tools/interview", icon: Mic, description: "STAR story formulator and behavioral question predictor" },

  // ── Account
  { id: "acc-dash", title: "Career Dashboard", category: "Account", href: "/dashboard", icon: Sparkles, description: "Career Strength score, Next Best Action, and weekly trajectory" },
  { id: "acc-profile", title: "My Profile", category: "Account", href: "/profile", icon: User, description: "Candidate career profile, experience history, and target roles" },
  { id: "acc-settings", title: "Settings", category: "Account", href: "/settings", icon: Settings, description: "Account security, notification preferences, and privacy controls" },
  { id: "acc-pricing", title: "Plan & Billing", category: "Account", href: "/pricing", icon: CreditCard, description: "Free vs Pro subscription tiers and verified UPI billing" },
];

export function CommandPalette({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          const event = new CustomEvent("open-command-palette");
          window.dispatchEvent(event);
        }
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const filteredItems = COMMAND_REGISTRY.filter((item) => {
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });

  const handleSelect = (item: CommandItem) => {
    onClose();
    router.push(item.href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredItems[selectedIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-ink-950/60 backdrop-blur-sm select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark shadow-2xl overflow-hidden text-left"
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-light dark:border-border-dark">
          <Search className="w-5 h-5 text-violet-600 dark:text-violet-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Type a command, tool or page name..."
            className="w-full bg-transparent border-none outline-none text-sm text-ink-950 dark:text-white placeholder:text-ink-400"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold text-ink-500 bg-lavender-50 dark:bg-ink-900 border border-border-light dark:border-border-dark rounded-md">
            ESC
          </kbd>
          <button
            type="button"
            onClick={onClose}
            className="sm:hidden text-ink-400 hover:text-ink-950 bg-transparent border-none cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2 divide-y divide-border-light/40 dark:divide-border-dark/40">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-xs text-ink-400">
              No pages or tools matching &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;

              return (
                <div
                  key={item.id}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={cn(
                    "flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all",
                    isSelected
                      ? "bg-lavender-100 dark:bg-ink-900 text-violet-700 dark:text-violet-300"
                      : "text-ink-950 dark:text-white hover:bg-lavender-50 dark:hover:bg-ink-900/60"
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs",
                        isSelected
                          ? "bg-violet-600 text-white"
                          : "bg-lavender-100 dark:bg-ink-900 text-violet-600 dark:text-violet-400"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-tight truncate">{item.title}</div>
                      <div className="text-[11px] text-ink-500 leading-tight mt-0.5 line-clamp-1">
                        {item.description}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white dark:bg-ink-950 border border-border-light dark:border-border-dark text-ink-500">
                      {item.category}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-violet-400" />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-4 py-2.5 bg-lavender-50/60 dark:bg-ink-900 border-t border-border-light dark:border-border-dark flex items-center justify-between text-[11px] text-ink-500">
          <span>Use ↑↓ arrows to navigate, Enter to select</span>
          <span className="font-mono text-violet-600 font-semibold">⌘K Quick Command</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
