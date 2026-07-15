"use client";
import React, { forwardRef } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", label, error, leftIcon, rightIcon, type = "text", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-xs font-semibold text-text-secondary tracking-wide select-none">
            {label}
          </label>
        )}
        <div className="relative flex items-center w-full">
          {leftIcon && (
            <span className="absolute left-4 text-text-muted pointer-events-none inline-flex">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            type={type}
            className={`w-full py-3 px-4 rounded-xl text-sm font-medium transition-all duration-300 outline-none
              ${leftIcon ? "pl-11" : ""}
              ${rightIcon ? "pr-11" : ""}
              bg-surface-3 border border-border-dark text-text-primary placeholder:text-text-muted
              focus:border-burgundy focus:ring-2 focus:ring-burgundy-glow focus:bg-surface-4
              disabled:opacity-50 disabled:pointer-events-none
              ${error ? "border-error focus:border-error focus:ring-error" : ""}
              ${className}
            `}
            {...props}
          />
          {rightIcon && (
            <span className="absolute right-4 text-text-muted pointer-events-none inline-flex">
              {rightIcon}
            </span>
          )}
        </div>
        {error && <span className="text-xs font-medium text-error mt-0.5">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
