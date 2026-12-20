"use client";

import React, { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  description?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, description, id: customId, checked, ...props }, ref) => {
    const generatedId = useId();
    const id = customId || generatedId;

    return (
      <label htmlFor={id} className={cn("inline-flex items-center justify-between gap-4 cursor-pointer select-none text-left group w-full", className)}>
        {(label || description) && (
          <div className="flex flex-col text-sm">
            {label && <span className="font-medium text-[#28252D]">{label}</span>}
            {description && <span className="text-xs text-[#7E778B]">{description}</span>}
          </div>
        )}

        <div className="relative inline-flex items-center shrink-0">
          <input
            id={id}
            ref={ref}
            type="checkbox"
            checked={checked}
            className="peer sr-only"
            {...props}
          />
          <div className="w-11 h-6 bg-[#E8DFF0] peer-focus-visible:ring-2 peer-focus-visible:ring-[#5F4A8B] peer-focus-visible:ring-offset-2 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#FFFFFF] after:border-[#E6E1EC] after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5F4A8B] transition-colors" />
        </div>
      </label>
    );
  }
);

Switch.displayName = "Switch";
export default Switch;

