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
 * Button — Mint Emerald & Warm Charcoal Design System
 * Primary: WCAG AA Mint Emerald (#0D855C, hover #0A6E4B) with crisp white ink
 * Secondary: Crisp white with Warm Charcoal (#161B1D) hairline
 * Tint: Soft Royal Violet (#F4F2FF) with #5241AD ink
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
      "relative overflow-hidden inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D855C]/35 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none whitespace-nowrap shrink-0 rounded-[8px]";

    const sizeStyles = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5 min-h-[34px] h-[34px]",
      md: "text-xs sm:text-sm px-5 py-2.5 gap-2 min-h-[42px] h-[42px]",
      lg: "text-sm sm:text-[15px] px-6 py-3 gap-2.5 min-h-[48px] h-[48px]",
    }[size];

    const variantStyles = {
      primary:
        "bg-[#0D855C] hover:bg-[#0A6E4B] text-white border border-[#0A6E4B]/20 shadow-[0_2px_10px_rgba(13,133,92,0.22)] hover:shadow-[0_6px_20px_rgba(13,133,92,0.32)]",
      tint:
        "bg-[#F4F2FF] hover:bg-[#EAE6FF] text-[#5241AD] border border-[#DDD6FE]",
      secondary:
        "bg-white dark:bg-[#191E22] hover:bg-[#F3F5F7] dark:hover:bg-[#22282D] text-[#161B1D] dark:text-[#F8FAFC] border border-[#161B1D]/20 dark:border-white/15 shadow-[0_1px_2px_rgba(22,27,29,0.04)]",
      outline:
        "bg-white dark:bg-transparent hover:bg-[#F3F5F7] dark:hover:bg-white/5 text-[#161B1D] dark:text-[#F8FAFC] border border-[#161B1D]/25 dark:border-white/20",
      ghost:
        "bg-transparent hover:bg-[#F3F5F7] dark:hover:bg-white/8 text-[#47545B] hover:text-[#161B1D] dark:text-[#9AA5AE] dark:hover:text-white",
      danger:
        "bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-transparent shadow-xs",
      icon:
        "bg-white dark:bg-[#191E22] hover:bg-[#F3F5F7] dark:hover:bg-[#22282D] text-[#161B1D] dark:text-[#F8FAFC] border border-[#E2E8F0] dark:border-white/10 shadow-2xs p-0 w-9 h-9 min-h-0",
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
