"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface AgentItem {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export function SelectAIAgent({ agents }: { agents: AgentItem[] }) {
  const [selected, setSelected] = useState<string>(agents[0]?.id || "chatgpt");

  return (
    <div className="w-full max-w-sm rounded-xl border border-white/10 bg-[#0E0709]/80 p-3 backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between px-2 text-[10px] uppercase tracking-wider text-white/50">
        <span>Active Career Agent</span>
        <span className="flex items-center gap-1 text-[#8A1F38]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#8A1F38] animate-pulse" />
          ONLINE
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {agents.map((agent) => {
          const isSelected = selected === agent.id;
          return (
            <button
              key={agent.id}
              onClick={() => setSelected(agent.id)}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-lg py-3 px-2 text-center transition-all",
                isSelected
                  ? "border border-[#8A1F38] bg-[#102844]/20 text-white shadow-[0_0_16px_rgba(101,0,21,0.4)]"
                  : "border border-white/5 bg-white/[0.02] text-white/60 hover:border-white/20 hover:text-white"
              )}
            >
              {isSelected && (
                <motion.div
                  layoutId="agent-active-glow"
                  className="absolute inset-0 rounded-lg border border-[#8A1F38]/60 bg-[#102844]/15"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <div className="relative z-10 mb-1.5 flex h-8 w-8 items-center justify-center">
                {agent.icon}
              </div>
              <span className="relative z-10 text-[11px] font-mono font-medium tracking-wide">
                {agent.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
