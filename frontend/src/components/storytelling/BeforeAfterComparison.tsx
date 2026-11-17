"use client";

import React, { useState } from "react";
import { ArrowRight, Check, X, TrendingUp, ShieldCheck } from "lucide-react";

export interface ComparisonBullet {
  id: string;
  category: string;
  before: {
    text: string;
    score: number;
    issues: string[];
  };
  after: {
    text: string;
    score: number;
    improvements: string[];
    evidenceAttached?: string;
  };
}

export interface BeforeAfterComparisonProps {
  title?: string;
  subtitle?: string;
  roleContext?: string;
  items?: ComparisonBullet[];
  className?: string;
}

const DEFAULT_ITEMS: ComparisonBullet[] = [
  {
    id: "bullet-1",
    category: "STAR Impact & Quantification",
    before: {
      text: "Responsible for improving database queries and backend APIs.",
      score: 42,
      issues: [
        "Unquantified claims",
        "Passive phrasing ('Responsible for')",
        "No ATS impact metrics",
      ],
    },
    after: {
      text: "Optimized 18 PostgreSQL queries and indexed JSONB schemas, reducing p99 API latency by 38% across 1.2M daily calls.",
      score: 94,
      improvements: [
        "Quantified 38% latency gain",
        "Specific technologies cited",
        "Scale metric: 1.2M daily calls",
      ],
      evidenceAttached: "GitHub PR #142 (Production Benchmark)",
    },
  },
  {
    id: "bullet-2",
    category: "JD Requirement Alignment",
    before: {
      text: "Worked with frontend teams to build website features.",
      score: 51,
      issues: [
        "Vague collaboration",
        "Missing Next.js/React technical terms",
        "Zero business outcome",
      ],
    },
    after: {
      text: "Engineered 14 responsive Next.js 14 server components with Tailwind CSS, improving mobile Core Web Vitals LCP from 3.2s to 1.1s.",
      score: 96,
      improvements: [
        "Direct match for Next.js requirements",
        "Objective Core Web Vitals metric",
        "Measurable speed improvement",
      ],
      evidenceAttached: "Lighthouse Audit Report (Score: 98)",
    },
  },
];

export function BeforeAfterComparison({
  title = "From Generic Claims to Verified Evidence",
  subtitle = "See how Hirevix helps structure typical resume bullets into clear, verifiable accomplishments.",
  roleContext = "Target Role Calibration",
  items = DEFAULT_ITEMS,
  className = "",
}: BeforeAfterComparisonProps) {
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const current = items[activeItemIndex] || items[0];

  return (
    <div
      className={`w-full rounded-3xl border border-[#E9E2FF] bg-white p-6 sm:p-8 lg:p-10 shadow-sm text-left ${className}`}
    >
      {/* Header */}
      <div className="mb-8 flex flex-col items-center gap-4 border-b border-[#E9E2FF] pb-6 text-center">
        <div className="mx-auto max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E9E2FF] bg-[#F0ECFF] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#5427D9]">
            <TrendingUp className="h-3.5 w-3.5 text-[#6941F5]" />
            <span>{roleContext}</span>
          </div>
          <h3 className="m-0 font-display text-2xl font-bold leading-[1.15] tracking-tight text-[#17143F] sm:text-3xl lg:text-4xl text-balance">
            {title}
          </h3>
          <p className="m-0 mx-auto max-w-xl text-sm leading-relaxed text-[#51607A] sm:text-base text-balance">
            {subtitle}
          </p>
        </div>

        {items.length > 1 && (
          <div className="flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-1.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItemIndex(idx)}
                className={`cursor-pointer rounded-lg border-none px-4 py-1.5 text-xs font-semibold transition-all ${
                  activeItemIndex === idx
                    ? "bg-[#6941F5] font-bold text-white shadow-xs"
                    : "bg-transparent text-[#51607A] hover:text-[#17143F]"
                }`}
              >
                Example 0{idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Before / After Grid */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        {/* Before */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF] p-5 sm:p-6">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-rose-600">
                <X className="h-4 w-4" />
                <span>Original Bullet</span>
              </span>
              <span className="rounded border border-rose-200 bg-rose-50 px-2 py-0.5 font-mono text-xs font-bold text-rose-700">
                Score: {current.before.score}/100
              </span>
            </div>

            <div className="mb-4 rounded-xl border border-[#E9E2FF] bg-white p-4 font-mono text-xs italic leading-relaxed text-[#51607A] sm:text-sm">
              &ldquo;{current.before.text}&rdquo;
            </div>

            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#51607A]">
                Identified Friction Points:
              </span>
              <ul className="m-0 list-none space-y-1 pl-0 text-xs text-[#51607A]">
                {current.before.issues.map((iss, iIdx) => (
                  <li key={iIdx} className="flex items-start gap-1.5">
                    <span className="shrink-0 font-bold text-rose-600">•</span>
                    <span>{iss}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 border-t border-[#E9E2FF] pt-3 font-mono text-[11px] text-[#51607A]">
            Fails 6-second recruiter skim threshold
          </div>
        </div>

        {/* Connector */}
        <div className="lg:col-span-2 flex select-none flex-col items-center justify-center py-2 lg:py-0">
          <div className="hidden flex-col items-center gap-2 lg:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6941F5] text-white shadow-sm">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#5427D9]">
              Rewritten
            </span>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6941F5] text-white">
              <ArrowRight className="h-4 w-4 rotate-90" />
            </span>
          </div>
        </div>

        {/* After */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border-2 border-[#6941F5] bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
                <Check className="h-4 w-4" />
                <span>Evidence-Backed Rewrite</span>
              </span>
              <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-bold text-emerald-700">
                Score: {current.after.score}/100
              </span>
            </div>

            <div className="mb-4 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 font-sans text-xs font-medium leading-relaxed text-[#17143F] sm:text-sm">
              &ldquo;{current.after.text}&rdquo;
            </div>

            <div className="space-y-1.5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                Why This Passes Screening:
              </span>
              <ul className="m-0 list-none space-y-1 pl-0 text-xs text-[#17143F]">
                {current.after.improvements.map((imp, impIdx) => (
                  <li key={impIdx} className="flex items-start gap-1.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {current.after.evidenceAttached && (
            <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#E9E2FF] pt-3">
              <span className="inline-flex items-center gap-1 rounded-md bg-[#F0ECFF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5427D9]">
                <ShieldCheck className="h-3 w-3 text-[#6941F5]" />
                <span>{current.after.evidenceAttached}</span>
              </span>
              <span className="font-mono text-[10px] font-semibold text-emerald-700">
                Verified Metric
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BeforeAfterComparison;
