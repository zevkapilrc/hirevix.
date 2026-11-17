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
  dotColor = "bg-[#5B3FD9]",
  className,
  ...props
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EFFF] border border-[#E9E2FF] text-[12px] font-mono font-bold tracking-[0.12em] text-[#5B3FD9] uppercase",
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

