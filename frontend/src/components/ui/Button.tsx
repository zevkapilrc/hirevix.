"use client";

import React, { forwardRef } from "react";
import { Loader2, ArrowRight } from "lucide-react";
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
 * Button — Hirevix Design System Primitive
 * Token-backed variants: primary | secondary | ghost | danger (plus outline | tint | icon compat)
 * Sizes: sm (36px) | md (44px touch-safe) | lg (48px)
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
      "type-button relative overflow-hidden inline-flex items-center justify-center font-sans font-semibold tracking-[-0.01em] transition-all duration-150 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B]/35 focus-visible:ring-offset-2 hover:-translate-y-[0.5px] active:translate-y-0 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:active:scale-100 cursor-pointer select-none whitespace-nowrap shrink-0 rounded-[12px]";

    const sizeStyles = {
      sm: "text-xs px-3.5 py-2 gap-1.5 min-h-[36px] h-[36px] rounded-[8px]",
      md: "text-sm px-5 py-2.5 gap-2 min-h-[44px] h-[44px] rounded-[12px]",
      lg: "text-[15px] px-6 py-3 gap-2 min-h-[48px] h-[48px] rounded-[12px]",
    }[size];

    const variantStyles = {
      primary:
        "bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white border border-transparent shadow-level-2 hover:shadow-level-3",
      tint:
        "bg-primary-100 hover:bg-primary-200/80 text-primary-700 border border-primary-200",
      secondary:
        "bg-surface hover:bg-subtle text-ink-950 border border-line hover:border-border-strong shadow-level-1 hover:shadow-level-2",
      outline:
        "bg-transparent hover:bg-subtle text-ink-950 border border-line hover:border-primary-300",
      ghost:
        "bg-transparent hover:bg-subtle text-ink-700 hover:text-ink-950 border border-transparent",
      danger:
        "bg-danger hover:bg-rose-700 text-white border border-transparent shadow-level-1",
      icon:
        "bg-surface hover:bg-subtle text-ink-950 border border-line shadow-level-1 p-0 w-10 h-10 min-h-[40px] rounded-[12px]",
    }[variant];

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={isActuallyLoading || undefined}
        className={cn(baseStyles, sizeStyles, variantStyles, className)}
        {...props}
      >
        {isActuallyLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" strokeWidth={1.5} />
            {children && <span>{children}</span>}
          </>
        ) : (
          <>
            {leftIcon && <span className="shrink-0 flex items-center [&_svg]:stroke-[1.5]">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0 flex items-center [&_svg]:stroke-[1.5]">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

/**
 * AnimatedArrowButton — Subtle 21st.dev directional micro-interaction CTA.
 */
export const AnimatedArrowButton = forwardRef<
  HTMLButtonElement,
  Omit<ButtonProps, "rightIcon">
>(({ children, className, ...props }, ref) => (
  <Button
    ref={ref}
    className={cn("group", className)}
    rightIcon={
      <ArrowRight
        className="w-4 h-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transform-none"
        strokeWidth={1.75}
      />
    }
    {...props}
  >
    {children}
  </Button>
));

AnimatedArrowButton.displayName = "AnimatedArrowButton";
export default Button;
