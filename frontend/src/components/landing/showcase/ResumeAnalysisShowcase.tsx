"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  SlidersHorizontal,
  FileCheck2,
  Check,
  Search,
  CheckCheck,
} from "lucide-react";

export function ResumeAnalysisShowcase() {
  const [activeFilter, setActiveFilter] = useState<"all" | "passed" | "suggestions">("all");

  const auditChecks = [
    {
      id: "chk-linear",
      title: "Single-Column Linear Hierarchy",
      status: "passed",
      category: "Formatting",
      detail: "All experience and education nodes follow clean sequential DOM order. Zero float collisions.",
    },
    {
      id: "chk-contact",
      title: "Body-Embedded Contact Information",
      status: "passed",
      category: "Header & Contact",
      detail: "Email, phone number, and location located in standard body stream (not trapped in header/footer layers).",
    },
    {
      id: "chk-verbs",
      title: "Strong Action Verb Distribution",
      status: "passed",
      category: "Impact",
      detail: "100% of experience bullets start with verified action ownership verbs (Architected, Engineered, Spearheaded).",
    },
    {
      id: "chk-metrics",
      title: "Quantifiable Impact Metrics",
      status: "suggestion",
      category: "STAR Rubric",
      detail: "Line 18 includes technical stack and action, but lacks an explicit percentage or business volume metric.",
    },
    {
      id: "chk-taxonomy",
      title: "Standardized Heading Taxonomy",
      status: "passed",
      category: "Structure",
      detail: "Matches canonical ATS tokens: Work Experience, Education, Technical Skills, Projects.",
    },
    {
      id: "chk-tables",
      title: "Table and Multi-Layer Element Check",
      status: "passed",
      category: "Compliance",
      detail: "Zero nested HTML tables, canvas graphs, or embedded non-extractable SVG text blocks.",
    },
  ];

  const filteredChecks = auditChecks.filter((c) => {
    if (activeFilter === "passed") return c.status === "passed";
    if (activeFilter === "suggestions") return c.status === "suggestion";
    return true;
  });

  return (
    <section id="resume-analysis-showcase" className="py-20 sm:py-28 bg-[#FAF8FF] border-b border-[#E9E2FF] select-none text-left">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
              <span>Deterministic ATS Lab</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#17143F] tracking-tight leading-[1.12] font-sans m-0">
              Understand what your <br className="hidden sm:inline" />
              <span className="text-[#6941F5]">resume communicates.</span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#51607A] leading-relaxed m-0">
              Run your document through the 28-point deterministic screening rubric. Identify parser warnings, missing metrics, and role keyword coverage before submitting.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/resume/analyzer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#6941F5] hover:bg-[#5427D9] text-white text-sm font-semibold transition-all shadow-md shadow-[#6941F5]/25 hover:shadow-lg no-underline"
            >
              <span>Scan Your Resume Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Professional Recruitment-Style Analysis Dashboard Preview */}
        <div className="rounded-[24px] bg-white border border-[#E9E2FF] shadow-[0_20px_50px_-10px_rgba(23,20,63,0.08)] overflow-hidden">
          
          {/* Analysis Header Bar */}
          <div className="p-5 sm:p-6 border-b border-[#E9E2FF] flex flex-wrap items-center justify-between gap-4 bg-[#FAF8FF]/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E6F7F0] text-[#10B981] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm text-[#17143F] m-0">
                    ATS Audit Diagnostic: Alex_Chen_Resume.pdf
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white border border-[#E9E2FF] text-[#51607A]">
                    Sample Data
                  </span>
                </div>
                <p className="text-xs text-[#51607A] mt-0.5 m-0">
                  Target Requisition: Staff Distributed Systems Engineer
                </p>
              </div>
            </div>

            {/* Score Ring / Pill */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-xl sm:text-2xl font-bold text-[#17143F] leading-tight">
                  88 <span className="text-xs font-normal text-[#51607A]">/ 100</span>
                </div>
                <div className="text-[11px] font-semibold text-[#10B981]">
                  Passes Major ATS Parsers
                </div>
              </div>
            </div>
          </div>

          {/* Diagnostic 3-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E9E2FF]">
            
            {/* ── COL 1: 28-Point Deterministic Screening Checklist (5 cols) ── */}
            <div className="lg:col-span-5 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono">
                    Deterministic Checks
                  </h4>
                  <p className="text-[11px] text-[#51607A] mt-0.5">
                    Showing verified rules applied to this document
                  </p>
                </div>

                {/* Filter toggle */}
                <div className="flex items-center gap-1 bg-[#FAF8FF] p-1 rounded-lg border border-[#E9E2FF] text-[10px] font-mono font-semibold">
                  <button
                    type="button"
                    onClick={() => setActiveFilter("all")}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      activeFilter === "all" ? "bg-white text-[#6941F5] shadow-xs font-bold" : "text-[#51607A]"
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("passed")}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      activeFilter === "passed" ? "bg-white text-[#10B981] shadow-xs font-bold" : "text-[#51607A]"
                    }`}
                  >
                    Passed
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFilter("suggestions")}
                    className={`px-2 py-0.5 rounded cursor-pointer ${
                      activeFilter === "suggestions" ? "bg-white text-[#F59E0B] shadow-xs font-bold" : "text-[#51607A]"
                    }`}
                  >
                    Flagged
                  </button>
                </div>
              </div>

              {/* Checks List */}
              <div className="space-y-2.5">
                {filteredChecks.map((chk) => (
                  <div
                    key={chk.id}
                    className={`p-3 rounded-xl border text-xs transition-all ${
                      chk.status === "passed"
                        ? "bg-[#FAF8FF]/60 border-[#E9E2FF]"
                        : "bg-[#FAF8FF]/60 border-[#FDE68A]"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="shrink-0 mt-0.5">
                        {chk.status === "passed" ? (
                          <div className="w-4 h-4 rounded-full bg-[#E6F7F0] text-[#10B981] flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-4 h-4 rounded-full bg-[#FEF3C7] text-[#D97706] flex items-center justify-center">
                            <AlertTriangle className="w-2.5 h-2.5 stroke-[2.5]" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#17143F]">
                            {chk.title}
                          </span>
                          <span className="text-[10px] font-mono text-[#51607A]">
                            {chk.category}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#51607A] leading-relaxed mt-1 m-0">
                          {chk.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── COL 2: Target Role Keyword Coverage & Natural Density (4 cols) ── */}
            <div className="lg:col-span-4 p-5 sm:p-6 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono">
                  Keyword Alignment
                </h4>
                <p className="text-[11px] text-[#51607A] mt-0.5">
                  Natural keyword frequency vs target requisition
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { keyword: "Distributed Systems", count: 4, target: 3, status: "Optimal" },
                  { keyword: "Go / Golang", count: 6, target: 4, status: "Optimal" },
                  { keyword: "Apache Kafka", count: 3, target: 2, status: "Optimal" },
                  { keyword: "Kubernetes & Docker", count: 3, target: 2, status: "Optimal" },
                  { keyword: "Redis Caching Layer", count: 0, target: 2, status: "Missing" },
                ].map((kw, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] flex items-center justify-between text-xs">
                    <div>
                      <span className="font-medium text-[#17143F] block">{kw.keyword}</span>
                      <span className="text-[10px] text-[#51607A] font-mono">
                        Found: {kw.count} &bull; Expected: ~{kw.target}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded font-semibold ${
                        kw.status === "Optimal"
                          ? "bg-[#E6F7F0] text-[#10B981]"
                          : "bg-[#FEF2F2] text-[#EF4444]"
                      }`}
                    >
                      {kw.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Natural Density Warning Guard */}
              <div className="p-3 rounded-xl bg-[#E6F7F0] border border-[#ECFDF5] text-[11px] text-[#065F46] space-y-1">
                <span className="font-bold flex items-center gap-1.5">
                  <CheckCheck className="w-3.5 h-3.5" /> Natural Keyword Distribution
                </span>
                <p className="m-0 leading-relaxed text-[10px] text-[#065F46]/90">
                  Zero keyword stuffing detected. All technical terms exist naturally in verified responsibility descriptions.
                </p>
              </div>
            </div>

            {/* ── COL 3: Line-by-Line Improvement Inspector (3 cols) ── */}
            <div className="lg:col-span-3 p-5 sm:p-6 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono">
                  Line Improvement
                </h4>
                <p className="text-[11px] text-[#51607A] mt-0.5">
                  Actionable fix applied in builder
                </p>
              </div>

              {/* Before Box */}
              <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1">
                <span className="text-[10px] font-mono font-bold text-[#EF4444] uppercase block">
                  Original Line 18:
                </span>
                <p className="text-xs text-[#51607A] leading-relaxed m-0 italic">
                  &quot;Worked on database optimization and index queries.&quot;
                </p>
              </div>

              {/* Suggested Fix */}
              <div className="p-3 rounded-xl bg-[#F0ECFF] border border-[#DDD6FE] space-y-1.5">
                <span className="text-[10px] font-mono font-bold text-[#6941F5] uppercase flex items-center gap-1">
                  <Check className="w-3 h-3 stroke-[3] text-[#10B981]" />
                  Engine Recommendation:
                </span>
                <p className="text-xs text-[#17143F] font-medium leading-relaxed m-0">
                  &quot;Re-indexed 14 PostgreSQL tables and refactored slow joins, reducing p95 query latency by 42% across 2M daily queries.&quot;
                </p>
                <div className="text-[10px] text-[#6941F5] font-mono pt-1">
                  + Added stack, percentage, and query scale.
                </div>
              </div>

              <div className="pt-2 text-[10px] text-[#51607A] leading-relaxed">
                * Illustrative sample diagnostic preview rendered from actual Hyrevix 28-point deterministic screening engine rules.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ResumeAnalysisShowcase;

