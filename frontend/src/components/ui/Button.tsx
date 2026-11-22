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
 * HIREVIX CANONICAL BUTTON PRIMITIVE — Master Spec
 * Primary: #5B3FD9, hover #4A31B8, active #3A2692, with sheen sweep
 * Secondary: Surface White, hairline #E7E3F5, hover #FAF8FF
 * Ghost: Transparent, hover #F3EFFF
 * Danger: Crimson #DC2626
 * Radius: 12px (Section 8)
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
      "inline-flex items-center justify-center font-semibold font-sans select-none rounded-xl transition-[transform,background-color,border-color,box-shadow,opacity] duration-75 ease-out cursor-pointer disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FD9] focus-visible:ring-offset-2 active:scale-[0.97] transform-gpu will-change-transform";

    const sizeStyles = {
      sm: "text-xs px-3.5 py-1.5 gap-1.5 min-h-[32px] h-8",
      md: "text-xs sm:text-sm px-5 py-2.5 gap-2 min-h-[40px] h-10",
      lg: "text-sm sm:text-base px-6 py-3 gap-2.5 min-h-[48px] h-12",
    }[size];

    const variantStyles = {
      primary:
        "btn-sheen bg-[#5B3FD9] hover:bg-[#4A31B8] active:bg-[#3A2692] text-white shadow-xs hover:shadow-[0_4px_16px_rgba(91,63,217,0.25)] border border-transparent",
      secondary:
        "bg-white hover:bg-[#FAF8FF] text-[#1B1535] border border-[#E7E3F5] shadow-xs hover:border-[#D9CEFF]",
      ghost:
        "bg-transparent hover:bg-[#F3EFFF] text-[#1B1535] border border-transparent",
      outline:
        "bg-transparent hover:bg-[#FAF8FF] text-[#5B3FD9] border border-[#5B3FD9]/30 hover:border-[#5B3FD9]",
      danger:
        "bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#991B1B] text-white shadow-xs border border-transparent",
      icon:
        "p-2 bg-white hover:bg-[#FAF8FF] text-[#1B1535] border border-[#E7E3F5] shadow-xs hover:border-[#D9CEFF]",
      tint:
        "bg-[#F3EFFF] hover:bg-[#E9E2FF] text-[#5B3FD9] border border-[#E9E2FF]",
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
