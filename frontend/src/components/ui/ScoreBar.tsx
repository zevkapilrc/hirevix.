"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ScoreBarProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  score: number;
  maxScore?: number;
  subtext?: string;
  showPercent?: boolean;
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * SCORE BAR PRIMITIVE — Section 7 & 10.2
 * Clean category horizontal metric bar with 1.4s ease-out animation
 * and colour bands: <50 danger, 50-74 amber, 75+ green.
 * ═══════════════════════════════════════════════════════════════
 */
export function ScoreBar({
  label,
  score,
  maxScore = 100,
  subtext,
  showPercent = true,
  className,
  ...props
}: ScoreBarProps) {
  const percentage = Math.min(100, Math.max(0, Math.round((score / maxScore) * 100)));

  const barColor =
    percentage >= 75
      ? "bg-[#16A34A]"
      : percentage >= 50
      ? "bg-[#F59E0B]"
      : "bg-[#DC2626]";

  const textColor =
    percentage >= 75
      ? "text-[#16A34A]"
      : percentage >= 50
      ? "text-[#F59E0B]"
      : "text-[#DC2626]";

  return (
    <div className={cn("w-full select-none text-left", className)} {...props}>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="font-semibold text-[#1B1535] truncate">{label}</span>
        {showPercent && (
          <span className={cn("font-mono font-bold tabular-nums", textColor)}>
            {percentage}%
          </span>
        )}
      </div>

      {/* Progress Track */}
      <div className="w-full h-2 rounded-full bg-[#F3EFFF] border border-[#E9E2FF] overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-1000", barColor)}
          style={{
            width: `${percentage}%`,
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>

      {subtext && (
        <p className="text-[10px] text-[#6B6585] mt-1 font-mono">{subtext}</p>
      )}
    </div>
  );
}

export default ScoreBar;

