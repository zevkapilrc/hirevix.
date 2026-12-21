"use client";

import React from "react";
import { HirevixMark } from "@/src/components/ui/HirevixLogo";

interface HirevixStudioWatermarkWordmarkProps {
  /** Compact size for A4 resume footer; default "footer" */
  size?: "footer" | "preview";
  className?: string;
}

/**
 * Renders the official Hirevix Studio navbar brand mark + split-box wordmark
 * at 50% opacity for resume footers and Design panel previews.
 */
export function HirevixStudioWatermarkWordmark({
  size = "footer",
  className = "",
}: HirevixStudioWatermarkWordmarkProps) {
  const isPreview = size === "preview";

  return (
    <span
      data-testid="resume-watermark-text"
      aria-label="Hirevix Studio"
      className={`inline-flex items-center gap-1.5 opacity-50 select-none ${className}`}
    >
      <HirevixMark
        size="sm"
        className={isPreview ? "w-3.5 h-3.5 shrink-0" : "w-3.5 h-3.5 shrink-0"}
      />
      <span className="inline-flex items-stretch leading-none select-none">
        <span
          className={`bg-[#0A0A0A] text-white font-bold uppercase tracking-[0.14em] flex items-center ${
            isPreview ? "px-1.5 py-[2px] text-[7.5px]" : "px-1.5 py-[2px] text-[7.5px]"
          }`}
        >
          HIREVIX
        </span>
        <span
          className={`bg-white text-[#0A0A0A] border-y border-r border-[#0A0A0A] font-bold uppercase tracking-[0.14em] flex items-center ${
            isPreview ? "px-1.5 py-[2px] text-[7.5px]" : "px-1.5 py-[2px] text-[7.5px]"
          }`}
        >
          STUDIO
        </span>
      </span>
    </span>
  );
}
