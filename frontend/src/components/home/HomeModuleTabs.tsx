"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Compass,
  Mic,
  Briefcase,
  GraduationCap,
  Check,
  ArrowRight,
  Layers,
} from "lucide-react";

type ModuleTabId = "resume" | "career" | "interview" | "jobs" | "learning";

interface ModuleItem {
  id: ModuleTabId;
  label: string;
  headline: string;
  description: string;
  href: string;
  ctaLabel: string;
  metricTag: string;
  points: string[];
  icon: React.ComponentType<{ className?: string }>;
  previewRows: Array<{ label: string; value: string; status: string }>;
}

const MODULES: ModuleItem[] = [
  {
    id: "resume",
    label: "Resume Studio",
    headline: "Build, audit, and tailor ATS-proof resumes in minutes.",
    description:
      "Write with STAR bullet calibration, run 28 deterministic Workday & Greenhouse format checks, and export clean A4 vector PDFs.",
    href: "/resume",
    ctaLabel: "Open Resume Hub",
    metricTag: "28 Deterministic Checks",
    points: [
      "15 A4 templates engineered against multi-column parser traps",
      "Before/after job-description tailoring grounded in your real facts",
      "Real-time score diagnostics with zero hallucinated metrics",
    ],
    icon: FileText,
    previewRows: [
      { label: "Formatting & Parsing Safety", value: "100%", status: "Passed" },
      { label: "Quantified Impact Bullets", value: "92%", status: "Strong" },
      { label: "Target JD Keyword Overlap", value: "14 / 15", status: "Matched" },
    ],
  },
  {
    id: "career",
    label: "Career OS",
    headline: "Compare roles, simulate skill gaps, and map your next move.",
    description:
      "Turn career goals into a data-backed 4-stage execution roadmap with live INR/USD benchmarks and Proof-of-Skill credentials.",
    href: "/career",
    ctaLabel: "Open Career Studio",
    metricTag: "6D Readiness Engine",
    points: [
      "What-If Skill Simulator showing exact readiness gains before you study",
      "Side-by-side comparison across engineering, product, cloud, and AI tracks",
      "Shareable Proof-of-Skill Passport backed by real repo evidence",
    ],
    icon: Compass,
    previewRows: [
      { label: "Primary Track Alignment", value: "AI Systems", status: "Active" },
      { label: "6-Dimensional Readiness", value: "78 / 100", status: "Calibrated" },
      { label: "Passport Verification", value: "Public Link", status: "Verified" },
    ],
  },
  {
    id: "interview",
    label: "AI Interviewer",
    headline: "Practice 1-on-1 live HR & technical loops without pressure.",
    description:
      "Experience structured 6-stage voice, video, or text conversations with an experienced AI HR partner calibrated to your role.",
    href: "/interview",
    ctaLabel: "Launch Interview Studio",
    metricTag: "6-Stage Live Call",
    points: [
      "Autofetched online questions across DSA, System Design, and Behavioral",
      "Continuous 1-on-1 conversation flow with zero mid-call interruptions",
      "Detailed rubric report highlighting communication & technical gaps",
    ],
    icon: Mic,
    previewRows: [
      { label: "Interviewer Persona", value: "Senior HR Partner", status: "Live" },
      { label: "Question Bank Sync", value: "GitHub & StackEx", status: "Active" },
      { label: "Feedback Breakdown", value: "5 Dimensions", status: "Scored" },
    ],
  },
  {
    id: "jobs",
    label: "Job Discovery",
    headline: "Find matched global opportunities and track every stage.",
    description:
      "Search real openings across Adzuna, Arbeitnow, Remotive, and Jobicy ranked by skill fit alongside an integrated Kanban pipeline.",
    href: "/jobs",
    ctaLabel: "Explore Matched Jobs",
    metricTag: "Multi-Provider Feed",
    points: [
      "Instant compatibility matching against your active resume skills",
      "Filter across 20 discovery sectors, remote modes, and countries",
      "Direct transition from job listing to tailored resume & interview prep",
    ],
    icon: Briefcase,
    previewRows: [
      { label: "Discovery Sources", value: "4 Live APIs", status: "Synced" },
      { label: "Role Match Engine", value: "Skills Matrix", status: "Grounded" },
      { label: "Pipeline Tracker", value: "Kanban Board", status: "Organized" },
    ],
  },
  {
    id: "learning",
    label: "Learning Hub",
    headline: "Close verified skill gaps with structured tracks and capstones.",
    description:
      "Follow free, verified technical courses mapped directly to your missing target-role competencies and capstone labs.",
    href: "/learning",
    ctaLabel: "Browse Learning Hub",
    metricTag: "Curated Pathways",
    points: [
      "Focused skill paths across AI/ML, Systems, Cloud, Full-Stack & Data",
      "Interactive quizzes and practical capstone verification projects",
      "Progress feeds directly into your Career Readiness and Passport",
    ],
    icon: GraduationCap,
    previewRows: [
      { label: "Technical Tracks", value: "6 Core Domains", status: "Curated" },
      { label: "Assessment Quizzes", value: "Instant Check", status: "Included" },
      { label: "Capstone Labs", value: "Repo Verified", status: "Tracked" },
    ],
  },
];

export function HomeModuleTabs() {
  const [activeId, setActiveId] = useState<ModuleTabId>("resume");
  const active = MODULES.find((m) => m.id === activeId) || MODULES[0];

  return (
    <section
      id="platform-modules"
      className="py-10 sm:py-14 bg-[#FAF8FF]/70 dark:bg-ink-900/40 border-b border-border-light dark:border-border-dark select-none text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-ink-950 border border-[#E9E2FF] text-[#6941F5] text-[11px] font-mono font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive Workflow Switcher</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ink-950 dark:text-white tracking-tight m-0 font-display">
              Five specialized workspaces, connected end to end.
            </h2>
          </div>

          {/* Horizontal Pill Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              const isSelected = mod.id === active.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveId(mod.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                    isSelected
                      ? "bg-[#6941F5] text-white shadow-sm border border-[#6941F5]"
                      : "bg-white dark:bg-ink-950 text-[#51607A] border border-[#E9E2FF] hover:text-[#17143F]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{mod.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Module Panel */}
        <div className="rounded-2xl bg-white dark:bg-ink-950 border border-[#E9E2FF] dark:border-border-dark p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-xs">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-wider text-[#6941F5] bg-[#F0ECFF] px-2.5 py-1 rounded-md">
              {active.metricTag}
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#17143F] dark:text-white tracking-tight m-0">
              {active.headline}
            </h3>
            <p className="text-xs sm:text-sm text-[#51607A] dark:text-ink-300 leading-relaxed m-0">
              {active.description}
            </p>
            <ul className="space-y-2 list-none p-0 m-0 pt-1">
              {active.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#17143F] dark:text-ink-200 font-medium">
                  <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold shadow-xs transition-all no-underline"
              >
                <span>{active.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 p-4 sm:p-6 rounded-2xl bg-[#FAF8FF] dark:bg-ink-900 border border-[#E9E2FF] dark:border-border-dark space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#E9E2FF] dark:border-border-dark">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#51607A]">
                {active.label} Telemetry
              </span>
              <span className="font-mono text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Operational
              </span>
            </div>

            {active.previewRows.map((row) => (
              <div
                key={row.label}
                className="p-3.5 rounded-xl bg-white dark:bg-ink-950 border border-[#E9E2FF] dark:border-border-dark flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-[#17143F] dark:text-white">
                    {row.label}
                  </div>
                  <div className="text-[11px] font-mono text-[#6941F5] font-semibold mt-0.5">
                    {row.value}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F0ECFF] text-[#6941F5] font-mono text-[10px] font-bold">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeModuleTabs;
