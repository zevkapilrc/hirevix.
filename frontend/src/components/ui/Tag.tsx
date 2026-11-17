"use client";

import React from "react";

export type ModuleColor = "resume" | "career" | "jobs" | "interview" | "learning" | "skillgap" | "default";

export interface TagProps {
  children: React.ReactNode;
  module?: ModuleColor;
  variant?: string | ModuleColor;
  size?: "sm" | "md";
  className?: string;
  icon?: React.ReactNode;
}

const MODULE_TAG_STYLES: Record<string, string> = {
  default: "bg-[#FAF8FF] text-[#17143F] border-[#CFD7E2]",
  resume: "bg-[#FDF4F6] text-[#3D66A8] border-[#CFD7E2]",
  career: "bg-[#F2F4FD] text-[#6941F5] border-[#D1D8F8]",
  jobs: "bg-[#EFF8F7] text-[#10B981] border-[#BDE3DE]",
  interview: "bg-[#FDF9F0] text-[#C98A1B] border-[#F7E5C3]",
  learning: "bg-[#F7F4FD] text-[#7A4FC2] border-[#DFD3F7]",
  skillgap: "bg-[#FDF5F2] text-[#E0603F] border-[#F8D2C6]",
  outline: "bg-transparent text-[#6B6585] border-[#E5EAF1]",
};

/**
 * Hirevix Module Tag
 * Micro-dosed module-colored chip for metadata, tags, and category pills.
 */
export function Tag({
  children,
  module,
  variant,
  size = "md",
  className = "",
  icon,
}: TagProps) {
  const effectiveModule = (variant || module || "default") as string;
  const sizeClass = size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs";
  const colorClass = MODULE_TAG_STYLES[effectiveModule] || MODULE_TAG_STYLES.default;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-sans font-semibold tracking-wide transition-colors ${sizeClass} ${colorClass} ${className}`}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}

export default Tag;
