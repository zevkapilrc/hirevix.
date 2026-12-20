/*
From Uiverse.io by elijahgummer - https://uiverse.io/elijahgummer/friendly-wombat-2
MIT License, Copyright (c) Farrel Putra - https://x.com/farrelput/status/1788771619344920729
*/

"use client";

import React, { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";
import styles from "./Checkbox.module.css";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id: customId, checked, defaultChecked, ...props }, ref) => {
    const generatedId = useId();
    const id = customId || generatedId;

    const checkboxControl = (
      <label
        htmlFor={id}
        className={cn(
          styles.container,
          "focus-within:ring-2 focus-within:ring-[#5F4A8B]/40 focus-within:ring-offset-1",
          !label && !description ? className : undefined
        )}
      >
        <input
          id={id}
          ref={ref}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          {...props}
        />
        <div className={styles.checkmark} />
      </label>
    );

    if (!label && !description) {
      return checkboxControl;
    }

    return (
      <div className={cn("inline-flex items-start gap-3 select-none text-left", className)}>
        {checkboxControl}
        <label htmlFor={id} className="flex flex-col text-sm cursor-pointer pt-0.5">
          {label && <span className="font-medium text-[#28252D]">{label}</span>}
          {description && <span className="text-xs text-[#7E778B]">{description}</span>}
        </label>
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;
