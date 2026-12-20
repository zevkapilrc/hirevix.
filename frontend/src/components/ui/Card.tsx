"use client";

import React, { forwardRef } from "react";
import { cn } from "@/src/lib/utils";

export type CardAreaTint = "lavender" | "mint" | "amber" | "peach" | "sky" | "rose" | "none";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "flat" | "default" | "elevated" | "tinted" | "interactive";
  area?: CardAreaTint;
  radius?: "8" | "10" | "12" | "14" | "16" | "20" | "24" | "28";
  padding?: "none" | "sm" | "md" | "lg";
  hoverLift?: boolean;
  hoverEffect?: boolean;
}

export function IconChip({ icon: Icon, className = "" }: { icon: any; className?: string }) {
  return (
    <div
      className={cn(
        "w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 transition-colors duration-200",
        "bg-primary-100 border border-primary-200 text-primary-600",
        className
      )}
    >
      {Icon ? <Icon className="w-5 h-5" strokeWidth={1.5} /> : null}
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
      "8":  "rounded-[8px]",
      "10": "rounded-[8px]",
      "12": "rounded-[12px]",
      "14": "rounded-[12px]",
      "16": "rounded-[16px]",
      "20": "rounded-[16px]",
      "24": "rounded-[24px]",
      "28": "rounded-[24px]",
    }[radius];

    const paddingStyles = {
      none: "p-0",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    }[padding];

    const areaStyles = {
      none: "bg-[#FFFFFF]",
      lavender: "bg-[#E8DFF0]/65 border-[#D9CEE6]",
      mint: "bg-[#F3EEF8] border-[#E6E1EC]",
      amber: "bg-[#FEF8D4]/75 border-[#EDE3AE]",
      peach: "bg-[#FEF8D4]/65 border-[#EDE3AE]",
      sky: "bg-[#EDF1FA] border-[#D8E1F0]",
      rose: "bg-[#FCEEEE] border-[#F0D0D0]",
    }[area];

    const variantStyles = {
      flat: "border border-line shadow-none",
      default: "border border-line shadow-level-1",
      elevated: "border border-line shadow-level-2",
      tinted: "border shadow-none",
      interactive:
        "border border-line hover:border-primary-300 shadow-level-1 hover:shadow-level-2 cursor-pointer transition-all duration-200 ease-out",
    }[variant];

    const liftStyles = hoverLift || hoverEffect ? "hover:-translate-y-0.5 transition-transform duration-200 ease-out" : "";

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
