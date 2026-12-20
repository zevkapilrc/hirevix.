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
  const base = "inline-flex items-center justify-center rounded-full select-none border transition-colors";

  const variantMap: Record<BadgeVariant, { bg: string; dot: string }> = {
    // Domain Accents (Curated Jewel Pigments on Ivory/White × Black × Burgundy)
    resume:    { bg: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]", dot: "bg-[#5F4A8B]" },
    career:    { bg: "bg-[#E8DFF0] text-[#3730A3] border-[#E6E1EC]", dot: "bg-[#4338CA]" },
    interview: { bg: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]/35", dot: "bg-[#D97706]" },
    jobs:      { bg: "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]", dot: "bg-[#059669]" },
    learning:  { bg: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]", dot: "bg-[#2563EB]" },
    tools:     { bg: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]", dot: "bg-[#6D28D9]" },
    radar:     { bg: "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/60", dot: "bg-[#E11D48]" },
    skills:    { bg: "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]", dot: "bg-[#0D9488]" },

    // Status / Semantics
    success:   { bg: "bg-[#EDF5F0] text-[#1F6E4A] border-[#C9E2D4]", dot: "bg-[#1F6E4A]" },
    warning:   { bg: "bg-[#FEF8D4] text-[#A15C07] border-[#F4DFBA]", dot: "bg-[#A15C07]" },
    danger:    { bg: "bg-[#FEF3F2] text-[#B42318] border-[#FECACA]", dot: "bg-[#B42318]" },
    info:      { bg: "bg-[#E8DFF0] text-[#5F4A8B] border-[#E6E1EC]", dot: "bg-[#5F4A8B]" },

    // Neutrals
    neutral:   { bg: "bg-subtle text-ink-950 border-line", dot: "bg-ink-500" },
    default:   { bg: "bg-subtle text-ink-950 border-line", dot: "bg-ink-500" },
    outline:   { bg: "bg-transparent text-ink-950 border-line", dot: "bg-ink-500" },
    primary:   { bg: "bg-primary-600 text-white border-transparent", dot: "bg-[#FFFFFF]" },
    wine:      { bg: "bg-primary-100 text-primary-700 border-primary-200", dot: "bg-primary-600" },
    burgundy:  { bg: "bg-primary-100 text-primary-700 border-primary-200", dot: "bg-primary-600" },
    navy:      { bg: "bg-subtle text-ink-950 border-line", dot: "bg-ink-950" },
    secondary: { bg: "bg-subtle text-ink-950 border-line", dot: "bg-ink-500" },
    error:     { bg: "bg-tint-rose text-[#B74747] border-[#F2D2D2]/50", dot: "bg-rose-600" },
    ai:        { bg: "bg-primary-100 text-primary-700 border-primary-200", dot: "bg-primary-600" },
    skillgap:  { bg: "bg-tint-rose text-[#B74747] border-[#F2D2D2]/50", dot: "bg-rose-600" },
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
        mono ? "type-tech-label font-mono font-normal" : "font-sans font-medium",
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
