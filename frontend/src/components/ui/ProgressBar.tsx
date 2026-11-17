"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  sublabel?: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  sublabel,
  color = "#5B3DF5",
  size = "md",
  showValue = true,
  className,
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const heightStyles = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-3.5",
  }[size];

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-medium text-[#1A1535] dark:text-[#F6F4FF]">
          <div className="flex items-center gap-1.5">
            {label && <span>{label}</span>}
            {sublabel && <span className="text-[#625D7E] text-[11px]">({sublabel})</span>}
          </div>
          {showValue && (
            <span className="tabular-nums font-semibold text-[#625D7E] dark:text-[#9E98C2]">
              {percentage}%
            </span>
          )}
        </div>
      )}

      <div
        className={cn(
          "w-full rounded-full bg-[#E6E1F6] dark:bg-[#2A2254] overflow-hidden p-0.5",
          heightStyles
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default ProgressBar;

