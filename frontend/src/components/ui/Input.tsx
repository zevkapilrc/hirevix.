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
            className="text-xs font-semibold text-ink-950 select-none flex items-center justify-between"
          >
            <span>{label}</span>
            {hint && <span className="text-[11px] font-mono font-normal text-ink-500">{hint}</span>}
          </label>
        )}

        <div className="relative flex items-center w-full">
          {leftIcon && (
            <span className="absolute left-3 text-ink-500 pointer-events-none inline-flex items-center justify-center [&_svg]:w-4 [&_svg]:h-4 [&_svg]:stroke-[1.5]">
              {leftIcon}
            </span>
          )}

          <input
            id={inputId}
            ref={ref}
            type={type}
            disabled={disabled}
            className={cn(
              "w-full h-11 px-3.5 rounded-[8px] text-sm font-sans transition-all duration-150 outline-none",
              leftIcon && "pl-9",
              (rightIcon || error || success) && "pr-9",
              "bg-surface border text-ink-950 placeholder:text-ink-300",
              error
                ? "border-danger focus:ring-2 focus:ring-danger/30 focus:ring-offset-2"
                : success
                ? "border-success focus:ring-2 focus:ring-success/30 focus:ring-offset-2"
                : "border-line hover:border-border-strong focus:border-primary-600 focus:ring-2 focus:ring-primary-600/25 focus:ring-offset-2",
              "disabled:bg-subtle disabled:text-ink-300 disabled:cursor-not-allowed",
              className
            )}
            {...props}
          />

          {rightIcon && !error && !success && (
            <span className="absolute right-3 text-ink-500 pointer-events-none inline-flex items-center justify-center [&_svg]:w-4 [&_svg]:h-4 [&_svg]:stroke-[1.5]">
              {rightIcon}
            </span>
          )}

          {error && (
            <span className="absolute right-3 text-danger pointer-events-none">
              <AlertCircle className="w-4 h-4" strokeWidth={1.5} />
            </span>
          )}

          {success && !error && (
            <span className="absolute right-3 text-success pointer-events-none">
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
            </span>
          )}
        </div>

        {(error || success || helperText) && (
          <p
            className={cn(
              "text-xs font-sans leading-tight mt-0.5",
              error ? "text-danger" : success ? "text-success" : "text-ink-500"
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
