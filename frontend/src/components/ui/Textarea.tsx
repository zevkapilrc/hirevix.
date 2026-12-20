"use client";

import React, { forwardRef, useId } from "react";
import { cn } from "@/src/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      helperText,
      error,
      id: customId,
      disabled,
      required,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const id = customId || generatedId;
    const errorId = `${id}-error`;
    const helperId = `${id}-helper`;

    return (
      <div className="w-full flex flex-col gap-1.5 text-left">
        {label && (
          <label
            htmlFor={id}
            className="text-xs font-semibold uppercase tracking-wider text-[#3B3558] select-none flex items-center justify-between"
          >
            <span>
              {label}
              {required && <span className="text-[#DC2626] ml-1" aria-hidden="true">*</span>}
            </span>
          </label>
        )}

        <textarea
          id={id}
          ref={ref}
          rows={rows}
          disabled={disabled}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            "w-full p-3.5 rounded-xl bg-[#FFFFFF] text-[#28252D] placeholder:text-[#575163]/70 text-sm border transition-all duration-160 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] focus-visible:border-transparent disabled:bg-[#FFFFFF] disabled:text-[#7E778B] disabled:cursor-not-allowed resize-y",
            error
              ? "border-[#DC2626] focus-visible:ring-[#DC2626]"
              : "border-[#E6E1EC] hover:border-[#E8DFF0]",
            className
          )}
          {...props}
        />

        {error ? (
          <p id={errorId} className="text-xs text-[#DC2626] font-medium">
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-[#7E778B]">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
export default Textarea;
