"use client";

import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Check,
  Copy,
  Layers,
  CheckCircle2,
  AlertCircle,
  Columns,
  Eye,
} from "lucide-react";

export interface BulletDiffItem {
  id: string;
  section: string;
  original: string;
  optimized: string;
  reason: string;
  impactGain?: string;
}

interface OriginalVsOptimizedDiffProps {
  bulletRewrites: BulletDiffItem[];
  onApplyToStudio?: (rewrites: BulletDiffItem[]) => void;
}

export function OriginalVsOptimizedDiff({
  bulletRewrites,
  onApplyToStudio,
}: OriginalVsOptimizedDiffProps) {
  const [viewMode, setViewMode] = useState<"side-by-side" | "optimized" | "original">("side-by-side");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const defaultItems: BulletDiffItem[] = [
    {
      id: "rw-1",
      section: "Work Experience • Checkout Refactor",
      original: "Refactored legacy merchant checkout pipelines into atomic React components.",
      optimized:
        "Architected and migrated legacy merchant checkout pipelines into modular React components, cutting technical debt tickets by 35% and improving core web vitals by 280ms.",
      reason: "Adds active opening verb 'Architected', quantifiable outcome, and measurable latency improvement (Google XYZ Formula).",
      impactGain: "+12 ATS Points",
    },
    {
      id: "rw-2",
      section: "Work Experience • Infrastructure & Cloud",
      original: "Worked on Docker containers and AWS ECS clusters for deployment.",
      optimized:
        "Orchestrated Docker container workflows across multi-zone AWS ECS clusters, boosting deployment frequency by 4x with zero unscheduled downtime.",
      reason: "Replaces passive 'Worked on' with 'Orchestrated' and quantifies 4x deployment cadence.",
      impactGain: "+8 ATS Points",
    },
    {
      id: "rw-3",
      section: "Key Projects • DevPulse Analytics",
      original: "Built an internal analytics tool using Next.js and PostgreSQL.",
      optimized:
        "Engineered real-time DevPulse analytics dashboard using Next.js and PostgreSQL, serving 1,400+ daily active engineers and reducing incident triage time by 45%.",
      reason: "Quantifies user scale (1,400+ engineers) and operational impact (45% triage reduction).",
      impactGain: "+15 ATS Points",
    },
  ];

  const items = bulletRewrites && bulletRewrites.length > 0 ? bulletRewrites : defaultItems;

  return (
    <div id="diff-view" className="bg-white rounded-2xl border border-[#E9E2FF] shadow-xs p-5 sm:p-7 space-y-6">
      {/* ── Section Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9E2FF]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-[#F0ECFF] text-[#6941F5]">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#17143F] m-0">
              Original vs. AI-Optimized Resume Transformation
            </h3>
          </div>
          <p className="text-xs text-[#51607A] m-0">
            Compare extracted resume lines against Google XYZ formula quantified benchmarks.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center bg-[#FAF8FF] p-1 rounded-xl border border-[#E9E2FF] shrink-0">
          <button
            type="button"
            onClick={() => setViewMode("side-by-side")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
              viewMode === "side-by-side"
                ? "bg-white text-[#6941F5] shadow-2xs"
                : "bg-transparent text-[#51607A]"
            }`}
          >
            Side-by-Side
          </button>
          <button
            type="button"
            onClick={() => setViewMode("optimized")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
              viewMode === "optimized"
                ? "bg-white text-[#6941F5] shadow-2xs"
                : "bg-transparent text-[#51607A]"
            }`}
          >
            Optimized Only
          </button>
          <button
            type="button"
            onClick={() => setViewMode("original")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border-none ${
              viewMode === "original"
                ? "bg-white text-[#6941F5] shadow-2xs"
                : "bg-transparent text-[#51607A]"
            }`}
          >
            Original Only
          </button>
        </div>
      </div>

      {/* ── Bullet Comparison Cards ── */}
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id || idx}
            className="p-4 sm:p-5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF]/40 hover:border-[#6941F5]/40 transition-all space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#17143F] font-mono">
                {item.section}
              </span>
              {item.impactGain && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                  {item.impactGain}
                </span>
              )}
            </div>

            {/* Side-by-side mode */}
            {viewMode === "side-by-side" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {/* Original */}
                <div className="p-3.5 rounded-xl bg-red-50/50 border border-red-100 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-red-700 font-bold text-[11px] uppercase tracking-wider">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Original Extracted Text</span>
                  </div>
                  <p className="text-red-950 font-normal leading-relaxed m-0 line-through decoration-red-300">
                    {item.original}
                  </p>
                </div>

                {/* Optimized */}
                <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-[11px] uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Optimized (Quantified Outcome)</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.optimized, item.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 hover:text-emerald-950 cursor-pointer border-none bg-transparent"
                      title="Copy optimized text"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-700" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-emerald-950 font-semibold leading-relaxed m-0">
                    {item.optimized}
                  </p>
                </div>
              </div>
            )}

            {/* Optimized Only */}
            {viewMode === "optimized" && (
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-emerald-800 font-bold uppercase tracking-wider text-[11px]">
                    Optimized Achievement
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.optimized, item.id)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 cursor-pointer border-none bg-transparent"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedId === item.id ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <p className="text-emerald-950 font-semibold leading-relaxed m-0">
                  {item.optimized}
                </p>
              </div>
            )}

            {/* Original Only */}
            {viewMode === "original" && (
              <div className="p-4 rounded-xl bg-red-50/50 border border-red-100 text-xs">
                <span className="text-red-700 font-bold uppercase tracking-wider text-[11px] block mb-1.5">
                  Original Text
                </span>
                <p className="text-red-950 leading-relaxed m-0">
                  {item.original}
                </p>
              </div>
            )}

            {/* Reason Pill */}
            <p className="text-[11px] text-[#51607A] leading-relaxed m-0 italic pt-1">
              <strong>Why this works:</strong> {item.reason}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
