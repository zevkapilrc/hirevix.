"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  CheckSquare,
  Mic,
  Compass,
  Briefcase,
  Check,
  ArrowRight,
} from "lucide-react";

interface WorkspaceTool {
  id: string;
  label: string;
  icon: React.ElementType;
  headline: string;
  description: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  mockDisplay: React.ReactNode;
}

const WORKSPACE_TOOLS: WorkspaceTool[] = [
  {
    id: "builder",
    label: "Resume Builder",
    icon: FileText,
    headline: "Modular single-column builder with real-time vector PDF preview.",
    description: "Reorder career milestones, customize typography weights, and preview pixel-perfect A4 geometry with zero layout shift.",
    bullets: [
      "15+ single-column ATS templates with verified font glyph encoding.",
      "Live drag-and-drop section hierarchy reordering.",
      "One-click vector PDF download with selectable text layers.",
    ],
    ctaLabel: "Open Resume Builder",
    ctaHref: "/resume/builder",
    mockDisplay: (
      <div className="space-y-3 font-mono text-xs">
        <div className="flex justify-between items-center pb-2 border-b border-[var(--hairline)]">
          <span className="font-semibold text-[var(--text-1)]">Resume Studio Engine</span>
          <span className="text-[10px] text-[var(--status-success)]">Vector Engine Active</span>
        </div>
        <div className="p-3 rounded-xl bg-[var(--surface-alt)] space-y-1.5 text-[11px] text-[var(--text-2)] font-sans">
          <div className="font-semibold text-[var(--text-1)]">Senior Backend Developer</div>
          <div>Razorpay &bull; 2022 to Present</div>
          <div className="text-[10px] text-[var(--text-3)]">&bull; Single-column linear flow calibrated</div>
        </div>
      </div>
    ),
  },
  {
    id: "checker",
    label: "Resume Checker",
    icon: ShieldCheck,
    headline: "28-point mathematical audit before submitting applications.",
    description: "Know your resume passes Workday, Greenhouse, and Taleo before recruiter screening.",
    bullets: [
      "Tests optical character recognition and glyph encodings.",
      "Evaluates keyword density without penalty risk.",
      "Identifies unindexed contact data trapped in headers.",
    ],
    ctaLabel: "Run 28-Point Audit",
    ctaHref: "/resume-ai",
    mockDisplay: (
      <div className="space-y-3 font-mono text-xs">
        <div className="flex justify-between items-center pb-2 border-b border-[var(--hairline)]">
          <span className="font-semibold text-[var(--text-1)]">Audit Diagnostics</span>
          <span className="text-sm font-bold text-[var(--status-success)]">94 / 100</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[10px]">
          <div className="p-2 rounded-lg bg-[var(--status-success-bg)] text-[var(--status-success)]">Geometry: 100% Pass</div>
          <div className="p-2 rounded-lg bg-[var(--status-success-bg)] text-[var(--status-success)]">Glyphs: 100% Valid</div>
        </div>
      </div>
    ),
  },
  {
    id: "cover-letter",
    label: "Cover Letter",
    icon: Sparkles,
    headline: "Evidence-grounded cover letters tailored to target requisitions.",
    description: "Generates tailored cover letters aligned with the specific technical pain points described in job postings.",
    bullets: [
      "Draws strictly from your actual resume accomplishments.",
      "Connects past metrics to the hiring team's stated goals.",
      "Includes identical design headers for matching application sets.",
    ],
    ctaLabel: "Draft Cover Letter",
    ctaHref: "/templates?category=cover-letter",
    mockDisplay: (
      <div className="space-y-2.5 text-xs text-left">
        <div className="text-[10px] font-mono text-[var(--text-3)] uppercase">Tailored Cover Letter</div>
        <p className="p-3 rounded-xl bg-[var(--surface-alt)] text-[11px] text-[var(--text-2)] leading-relaxed m-0 italic">
          &ldquo;Dear Engineering Hiring Team, having scaled idempotent payment pipelines to 2.4B events at Stripe, I am excited to apply for your Infrastructure Lead role...&rdquo;
        </p>
      </div>
    ),
  },
  {
    id: "import-resume",
    label: "Import Resume",
    icon: UploadCloud,
    headline: "Universal intake for existing PDF, DOCX, and LinkedIn exports.",
    description: "Upload any existing resume. Our 8-stage pipeline parses unstructured text into modular, editable fields.",
    bullets: [
      "Supports PDF, DOCX, and DOC up to 10MB.",
      "AES-256 encrypted multi-tenant data isolation.",
      "Never used to train public machine learning models.",
    ],
    ctaLabel: "Import Existing Resume",
    ctaHref: "/resume-ai",
    mockDisplay: (
      <div className="p-5 rounded-xl border border-dashed border-[var(--wine-400)] text-center space-y-2">
        <UploadCloud size={24} className="mx-auto text-[var(--wine-600)]" />
        <div className="text-xs font-semibold text-[var(--text-1)]">Drag and drop resume here</div>
        <div className="text-[10px] text-[var(--text-3)] font-mono">PDF, DOCX up to 10MB</div>
      </div>
    ),
  },
  {
    id: "job-tracker",
    label: "Job Tracker",
    icon: CheckSquare,
    headline: "Kanban pipeline to manage applications from Wishlist to Offer.",
    description: "Organize applications across stages with automated reminders, interview dates, and salary notes.",
    bullets: [
      "Custom columns for Wishlist, Applied, Screening, Technical, and Offer.",
      "Salary and compensation tracking with equity notes.",
      "Linked directly to tailored resume variations for each company.",
    ],
    ctaLabel: "Open Job Tracker",
    ctaHref: "/jobs",
    mockDisplay: (
      <div className="grid grid-cols-3 gap-2 text-[10px] font-mono text-center">
        <div className="p-2 rounded-lg bg-[var(--surface-alt)]">Wishlist (4)</div>
        <div className="p-2 rounded-lg bg-[var(--wine-50)] text-[var(--wine-800)] font-semibold">Technical (2)</div>
        <div className="p-2 rounded-lg bg-[var(--status-success-bg)] text-[var(--status-success)] font-semibold">Offer (1)</div>
      </div>
    ),
  },
  {
    id: "interview-arena",
    label: "Interview Arena",
    icon: Mic,
    headline: "Simulate tough technical and behavioral rounds before recruiter calls.",
    description: "Calibrated to the STAR framework (Situation, Task, Action, Result) to defend architectural tradeoffs under pressure.",
    bullets: [
      "Role-specific prompt scenarios for Senior, Staff, and Tech Lead roles.",
      "Real-time rubrics assessing clarity, depth, and quantifiable outcomes.",
      "Immediate corrective suggestions before real recruiter screens.",
    ],
    ctaLabel: "Enter Interview Arena",
    ctaHref: "/interview",
    mockDisplay: (
      <div className="space-y-2 text-xs text-left">
        <div className="text-[10px] font-mono text-[var(--wine-700)] uppercase font-semibold">STAR Evaluation Console</div>
        <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] text-[11px] text-[var(--text-2)]">
          &ldquo;Explain a production outage you containment-tested under load.&rdquo;
        </div>
        <div className="text-[10px] text-[var(--status-success)] font-mono">Rating: 92/100 STAR Compliance</div>
      </div>
    ),
  },
  {
    id: "career-radar",
    label: "Career Radar",
    icon: Compass,
    headline: "Track multi-dimensional readiness across 5 engineering competencies.",
    description: "Visualize where you stand compared to industry benchmarks for your target seniority level.",
    bullets: [
      "Benchmarks Architecture, System Design, DevOps, API Design, and Leadership.",
      "Targeted competency milestone recommendations.",
      "Dynamic trajectory simulations for career pivots.",
    ],
    ctaLabel: "Inspect Career Radar",
    ctaHref: "/career-path",
    mockDisplay: (
      <div className="space-y-2 text-xs">
        <div className="flex justify-between text-[11px] font-mono">
          <span className="text-[var(--text-1)]">Staff Readiness</span>
          <span className="text-[var(--wine-600)] font-bold">91%</span>
        </div>
        <div className="h-2 w-full bg-[var(--hairline)] rounded-full overflow-hidden">
          <div className="h-full bg-[var(--wine-600)] rounded-full w-[91%]" />
        </div>
        <div className="text-[10px] text-[var(--text-3)] font-mono">Next milestone: Distributed Consensus</div>
      </div>
    ),
  },
  {
    id: "job-matching",
    label: "Job Matching",
    icon: Briefcase,
    headline: "Live requisition calibration with keyword found/missing scoring.",
    description: "Matches your verified competencies against current open requisitions across top tech teams.",
    bullets: [
      "Semantic similarity scoring grounded in actual project deliverables.",
      "Highlight missing hard skill prerequisites before applying.",
      "Direct one-click tailoring for each open requisition.",
    ],
    ctaLabel: "Explore Job Matches",
    ctaHref: "/jobs",
    mockDisplay: (
      <div className="space-y-2 text-xs text-left">
        <div className="flex justify-between items-center text-[11px]">
          <span className="font-semibold text-[var(--text-1)]">Razorpay &bull; SDE 2</span>
          <span className="text-[var(--status-success)] font-mono font-bold">96% Match</span>
        </div>
        <div className="text-[10px] text-[var(--text-3)] font-mono">Matched: Go, Kafka, PostgreSQL, Distributed Systems</div>
      </div>
    ),
  },
];

export function WholeJobSearchSection() {
  const [activeTabId, setActiveTabId] = useState("builder");
  const activeTool = WORKSPACE_TOOLS.find((t) => t.id === activeTabId) || WORKSPACE_TOOLS[0];

  return (
    <section
      id="whole-job-search"
      className="py-20 lg:py-28 bg-[var(--surface-alt)] border-b border-[var(--hairline)] select-none"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3.5">
            Unified Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
            One place for your whole job search.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] max-w-2xl mx-auto leading-relaxed">
            Instead of stitching together disconnected tools, Hirevix manages your entire career progression in a single connected workflow.
          </p>
        </div>

        {/* Horizontal Pill Tabs with Sliding Wine Indicator */}
        <div className="flex items-center justify-start lg:justify-center gap-1.5 overflow-x-auto pb-4 mb-10 no-scrollbar scroll-smooth">
          {WORKSPACE_TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTabId === tool.id;

            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTabId(tool.id)}
                className={`relative px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border-none flex items-center gap-1.5 min-h-[38px] ${
                  isActive
                    ? "text-white"
                    : "text-[var(--text-2)] hover:text-[var(--text-1)] bg-[var(--surface)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePillTab"
                    className="absolute inset-0 rounded-full bg-[var(--wine-600)] shadow-soft"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon size={14} strokeWidth={1.5} />
                  <span>{tool.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Panel Swapping with Animation */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
              className="rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-10 shadow-soft grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left"
            >
              {/* Left Column: Description, Bullets & CTA (7 Cols) */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[var(--text-1)] tracking-tight leading-snug m-0">
                    {activeTool.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-2)] leading-relaxed mt-2 m-0">
                    {activeTool.description}
                  </p>
                </div>

                {/* 3 Bullets */}
                <ul className="space-y-2.5 list-none p-0 m-0">
                  {activeTool.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-1)]">
                      <div className="w-4 h-4 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center shrink-0 mt-0.5 border border-[var(--status-success)]/20">
                        <Check size={10} strokeWidth={2.5} />
                      </div>
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className="pt-2">
                  <Link
                    href={activeTool.ctaHref}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] active:bg-[var(--wine-800)] text-white text-xs font-semibold shadow-soft transition-all no-underline min-h-[40px]"
                  >
                    <span>{activeTool.ctaLabel}</span>
                    <ArrowRight size={13} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>

              {/* Right Column: Visual Preview Simulation (5 Cols) */}
              <div className="md:col-span-5 p-5 rounded-[20px] bg-[var(--surface-alt)] border border-[var(--hairline)] shadow-soft">
                {activeTool.mockDisplay}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

export default WholeJobSearchSection;
