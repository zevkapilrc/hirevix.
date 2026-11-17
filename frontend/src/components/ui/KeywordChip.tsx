"use client";

import React from "react";
import { Check, Plus, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KeywordChipProps {
  keyword: string;
  status: "matched" | "missing" | "suggested";
  frequency?: number;
  onAdd?: (keyword: string) => void;
  onClick?: () => void;
  className?: string;
}

export function KeywordChip({
  keyword,
  status,
  frequency,
  onAdd,
  onClick,
  className,
}: KeywordChipProps) {
  const statusStyles = {
    matched:
      "bg-[#E6F7F0] text-[#12A36B] border-[#C3EEDD] dark:bg-[#0E2E23] dark:text-[#34D399] dark:border-[#1A4B3A]",
    missing:
      "bg-[#FFF0E8] text-[#E5484D] border-[#FFE0D0] dark:bg-[#381F17] dark:text-[#F87171] dark:border-[#522D22]",
    suggested:
      "bg-[#F1ECFF] text-[#5B3DF5] border-[#E6E1F6] dark:bg-[#241C4A] dark:text-[#A78BFA] dark:border-[#2A2254]",
  }[status];

  return (
    <span
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all select-none",
        statusStyles,
        onClick && "cursor-pointer hover:shadow-xs hover:scale-[1.02]",
        className
      )}
    >
      {status === "matched" && <Check className="w-3 h-3 stroke-[2.5]" />}
      {status === "missing" && <AlertCircle className="w-3 h-3 stroke-[2.5]" />}
      <span>{keyword}</span>

      {frequency !== undefined && (
        <span className="text-[10px] opacity-75 font-mono">×{frequency}</span>
      )}

      {status === "missing" && onAdd && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAdd(keyword);
          }}
          className="ml-0.5 p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-current cursor-pointer"
          title={`Add ${keyword} to resume`}
        >
          <Plus className="w-3 h-3" />
        </button>
      )}
    </span>
  );
}

export default KeywordChip;

