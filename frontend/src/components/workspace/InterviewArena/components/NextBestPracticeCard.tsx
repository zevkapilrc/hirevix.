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
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-b from-[#FFFFFF] to-[#FDF8F9] border border-[#E6E1EC] p-6 sm:p-7 shadow-[0_4px_20px_rgba(30, 38, 77,0.04)] transition-all">
      {/* Subtle brand tint background decorative accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#5F4A8B]/5 via-[#000000]/0 to-transparent rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex-1 max-w-2xl">
          {/* Top subtle badge */}
          <div className="inline-flex items-center gap-2 mb-2 text-[12px] font-medium text-[#28252D]">
            <Sparkles size={14} className="text-[#28252D]" />
            <span>Your next best practice</span>
          </div>

          <h2 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-[#28252D] leading-tight m-0">
            {topic}
          </h2>

          <p className="text-[15px] text-[#4B5563] mt-2 mb-4 leading-relaxed font-normal">
            {headline}
          </p>

          {/* Focus bullets / pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] text-[#7E778B] mr-1">
              Focus on:
            </span>
            {focusAreas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center text-[12px] font-medium text-[#28252D] bg-[#FFFFFF] px-2.5 py-1 rounded-md border border-[#E6E1EC] shadow-2xs"
              >
                {area}
              </span>
            ))}
          </div>
        </div>

        {/* Right CTA Area: Projected Points + Dominant Action Button */}
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-[#E6E1EC]">
          <div className="text-left md:text-right">
            <div className="text-[11px] font-medium text-[#7E778B]">
              Estimated improvement
            </div>
            <div className="text-[14px] font-semibold text-[#16805C] mt-0.5">
              +{projectedPoints} readiness points
            </div>
          </div>

          <button
            onClick={onPractice}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#5F4A8B] hover:bg-[#56101B] active:bg-[#430C15] text-white text-[14px] font-medium transition-all shadow-sm hover:shadow cursor-pointer border-none"
          >
            <span>Practice {topic.toLowerCase()}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
