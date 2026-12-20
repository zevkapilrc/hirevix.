"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  dotColor?: string;
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * EYEBROW LABEL PRIMITIVE — Section 5 Typography
 * 12px uppercase, tracking .12em, violet-600, with a 6px dot before it.
 * ═══════════════════════════════════════════════════════════════
 */
export function Eyebrow({
  children,
  dotColor = "bg-[#5F4A8B]",
  className,
  ...props
}: EyebrowProps) {
  return (
    <div
      data-typography-role="technical-label"
      className={cn(
        "type-tech-label inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[12px] font-mono font-normal tracking-[0.12em] text-[#5F4A8B] uppercase",
        className
      )}
      {...props}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColor)} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

export default Eyebrow;

