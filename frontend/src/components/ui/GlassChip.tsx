"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GlassChipProps {
  icon: React.ReactNode;
  label: string;
  className?: string;
  floatDelayIndex?: 1 | 2 | 3;
}

export function GlassChip({
  icon,
  label,
  className,
  floatDelayIndex = 1,
}: GlassChipProps) {
  const floatClass =
    floatDelayIndex === 1
      ? "animate-chip-float-1"
      : floatDelayIndex === 2
      ? "animate-chip-float-2"
      : "animate-chip-float-3";

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[14px]",
        "bg-[#FFFFFF] border border-[#E6E1EC] backdrop-blur-[12px]",
        "shadow-[0_4px_16px_rgba(48, 37, 42,0.06)] select-none transition-transform hover:scale-105",
        floatClass,
        className
      )}
    >
      {/* Icon Tile: Soft Plum Tint Surface */}
      <div className="w-7 h-7 rounded-[9px] bg-navy-50 text-[#28252D] border border-[#E6E1EC] flex items-center justify-center shrink-0 shadow-xs">
        {icon}
      </div>

      {/* Label: Main Content Ink #000000 */}
      <span className="font-ui text-sm font-semibold text-navy-900 tracking-tight whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export default GlassChip;
