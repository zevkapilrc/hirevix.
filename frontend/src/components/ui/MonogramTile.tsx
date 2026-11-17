"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface MonogramTileProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: "sm" | "md" | "lg";
  variant?: "violet" | "indigo" | "rose" | "teal" | "amber" | "sky" | "neutral";
  className?: string;
}

const TINT_MAP = {
  violet:  "bg-[#F3EFFF] text-[#5B3FD9] border-[#E9E2FF]",
  indigo:  "bg-[#EEF2FF] text-[#4F46E5] border-[#E0E7FF]",
  rose:    "bg-[#FFF1F2] text-[#E5457B] border-[#FFE4E6]",
  teal:    "bg-[#F0FDFA] text-[#0D9488] border-[#CCFBF1]",
  amber:   "bg-[#FAF8FF] text-[#F59E0B] border-[#FEF3C7]",
  sky:     "bg-[#F0F9FF] text-[#0EA5E9] border-[#E0F2FE]",
  neutral: "bg-[#FAF8FF] text-[#1B1535] border-[#E7E3F5]",
};

const SIZE_MAP = {
  sm: "w-8 h-8 rounded-lg text-xs font-bold",
  md: "w-10 h-10 rounded-xl text-sm font-extrabold",
  lg: "w-12 h-12 rounded-2xl text-base font-extrabold",
};

/**
 * ═══════════════════════════════════════════════════════════════
 * MONOGRAM TILE — Section 3 No-Image Mode
 * First letter on tinted tile for companies/colleges without fake logos.
 * ═══════════════════════════════════════════════════════════════
 */
export function MonogramTile({
  name,
  size = "md",
  variant = "violet",
  className,
  ...props
}: MonogramTileProps) {
  const monogram = (name.trim().charAt(0) || "H").toUpperCase();

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center border font-mono select-none shrink-0 shadow-2xs",
        SIZE_MAP[size],
        TINT_MAP[variant],
        className
      )}
      title={name}
      {...props}
    >
      <span>{monogram}</span>
    </div>
  );
}

export default MonogramTile;

