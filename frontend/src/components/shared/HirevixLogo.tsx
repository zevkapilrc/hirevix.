"use client";

import React from "react";
import {
  HirevixLogo,
  HirevixMark,
  type HirevixLogoProps,
} from "@/src/components/ui/HirevixLogo";
import { cn } from "@/src/lib/utils";

export const HIREVIX_LOGO_PATH =
  "M 18 12 C 12 12 10 18 16 24 C 22 30 30 22 24 14";

export function ExecutiveCartTieLogo({
  className = "w-8 h-8",
  color,
  isDark = false,
}: {
  className?: string;
  color?: string;
  faceted?: boolean;
  isDark?: boolean;
}) {
  const useLight =
    isDark ||
    color === "#FFFFFF" ||
    color === "#ffffff" ||
    color?.toLowerCase() === "white";

  return (
    <img
      src={useLight ? "/images/brand/hirevix-mark-light.png" : "/images/brand/hirevix-mark-dark.png"}
      alt="hirevix. mark"
      className={cn("object-contain shrink-0 select-none block", className)}
    />
  );
}

export function HirevixWordmark({
  className = "",
  isDark = false,
}: {
  className?: string;
  isDark?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-bold tracking-[-0.035em] leading-none select-none",
        isDark ? "text-white" : "text-[#28252D]",
        className
      )}
      style={{ fontFamily: 'var(--font-sora), "Sora", sans-serif' }}
    >
      hirevix<span className={isDark ? "text-[#34D399]" : "text-[#5F4A8B]"}>.</span>
    </span>
  );
}

export { HirevixLogo, HirevixMark, type HirevixLogoProps };
export default HirevixLogo;
