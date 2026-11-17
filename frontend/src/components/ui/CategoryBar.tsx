"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface CategoryBarItem {
  id: string;
  label: string;
  score: number;
  maxScore?: number;
  status?: "pass" | "warning" | "fail";
  details?: string;
}

export interface CategoryBarProps {
  categories: CategoryBarItem[];
  className?: string;
  onSelectCategory?: (id: string) => void;
  selectedId?: string;
}

/**
 * CategoryBar — Enhancv & Jobscan style multi-category ATS audit bars
 */
export function CategoryBar({
  categories,
  className,
  onSelectCategory,
  selectedId,
}: CategoryBarProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {categories.map((cat) => {
        const max = cat.maxScore || 100;
        const pct = Math.min(100, Math.max(0, Math.round((cat.score / max) * 100)));

        const statusColor =
          cat.status === "pass" || pct >= 80
            ? "#12A36B"
            : cat.status === "warning" || pct >= 60
            ? "#F59E0B"
            : "#E5484D";

        const isSelected = selectedId === cat.id;

        return (
          <div
            key={cat.id}
            onClick={() => onSelectCategory && onSelectCategory(cat.id)}
            className={cn(
              "p-3 rounded-[14px] bg-white dark:bg-[#15112B] border border-[#E6E1F6] dark:border-[#2A2254] transition-all",
              onSelectCategory && "cursor-pointer hover:border-[#5B3DF5]/40 hover:shadow-xs",
              isSelected && "border-[#5B3DF5] ring-1 ring-[#5B3DF5]"
            )}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[#1A1535] dark:text-[#F6F4FF] mb-1.5">
              <span>{cat.label}</span>
              <span className="tabular-nums" style={{ color: statusColor }}>
                {pct}%
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-[#EFEAFF] dark:bg-[#211B44] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${pct}%`, backgroundColor: statusColor }}
              />
            </div>

            {cat.details && (
              <div className="text-[11px] text-[#625D7E] dark:text-[#9E98C2] mt-1.5 leading-snug">
                {cat.details}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default CategoryBar;

