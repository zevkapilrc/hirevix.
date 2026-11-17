"use client";

import React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "resume"
  | "career"
  | "interview"
  | "jobs"
  | "learning"
  | "tools"
  | "radar"
  | "skills"
  | "neutral"
  | "outline"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "default"
  | "primary"
  | "wine"
  | "burgundy"
  | "navy"
  | "secondary"
  | "error"
  | "ai"
  | "skillgap";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: "sm" | "md" | "lg";
  dot?: boolean;
  mono?: boolean;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * BADGE & CHIP PRIMITIVE — Section 4 & 9
 * Tiny feature accents (Resume violet, Career indigo, Interview rose,
 * Jobs teal, Learning amber, Tools sky) with WCAG AA compliance.
 * ═══════════════════════════════════════════════════════════════
 */
export const Badge: React.FC<BadgeProps> = ({
  className = "",
  variant = "neutral",
  size = "md",
  dot = false,
  mono = false,
  children,
  ...props
}) => {
  const base = "inline-flex items-center justify-center font-bold rounded-full select-none border transition-colors";

  const variantMap: Record<BadgeVariant, { bg: string; dot: string }> = {
    // Feature Accents (Section 4)
    resume:    { bg: "bg-[#F3EFFF] text-[#5B3FD9] border-[#E9E2FF]", dot: "bg-[#5B3FD9]" },
    career:    { bg: "bg-[#EEF2FF] text-[#4F46E5] border-[#E0E7FF]", dot: "bg-[#4F46E5]" },
    interview: { bg: "bg-[#FFF1F2] text-[#E5457B] border-[#FFE4E6]", dot: "bg-[#E5457B]" },
    jobs:      { bg: "bg-[#F0FDFA] text-[#0D9488] border-[#CCFBF1]", dot: "bg-[#0D9488]" },
    learning:  { bg: "bg-[#FAF8FF] text-[#F59E0B] border-[#FEF3C7]", dot: "bg-[#F59E0B]" },
    tools:     { bg: "bg-[#F0F9FF] text-[#0EA5E9] border-[#E0F2FE]", dot: "bg-[#0EA5E9]" },
    radar:     { bg: "bg-[#EEF2FF] text-[#4F46E5] border-[#E0E7FF]", dot: "bg-[#4F46E5]" },
    skills:    { bg: "bg-[#F0FDFA] text-[#0D9488] border-[#CCFBF1]", dot: "bg-[#0D9488]" },

    // Status / Semantics
    success:   { bg: "bg-[#F0FDF4] text-[#16A34A] border-[#DCFCE7]", dot: "bg-[#16A34A]" },
    warning:   { bg: "bg-[#FAF8FF] text-[#F59E0B] border-[#FEF3C7]", dot: "bg-[#F59E0B]" },
    danger:    { bg: "bg-[#FEF2F2] text-[#DC2626] border-[#FEE2E2]", dot: "bg-[#DC2626]" },
    info:      { bg: "bg-[#EFF6FF] text-[#2563EB] border-[#DBEAFE]", dot: "bg-[#2563EB]" },

    // Neutrals
    neutral:   { bg: "bg-[#FAF8FF] text-[#1B1535] border-[#E7E3F5]", dot: "bg-[#6B6585]" },
    default:   { bg: "bg-[#FAF8FF] text-[#1B1535] border-[#E7E3F5]", dot: "bg-[#6B6585]" },
    outline:   { bg: "bg-transparent text-[#1B1535] border-[#E7E3F5]", dot: "bg-[#6B6585]" },
    primary:   { bg: "bg-[#5B3FD9] text-white border-transparent", dot: "bg-white" },
    wine:      { bg: "bg-[#F3EFFF] text-[#5B3FD9] border-[#E9E2FF]", dot: "bg-[#5B3FD9]" },
    burgundy:  { bg: "bg-[#F3EFFF] text-[#5B3FD9] border-[#E9E2FF]", dot: "bg-[#5B3FD9]" },
    navy:      { bg: "bg-[#FAF8FF] text-[#1B1535] border-[#E7E3F5]", dot: "bg-[#1B1535]" },
    secondary: { bg: "bg-[#FAF8FF] text-[#1B1535] border-[#E7E3F5]", dot: "bg-[#6B6585]" },
    error:     { bg: "bg-[#FEF2F2] text-[#DC2626] border-[#FEE2E2]", dot: "bg-[#DC2626]" },
    ai:        { bg: "bg-[#F3EFFF] text-[#5B3FD9] border-[#E9E2FF]", dot: "bg-[#5B3FD9]" },
    skillgap:  { bg: "bg-[#FFF1F2] text-[#E5457B] border-[#FFE4E6]", dot: "bg-[#E5457B]" },
  };

  const current = variantMap[variant] || variantMap.neutral;

  const sizeMap = {
    sm: "text-[10px] px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-1 gap-1.5",
    lg: "text-xs sm:text-sm px-3.5 py-1.5 gap-2",
  }[size];

  return (
    <span
      className={cn(
        base,
        current.bg,
        sizeMap,
        mono ? "font-mono" : "font-sans",
        className
      )}
      {...props}
    >
      {dot && <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", current.dot)} aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
};

export default Badge;
