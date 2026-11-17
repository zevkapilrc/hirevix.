"use client";

import React, { forwardRef } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * INPUT PRIMITIVE — Section 8 & 9
 * Radius 8px, 2px violet-500 focus ring with 2px offset,
 * inline validation with honest status colors.
 * ═══════════════════════════════════════════════════════════════
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className = "",
      label,
      error,
      success,
      hint,
      helperText,
      leftIcon,
      rightIcon,
      type = "text",
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex flex-col gap-1.5 w-full text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="text-xs font-bold text-[#1B1535] select-none flex items-center justify-between"
          >
            <span>{label}</span>
            {hint && <span className="text-[10px] font-mono font-normal text-[#6B6585]">{hint}</span>}
          </label>
        )}

        <div className="relative flex items-center w-full">
          {leftIcon && (
            <span className="absolute left-3 text-[#6B6585] pointer-events-none inline-flex items-center justify-center [&_svg]:w-4 [&_svg]:h-4">
              {leftIcon}
            </span>
          )}

          <input
            id={inputId}
            ref={ref}
            type={type}
            disabled={disabled}
            className={cn(
              "w-full h-11 px-3.5 rounded-lg text-xs sm:text-sm font-sans transition-all duration-150 outline-none",
              leftIcon && "pl-9",
              (rightIcon || error || success) && "pr-9",
              "bg-white border text-[#1B1535] placeholder:text-[#B7B2CC]",
              error
                ? "border-[#DC2626] focus:ring-2 focus:ring-[#DC2626] focus:ring-offset-2"
                : success
                ? "border-[#16A34A] focus:ring-2 focus:ring-[#16A34A] focus:ring-offset-2"
                : "border-[#E7E3F5] hover:border-[#D9CEFF] focus:border-[#5B3FD9] focus:ring-2 focus:ring-[#7355EA] focus:ring-offset-2",
              "disabled:bg-[#FAF8FF] disabled:text-[#B7B2CC] disabled:cursor-not-allowed",
              className
            )}
            {...props}
          />

          {rightIcon && !error && !success && (
            <span className="absolute right-3 text-[#6B6585] pointer-events-none inline-flex items-center justify-center [&_svg]:w-4 [&_svg]:h-4">
              {rightIcon}
            </span>
          )}

          {error && (
            <span className="absolute right-3 text-[#DC2626] pointer-events-none">
              <AlertCircle className="w-4 h-4" />
            </span>
          )}

          {success && !error && (
            <span className="absolute right-3 text-[#16A34A] pointer-events-none">
              <CheckCircle2 className="w-4 h-4" />
            </span>
          )}
        </div>

        {(error || success || helperText) && (
          <p
            className={cn(
              "text-[11px] font-sans leading-tight mt-0.5",
              error ? "text-[#DC2626]" : success ? "text-[#16A34A]" : "text-[#6B6585]"
            )}
          >
            {error || success || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
