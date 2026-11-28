"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline" | "icon" | "tint";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * HIREVIX ATELIER BUTTON PRIMITIVE
 * Primary: Obsidian #09090B (hover #18181B) with crisp white ink
 * Tint / Accent: Electric Indigo #5B3FD9
 * Secondary: Surface White, crisp 1px #E4E4EA hairline
 * Radius: 10px unified precision control scale
 * ═══════════════════════════════════════════════════════════════
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading,
      isLoading,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const isSpinning = loading ?? isLoading ?? false;

    const baseStyles =
      "inline-flex items-center justify-center font-semibold font-sans select-none rounded-[10px] transition-[transform,background-color,border-color,box-shadow,opacity] duration-150 ease-out cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FD9] focus-visible:ring-offset-2 active:scale-[0.98] transform-gpu";

    const sizeStyles = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5 min-h-[32px] h-8",
      md: "text-xs sm:text-sm px-5 py-2.5 gap-2 min-h-[40px] h-10",
      lg: "text-sm sm:text-base px-6 py-3 gap-2.5 min-h-[48px] h-12",
    }[size];

    const variantStyles = {
      primary:
        "bg-[#09090B] hover:bg-[#1F1F26] active:bg-[#000000] text-white shadow-[0_1px_2px_rgba(9,9,11,0.16)] border border-transparent dark:bg-[#5B3FD9] dark:hover:bg-[#4A31B8]",
      secondary:
        "bg-white hover:bg-[#FAFAFB] text-[#09090B] border border-[#E4E4EA] shadow-[0_1px_2px_rgba(9,9,11,0.04)] hover:border-[#D4D4DD] dark:bg-[#111115] dark:text-white dark:border-white/10",
      ghost:
        "bg-transparent hover:bg-[#F4F4F7] text-[#3F3F46] hover:text-[#09090B] border border-transparent dark:text-[#A1A1AA] dark:hover:bg-white/10 dark:hover:text-white",
      outline:
        "bg-transparent hover:bg-[#F4F3FF] text-[#5B3FD9] border border-[#5B3FD9]/30 hover:border-[#5B3FD9]",
      danger:
        "bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] text-white shadow-xs border border-transparent",
      icon:
        "p-2 bg-white hover:bg-[#F4F4F7] text-[#09090B] border border-[#E4E4EA] shadow-2xs hover:border-[#D4D4DD]",
      tint:
        "bg-[#5B3FD9] hover:bg-[#4A31B8] text-white border border-transparent shadow-xs",
    }[variant];

    return (
      <button
        ref={ref}
        disabled={disabled || isSpinning}
        className={cn(baseStyles, sizeStyles, variantStyles, className)}
        {...props}
      >
        {isSpinning ? (
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        {children && <span>{children}</span>}
        {!isSpinning && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
