"use client";

import React from "react";
import { Check, AlertTriangle, ArrowRight, TrendingUp } from "lucide-react";
import { DimensionHealth } from "../../data/mockSplitViewData";

interface ResumeHealthOverviewProps {
  score: number;
  scoreDelta?: string;
  dimensions: DimensionHealth[];
  onReviewTopBullets: () => void;
  appliedBulletFixesCount?: number;
}

export function ResumeHealthOverview({
  score,
  scoreDelta = "+8 from previous version",
  dimensions,
  onReviewTopBullets,
  appliedBulletFixesCount = 0,
}: ResumeHealthOverviewProps) {
  // SVG circular ring properties
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="bg-[#FFFFFF] border-b border-[#E6E1EC] px-4 sm:px-6 py-5 space-y-4">
      <div className="max-w-[1720px] mx-auto">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Score Ring + Verdict (3 cols) */}
          <div className="lg:col-span-3 flex items-center gap-4">
            <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
              <svg className="w-18 h-18 -rotate-90" viewBox="0 0 80 80">
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="#E6E1EC"
                  strokeWidth="5.5"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="#5F4A8B"
                  strokeWidth="5.5"
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold tracking-tight text-[#1C1917]" aria-live="polite">
                  {score}
                </span>
                <span className="text-[9px] font-medium text-[#575163] uppercase tracking-wider">
                  / 100
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <div className="text-sm font-semibold text-[#1C1917]">
                Strong foundation
              </div>
              <div className="text-xs text-[#7E778B] flex items-center gap-1 mt-0.5 font-medium">
                <TrendingUp className="w-3 h-3 text-[#16A34A]" />
                <span>{scoreDelta}</span>
              </div>
              <div className="text-[11px] text-[#575163] mt-1">
                Verified against AI Engineer standards
              </div>
            </div>
          </div>

          {/* Center: Resume Health 5 Dimensions (5 cols) */}
          <div className="lg:col-span-5 bg-[#FFFFFF] rounded-xl p-3.5 border border-[#E6E1EC]/80 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#1C1917] px-1 mb-1">
              <span>Resume Health</span>
              <span className="text-[11px] text-[#575163] font-normal">5 core dimensions</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs">
              {dimensions.map((dim) => (
                <div key={dim.name} className="flex items-center justify-between gap-2 py-0.5">
                  <span className="text-[#7E778B] font-medium text-xs w-20">{dim.name}</span>
                  {/* Subtle horizontal segmented indicator */}
                  <div className="flex-1 flex gap-0.5 items-center">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-1.5 flex-1 rounded-2xs transition-colors ${
                          idx < dim.filledBars ? "bg-[#1C1917]" : "bg-[#E8DFF0]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#1C1917] w-6 text-right">
                    {dim.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Biggest Opportunity (4 cols) */}
          <div className="lg:col-span-4 rounded-xl border border-[#E6E1EC] p-3.5 bg-[#FFFFFF] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B]">
                Biggest Opportunity
              </span>
              <span className="text-[11px] font-semibold text-[#16A34A]">
                Estimated improvement: +8
              </span>
            </div>

            <h3 className="text-xs font-bold text-[#1C1917] leading-snug">
              Your experience is strong, but your achievements lack measurable impact.
            </h3>

            <p className="text-[11px] text-[#7E778B] leading-relaxed">
              Adding evidence-based outcomes to 3 experience bullets could improve your Impact score by approximately 8 points.
            </p>

            <div className="pt-1 flex items-center justify-between">
              <button
                onClick={onReviewTopBullets}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#5F4A8B] hover:bg-[#392A59] text-white rounded-lg text-xs font-semibold transition-colors"
              >
                <span>{appliedBulletFixesCount > 0 ? "Review remaining bullets" : "Review 3 bullets"}</span>
                <ArrowRight className="w-3 h-3" />
              </button>

              <span className="text-[11px] text-[#575163]">
                {3 - appliedBulletFixesCount} bullets to review
              </span>
            </div>
          </div>
        </div>

        {/* 9. Quick Health Indicators (compact editorial status rows) */}
        <div className="pt-3 border-t border-[#E6E1EC] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div className="flex items-center gap-1.5 text-[#16A34A] font-medium">
            <Check className="w-3.5 h-3.5" />
            <span>ATS readable</span>
          </div>

          <div className="flex items-center gap-1.5 text-[#16A34A] font-medium">
            <Check className="w-3.5 h-3.5" />
            <span>1 page</span>
          </div>

          <div className="flex items-center gap-1.5 text-[#16A34A] font-medium">
            <Check className="w-3.5 h-3.5" />
            <span>Contact information detected</span>
          </div>

          <div className="h-3 w-px bg-[#E8DFF0] hidden sm:block" />

          <div className="flex items-center gap-1.5 text-[#5F4A8B] font-medium">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>6 missing keywords</span>
          </div>

          <div className="flex items-center gap-1.5 text-[#5F4A8B] font-medium">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>3 weak achievement bullets</span>
          </div>
        </div>
      </div>
    </div>
  );
}
