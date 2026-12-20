"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileEdit,
  ScanSearch,
  Target,
  Mic,
  SlidersHorizontal,
} from "lucide-react";
import { SpatialPerspectiveFrame } from "@/src/components/effects";

function MockupA4Studio() {
  return (
    <SpatialPerspectiveFrame maxTilt={2.5} perspective={1300}>
      <div className="rounded-[20px] bg-[#F7F5F2] border border-[#E6E1EC] p-4 sm:p-5 shadow-sm">
        <div className="rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          <div className="sm:col-span-5 space-y-2.5 text-left">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#5F4A8B] font-semibold">
              Layout Controls
            </div>
            {[
              { k: "Paper Size", v: "ISO A4 (210×297)" },
              { k: "Typography", v: "Clean Sans / Serif" },
              { k: "Export Engine", v: "Selectable Vector" },
              { k: "Section Order", v: "Drag & Sync Live" },
            ].map((item) => (
              <div
                key={item.k}
                className="px-3 py-2 rounded-[10px] bg-[#F7F5F2] border border-[#E6E1EC]"
              >
                <div className="text-[10px] font-mono text-[#7E778B]">{item.k}</div>
                <div className="text-xs font-semibold text-[#28252D] mt-0.5">{item.v}</div>
              </div>
            ))}
          </div>

          <div className="sm:col-span-7 rounded-[12px] bg-[#E8DFF0] p-3 flex items-center justify-center border border-[#E6E1EC]">
            <div className="w-full max-w-[215px] aspect-[210/297] rounded-[6px] overflow-hidden bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm">
              <img
                src="/images/hero-prints/print-01-full-executive.png"
                alt="Sample A4 Dual-Column Resume Preview"
                className="w-full h-full object-contain block"
              />
            </div>
          </div>
        </div>
      </div>
    </SpatialPerspectiveFrame>
  );
}

const ATS_AUDIT_MODES = [
  {
    id: "stream",
    label: "Reading Order",
    score: 100,
    headline: "Linear plain-text sequence confirmed",
    detail: "Summary → Work Experience → Core Skills → Education extracted in exact top-down flow.",
  },
  {
    id: "metrics",
    label: "STAR Impact",
    score: 89,
    headline: "8 of 9 experience bullets include concrete telemetry",
    detail: "1 remaining project bullet flagged for baseline SLA latency quantification.",
  },
  {
    id: "keywords",
    label: "JD Overlap",
    score: 94,
    headline: "16 of 18 core technical signals verified",
    detail: "TypeScript, PostgreSQL, and AWS ECS matched cleanly; 2 observability terms highlighted.",
  },
];

function MockupAtsAudit() {
  const [modeId, setModeId] = useState("stream");
  const current = ATS_AUDIT_MODES.find((m) => m.id === modeId) || ATS_AUDIT_MODES[0];

  return (
    <SpatialPerspectiveFrame maxTilt={2.5} perspective={1300}>
      <div className="rounded-[22px] bg-surface border border-line p-5 sm:p-6 shadow-level-2 space-y-4 text-left">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-line">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.06em] text-[#287A55] font-bold">
            <SlidersHorizontal className="w-3.5 h-3.5" strokeWidth={1.6} />
            <span>28-Point Inspector</span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#ECF5F0] border border-[#CBE3D6] text-[#287A55] font-mono text-xs font-bold tabular-nums">
            {current.score} / 100
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="ATS inspection focus">
          {ATS_AUDIT_MODES.map((m) => {
            const active = m.id === modeId;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setModeId(m.id)}
                className={`px-3 py-1.5 rounded-[9px] text-xs font-semibold cursor-pointer border transition-colors ${
                  active
                    ? "bg-forest-900 text-white border-forest-900"
                    : "bg-subtle text-ink-700 border-line hover:text-ink-950"
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-[14px] bg-subtle border border-line p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-950">
            <span>{current.headline}</span>
          </div>
          <div className="h-2 rounded-full bg-[#FFFFFF] border border-line overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#10B981] transition-all duration-300"
              style={{ width: `${current.score}%` }}
            />
          </div>
          <p className="text-xs text-ink-700 leading-relaxed m-0">{current.detail}</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-[11px] font-mono text-ink-600">
          <div className="p-2.5 rounded-[10px] bg-[#ECFDF5]/60 border border-[#CBE3D6] flex items-center gap-1.5 text-[#287A55]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#287A55] shrink-0" />
            Zero hidden text boxes
          </div>
          <div className="p-2.5 rounded-[10px] bg-[#EFF6FF]/60 border border-[#E6E1EC] flex items-center gap-1.5 text-[#5F4A8B]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
            ISO dates validated
          </div>
        </div>
      </div>
    </SpatialPerspectiveFrame>
  );
}

function MockupTailorDiff() {
  const [applied, setApplied] = useState(true);

  return (
    <SpatialPerspectiveFrame maxTilt={2.5} perspective={1300}>
      <div className="rounded-[20px] bg-[#F7F5F2] border border-[#E6E1EC] shadow-sm p-5 sm:p-6 space-y-4 text-left text-[#28252D]">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E6E1EC]">
          <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5F4A8B] font-semibold">
            Approve-First JD Diff
          </span>
          <button
            type="button"
            onClick={() => setApplied((v) => !v)}
            className="px-3 py-1 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] text-white text-[11px] font-semibold cursor-pointer border-none transition-colors"
          >
            {applied ? "View Original Draft" : "Apply Calibrated Diff"}
          </button>
        </div>

        {!applied ? (
          <div className="rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] p-4 space-y-2.5">
            <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#B77928] font-semibold">
              Original Draft Bullet
            </div>
            <p className="text-sm text-[#575163] leading-relaxed m-0">
              “Worked on backend payment services and helped the team troubleshoot invoice retry failures.”
            </p>
            <div className="pt-2 border-t border-[#E6E1EC] text-[11px] text-[#7E778B] font-mono">
              Diagnostic: Missing technical mechanism &amp; outcome metric
            </div>
          </div>
        ) : (
          <div className="rounded-[14px] bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#5F4A8B] font-bold">
                + Calibrated STAR Revision
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[10px] font-mono font-bold text-[#5F4A8B]">
                Fact-Grounded
              </span>
            </div>
            <p className="text-sm font-medium text-[#28252D] leading-relaxed m-0">
              “Re-architected Node.js webhook workers with idempotent retry queues, reducing failed invoice retries by 42%.”
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E6E1EC]">
              {["Node.js", "Idempotent Queues", "SLA Telemetry"].map((chip) => (
                <span
                  key={chip}
                  className="px-2.5 py-0.5 rounded bg-[#F7F5F2] border border-[#E6E1EC] text-[10.5px] font-mono text-[#5F4A8B]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="text-[11px] text-[#575163] flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#287A55] shrink-0" />
          <span>Every revision waits for explicit acceptance before touching your master draft.</span>
        </div>
      </div>
    </SpatialPerspectiveFrame>
  );
}

function MockupInterviewPipeline() {
  return (
    <SpatialPerspectiveFrame maxTilt={2.5} perspective={1300}>
      <div className="rounded-[22px] bg-surface border border-line p-5 sm:p-6 shadow-level-2 space-y-4 text-left">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
          <span className="text-xs font-mono uppercase tracking-[0.06em] text-[#5F4A8B] font-bold">
            Active Readiness &amp; Pipeline
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-subtle border border-line text-[10.5px] font-mono text-ink-700 font-semibold">
            Practice Guidance Only
          </span>
        </div>

        <div className="rounded-[12px] bg-[#F7F5F2] border border-line p-3.5 space-y-2">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.06em] text-ink-600">
            Mock Question Calibrated from Project 1
          </div>
          <p className="font-display font-bold text-sm text-ink-950 m-0 leading-snug">
            “Walk through how you isolated high-risk billing retries without regressing checkout p95 latency.”
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            {
              stage: "Saved Roles",
              count: "04",
              tone: "bg-[#E8DFF0] border-[#E6E1EC] text-[#5F4A8B]",
              countTone: "text-[#5F4A8B]",
            },
            {
              stage: "Tailored JDs",
              count: "02",
              tone: "bg-[#E8DFF0] border-[#E6E1EC]/35 text-[#5F4A8B]",
              countTone: "text-[#5F4A8B]",
            },
            {
              stage: "Interview Loop",
              count: "01",
              tone: "bg-[#5F4A8B] border-[#5F4A8B] text-white",
              countTone: "!text-[#287A55]",
            },
          ].map((col) => (
            <div key={col.stage} className={`p-3 rounded-[12px] border ${col.tone}`}>
              <div className={`font-display font-bold text-2xl tabular-nums leading-none ${col.countTone}`}>
                {col.count}
              </div>
              <div className="text-[11px] font-medium mt-1.5 opacity-90">{col.stage}</div>
            </div>
          ))}
        </div>
      </div>
    </SpatialPerspectiveFrame>
  );
}

interface FeatureRowItem {
  id: string;
  step: string;
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  ctaLabel: string;
  ctaHref: string;
  icon: React.ElementType;
  mockupSide: "right" | "left";
  renderMockup: () => React.ReactNode;
}

const FEATURE_ROWS: FeatureRowItem[] = [
  {
    id: "studio",
    step: "01",
    eyebrow: "A4 Document Studio",
    title: "Split-pane A4 authoring tuned for real recruiter scrutiny",
    description:
      "Draft your master career history once, switch cleanly across ATS-compliant A4 templates, and export selectable vector PDFs without fighting margins or overlapping text layers.",
    points: [
      "Live ISO A4 (210×297mm) typography with predictable page breaks",
      "Reorder experience and project sections without breaking column structure",
      "Instant export that preserves clean UTF-8 text streams",
    ],
    ctaLabel: "Open Resume Studio",
    ctaHref: "/resume/builder",
    icon: FileEdit,
    mockupSide: "right",
    renderMockup: () => <MockupA4Studio />,
  },
  {
    id: "ats",
    step: "02",
    eyebrow: "28-Point ATS Engine",
    title: "See exact structural & keyword diagnostics before you apply",
    description:
      "Instead of opaque black-box percentages, inspect every deterministic rule covering linear reading order, bullet quantification, and missing role signals.",
    points: [
      "Checks Workday, Greenhouse, and Lever plain-text extraction sequence",
      "Surfaces unquantified bullets ready for metric upgrades",
      "Ranks fixes cleanly by screening impact",
    ],
    ctaLabel: "Run ATS Check",
    ctaHref: "/resume/analyzer",
    icon: ScanSearch,
    mockupSide: "left",
    renderMockup: () => <MockupAtsAudit />,
  },
  {
    id: "tailor",
    step: "03",
    eyebrow: "Approve-First JD Tailoring",
    title: "Align each resume snapshot to a target JD with zero fabrication",
    description:
      "Paste any job description to inspect missing stack terminology alongside side-by-side STAR rewrites that never invent titles, dates, or fake credentials.",
    points: [
      "Keeps your master profile untouched via tailored snapshots",
      "Interactive diff controls let you accept or revert line by line",
      "Highlights real skill gaps you can bridge through guided prep",
    ],
    ctaLabel: "Tailor to Target JD",
    ctaHref: "/resume/tailor",
    icon: Target,
    mockupSide: "right",
    renderMockup: () => <MockupTailorDiff />,
  },
  {
    id: "interview",
    step: "04",
    eyebrow: "Interview Arena & Tracker",
    title: "Practice questions anchored to your bullets and manage offers",
    description:
      "Rehearse structured behavioral and systems follow-ups calibrated from your actual project history while keeping saved roles, tailored drafts, and interview rounds synced.",
    points: [
      "Prompts grounded strictly in your resume project experience",
      "Structured Situation-Task-Action-Result pacing cues",
      "Visual Kanban stages from Saved to Active Interview Loop",
    ],
    ctaLabel: "Enter Interview Prep",
    ctaHref: "/interview/mock",
    icon: Mic,
    mockupSide: "left",
    renderMockup: () => <MockupInterviewPipeline />,
  },
];

/**
 * HomeFeaturesAlternating — Features 7 Block Adaptation:
 * Alternating feature rows paired with interactive spatial product mockups.
 */
export function HomeFeaturesAlternating() {
  return (
    <section
      id="feature-showcase"
      className="py-16 sm:py-20 bg-[#F7F5F2] border-b border-[#E6E1EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14 sm:mb-16 space-y-3 text-left">
          <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[42px] leading-[1.1] text-[#28252D] m-0">
            Built step by step for high-scrutiny hiring loops
          </h2>
          <p className="text-base text-[#575163] leading-[1.58] m-0">
            Every workflow module pairs deterministic checks with direct editorial control, replacing guesswork with verifiable clarity.
          </p>
        </div>

        <div className="space-y-16 sm:space-y-24">
          {FEATURE_ROWS.map((row) => {
            const Icon = row.icon;
            const textFirstDesktop = row.mockupSide === "right";

            return (
              <div
                key={row.id}
                data-testid={`feature-row-${row.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Copy Column */}
                <div
                  className={`lg:col-span-5 text-left space-y-5 ${
                    textFirstDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EEF8] border border-[#CFC7DC] text-[11px] font-mono font-semibold uppercase tracking-[0.08em] text-[#5F4A8B]">
                    <Icon className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.65} />
                    <span>{row.eyebrow}</span>
                  </div>

                  <h3 className="font-display font-bold tracking-[-0.02em] text-[24px] sm:text-[32px] leading-[1.15] text-[#28252D] m-0">
                    {row.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#575163] leading-[1.62] m-0">
                    {row.description}
                  </p>

                  <ul className="space-y-2.5 m-0 p-0 list-none pt-1">
                    {row.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-ink-800"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#5F4A8B] shrink-0 mt-0.5"
                          strokeWidth={1.7}
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={row.ctaHref}
                      className="inline-flex items-center gap-2 h-11 px-5 rounded-[12px] bg-forest-900 hover:bg-forest-800 text-white text-sm font-semibold shadow-level-1 no-underline transition-colors"
                    >
                      <span>{row.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                    </Link>
                  </div>
                </div>

                {/* Mockup Column */}
                <div
                  className={`lg:col-span-7 ${
                    textFirstDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {row.renderMockup()}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HomeFeaturesAlternating;
