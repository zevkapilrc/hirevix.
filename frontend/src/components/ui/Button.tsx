"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/src/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline" | "icon" | "tint";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Button — Hirevix Royal Lavender (#8064D8) Design System
 * Primary: Royal Lavender (#8064D8, hover #6C4EC7) with crisp white ink
 * Secondary: Pure white with Deep Royal Charcoal (#17132B) hairline
 * Tint: Soft Lavender (#F4F1FC) with high-contrast #583DB2 ink
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const isActuallyLoading = loading || isLoading;
    const isDisabled = disabled || isActuallyLoading;

    const baseStyles =
      "relative overflow-hidden inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8064D8]/40 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none whitespace-nowrap shrink-0 rounded-[10px]";

    const sizeStyles = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5 min-h-[34px] h-[34px]",
      md: "text-xs sm:text-sm px-5 py-2.5 gap-2 min-h-[42px] h-[42px]",
      lg: "text-sm sm:text-[15px] px-6 py-3 gap-2.5 min-h-[48px] h-[48px]",
    }[size];

    const variantStyles = {
      primary:
        "bg-[#8064D8] hover:bg-[#6C4EC7] text-white border border-[#6C4EC7]/25 shadow-[0_6px_20px_rgba(128,100,216,0.28)] hover:shadow-[0_10px_28px_rgba(128,100,216,0.38)]",
      tint:
        "bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] border border-[#CBD5E1]",
      secondary:
        "bg-white dark:bg-[#1E293B] hover:bg-[#F8FAFC] dark:hover:bg-[#334155] text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-white/15 shadow-[0_1px_2px_rgba(15,23,42,0.04)]",
      outline:
        "bg-white dark:bg-transparent hover:bg-[#F8FAFC] dark:hover:bg-white/5 text-[#0F172A] dark:text-[#F8FAFC] border border-[#CBD5E1] dark:border-white/20",
      ghost:
        "bg-transparent hover:bg-[#F1F5F9] dark:hover:bg-white/8 text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-white",
      danger:
        "bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-transparent shadow-xs",
      icon:
        "bg-white dark:bg-[#1E293B] hover:bg-[#F1F5F9] dark:hover:bg-[#334155] text-[#0F172A] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/10 shadow-2xs p-0 w-9 h-9 min-h-0",
    }[variant];

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(baseStyles, sizeStyles, variantStyles, className)}
        {...props}
      >
        {isActuallyLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            {children && <span>{children}</span>}
          </>
        ) : (
          <>
            {leftIcon && <span className="shrink-0 flex items-center">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0 flex items-center">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
