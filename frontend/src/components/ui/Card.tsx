"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type CardAreaTint = "lavender" | "mint" | "peach" | "sky" | "none";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "tinted" | "interactive";
  area?: CardAreaTint;
  radius?: "10" | "14" | "20" | "28";
  padding?: "none" | "sm" | "md" | "lg";
  hoverLift?: boolean;
  hoverEffect?: boolean;
}

export function IconChip({ icon: Icon, className = "" }: { icon: any; className?: string }) {
  return (
    <div className={cn("w-8 h-8 rounded-lg bg-[#EFEAFF] dark:bg-[#211B44] text-[#5B3DF5] dark:text-[#A78BFA] flex items-center justify-center shrink-0", className)}>
      <Icon className="w-4 h-4" />
    </div>
  );
}

/**
 * Hyrevix Canonical Card Primitive
 * Clean white surface, 1px line border, single soft purple shadow
 * Area tints strictly for product pillar coding (lavender, mint, peach, sky)
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      area = "none",
      radius = "20",
      padding = "md",
      hoverLift = false,
      children,
      ...props
    },
    ref
  ) => {
    const radiusStyles = {
      "10": "rounded-[10px]",
      "14": "rounded-[14px]",
      "20": "rounded-[20px]",
      "28": "rounded-[28px]",
    }[radius];

    const paddingStyles = {
      none: "p-0",
      sm: "p-3 sm:p-4",
      md: "p-5 sm:p-6",
      lg: "p-6 sm:p-8",
    }[padding];

    const areaStyles = {
      none: "bg-white dark:bg-[#15112B]",
      lavender: "bg-[#F1ECFF] dark:bg-[#241C4A] border-[#E6E1F6] dark:border-[#2A2254]",
      mint: "bg-[#E6F7F0] dark:bg-[#0E2E23] border-[#C3EEDD] dark:border-[#1A4B3A]",
      peach: "bg-[#FFF0E8] dark:bg-[#381F17] border-[#FFE0D0] dark:border-[#522D22]",
      sky: "bg-[#E8F1FF] dark:bg-[#132442] border-[#D1E3FF] dark:border-[#1E3660]",
    }[area];

    const variantStyles = {
      default: "border border-[#E6E1F6] dark:border-[#2A2254] shadow-[0_4px_20px_-2px_rgba(91,61,245,0.06)]",
      elevated: "border border-[#E6E1F6] dark:border-[#2A2254] shadow-[0_12px_30px_-4px_rgba(91,61,245,0.12)]",
      tinted: "border",
      interactive:
        "border border-[#E6E1F6] dark:border-[#2A2254] shadow-[0_4px_20px_-2px_rgba(91,61,245,0.06)] hover:border-[#5B3DF5]/40 hover:shadow-[0_12px_30px_-4px_rgba(91,61,245,0.12)] cursor-pointer transition-all duration-200",
    }[variant];

    const liftStyles = hoverLift ? "hover:-translate-y-0.5 transition-transform duration-200" : "";

    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden text-[#1A1535] dark:text-[#F6F4FF]",
          radiusStyles,
          paddingStyles,
          areaStyles,
          variantStyles,
          liftStyles,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
export default Card;
