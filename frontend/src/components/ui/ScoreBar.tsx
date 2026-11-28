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
      ? "bg-[#059669]"
      : percentage >= 50
      ? "bg-[#D97706]"
      : "bg-[#DC2626]";

  const textColor =
    percentage >= 75
      ? "text-[#059669]"
      : percentage >= 50
      ? "text-[#D97706]"
      : "text-[#DC2626]";

  return (
    <div className={cn("w-full select-none text-left", className)} {...props}>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="font-semibold text-[#09090B] dark:text-white truncate">{label}</span>
        {showPercent && (
          <span className={cn("font-mono font-bold tabular-nums", textColor)}>
            {percentage}%
          </span>
        )}
      </div>

      {/* Progress Track */}
      <div className="w-full h-1.5 rounded-full bg-[#F4F4F7] dark:bg-white/10 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-700", barColor)}
          style={{
            width: `${percentage}%`,
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </div>

      {subtext && (
        <p className="text-[10px] text-[#71717A] mt-1 font-mono">{subtext}</p>
      )}
    </div>
  );
}

export default ScoreBar;
