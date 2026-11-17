"use client";

import React from "react";
import { Star, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { RATING_SUMMARY } from "@/src/data/reviews";

export interface RatingSummaryCardProps {
  className?: string;
}

export function RatingSummaryCard({ className }: RatingSummaryCardProps) {
  const { averageRating, totalReviews, studentsPlacedCount } = RATING_SUMMARY;

  return (
    <div
      className={cn(
        "rounded-[14px] bg-[#FFFCF7] border border-[#E7E3F5] p-6",
        "shadow-[0_2px_12px_rgba(37,35,38,0.04)]",
        "flex flex-col items-center text-center justify-center select-none",
        className
      )}
    >
      <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#17143F] mb-2 bg-[#EEE9E0] px-2.5 py-1 rounded-full border border-[#E7E3F5]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#6B6585]" />
        <span>Verified Candidates</span>
      </div>

      {/* Big Rating Number */}
      <div className="font-display text-4xl sm:text-[40px] font-semibold text-[#1B1535] leading-none mb-2">
        {averageRating.toFixed(1)}
        <span className="text-xl font-normal text-[#6B6585]">/5</span>
      </div>

      {/* Star Row in Brass Accent */}
      <div className="flex items-center gap-1 text-[#B39A72] mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-[#B39A72]" />
        ))}
      </div>

      <p className="font-ui text-xs text-[#6B6585] max-w-[200px] leading-relaxed">
        Based on {totalReviews}+ early cohort audits across tier-1 colleges.
      </p>

      <div className="mt-4 pt-3.5 border-t border-[#E3DCD1] w-full flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#6B6585] animate-pulse" />
        <span className="font-mono text-xs font-semibold text-[#1B1535]">
          {studentsPlacedCount}+ interview conversions
        </span>
      </div>
    </div>
  );
}
