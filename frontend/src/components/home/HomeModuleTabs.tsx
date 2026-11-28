"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  FileText,
  Compass,
  Mic,
  Briefcase,
  GraduationCap,
  Check,
  ArrowRight,
} from "lucide-react";

type ModuleTabId = "resume" | "career" | "interview" | "jobs" | "learning";

interface ModuleItem {
  id: ModuleTabId;
  num: string;
  label: string;
  headline: string;
  description: string;
  href: string;
  ctaLabel: string;
  metricTag: string;
  points: string[];
  icon: React.ComponentType<{ className?: string }>;
  previewRows: Array<{ label: string; value: string }>;
}

const MODULES: ModuleItem[] = [
  {
    id: "resume",
    num: "01",
    label: "Resume Studio",
    headline: "Draft, audit, and export ATS-proof A4 resumes.",
    description:
      "Write with STAR bullet calibration, run 28 deterministic Workday & Greenhouse format checks, and export vector PDFs.",
    href: "/resume",
    ctaLabel: "Open Resume Hub",
    metricTag: "28 Deterministic Checks",
    points: [
      "15 clean A4 templates free of multi-column parser traps",
      "Line-by-line JD tailoring strictly grounded in real experience",
      "2-pane drafting canvas engineered for distraction-free focus",
    ],
    icon: FileText,
    previewRows: [
      { label: "Parser Safety", value: "100% Clean" },
      { label: "Bullet Impact", value: "STAR Verified" },
      { label: "Export Format", value: "A4 Vector PDF" },
    ],
  },
  {
    id: "career",
    num: "02",
    label: "Career OS",
    headline: "Compare roles, simulate skill gaps, and map next steps.",
    description:
      "Turn role targets into a weighted 6-dimensional readiness baseline with market compensation bands and skill proofs.",
    href: "/career",
    ctaLabel: "Open Career Studio",
    metricTag: "6D Readiness Engine",
    points: [
      "What-If skill toggle previewing score lift before you study",
      "Side-by-side comparison across engineering, product, and AI tracks",
      "Shareable Proof-of-Skill Passport backed by real project artifacts",
    ],
    icon: Compass,
    previewRows: [
      { label: "Active Track", value: "AI Systems" },
      { label: "Composite Fit", value: "6-Factor Rubric" },
      { label: "Compensation View", value: "INR & USD" },
    ],
  },
  {
    id: "interview",
    num: "03",
    label: "AI Interviewer",
    headline: "Practice 1-on-1 HR & technical interviews cleanly.",
    description:
      "Run structured 6-stage voice, video, or text sessions with an experienced HR partner and autofetched engineering banks.",
    href: "/interview",
    ctaLabel: "Open Interview Studio",
    metricTag: "6-Stage Live Call",
    points: [
      "Autofetched questions across Coding, System Design, and STAR Behavioral",
      "Natural 1-on-1 dialogue flow with zero mid-call UI interruptions",
      "Immediate feedback across communication clarity and technical depth",
    ],
    icon: Mic,
    previewRows: [
      { label: "Session Format", value: "Voice / Video / Text" },
      { label: "Question Sync", value: "Live Online Feed" },
      { label: "Rubric Output", value: "5 Dimensions" },
    ],
  },
  {
    id: "jobs",
    num: "04",
    label: "Job Discovery",
    headline: "Discover matched roles and track every application.",
    description:
      "Search aggregated openings ranked directly against your active resume skills alongside an integrated pipeline Kanban.",
    href: "/jobs",
    ctaLabel: "Explore Matched Jobs",
    metricTag: "Multi-Provider Feed",
    points: [
      "Compatibility ranking tied to your active resume skills matrix",
      "Filter cleanly across 20 domains, work modes, and countries",
      "Direct transition from any opening into JD resume tailoring",
    ],
    icon: Briefcase,
    previewRows: [
      { label: "Feed Coverage", value: "4 Live Providers" },
      { label: "Skill Ranking", value: "Resume Grounded" },
      { label: "Pipeline View", value: "Kanban Board" },
    ],
  },
  {
    id: "learning",
    num: "05",
    label: "Learning Hub",
    headline: "Close verified skill gaps with structured tracks.",
    description:
      "Follow curated free technical coursework mapped to your missing role skills, quizzes, and portfolio capstones.",
    href: "/learning",
    ctaLabel: "Browse Learning Hub",
    metricTag: "Curated Pathways",
    points: [
      "Focused skill paths across AI/ML, Systems, Cloud, and Full-Stack",
      "Interactive quizzes and practical capstone verification labs",
      "Completed milestones sync straight to your Career Passport",
    ],
    icon: GraduationCap,
    previewRows: [
      { label: "Curated Library", value: "100+ Free Courses" },
      { label: "Verification", value: "Quizzes & Labs" },
      { label: "Passport Sync", value: "Automatic" },
    ],
  },
];

export function HomeModuleTabs() {
  const [activeId, setActiveId] = useState<ModuleTabId>("resume");
  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="platform-modules"
      className="py-14 sm:py-20 bg-[#FAFAFB] dark:bg-[#0D0D12] border-b border-[#E4E4EA] dark:border-white/10 select-none text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#09090B] dark:text-white tracking-tight m-0">
            Five connected workspaces under one roof.
          </h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] m-0">
            Select a module to inspect how data flows from resume audit to offer.
          </p>
        </div>

        {/* 4 / 8 Vertical Architecture Rail + Showcase Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Vertical Selector */}
          <div className="lg:col-span-4 divide-y divide-[#E4E4EA] dark:divide-white/10 border-t border-b border-[#E4E4EA] dark:border-white/10">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const isSelected = mod.id === active.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  className={`relative w-full py-4 px-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer border-none ${
                    isSelected
                      ? "bg-white dark:bg-[#14141A] text-[#09090B] dark:text-white"
                      : "bg-transparent text-[#52525B] dark:text-[#A1A1AA] hover:text-[#09090B] dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.03]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="module-rail-indicator"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[#5B3FD9]"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 320, damping: 28 }
                      }
                    />
                  )}
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-[11px] font-semibold text-[#71717A] shrink-0">
                      {mod.num}
                    </span>
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? "text-[#5B3FD9] dark:text-[#A78BFA]" : "text-[#71717A]"
                      }`}
                    />
                    <span className="text-sm font-semibold truncate">{mod.label}</span>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      isSelected ? "text-[#09090B] dark:text-white translate-x-0" : "opacity-30 -translate-x-1"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Workspace Specification Panel */}
          <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#111115] border border-[#E4E4EA] dark:border-white/10 p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4EA] dark:border-white/10 pb-5">
              <div>
                <div className="text-xs font-mono font-semibold text-[#5B3FD9] dark:text-[#A78BFA]">
                  {active.metricTag}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#09090B] dark:text-white tracking-tight mt-1 m-0">
                  {active.headline}
                </h3>
              </div>
              <Link
                href={active.href}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#09090B] hover:bg-[#1F1F26] dark:bg-[#5B3FD9] dark:hover:bg-[#4A31B8] text-white text-xs font-semibold transition-colors no-underline whitespace-nowrap"
              >
                <span>{active.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0 max-w-2xl">
              {active.description}
            </p>

            <ul className="space-y-2.5 list-none p-0 m-0">
              {active.points.map((pt) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 text-sm text-[#09090B] dark:text-[#E4E4E7] font-medium"
                >
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#E4E4EA] dark:border-white/10">
              {active.previewRows.map((row) => (
                <div
                  key={row.label}
                  className="p-3.5 rounded-xl bg-[#FAFAFB] dark:bg-white/[0.03] border border-[#E4E4EA] dark:border-white/10"
                >
                  <div className="text-[11px] font-mono text-[#71717A]">{row.label}</div>
                  <div className="text-sm font-bold text-[#09090B] dark:text-white mt-0.5">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeModuleTabs;
