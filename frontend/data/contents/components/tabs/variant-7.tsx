"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const TABS = ["Resume", "Radar", "Cover Letter", "Interview"];

export default function Tabs7() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-neutral-950 p-1">
        {TABS.map((tab, idx) => {
          const isSelected = active === idx;
          return (
            <button
              key={tab}
              onClick={() => setActive(idx)}
              className={cn(
                "relative rounded-md px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors",
                isSelected ? "text-white" : "text-white/50 hover:text-white/80"
              )}
            >
              {isSelected && (
                <motion.div
                  layoutId="tab-highlight-pill"
                  className="absolute inset-0 rounded-md border border-[#8A1F38]/50 bg-[#102844]/40"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          );
        })}
      </div>
      <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase">
        ACTIVE MODULE: {TABS[active]}
      </span>
    </div>
  );
}
