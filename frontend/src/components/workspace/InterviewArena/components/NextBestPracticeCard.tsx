"use client";

import React from "react";
import { ArrowRight, Sparkles, Server, Zap } from "lucide-react";

interface Props {
  topic?: string;
  headline?: string;
  focusAreas?: string[];
  projectedPoints?: number;
  onPractice: () => void;
}

export function NextBestPracticeCard({
  topic = "System design",
  headline = "Your biggest opportunity is system design.",
  focusAreas = ["Distributed systems", "Caching patterns", "Database scaling"],
  projectedPoints = 8,
  onPractice,
}: Props) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-white to-[#FDF8F9] dark:from-[#18181B] dark:to-[#141416] border border-[#E5E7EB] dark:border-neutral-800 p-6 sm:p-7 shadow-[0_4px_20px_rgba(30, 38, 77,0.04)] transition-all">
      {/* Subtle brand tint background decorative accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#6941F5]/5 via-[#5427D9]/0 to-transparent rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex-1 max-w-2xl">
          {/* Top subtle badge */}
          <div className="inline-flex items-center gap-2 mb-2 text-[12px] font-medium text-[#17143F] dark:text-[#E07A8B]">
            <Sparkles size={14} className="text-[#17143F] dark:text-[#E07A8B]" />
            <span>Your next best practice</span>
          </div>

          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#111827] dark:text-white leading-tight m-0">
            {topic}
          </h2>

          <p className="text-[15px] text-[#4B5563] dark:text-neutral-300 mt-2 mb-4 leading-relaxed font-normal">
            {headline}
          </p>

          {/* Focus bullets / pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] text-[#6B7280] dark:text-neutral-400 mr-1">
              Focus on:
            </span>
            {focusAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center text-[12px] font-medium text-[#111827] dark:text-neutral-200 bg-white dark:bg-neutral-800 px-2.5 py-1 rounded-md border border-[#E5E7EB] dark:border-neutral-700 shadow-2xs"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Right CTA Area: Projected Points + Dominant Action Button */}
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-[#E5E7EB] dark:border-neutral-800">
          <div className="text-left md:text-right">
            <div className="text-[11px] font-medium text-[#6B7280] dark:text-neutral-400">
              Estimated improvement
            </div>
            <div className="text-[14px] font-semibold text-[#16805C] dark:text-emerald-400 mt-0.5">
              +{projectedPoints} readiness points
            </div>
          </div>

          <button
            onClick={onPractice}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#6941F5] hover:bg-[#56101B] active:bg-[#430C15] text-white text-[14px] font-medium transition-all shadow-sm hover:shadow cursor-pointer border-none"
          >
            <span>Practice {topic.toLowerCase()}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
