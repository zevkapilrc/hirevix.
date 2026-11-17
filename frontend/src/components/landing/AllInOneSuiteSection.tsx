"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  Target,
  Mic,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Layers,
} from "lucide-react";

interface StudioTool {
  id: string;
  badge: string;
  title: string;
  headline: string;
  description: string;
  href: string;
  ctaText: string;
  icon: React.ElementType;
  previewHighlights: {
    label: string;
    value: string;
    subtext: string;
  }[];
  mockTitle: string;
  mockSubtitle: string;
  mockContent: React.ReactNode;
}

export default function AllInOneSuiteSection() {
  const [activeTab, setActiveTab] = useState<string>("builder");

  const STUDIO_TOOLS: StudioTool[] = [
    {
      id: "builder",
      badge: "Resume Studio",
      title: "Interactive Resume Builder",
      headline: "Craft an ATS-compliant resume with live section-by-section guidance",
      description:
        "Build modular, single-column resumes designed for clean parser extraction. Customize section typography, reorder career milestones, and edit content in real time with zero layout distortion.",
      href: "/resume/builder",
      ctaText: "Open Resume Builder",
      icon: FileText,
      previewHighlights: [
        { label: "Layout Standard", value: "Single-Column", subtext: "Clean OCR optical flow" },
        { label: "Document Export", value: "Vector PDF", subtext: "100% selectable glyphs" },
        { label: "ATS Templates", value: "15+ Styles", subtext: "Recruiter-vetted fonts" },
      ],
      mockTitle: "Software Development Engineer (Mid-Level)",
      mockSubtitle: "Changes automatically saved to candidate workspace",
      mockContent: (
        <div className="space-y-3 text-xs">
          <div className="border-b border-[var(--hairline)] pb-2.5 flex items-start justify-between">
            <div>
              <h4 className="text-sm font-semibold text-[var(--text-1)] m-0">Karthik Sundaram</h4>
              <p className="text-[11px] text-[var(--wine-700)] font-medium m-0">Software Engineer &bull; Bengaluru, IN</p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] font-mono font-medium text-[10px] border border-[var(--status-success)]/20">
              92/100 ATS Score
            </span>
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider">
              Summary
            </div>
            <p className="text-[var(--text-2)] leading-relaxed text-[11px] m-0">
              Backend engineer with 3+ years experience building distributed microservices in Go and Python, optimizing PostgreSQL query performance across high-traffic APIs.
            </p>
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider">
              Experience &bull; Razorpay
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] space-y-1">
              <div className="flex justify-between font-medium text-[var(--text-1)] text-[11px]">
                <span>Backend Developer</span>
                <span className="text-[var(--text-3)] font-normal">2022 to Present</span>
              </div>
              <p className="text-[var(--text-2)] text-[10px] m-0">
                &bull; Engineered idempotent payment reconciliation pipeline, slashing transaction verification delays by <strong className="text-[var(--wine-600)] font-semibold">42%</strong>.
              </p>
              <p className="text-[var(--text-2)] text-[10px] m-0">
                &bull; Built Kafka event stream consumer cluster supporting 18,000 requests per minute with zero message drops.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "ats",
      badge: "Diagnostic Audit",
      title: "28-Point ATS Checker",
      headline: "Know your resume passes enterprise scanners before submitting applications",
      description:
        "Enterprise applicant tracking systems discard resumes with complex tables, hidden headers, or missing keyword density. Hirevix runs a deterministic 28-point mathematical audit against parser heuristics.",
      href: "/resume-ai",
      ctaText: "Run 28-Point Audit",
      icon: ShieldCheck,
      previewHighlights: [
        { label: "Audit Matrix", value: "28 Vectors", subtext: "Heuristic compliance" },
        { label: "Scoring Speed", value: "Instant", subtext: "Client-side evaluated" },
        { label: "Issue Citations", value: "Line-by-Line", subtext: "Exact text recommendations" },
      ],
      mockTitle: "Diagnostic Parsing Console",
      mockSubtitle: "Calibrated against Workday, Greenhouse & Taleo",
      mockContent: (
        <div className="space-y-2.5 text-xs">
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-center">
              <div className="text-[10px] text-[var(--text-3)] font-medium">Geometry</div>
              <div className="text-base font-semibold text-[var(--status-success)]">100%</div>
            </div>
            <div className="p-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-center">
              <div className="text-[10px] text-[var(--text-3)] font-medium">Keywords</div>
              <div className="text-base font-semibold text-[var(--wine-600)]">18 / 22</div>
            </div>
            <div className="p-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-center">
              <div className="text-[10px] text-[var(--text-3)] font-medium">Google XYZ</div>
              <div className="text-base font-semibold text-[var(--status-warning)]">78%</div>
            </div>
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] p-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)]">
              <span className="flex items-center gap-1.5 text-[var(--status-success)] font-medium">
                <CheckCircle2 size={13} strokeWidth={1.5} className="text-[var(--status-success)]" /> Standard Section Headings
              </span>
              <span className="text-[10px] font-medium text-[var(--status-success)]">Pass</span>
            </div>
            <div className="flex items-center justify-between text-[11px] p-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)]">
              <span className="flex items-center gap-1.5 text-[var(--status-success)] font-medium">
                <CheckCircle2 size={13} strokeWidth={1.5} className="text-[var(--status-success)]" /> Single-Column Optical Flow
              </span>
              <span className="text-[10px] font-medium text-[var(--status-success)]">Pass</span>
            </div>
            <div className="flex items-center justify-between text-[11px] p-2 rounded-xl bg-[var(--wine-50)] border border-[var(--hairline)]">
              <span className="flex items-center gap-1.5 text-[var(--wine-800)] font-medium">
                <Sparkles size={13} strokeWidth={1.5} className="text-[var(--wine-600)]" /> Missing Target Competencies
              </span>
              <span className="text-[10px] font-medium text-[var(--wine-700)]">Docker, Redis</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "tailoring",
      badge: "Targeted Alignment",
      title: "Requisition Job Tailoring",
      headline: "Align your resume with specific job requirements in seconds",
      description:
        "Paste target job requirements to identify critical competency gaps. Hirevix highlights required skills and generates reviewable bullet point improvements grounded solely in your actual experience.",
      href: "/resume-ai",
      ctaText: "Tailor to Target Role",
      icon: Target,
      previewHighlights: [
        { label: "Target Matching", value: "Exact", subtext: "Hard skill keyword pairing" },
        { label: "Bullet Upgrades", value: "Reviewable", subtext: "Human-in-the-loop diffs" },
        { label: "Hallucinations", value: "Zero", subtext: "No invented work history" },
      ],
      mockTitle: "Target Requisition: Senior Backend Engineer",
      mockSubtitle: "Relevancy match: 64% to 91% post-tailoring",
      mockContent: (
        <div className="space-y-2.5 text-xs">
          <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono font-medium uppercase text-[var(--text-3)]">Requisition Fit</span>
              <div className="text-sm font-semibold text-[var(--text-1)]">Calibrated Match: 91%</div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] font-medium text-[11px] border border-[var(--status-success)]/20">
              +27 pts
            </span>
          </div>
          <div className="p-2 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] space-y-1.5">
            <div className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase">Extracted Requirements:</div>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-[var(--wine-50)] text-[var(--wine-800)] font-medium text-[10px] border border-[var(--hairline)]">
                Distributed Systems
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[var(--wine-50)] text-[var(--wine-800)] font-medium text-[10px] border border-[var(--hairline)]">
                PostgreSQL Indexing
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[var(--surface)] text-[var(--text-3)] font-medium text-[10px] border border-[var(--hairline)]">
                Redis Caching
              </span>
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)]">
            <span className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase">Calibrated Bullet Diff:</span>
            <p className="text-[11px] text-[var(--text-1)] font-medium mt-1 m-0 leading-relaxed">
              &ldquo;Architected PostgreSQL indexing and Redis caching layer, decreasing P99 latency by 38% across 12M monthly API queries.&rdquo;
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "interview",
      badge: "Interview Prep",
      title: "STAR Interview Arena",
      headline: "Simulate tough technical and behavioral rounds before recruiter calls",
      description:
        "Practice answering role-specific questions with real-time feedback on structure, depth, and pacing. Calibrated to the STAR framework (Situation, Task, Action, Result) to sharpen technical defense.",
      href: "/interview",
      ctaText: "Enter Interview Arena",
      icon: Mic,
      previewHighlights: [
        { label: "Rubric Method", value: "STAR", subtext: "Structured response model" },
        { label: "Track Types", value: "Behavioral & Tech", subtext: "System design & ownership" },
        { label: "Feedback", value: "Actionable", subtext: "Pacing, clarity & depth" },
      ],
      mockTitle: "Mock Simulation: System Outage Resolution",
      mockSubtitle: "Track: Senior Systems Architecture",
      mockContent: (
        <div className="space-y-2 text-xs">
          <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] space-y-1">
            <span className="text-[10px] font-mono font-medium text-[var(--wine-700)] uppercase">Interviewer Prompt:</span>
            <p className="text-[11px] text-[var(--text-1)] italic m-0">
              &ldquo;Describe a production database latency spike you diagnosed. What were your immediate containment steps and preventative fixes?&rdquo;
            </p>
          </div>
          <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-medium text-[var(--status-success)] uppercase">STAR Feedback Rubric:</span>
              <span className="text-[10px] font-medium text-[var(--status-success)]">Rating: 92/100</span>
            </div>
            <p className="text-[10px] text-[var(--text-2)] m-0 leading-relaxed">
              &bull; Action: Clearly outlined slow-query log triage and index re-building under load.
              <br />
              &bull; Result: Measured recovery with MTTR reduced from 45m to 6m.
            </p>
          </div>
        </div>
      ),
    },
  ];

  const currentTool = STUDIO_TOOLS.find((t) => t.id === activeTab) || STUDIO_TOOLS[0];

  return (
    <section className="py-20 lg:py-24 bg-[var(--bg)] border-b border-[var(--hairline)] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--wine-50)] border border-[var(--hairline)] text-[var(--wine-800)] text-xs font-mono font-medium tracking-wide mb-3.5">
            <Layers size={13} strokeWidth={1.5} className="text-[var(--wine-600)]" />
            <span>Connected Career Operating System</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[var(--text-1)] tracking-tight leading-[1.12] mb-4">
            One platform to build, audit, tailor, and prepare.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed max-w-2xl mx-auto">
            Instead of stitching together disconnected tools, Hirevix manages your entire application lifecycle in a single connected workflow.
          </p>
        </div>

        {/* Feature Navigation Tabs (Apple Pill Style) */}
        <div className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth">
          {STUDIO_TOOLS.map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTab === tool.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTab(tool.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-medium text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer border ${
                  isActive
                    ? "bg-[var(--wine-600)] text-white border-[var(--wine-600)] shadow-soft font-semibold"
                    : "bg-[var(--surface)] text-[var(--text-2)] border-[var(--hairline)] hover:border-[var(--wine-200)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <Icon
                  size={15}
                  strokeWidth={1.5}
                  className={isActive ? "text-white" : "text-[var(--text-3)]"}
                />
                <span>{tool.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tool Showcase Canvas (Apple 24px Card) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTool.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-[var(--surface)] rounded-[24px] border border-[var(--hairline)] shadow-soft p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Col: Feature Description, Highlights & CTAs (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full font-mono font-medium text-xs inline-block bg-[var(--wine-50)] text-[var(--wine-800)] border border-[var(--hairline)]">
                  {currentTool.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--text-1)] leading-snug m-0">
                  {currentTool.headline}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-2)] leading-relaxed m-0">
                {currentTool.description}
              </p>

              {/* Metrics Highlights Bar */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                {currentTool.previewHighlights.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[var(--surface-alt)] border border-[var(--hairline)] flex flex-col"
                  >
                    <span className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <span className="text-base sm:text-lg font-semibold text-[var(--wine-700)] my-0.5">
                      {stat.value}
                    </span>
                    <span className="text-[10px] text-[var(--text-3)]">
                      {stat.subtext}
                    </span>
                  </div>
                ))}
              </div>

              {/* Primary Launch CTA (Apple Pill Button) */}
              <div className="pt-2 flex items-center gap-4 flex-wrap">
                <Link
                  href={currentTool.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm text-white bg-[var(--wine-600)] hover:bg-[var(--wine-700)] active:bg-[var(--wine-800)] transition-all cursor-pointer shadow-soft no-underline min-h-[44px]"
                >
                  <span>{currentTool.ctaText}</span>
                  <ArrowRight size={15} strokeWidth={1.5} />
                </Link>

                <Link
                  href="/resume-ai"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-2)] hover:text-[var(--text-1)] transition-colors no-underline min-h-[44px]"
                >
                  <span>Explore all tools</span>
                  <ChevronRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            {/* Right Col: Interactive Live Visual Simulation Card (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="rounded-[20px] border border-[var(--hairline)] bg-[var(--surface-alt)] p-4 sm:p-5 relative overflow-hidden text-left shadow-soft">
                {/* Window Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[var(--hairline)]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--hairline)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--wine-200)]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--wine-600)]" />
                    <span className="ml-2 text-[11px] font-medium text-[var(--text-1)] truncate max-w-[170px]">
                      {currentTool.mockTitle}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-medium text-[var(--text-3)] uppercase">
                    Hirevix Engine
                  </span>
                </div>

                {/* Simulated Content Body */}
                <div className="bg-[var(--surface)] rounded-2xl p-3.5 sm:p-4 border border-[var(--hairline)] shadow-soft">
                  {currentTool.mockContent}
                </div>

                {/* Subtitle Footer */}
                <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--text-2)]">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={12} strokeWidth={1.5} className="text-[var(--status-success)]" />
                    {currentTool.mockSubtitle}
                  </span>
                  <Link
                    href={currentTool.href}
                    className="font-medium text-[var(--wine-600)] hover:underline flex items-center gap-0.5 no-underline"
                  >
                    Open <ExternalLink size={10} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
