"use client";

import React from "react";
import { TrendingUp, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ScoreCardProps {
  label: string;
  score: number;
  delta?: string;
  category?: string;
  sparklineData?: number[];
  className?: string;
}

export function ScoreCard({
  label,
  score,
  delta,
  category,
  sparklineData = [45, 52, 60, 68, 74, 82, 88],
  className,
}: ScoreCardProps) {
  // Score color scale
  const scoreColor =
    score >= 80
      ? "text-[#10B981]"
      : score >= 60
      ? "text-[#0D9488]"
      : score >= 40
      ? "text-[#F59E0B]"
      : "text-[#DC2626]";

  const badgeBg =
    score >= 80
      ? "bg-[#FFFFFF] text-[#16A34A] border-[#10B981]/30"
      : score >= 60
      ? "bg-[#FFFFFF] text-[#0D9488] border-[#0D9488]/30"
      : score >= 40
      ? "bg-[#FFFFFF] text-[#5F4A8B] border-[#F59E0B]/30"
      : "bg-[#FFFFFF] text-[#DC2626] border-[#DC2626]/30";

  return (
    <div
      className={cn(
        "rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] p-5 shadow-xs transition-all hover:shadow-md select-none",
        className
      )}
    >
      {/* Top Label & Category */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#7E778B]">
          {label}
        </span>
        {category && (
          <span className="font-ui text-[11px] font-semibold text-[#7E778B] px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC]">
            {category}
          </span>
        )}
      </div>

      {/* Main Score & Delta Chip */}
      <div className="flex items-baseline gap-3 my-1">
        <span className={cn("font-display text-4xl sm:text-5xl font-bold tracking-tight", scoreColor)}>
          {score}
        </span>
        <span className="font-ui text-sm font-semibold text-[#7E778B]">/ 100</span>

        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-1 font-mono text-xs font-bold px-2 py-0.5 rounded-md border",
              badgeBg
            )}
          >
            <TrendingUp className="w-3 h-3" />
            <span>{delta}</span>
          </span>
        )}
      </div>

      {/* Mini SVG Sparkline */}
      <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center justify-between">
        <span className="font-ui text-xs text-[#7E778B] flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
          <span>Verified ATS parser pass</span>
        </span>

        {/* Minimal SVG Sparkline */}
        <svg className="w-16 h-5 overflow-visible" viewBox="0 0 60 20" aria-hidden="true">
          <polyline
            fill="none"
            stroke="#0D9488"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={sparklineData
              .map((val, idx) => `${(idx / (sparklineData.length - 1)) * 60},${20 - (val / 100) * 18}`)
              .join(" ")}
          />
        </svg>
      </div>
    </div>
  );
}

export default ScoreCard;
