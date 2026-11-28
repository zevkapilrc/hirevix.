"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export type CardAreaTint = "lavender" | "mint" | "peach" | "sky" | "none";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "tinted" | "interactive";
  area?: CardAreaTint;
  radius?: "10" | "14" | "16" | "20" | "28";
  padding?: "none" | "sm" | "md" | "lg";
  hoverLift?: boolean;
  hoverEffect?: boolean;
}

export function IconChip({ icon: Icon, className = "" }: { icon: any; className?: string }) {
  return (
    <div
      className={cn(
        "w-8 h-8 rounded-[9px] bg-[#F4F4F7] dark:bg-white/10 text-[#09090B] dark:text-white border border-[#E4E4EA] dark:border-white/10 flex items-center justify-center shrink-0",
        className
      )}
    >
      <Icon className="w-4 h-4" />
    </div>
  );
}

/**
 * Hirevix Atelier Card Primitive
 * Neutral porcelain surface, 1px hairline border (#E4E4EA), crisp elevation
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      area = "none",
      radius = "16",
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
      "16": "rounded-[16px]",
      "20": "rounded-[20px]",
      "28": "rounded-[24px]",
    }[radius];

    const paddingStyles = {
      none: "p-0",
      sm: "p-3 sm:p-4",
      md: "p-5 sm:p-6",
      lg: "p-6 sm:p-8",
    }[padding];

    const areaStyles = {
      none: "bg-white dark:bg-[#111115]",
      lavender: "bg-[#F4F3FF] dark:bg-[#19172E] border-[#E4E0F8] dark:border-white/10",
      mint: "bg-[#ECFDF5] dark:bg-[#0B251C] border-[#C3EEDD] dark:border-emerald-900/40",
      peach: "bg-[#FAFAFB] dark:bg-[#18181D] border-[#E4E4EA] dark:border-white/10",
      sky: "bg-[#F4F4F7] dark:bg-[#14161F] border-[#E4E4EA] dark:border-white/10",
    }[area];

    const variantStyles = {
      default:
        "border border-[#E4E4EA] dark:border-white/10 shadow-[0_1px_2px_rgba(9,9,11,0.04)]",
      elevated:
        "border border-[#E4E4EA] dark:border-white/10 shadow-[0_10px_28px_-8px_rgba(9,9,11,0.09)]",
      tinted: "border",
      interactive:
        "border border-[#E4E4EA] dark:border-white/10 shadow-[0_1px_2px_rgba(9,9,11,0.04)] hover:border-[#09090B]/25 hover:shadow-[0_12px_28px_-8px_rgba(9,9,11,0.08)] cursor-pointer transition-all duration-200",
    }[variant];

    const liftStyles = hoverLift ? "hover:-translate-y-0.5 transition-transform duration-200" : "";

    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden text-[#09090B] dark:text-[#FAFAFA]",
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
