"use client";

import React from "react";
import { AvatarTile } from "./AvatarTile";
import { MonogramTile } from "./MonogramTile";
import { cn } from "@/lib/utils";

export interface TestimonialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  role: string;
  institutionOrCompany: string;
  quote: string;
  verifiedResult?: string;
  className?: string;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * TESTIMONIAL CARD — Section 9 & 10.1
 * Human-written candidate feedback with real student initials avatar
 * and verified outcome chip. Zero fake stock photography.
 * ═══════════════════════════════════════════════════════════════
 */
export function TestimonialCard({
  name,
  role,
  institutionOrCompany,
  quote,
  verifiedResult,
  className,
  ...props
}: TestimonialCardProps) {
  return (
    <div
      className={cn(
        "card-crafted p-6 sm:p-7 flex flex-col justify-between text-left select-none relative group",
        "hover:shadow-[0_4px_16px_-2px_rgba(18,13,43,0.06),0_18px_44px_-12px_rgba(91,63,217,0.22)]",
        className
      )}
      {...props}
    >
      <div>
        {/* Verified Result Badge */}
        {verifiedResult && (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F0FDF4] border border-[#DCFCE7] text-[#16A34A] text-[10px] font-mono font-bold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
            <span>{verifiedResult}</span>
          </div>
        )}

        {/* Quote */}
        <p className="text-xs sm:text-sm text-[#3B3558] leading-relaxed italic mb-6">
          &ldquo;{quote}&rdquo;
        </p>
      </div>

      {/* Author Footer */}
      <div className="flex items-center gap-3 pt-4 border-t border-[#E6E1EC]">
        <AvatarTile name={name} size="md" />
        <div className="min-w-0">
          <h4 className="font-display font-bold text-xs sm:text-sm text-[#28252D] truncate leading-tight">
            {name}
          </h4>
          <p className="text-[11px] text-[#7E778B] truncate font-medium mt-0.5">
            {role} · {institutionOrCompany}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;

