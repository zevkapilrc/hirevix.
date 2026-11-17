"use client";

import React from "react";

interface UiverseCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  className?: string;
}

export function UiverseCheckbox({
  id,
  checked,
  onChange,
  label,
  className = "",
}: UiverseCheckboxProps) {
  return (
    <div className={`uiverse-checkbox-wrapper flex items-center gap-3 ${className}`}>
      <div className="uiverse-cbx-container relative inline-flex items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          style={{ display: "none" }}
        />
        <label className="uiverse-check-label check" htmlFor={id}>
          <svg viewBox="0 0 18 18" height="18px" width="18px">
            <path d="M1,9 L1,3.5 C1,2 2,1 3.5,1 L14.5,1 C16,1 17,2 17,3.5 L17,14.5 C17,16 16,17 14.5,17 L3.5,17 C2,17 1,16 1,14.5 L1,9 Z" />
            <polyline points="1 9 7 14 15 4" />
          </svg>
        </label>
      </div>

      {label && (
        <label
          htmlFor={id}
          className="cursor-pointer select-none text-xs font-mono text-slate-700 dark:text-slate-200 font-medium"
        >
          {label}
        </label>
      )}
    </div>
  );
}
