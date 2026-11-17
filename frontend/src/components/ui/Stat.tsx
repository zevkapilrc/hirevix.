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
 * Hirevix Stat Component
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
    <div className={`p-5 rounded-2xl bg-white border border-[#E5EAF1] shadow-xs ${className}`}>
      <span className="font-sans text-xs font-semibold text-[#536174] uppercase tracking-wider block">
        {label}
      </span>

      <div className="flex items-baseline gap-2.5 mt-2">
        <span
          className="font-mono text-3xl font-extrabold text-[#172B45] tabular-nums tracking-tight"
          style={{ fontWeight: 800, fontFamily: 'var(--font-numbers), var(--font-mono), "Space Grotesk", monospace' }}
        >
          {value}
        </span>

        {delta && (
          <span
            className={`inline-flex items-center text-xs font-mono font-medium px-2 py-0.5 rounded-full tabular-nums ${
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
        <span className="font-sans text-xs text-[#536174] mt-1 block">
          {caption}
        </span>
      )}
    </div>
  );
}

export default Stat;
