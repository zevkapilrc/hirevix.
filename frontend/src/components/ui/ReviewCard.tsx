"use client";

import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { ReviewItem, OutcomeAccent } from "@/src/data/reviews";

const ACCENT_STYLES: Record<
  OutcomeAccent,
  {
    topBorder: string;
    chipBg: string;
    chipText: string;
    chipBorder: string;
  }
> = {
  resume: {
    topBorder: "hover:border-t-[#5F4A8B]",
    chipBg: "bg-[#FFFFFF]",
    chipText: "text-[#5F4A8B]",
    chipBorder: "border-[#5F4A8B]/30",
  },
  radar: {
    topBorder: "hover:border-t-[#0D9488]",
    chipBg: "bg-[#FFFFFF]",
    chipText: "text-[#0D9488]",
    chipBorder: "border-[#0D9488]/30",
  },
  interview: {
    topBorder: "hover:border-t-[#F59E0B]",
    chipBg: "bg-[#FFFFFF]",
    chipText: "text-[#5F4A8B]",
    chipBorder: "border-[#F59E0B]/30",
  },
  jobs: {
    topBorder: "hover:border-t-[#10B981]",
    chipBg: "bg-[#FFFFFF]",
    chipText: "text-[#16A34A]",
    chipBorder: "border-[#10B981]/30",
  },
  skills: {
    topBorder: "hover:border-t-[#5F4A8B]",
    chipBg: "bg-[#E8DFF0]",
    chipText: "text-[#5F4A8B]",
    chipBorder: "border-[#5F4A8B]/30",
  },
};

export type UserReview = ReviewItem;

export interface ReviewCardProps {
  review: ReviewItem;
  className?: string;
}

export function ReviewCard({ review, className }: ReviewCardProps) {
  const accent = review.outcome?.accent || "resume";
  const styles = ACCENT_STYLES[accent];

  // Derive initials
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div
      className={cn(
        "rounded-[14px] bg-[#FFFFFF] border border-[#E6E1EC] p-5",
        "shadow-[0_2px_12px_rgba(37,35,38,0.04)]",
        "transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#E6E1EC]",
        "border-t-2 border-t-transparent hover:border-t-[#000000]",
        "flex flex-col justify-between text-left",
        className
      )}
    >
      <div>
        {/* Top Header: Star Rating + Relative Time */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1 text-[#B39A72]" aria-label={`${review.rating} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-3.5 h-3.5",
                  i < review.rating ? "fill-[#B39A72] text-[#B39A72]" : "text-[#E6E1EC]"
                )}
              />
            ))}
          </div>
          <span className="font-ui text-xs text-[#7E778B]">{review.date}</span>
        </div>

        {/* Outcome Chip (Geist Mono with feature accent color) */}
        {review.outcome && (
          <div className="mb-3.5">
            <span
              className={cn(
                "type-tech-label inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-normal border",
                styles.chipBg,
                styles.chipText,
                styles.chipBorder
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-80" />
              {review.outcome.metric}
            </span>
          </div>
        )}

        {/* Quote */}
        <p className="type-body font-sans font-normal text-[15px] leading-[1.6] text-[#28252D] mb-5">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      {/* Author Strip */}
      <div className="pt-3.5 border-t border-[#E3DCD1] flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-[#F7F5F2] text-[#28252D] font-ui font-semibold text-xs flex items-center justify-center shrink-0 border border-[#E6E1EC]">
          {initials}
        </div>
        <div className="min-w-0">
          <h4 className="font-ui text-sm font-bold text-[#28252D] leading-tight truncate">
            {review.name}
          </h4>
          <p className="font-ui text-xs text-[#7E778B] leading-tight truncate mt-0.5">
            {review.role} · {review.college}
          </p>
        </div>
      </div>
    </div>
  );
}
