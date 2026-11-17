"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ShieldAlert,
  FileCheck2,
  Sliders,
  Layers,
} from "lucide-react";

export default function HomepageProblemSolution() {
  const [activeTab, setActiveTab] = useState<"flaws" | "calibrated">("flaws");
  const [activeFlawIndex, setActiveFlawIndex] = useState<number>(0);

  const FLAWS = [
    {
      id: "multi-column",
      title: "Multi-column layout trap",
      badge: "Fatal ATS error",
      impact: "-32 pts",
      desc: "Two-column templates cause enterprise OCR parsers to read horizontally across columns, merging work experience with education into garbled text.",
      beforeSnippet: "2021 - 2023 | Software Dev   | B.Tech Computer Science\nWorked on API servers          | GPA: 8.4 / 10\n(Parsed as: 'Software Dev B.Tech Computer Science Worked on API')",
      hirevixFix: "Single-column linear semantic hierarchy guaranteed to extract with 100% fidelity on every enterprise parser.",
    },
    {
      id: "passive-bullets",
      title: "Passive responsibility bullets",
      badge: "Recruiter filter risk",
      impact: "-28 pts",
      desc: "Phrases like 'Responsible for helping the team' and 'Worked on bug fixes' fail Google XYZ metric density and get dismissed by hiring managers.",
      beforeSnippet: "• Responsible for working on payment gateway integration and resolving customer reported issues.",
      hirevixFix: "Google XYZ standard: 'Architected idempotent payment retry pipeline across Stripe and UPI, reducing failed transactions by 28% during peak traffic.'",
    },
    {
      id: "keyword-blindspot",
      title: "Target keyword blindspots",
      badge: "Automated screen drop",
      impact: "-24 pts",
      desc: "Missing critical technology tokens and semantic variations causes candidate ranking scores to fall below interview cutoff thresholds.",
      beforeSnippet: "Skills: JavaScript, HTML, CSS, React, SQL (Missing 14 target enterprise role keywords)",
      hirevixFix: "Enterprise requisition calibration ensures exact contextual hard skill pairing without artificial keyword stuffing.",
    },
    {
      id: "header-table",
      title: "Trapped header & footer anchors",
      badge: "Contact indexing error",
      impact: "-16 pts",
      desc: "Placing contact info, phone numbers, or GitHub links inside document headers or tables prevents parsers from indexing candidate contact data.",
      beforeSnippet: "[Header Table: phone: +91 98... email: alex@...] -> Extracted as empty contact metadata",
      hirevixFix: "Semantic top banner anchors placed directly in the main document flow for universal recruiter contact discovery.",
    },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[var(--bg)] border-b border-[var(--hairline)] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--status-danger-bg)] border border-[var(--status-danger)]/20 text-[var(--status-danger)] text-xs font-mono font-medium tracking-wide mb-3.5">
            <ShieldAlert size={14} strokeWidth={1.5} className="text-[var(--status-danger)]" />
            <span>The hiring filter reality</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[var(--text-1)] tracking-tight leading-[1.12] mb-4">
            Why qualified applicants get filtered out before recruiter review.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed max-w-xl mx-auto">
            Automated applicant tracking systems discard resumes for subtle structural, geometry, and phrasing flaws before a human recruiter ever sees them.
          </p>

          {/* Interactive Mode Switcher (Apple Segmented Control) */}
          <div className="mt-8 inline-flex items-center gap-1 p-1 rounded-full bg-[var(--surface-alt)] border border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setActiveTab("flaws")}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border-none flex items-center gap-2 ${
                activeTab === "flaws"
                  ? "bg-[var(--surface)] text-[var(--text-1)] shadow-soft font-semibold"
                  : "text-[var(--text-2)] hover:text-[var(--text-1)]"
              }`}
            >
              <XCircle size={14} strokeWidth={1.5} className="text-[var(--status-danger)]" />
              <span>The 4 fatal traps</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("calibrated")}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border-none flex items-center gap-2 ${
                activeTab === "calibrated"
                  ? "bg-[var(--surface)] text-[var(--text-1)] shadow-soft font-semibold"
                  : "text-[var(--text-2)] hover:text-[var(--text-1)]"
              }`}
            >
              <CheckCircle2 size={14} strokeWidth={1.5} className="text-[var(--status-success)]" />
              <span>Hirevix calibrated solution</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Interactive Flaw Diagnostic Inspector */}
        {activeTab === "flaws" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
            
            {/* Left: 4 Clickable Flaw Items */}
            <div className="lg:col-span-5 space-y-3 text-left">
              <span className="text-xs uppercase tracking-wider text-[var(--text-3)] font-medium block mb-1">
                Select flaw to inspect
              </span>

              {FLAWS.map((flaw, idx) => {
                const isSelected = activeFlawIndex === idx;

                return (
                  <div
                    key={flaw.id}
                    onClick={() => setActiveFlawIndex(idx)}
                    className={`p-4 rounded-[16px] border transition-all cursor-pointer text-left ${
                      isSelected
                        ? "bg-[var(--surface)] border-[var(--wine-600)] shadow-soft ring-1 ring-[var(--wine-600)]/30"
                        : "bg-[var(--surface)] border-[var(--hairline)] hover:border-[var(--wine-200)] hover:bg-[var(--surface-alt)]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-[10px] font-mono font-medium uppercase px-2 py-0.5 rounded-full ${
                        isSelected 
                          ? "bg-[var(--status-danger-bg)] text-[var(--status-danger)]" 
                          : "bg-[var(--wine-50)] text-[var(--wine-800)]"
                      }`}>
                        {flaw.badge}
                      </span>
                      <span className={`text-xs font-mono font-semibold ${isSelected ? "text-[var(--status-danger)]" : "text-[var(--text-3)]"}`}>
                        {flaw.impact}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-[var(--text-1)] m-0">
                      {flaw.title}
                    </h4>
                  </div>
                );
              })}
            </div>

            {/* Right: Deep Dive Inspector Card */}
            <div className="lg:col-span-7 bg-[var(--surface)] rounded-[24px] border border-[var(--hairline)] p-6 sm:p-8 text-left space-y-5 shadow-soft transition-all duration-300">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold tracking-wide bg-[var(--status-danger-bg)] text-[var(--status-danger)] border border-[var(--status-danger)]/20">
                    {FLAWS[activeFlawIndex].badge}
                  </span>
                  <span className="text-xs text-[var(--status-danger)] font-mono font-semibold">
                    Penalty: {FLAWS[activeFlawIndex].impact}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[var(--text-1)] m-0">
                  {FLAWS[activeFlawIndex].title}
                </h3>
                <p className="text-sm text-[var(--text-2)] leading-relaxed mt-2 m-0">
                  {FLAWS[activeFlawIndex].desc}
                </p>
              </div>

              {/* What Breaks (Before Code Block) */}
              <div className="space-y-1.5">
                <div className="text-[11px] uppercase font-semibold text-[var(--status-danger)] flex items-center gap-1.5">
                  <XCircle size={13} strokeWidth={1.5} className="text-[var(--status-danger)]" />
                  <span>What chokes the parser (common mistake):</span>
                </div>
                <div className="p-3.5 rounded-[12px] bg-[var(--wine-950)] text-[var(--wine-100)] font-mono text-xs leading-relaxed border border-[var(--wine-900)] overflow-x-auto">
                  {FLAWS[activeFlawIndex].beforeSnippet}
                </div>
              </div>

              {/* How Hirevix Solves It */}
              <div className="space-y-1.5 pt-2 border-t border-[var(--hairline)]">
                <div className="text-[11px] uppercase font-semibold text-[var(--status-success)] flex items-center gap-1.5">
                  <CheckCircle2 size={13} strokeWidth={1.5} className="text-[var(--status-success)]" />
                  <span>The Hirevix deterministic solution:</span>
                </div>
                <div className="p-3.5 rounded-[12px] bg-[var(--status-success-bg)] text-[var(--status-success)] text-xs font-medium leading-relaxed border border-[var(--status-success)]/20">
                  {FLAWS[activeFlawIndex].hirevixFix}
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* Tab 2: The Calibrated Resume Advantage */
          <div className="max-w-4xl mx-auto bg-[var(--surface)] rounded-[24px] border border-[var(--hairline)] p-8 sm:p-10 text-left space-y-6 shadow-soft transition-all duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-[var(--hairline)] gap-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-[var(--wine-50)] text-[var(--wine-800)] border border-[var(--hairline)] text-xs font-mono font-medium tracking-wide">
                  Mathematical calibration
                </span>
                <h3 className="text-2xl font-semibold text-[var(--text-1)] mt-2 m-0">
                  Deterministic ATS compliance guarantee
                </h3>
              </div>
              <div className="text-right sm:shrink-0">
                <div className="text-3xl font-mono font-bold text-[var(--status-success)]">
                  100% Pass
                </div>
                <div className="text-xs text-[var(--text-2)]">
                  OCR glyph extraction
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-[var(--surface-alt)] p-5 rounded-[16px] border border-[var(--hairline)] space-y-2">
                <div className="w-8 h-8 rounded-full bg-[var(--wine-50)] text-[var(--wine-700)] flex items-center justify-center border border-[var(--hairline)]">
                  <FileCheck2 size={16} strokeWidth={1.5} />
                </div>
                <h4 className="text-sm font-semibold text-[var(--text-1)] m-0">Single-column flow</h4>
                <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                  Guaranteed Workday, Greenhouse and Taleo optical OCR extraction with zero garbled characters or dropped sections.
                </p>
              </div>

              <div className="bg-[var(--surface-alt)] p-5 rounded-[16px] border border-[var(--hairline)] space-y-2">
                <div className="w-8 h-8 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] flex items-center justify-center border border-[var(--status-success)]/20">
                  <Sliders size={16} strokeWidth={1.5} />
                </div>
                <h4 className="text-sm font-semibold text-[var(--text-1)] m-0">Google XYZ impact</h4>
                <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                  Every duty bullet formatted with verifiable numerical metrics, scale multipliers, and measurable business outcomes.
                </p>
              </div>

              <div className="bg-[var(--surface-alt)] p-5 rounded-[16px] border border-[var(--hairline)] space-y-2">
                <div className="w-8 h-8 rounded-full bg-[var(--wine-50)] text-[var(--wine-700)] flex items-center justify-center border border-[var(--hairline)]">
                  <Layers size={16} strokeWidth={1.5} />
                </div>
                <h4 className="text-sm font-semibold text-[var(--text-1)] m-0">Target keyword matrix</h4>
                <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                  Contextually paired with real enterprise requisitions to satisfy semantic screening algorithms without keyword stuffing.
                </p>
              </div>
            </div>

            <div className="pt-2 text-center">
              <p className="text-xs font-medium text-[var(--text-2)] m-0">
                Deterministic result: Single-column linear parsing with zero dropped sections across major enterprise ATS systems.
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
