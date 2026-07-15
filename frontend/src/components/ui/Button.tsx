"use client";
import React, { forwardRef } from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "gold";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", loading, leftIcon, rightIcon, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium rounded-full transition-all duration-200 active:scale-[0.97] select-none disabled:opacity-40 disabled:pointer-events-none relative overflow-hidden";

    const variantMap: Record<string, string> = {
      primary: "bg-gradient-to-r from-burgundy to-burgundy-hover text-white shadow-soft hover:shadow-medium hover:-translate-y-0.5 hover:brightness-110",
      secondary: "bg-surface-3 border border-border-dark text-text-primary hover:bg-surface-4 hover:border-border-hover hover:-translate-y-0.5",
      outline: "bg-transparent border border-border-dark text-text-secondary hover:text-text-primary hover:border-text-muted hover:bg-surface-2",
      ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-burgundy-muted",
      danger: "bg-error text-white hover:brightness-110 hover:-translate-y-0.5",
      gold: "bg-gradient-to-r from-gold-dark to-gold text-surface-0 font-semibold shadow-soft hover:shadow-glow-gold hover:-translate-y-0.5 hover:brightness-110",
    };

    const sizeMap: Record<string, string> = {
      sm: "px-4 py-2 text-xs gap-1.5",
      md: "px-6 py-2.5 text-sm gap-2",
      lg: "px-8 py-3.5 text-base gap-2.5",
    };

    const variantStyles = variantMap[variant] || variantMap.primary;
    const sizeStyles = sizeMap[size] || sizeMap.md;

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
        disabled={loading || props.disabled}
        {...props}
      >
        {loading && (
          <svg className="animate-spin -ml-1 mr-1.5 h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {!loading && leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;