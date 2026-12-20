"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  "aria-label": string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant = "ghost",
      size = "md",
      isLoading = false,
      children,
      disabled,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium transition-all duration-150 rounded-[10px] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.95]";

    const variantStyles = {
      primary: "bg-[#5F4A8B] hover:bg-[#392A59] active:bg-[#392A59] text-white shadow-xs",
      secondary: "bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] hover:border-[#E8DFF0]",
      outline: "bg-transparent hover:bg-[#FFFFFF] text-[#28252D] border border-[#E6E1EC] hover:border-[#E8DFF0]",
      ghost: "bg-transparent hover:bg-[#E8DFF0] text-[#3B3558] hover:text-[#28252D]",
      danger: "bg-[#DC2626] hover:bg-[#B91C1C] text-white shadow-xs",
    };

    const sizeStyles = {
      sm: "w-8 h-8 text-sm",
      md: "w-10 h-10 text-base",
      lg: "w-12 h-12 text-lg",
    };

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin text-current" /> : children}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
export default IconButton;

