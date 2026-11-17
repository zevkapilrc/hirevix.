"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export default function Switch3() {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex items-center gap-4 rounded-lg border border-white/10 bg-neutral-950 px-4 py-2.5">
      <div className="flex flex-col text-left">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
          Realtime Telemetry
        </span>
        <span className="font-mono text-[10px] text-white/40">
          Live JD Match Engine
        </span>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        onClick={() => setEnabled(!enabled)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border transition-colors",
          enabled
            ? "border-[#8A1F38] bg-[#102844] shadow-[0_0_12px_rgba(101,0,21,0.5)]"
            : "border-white/20 bg-neutral-800"
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className={cn(
            "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transform mt-0.5",
            enabled ? "translate-x-5.5 ml-0.5" : "translate-x-1"
          )}
        />
      </button>
    </div>
  );
}
