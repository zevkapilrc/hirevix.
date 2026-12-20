"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  FileSearch,
  ArrowRight,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";

interface AtsAuditCategory {
  id: string;
  name: string;
  score: number;
  description: string;
  checks: { name: string; passed: boolean; note: string }[];
}

const AUDIT_CATEGORIES: AtsAuditCategory[] = [
  {
    id: "parsing",
    name: "OCR & Parser Fidelity",
    score: 100,
    description: "Ensures document text extracts cleanly in Workday, Greenhouse, and Taleo without character scrambling.",
    checks: [
      { name: "Single-Column Flow Structure", passed: true, note: "Zero multi-column text drops" },
      { name: "Standard Font Glyph Encoding", passed: true, note: "Universally readable standard typography" },
      { name: "Table & Graphic Free Containers", passed: true, note: "No text trapped inside raster images or SVG boxes" },
      { name: "Standard Section Header Naming", passed: true, note: "Recognized 'Experience', 'Education', 'Skills'" },
    ],
  },
  {
    id: "metrics",
    name: "XYZ Metric Density",
    score: 96,
    description: "Audits every bullet to ensure accomplishments include verifiable metrics and business outcomes.",
    checks: [
      { name: "Measurable Dollar / Percent Outcomes", passed: true, note: "84% of bullets contain numerical validation" },
      { name: "Action Verb Diversity", passed: true, note: "Zero passive duty phrases ('Responsible for')" },
      { name: "STAR / XYZ Structural Consistency", passed: true, note: "Context → Action → Quantified Result" },
      { name: "Brevity & Conciseness Threshold", passed: true, note: "Optimal 18-26 words per bullet" },
    ],
  },
  {
    id: "keywords",
    name: "Role & Keyword Calibration",
    score: 98,
    description: "Aligns candidate proficiencies with target enterprise job requisitions without artificial keyword stuffing.",
    checks: [
      { name: "Core Industry Skill Coverage", passed: true, note: "24 of 26 benchmark skills present" },
      { name: "Contextual Keyword Placement", passed: true, note: "Keywords grounded in verified work history" },
      { name: "Acronym & Full-Form Pairing", passed: true, note: "Both 'EKS' and 'Elastic Kubernetes Service' detected" },
      { name: "Zero Hidden White-Text Spam", passed: true, note: "100% compliant with enterprise anti-fraud screening" },
    ],
  },
  {
    id: "readability",
    name: "6-Second Human Readability",
    score: 99,
    description: "Optimizes typography, margins, and hierarchical whitespace for executive recruiters.",
    checks: [
      { name: "Visual Eye-Tracking Path", passed: true, note: "Top-to-bottom clean optical hierarchy" },
      { name: "Contact & Portfolio Visibility", passed: true, note: "Prominently formatted top banner" },
      { name: "Consistent Chronological Dates", passed: true, note: "Right-aligned standardized month/year formatting" },
      { name: "Optimal Page Length Guarantee", passed: true, note: "Zero awkward 1.2 page overflow dangling lines" },
    ],
  },
];

export default function AtsScannerSimulator() {
  const [activeCategoryId, setActiveCategoryId] = useState("parsing");

  const activeCategory =
    AUDIT_CATEGORIES.find((c) => c.id === activeCategoryId) || AUDIT_CATEGORIES[0];

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E6E1EC] relative">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-bold font-mono uppercase tracking-wider">
            <ShieldCheck size={14} className="text-[#10B981]" />
            <span>28-Point Verifiable ATS Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#28252D] font-display">
            The difference between getting filtered out{" "}
            <span className="text-[#28252D]">and booking recruiter screens.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Generic resume builders produce flashy multi-column cards that choke enterprise parsers. Hirevix. runs 28 deterministic mathematical checks to ensure complete parsing fidelity.
          </p>
        </div>

        {/* Interactive Diagnostics Console */}
        <div className="rounded-3xl border border-[#E6E1EC] bg-[#FAFBFD] p-6 sm:p-10 shadow-lg space-y-8">
          
          {/* Top Score Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E6E1EC]">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-16 h-16 rounded-2xl bg-[#111827] text-white flex flex-col items-center justify-center font-mono shadow-md">
                <span className="text-2xl font-black text-emerald-400">98</span>
                <span className="text-[10px] text-white/60 font-semibold">/ 100</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-black text-[#28252D]">
                    Hirevix. ATS Composite Score
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55] text-[11px] font-bold font-mono">
                    Top 2% Candidate
                  </span>
                </div>
                <p className="text-xs text-[#7E778B]">
                  Document verified across Workday, Greenhouse, Taleo, and Lever parsing standards.
                </p>
              </div>
            </div>

            <Link
              href="/resume-ai?tab=audit"
              className="px-6 py-3 rounded-xl bg-[#5F4A8B] hover:bg-[#8B1E3F] text-white text-xs font-bold transition-colors inline-flex items-center gap-2 shadow-sm whitespace-nowrap"
            >
              <FileSearch size={15} />
              <span>Scan Your Resume Free</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* 4 Pillar Category Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AUDIT_CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`p-4 rounded-2xl text-left transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-[#FFFFFF] border-[#5F4A8B] shadow-md ring-2 ring-[#5F4A8B]/10"
                      : "bg-[#F3F4F6]/60 hover:bg-[#FFFFFF] border-[#E6E1EC] hover:border-[#D1D5DB]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#28252D]">{cat.name}</span>
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                        cat.score >= 98
                          ? "bg-[#ECF5F0] text-[#287A55]"
                          : "bg-[#FEF8D4] text-[#5F4A8B]"
                      }`}
                    >
                      {cat.score}%
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7E778B] line-clamp-2">
                    {cat.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Category Detailed Checklist View */}
          <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
              <div>
                <h4 className="text-sm font-bold text-[#28252D]">
                  Detailed Verification: {activeCategory.name}
                </h4>
                <p className="text-xs text-[#7E778B]">
                  {activeCategory.description}
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-[#287A55] bg-[#ECF5F0] px-3 py-1 rounded-full border border-[#CBE3D6]">
                All 4 Checks Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {activeCategory.checks.map((chk, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E6E1EC] flex items-start gap-3"
                >
                  <CheckCircle2 size={16} className="text-[#10B981] shrink-0 mt-0.5" />
                  <div className="space-y-0.5 text-left">
                    <div className="text-xs font-bold text-[#28252D]">{chk.name}</div>
                    <div className="text-[11px] text-[#7E778B] font-mono">{chk.note}</div>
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
