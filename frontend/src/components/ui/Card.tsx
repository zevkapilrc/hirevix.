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
        "bg-[#ECFDF7] dark:bg-[#0D2920] border border-[#C6F0DF] dark:border-emerald-900/50 text-[#0D855C] dark:text-[#34D399]",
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
      none: "bg-white dark:bg-[#191E22]",
      lavender: "bg-[#F4F2FF] dark:bg-[#1E1B3A] border-[#DDD6FE] dark:border-white/10",
      mint: "bg-[#ECFDF7] dark:bg-[#0D2920] border-[#BDF0DC] dark:border-emerald-900/40",
      peach: "bg-[#FFF8F1] dark:bg-[#221D1A] border-[#FDE2C8] dark:border-white/10",
      sky: "bg-[#F0F9FF] dark:bg-[#14202C] border-[#CCE8FA] dark:border-white/10",
    }[area];

    const variantStyles = {
      default:
        "border border-[#E2E8F0] dark:border-white/10 shadow-[0_2px_6px_rgba(22,27,29,0.03),0_10px_28px_-12px_rgba(22,27,29,0.08)]",
      elevated:
        "border border-[#E2E8F0] dark:border-white/10 shadow-[0_14px_38px_-12px_rgba(22,27,29,0.12)]",
      tinted: "border",
      interactive:
        "border border-[#E2E8F0] dark:border-white/10 hover:border-[#0D855C]/45 shadow-[0_2px_6px_rgba(22,27,29,0.03)] hover:shadow-[0_14px_36px_-10px_rgba(13,133,92,0.14)] cursor-pointer transition-all duration-200",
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
