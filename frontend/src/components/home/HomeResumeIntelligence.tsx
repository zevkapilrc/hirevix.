"use client";

import React, { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlertCircleIcon,
  ArrowRight01Icon,
  CheckmarkCircle02Icon,
  File01Icon,
  Search01Icon,
  Shield01Icon,
  SparklesIcon,
} from "@hugeicons/core-free-icons";
import { ScoreIndicator } from "@/src/components/visualizations/ScoreIndicator";

const PARSED_SECTIONS = [
  { label: "Contact & Links", state: "Complete", note: "Email, location & GitHub parsed" },
  { label: "Summary & Objective", state: "Clear", note: "Role alignment & concise scope" },
  { label: "Work & Internships", state: "Verified", note: "Dates, titles & achievements intact" },
  { label: "Education & Certs", state: "Complete", note: "Degree, specialization & graduation year" },
  { label: "Technical & Soft Skills", state: "Indexed", note: "Categorized without keyword stuffing" },
  { label: "Projects", state: "Parsed", note: "Stack & outcomes preserved cleanly" },
];

const JD_KEYWORD_SIGNALS = [
  { term: "REST & Distributed APIs", status: "matched", detail: "Found in Experience" },
  { term: "PostgreSQL & Migrations", status: "matched", detail: "Found in Projects" },
  { term: "Structured Testing / CI", status: "partial", detail: "Expand scope in bullets" },
  { term: "OpenTelemetry Tracing", status: "missing", detail: "Missing from uploaded CV" },
];

/**
 * HomeResumeIntelligence - Centered Editorial Masthead + Full-Width Multi-Column
 * Diagnostic Workbench pairing the precision drafting plate with interactive parser & keyword telemetry.
 */
export function HomeResumeIntelligence() {
  const [activeTab, setActiveTab] = useState<"parser" | "keywords">("parser");

  return (
    <section
      id="resume-intelligence"
      data-testid="resume-intelligence-section"
      className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#E6E1EC] text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Top Focused Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E6E1EC]">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="type-section-heading font-heading text-[30px] sm:text-[42px] leading-[1.09] tracking-[-0.03em] text-[#28252D] m-0">
              Audit every line with{" "}
              <span className="text-[#6D44B8]">deterministic clarity.</span>
            </h2>
            <p className="type-body text-sm text-[#575163] leading-relaxed m-0 max-w-[60ch]">
              Full PDF and DOCX extraction without arbitrary truncation, 28 deterministic parser checks, and approve-first JD tailoring diffs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              href="/resume/analyze"
              data-typography-role="button"
              className="type-button inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs no-underline transition-colors"
            >
              <span>Analyze Resume</span>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </Link>
            <Link
              href="/resume/tailor"
              data-typography-role="button"
              className="type-button inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#F7F5F2] border border-[#E6E1EC] text-[#28252D] text-xs no-underline transition-colors"
            >
              <span>Tailor to JD</span>
            </Link>
          </div>
        </div>

        {/* Full-Width 3-Zone Product Workbench */}
        <div className="rounded-3xl bg-[#FAF8F5] border border-[#D9CEE6] p-4 sm:p-7 shadow-[0_24px_60px_-24px_rgba(95, 74, 139,0.16)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Zone (4 cols): Document Precision Plate + Deterministic Guarantees */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4 rounded-2xl bg-white border border-[#E6E1EC] p-4 sm:p-5">
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden border border-[#E6E1EC] aspect-[4/3] bg-[#FAF8F5]">
                <img
                  src="/images/editorial/editorial-document-precision.jpg"
                  alt="Magnifying optical lens auditing crisp typographic grids on A4 document pages"
                  className="w-full h-full object-cover block"
                />
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    title: "Complete Multi-Section Parsing",
                    desc: "Preserves dates, employers, projects, certifications, and bullet hierarchy.",
                  },
                  {
                    title: "Zero Hallucinated Metrics",
                    desc: "LLMs never invent experience or overwrite algorithmic parser scores.",
                  },
                ].map((pt) => (
                  <div key={pt.title} className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]">
                    <div className="inline-flex items-center gap-1.5 type-button text-xs text-[#28252D]">
                      <HugeiconsIcon icon={CheckmarkCircle02Icon} size={14} className="text-[#6D44B8]" />
                      {pt.title}
                    </div>
                    <p className="type-body text-[11px] text-[#7E778B] m-0 mt-1 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#E6E1EC] flex items-center justify-between text-[11px] text-[#7E778B]">
              <span className="inline-flex items-center gap-1.5 text-[#6D44B8] font-medium">
                <HugeiconsIcon icon={Shield01Icon} size={13} />
                28-Rule Parser
              </span>
              <span className="type-tech-label text-[10px]">PDF &middot; DOCX &middot; OCR</span>
            </div>
          </div>

          {/* Right Zone (8 cols): Interactive Audit Cockpit */}
          <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E6E1EC] p-4 sm:p-6 flex flex-col justify-between gap-5">
            {/* Switcher Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#6D44B8] text-[#FEF8D4] inline-flex items-center justify-center">
                  <HugeiconsIcon icon={activeTab === "parser" ? File01Icon : Search01Icon} size={15} />
                </span>
                <div>
                  <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#7E778B]">
                    Illustrative Diagnostic Output
                  </div>
                  <div className="type-section-heading text-sm sm:text-base text-[#28252D]">
                    {activeTab === "parser" ? "28-Point Structural Inspection" : "Target Job Keyword Alignment"}
                  </div>
                </div>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]">
                <button
                  type="button"
                  onClick={() => setActiveTab("parser")}
                  className={`type-button px-3 py-1.5 rounded-lg text-xs border-none cursor-pointer transition-colors ${
                    activeTab === "parser"
                      ? "bg-[#6D44B8] text-white"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  Section Audit
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("keywords")}
                  className={`type-button px-3 py-1.5 rounded-lg text-xs border-none cursor-pointer transition-colors ${
                    activeTab === "keywords"
                      ? "bg-[#6D44B8] text-white"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  JD Keyword Fit
                </button>
              </div>
            </div>

            {activeTab === "parser" ? (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#0F2E24] text-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="rounded-full bg-white p-1 shrink-0">
                      <ScoreIndicator
                        score={92}
                        maxScore={100}
                        size="sm"
                        variant="ring"
                        strokeColor="#6D44B8"
                        showTierBadge={false}
                        animate={false}
                      />
                    </div>
                    <div>
                      <div className="type-tech-label text-[10px] uppercase tracking-[0.1em] text-[#FEF8D4]">
                        Sample Rubric Benchmark
                      </div>
                      <div className="type-section-heading text-sm sm:text-base text-white">
                        Linear Reading Order &amp; Contact Extraction Pass
                      </div>
                    </div>
                  </div>
                  <span className="type-tech-label px-3 py-1 rounded-full bg-white/10 border border-[#EEE8FA]/35 text-[10.5px] text-[#EEE8FA] self-start sm:self-auto shrink-0">
                    Never AI-Inflated
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {PARSED_SECTIONS.map((sec) => (
                    <div
                      key={sec.label}
                      className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex flex-col justify-between gap-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="type-button text-xs text-[#28252D]">{sec.label}</span>
                        <span className="type-tech-label text-[9.5px] px-2 py-0.5 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#6D44B8]">
                          {sec.state}
                        </span>
                      </div>
                      <div className="type-body text-[11px] text-[#7E778B]">
                        {sec.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] p-4 flex items-center justify-between">
                  <div>
                    <div className="type-tech-label text-[10px] uppercase tracking-[0.09em] text-[#7E778B]">
                      Sample Target Alignment Trace
                    </div>
                    <div className="type-section-heading text-sm text-[#28252D] mt-0.5">
                      Backend Systems Role &middot; Qualification Breakdown
                    </div>
                  </div>
                  <span className="type-tech-label px-2.5 py-1 rounded-full bg-[#F3EEF8] text-[#6D44B8] text-[10.5px]">
                    Approve-First Diffs
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {JD_KEYWORD_SIGNALS.map((kw) => {
                    const badge =
                      kw.status === "matched"
                        ? "bg-[#E3F4EC] text-[#6D44B8] border-[#D9CEE6]"
                        : kw.status === "partial"
                        ? "bg-[#FEF8D4] text-[#7D5422] border-[#E5D2B0]"
                        : "bg-[#FBEFEA] text-[#B8563A] border-[#EAC5B8]";
                    const statusLabel =
                      kw.status === "matched"
                        ? "Matched"
                        : kw.status === "partial"
                        ? "Partial"
                        : "Missing Gap";
                    return (
                      <div
                        key={kw.term}
                        className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <HugeiconsIcon
                            icon={kw.status === "missing" ? AlertCircleIcon : CheckmarkCircle02Icon}
                            size={15}
                            className={
                              kw.status === "matched"
                                ? "text-[#6D44B8] shrink-0"
                                : kw.status === "partial"
                                ? "text-[#0F766E] shrink-0"
                                : "text-[#B8563A] shrink-0"
                            }
                          />
                          <div className="min-w-0">
                            <div className="type-button text-xs text-[#28252D] truncate">
                              {kw.term}
                            </div>
                            <div className="type-body text-[11px] text-[#7E778B]">
                              {kw.detail}
                            </div>
                          </div>
                        </div>
                        <span className={`type-tech-label text-[10px] px-2 py-0.5 rounded-full border shrink-0 ${badge}`}>
                          {statusLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="rounded-xl bg-[#F7F5F2] border border-[#D9CEE6] p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#575163]">
              <span className="inline-flex items-center gap-1.5 text-[#6D44B8] font-medium">
                <HugeiconsIcon icon={SparklesIcon} size={14} className="text-[#6D44B8]" />
                Every edit links directly to lines parsed from your uploaded document.
              </span>
              <Link
                href="/resume/analyze"
                className="type-button text-[#6D44B8] hover:underline no-underline"
              >
                Run Free Check &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeResumeIntelligence;
