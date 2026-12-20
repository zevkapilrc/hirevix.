"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export interface StatProps {
  label: string;
  value: string | number;
  delta?: string | number;
  deltaType?: "increase" | "decrease" | "neutral";
  caption?: string;
  className?: string;
}

/**
 * Hirevix. Stat Component
 * Tabular numerals with serif or clean display figures and muted captions.
 */
export function Stat({
  label,
  value,
  delta,
  deltaType = "increase",
  caption,
  className = "",
}: StatProps) {
  const isPositive = deltaType === "increase";

  return (
    <div className={`p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs ${className}`}>
      <span className="type-tech-label font-mono text-xs font-normal text-[#575163] uppercase tracking-wider block">
        {label}
      </span>

      <div className="flex items-baseline gap-2.5 mt-2">
        <span
          data-numeric="true"
          data-typography-role="dashboard-number"
          className="type-dashboard-number font-sans text-3xl font-semibold text-[#28252D] tabular-nums tracking-tight"
        >
          {value}
        </span>

        {delta && (
          <span
            className={`type-tech-label inline-flex items-center text-xs font-mono font-normal px-2 py-0.5 rounded-full tabular-nums ${
              isPositive
                ? "bg-[#E8F6EF] text-[#1F8A5B]"
                : "bg-[#FCEAEB] text-[#C2272D]"
            }`}
          >
            {isPositive ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
            {delta}
          </span>
        )}
      </div>

      {caption && (
        <span className="type-body font-sans text-xs font-normal text-[#575163] mt-1 block">
          {caption}
        </span>
      )}
    </div>
  );
}

export default Stat;
