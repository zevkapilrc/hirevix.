"use client";

import React, { forwardRef, useId } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id: customId, checked, ...props }, ref) => {
    const generatedId = useId();
    const id = customId || generatedId;

    return (
      <label htmlFor={id} className={cn("inline-flex items-start gap-3 cursor-pointer select-none text-left group", className)}>
        <div className="relative flex items-center justify-center mt-0.5">
          <input
            id={id}
            ref={ref}
            type="checkbox"
            checked={checked}
            className="peer sr-only"
            {...props}
          />
          <div className="w-5 h-5 rounded-[6px] border border-[#E7E3F5] bg-white transition-all peer-checked:bg-[#5B3FD9] peer-checked:border-[#5B3FD9] peer-focus-visible:ring-2 peer-focus-visible:ring-[#5B3FD9] peer-focus-visible:ring-offset-2 group-hover:border-[#D9CEFF]" />
          <Check className="w-3.5 h-3.5 text-white absolute opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none stroke-[3]" />
        </div>

        {(label || description) && (
          <div className="flex flex-col text-sm">
            {label && <span className="font-medium text-[#1B1535]">{label}</span>}
            {description && <span className="text-xs text-[#6B6585]">{description}</span>}
          </div>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;

