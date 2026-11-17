"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export default function Checkbox16() {
  const [checked, setChecked] = useState(true);

  return (
    <label className="flex items-center gap-3 cursor-pointer select-none rounded-lg border border-white/10 bg-neutral-950 px-4 py-2.5 transition-colors hover:border-white/20">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="sr-only"
      />
      <div
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded border transition-all",
          checked
            ? "border-[#8A1F38] bg-[#102844] text-white shadow-[0_0_10px_rgba(101,0,21,0.5)]"
            : "border-white/30 bg-transparent text-transparent"
        )}
      >
        <svg
          className="h-3.5 w-3.5 stroke-current stroke-2"
          viewBox="0 0 24 24"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <div className="flex flex-col text-left">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
          ATS Auto-Formatting
        </span>
        <span className="font-mono text-[10px] text-white/40">
          Strict ATS compliance enabled
        </span>
      </div>
    </label>
  );
}
