"use client";

import React, { forwardRef } from "react";
import { cn } from "@/src/lib/utils";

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
        "w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 transition-colors duration-200",
        "bg-[#F4F1FC] dark:bg-[#251F47] border border-[#DDD5F7] dark:border-white/10 text-[#6C4EC7] dark:text-[#A78BFA]",
        className
      )}
    >
      {Icon ? <Icon className="w-5 h-5" strokeWidth={1.9} /> : null}
    </div>
  );
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      area = "none",
      radius = "16",
      padding = "md",
      hoverLift = false,
      hoverEffect = false,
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
      none: "bg-white dark:bg-[#19152E]",
      lavender: "bg-[#F4F1FC] dark:bg-[#251F47] border-[#D4CCF0] dark:border-white/10",
      mint: "bg-[#ECFDF5] dark:bg-[#0D2920] border-[#BDF0DC] dark:border-emerald-900/40",
      peach: "bg-[#FFF8F1] dark:bg-[#221D1A] border-[#FDE2C8] dark:border-white/10",
      sky: "bg-[#EFF6FF] dark:bg-[#172038] border-[#CFE2FF] dark:border-white/10",
    }[area];

    const variantStyles = {
      default:
        "border border-[#E6E1F5] dark:border-white/10 shadow-[0_2px_6px_rgba(23,19,43,0.03),0_10px_28px_-12px_rgba(128,100,216,0.08)]",
      elevated:
        "border border-[#E6E1F5] dark:border-white/10 shadow-[0_14px_38px_-12px_rgba(23,19,43,0.12)]",
      tinted: "border",
      interactive:
        "border border-[#E6E1F5] dark:border-white/10 hover:border-[#8064D8]/50 shadow-[0_2px_6px_rgba(23,19,43,0.03)] hover:shadow-[0_14px_36px_-10px_rgba(128,100,216,0.16)] cursor-pointer transition-all duration-200",
    }[variant];

    const liftStyles = hoverLift || hoverEffect ? "hover:-translate-y-0.5 transition-transform duration-200" : "";

    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden transition-colors",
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
