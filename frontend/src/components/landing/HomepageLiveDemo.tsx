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
  Zap,
  Check,
  UploadCloud,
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
      { name: "Single-Column Flow Structure", passed: true, note: "Zero multi-column horizontal text drops" },
      { name: "Standard Font Glyph Encoding", passed: true, note: "Universally readable standard unicode typography" },
      { name: "Table & Graphic Free Containers", passed: true, note: "No text trapped inside raster images or SVG boxes" },
      { name: "Standard Section Header Naming", passed: true, note: "Recognized 'Experience', 'Education', 'Skills'" },
    ],
  },
  {
    id: "metrics",
    name: "Google XYZ Metric Density",
    score: 96,
    description: "Audits every bullet to ensure accomplishments include verifiable numerical metrics and business outcomes.",
    checks: [
      { name: "Measurable Dollar / Percent Outcomes", passed: true, note: "88% of bullets contain numerical validation" },
      { name: "Action Verb Diversity", passed: true, note: "Zero passive duty phrases ('Responsible for')" },
      { name: "STAR / XYZ Structural Consistency", passed: true, note: "Action ('Architected') + Metric ('₹1.8Cr') + Scale" },
      { name: "Optimal Word-Length Threshold", passed: true, note: "18-26 words per bullet prevents recruiter fatigue" },
    ],
  },
  {
    id: "keywords",
    name: "Role & Keyword Calibration",
    score: 98,
    description: "Aligns candidate proficiencies with target enterprise job requisitions without artificial keyword stuffing.",
    checks: [
      { name: "Core Industry Skill Coverage", passed: true, note: "22 of 24 benchmark skills present for role" },
      { name: "Contextual Keyword Placement", passed: true, note: "Keywords grounded in verified work history bullets" },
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
      { name: "Visual F-Pattern Eye-Tracking", passed: true, note: "Top-to-bottom clean optical hierarchy" },
      { name: "Contact & Portfolio Visibility", passed: true, note: "Prominently formatted top banner with live links" },
      { name: "Consistent Chronological Dates", passed: true, note: "Right-aligned standardized month/year formatting" },
      { name: "Optimal 1-Page Margin Fit", passed: true, note: "Zero awkward dangling orphan lines on page 2" },
    ],
  },
];

export default function HomepageLiveDemo() {
  const [activeCategoryId, setActiveCategoryId] = useState("parsing");
  const [activeCheckIndex, setActiveCheckIndex] = useState<number | null>(null);

  const activeCategory =
    AUDIT_CATEGORIES.find((c) => c.id === activeCategoryId) || AUDIT_CATEGORIES[0];

  return (
    <section className="py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200 relative">
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-900 text-xs font-bold font-mono uppercase tracking-wider mb-3 shadow-xs">
            <ShieldCheck size={14} className="text-emerald-600" />
            <span>Deterministic 28-Point Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-serif font-bold tracking-tight text-[#120D2B] leading-[1.12] mb-4">
            Test the scanner that{" "}
            <span className="text-[#17143F]">recruiters rely on.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            Generic builders generate flashy cards that choke enterprise software. Hyrevix executes 28 deterministic checks to ensure complete parsing fidelity.
          </p>
        </div>

        {/* Interactive ATS Simulator Console */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-9 text-left">
          
          {/* Category Tabs with Multi-Color Vector Accents */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pb-6 border-b border-slate-100">
            {AUDIT_CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeCategoryId;
              const colorTheme =
                cat.id === "parsing"
                  ? { border: "border-cyan-300", bg: "bg-cyan-50", text: "text-cyan-900", badge: "text-cyan-700" }
                  : cat.id === "metrics"
                  ? { border: "border-amber-300", bg: "bg-amber-50", text: "text-amber-900", badge: "text-amber-700" }
                  : cat.id === "keywords"
                  ? { border: "border-indigo-300", bg: "bg-indigo-50", text: "text-indigo-900", badge: "text-indigo-700" }
                  : { border: "border-emerald-300", bg: "bg-emerald-50", text: "text-emerald-900", badge: "text-emerald-700" };

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategoryId(cat.id);
                    setActiveCheckIndex(null);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? `${colorTheme.bg} ${colorTheme.border} shadow-xs`
                      : "bg-slate-50/80 border-slate-200 hover:border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-500">
                      Vector {cat.id.slice(0, 3)}
                    </span>
                    <span className={`text-xs font-mono font-black ${isSelected ? colorTheme.badge : "text-slate-700"}`}>
                      {cat.score}%
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-900 mt-1 truncate">
                    {cat.name}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Category Diagnostic Details */}
          <div className="py-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-slate-900 m-0">
                  {activeCategory.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 m-0">
                  {activeCategory.description}
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-mono font-bold">
                  Score: {activeCategory.score}/100
                </span>
              </div>
            </div>

            {/* Checks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {activeCategory.checks.map((chk, idx) => (
                <div
                  key={chk.name}
                  onClick={() => setActiveCheckIndex(activeCheckIndex === idx ? null : idx)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    activeCheckIndex === idx
                      ? "bg-white border-indigo-400 shadow-xs ring-1 ring-indigo-200"
                      : "bg-slate-50/50 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        {chk.name}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-700 font-bold">
                      PASS
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-2 pl-7 m-0 leading-relaxed">
                    {chk.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Fast Action Footer */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Sparkles size={15} className="text-indigo-600" />
              <span>Full audit inspects 28 points across Workday, Lever & Taleo rules</span>
            </div>

            <Link
              href="/free-ats-checker"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] text-white text-xs font-bold shadow-sm active:scale-[0.98] transition-all no-underline"
            >
              <UploadCloud size={15} />
              <span>Audit My Resume (Free)</span>
              <ArrowRight size={14} />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
