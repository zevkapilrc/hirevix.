"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface AreaItem {
  id: string;
  name: string;
  status: "Needs attention" | "Improving" | "Strong";
  recommendedPractice: string;
}

interface Props {
  areas?: AreaItem[];
  onSelectArea?: (area: AreaItem) => void;
}

export function AreasToStrengthenList({
  areas = [
    {
      id: "system_design",
      name: "System design",
      status: "Needs attention",
      recommendedPractice: "Distributed caching & message queues",
    },
    {
      id: "behavioral",
      name: "Behavioral storytelling",
      status: "Improving",
      recommendedPractice: "Quantifying metrics in STAR results",
    },
    {
      id: "technical",
      name: "Technical fundamentals",
      status: "Strong",
      recommendedPractice: "Advanced concurrency & memory models",
    },
  ],
  onSelectArea,
}: Props) {
  const getBadgeStyle = (status: AreaItem["status"]) => {
    switch (status) {
      case "Needs attention":
        return "text-[#911D3E] dark:text-[#F39EB0] bg-[#911D3E]/10 border-[#911D3E]/20";
      case "Improving":
        return "text-[#B7791F] dark:text-amber-300 bg-[#B7791F]/10 border-[#B7791F]/20";
      case "Strong":
        return "text-[#16805C] dark:text-emerald-300 bg-[#16805C]/10 border-[#16805C]/20";
    }
  };

  return (
    <div className="w-full bg-white dark:bg-[#141416] rounded-xl border border-[#E5E7EB] dark:border-neutral-800 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-colors flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-[#111827] dark:text-white m-0">
            Areas to strengthen
          </h3>
          <span className="text-[12px] text-[#6B7280] dark:text-neutral-400">
            Based on recent evaluations
          </span>
        </div>

        <div className="divide-y divide-[#E5E7EB] dark:divide-neutral-800">
          {areas.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectArea?.(item)}
              className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 group cursor-pointer"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-medium text-[#111827] dark:text-neutral-200 group-hover:text-[#6941F5] dark:group-hover:text-[#F39EB0] transition-colors truncate">
                    {item.name}
                  </span>
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-full border shrink-0 ${getBadgeStyle(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>
                <p className="text-[12px] text-[#6B7280] dark:text-neutral-400 mt-0.5 truncate m-0">
                  {item.recommendedPractice}
                </p>
              </div>

              <div className="text-[12px] font-medium text-[#6B7280] group-hover:text-[#6941F5] dark:group-hover:text-[#F39EB0] transition-colors flex items-center gap-0.5 shrink-0">
                <span className="hidden sm:inline">Practice</span>
                <ArrowUpRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
