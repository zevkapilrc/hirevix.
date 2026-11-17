"use client";

import React from "react";
import { Calendar, ArrowRight, MoreHorizontal } from "lucide-react";
import { MonogramTile } from "./MonogramTile";
import { cn } from "@/lib/utils";

export interface KanbanCardProps extends React.HTMLAttributes<HTMLDivElement> {
  company: string;
  role: string;
  location?: string;
  salary?: string;
  stage: "Saved" | "Applied" | "Screening" | "Interview" | "Offer" | "Rejected";
  matchScore?: number;
  nextStep?: string;
  date?: string;
  onActionClick?: () => void;
  className?: string;
}

const STAGE_COLOR_MAP = {
  Saved: "bg-[#FAF8FF] text-[#6B6585] border-[#E7E3F5]",
  Applied: "bg-[#F3EFFF] text-[#5B3FD9] border-[#E9E2FF]",
  Screening: "bg-[#F0F9FF] text-[#0EA5E9] border-[#E0F2FE]",
  Interview: "bg-[#FFF1F2] text-[#E5457B] border-[#FFE4E6]",
  Offer: "bg-[#F0FDF4] text-[#16A34A] border-[#DCFCE7]",
  Rejected: "bg-[#FEF2F2] text-[#DC2626] border-[#FEE2E2]",
};

/**
 * ═══════════════════════════════════════════════════════════════
 * KANBAN CARD PRIMITIVE — Section 9 & 10.8 Jobs Tracker
 * Lift shadow, match score badge, next step chip, monogram tile.
 * ═══════════════════════════════════════════════════════════════
 */
export function KanbanCard({
  company,
  role,
  location,
  salary,
  stage,
  matchScore,
  nextStep,
  date,
  onActionClick,
  className,
  ...props
}: KanbanCardProps) {
  return (
    <div
      className={cn(
        "card-crafted p-4 cursor-pointer select-none relative group",
        "hover:shadow-[0_4px_16px_-2px_rgba(18,13,43,0.06),0_16px_36px_-10px_rgba(91,63,217,0.18)]",
        className
      )}
      {...props}
    >
      {/* Header: Monogram + Title + Kebab */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <MonogramTile name={company} size="sm" variant="violet" />
          <div className="min-w-0">
            <h4 className="font-display font-bold text-xs sm:text-sm text-[#1B1535] truncate leading-tight group-hover:text-[#5B3FD9] transition-colors">
              {role}
            </h4>
            <p className="text-[11px] text-[#6B6585] truncate font-medium mt-0.5">
              {company} {location && `· ${location}`}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onActionClick?.();
          }}
          className="text-[#B7B2CC] hover:text-[#1B1535] p-1 rounded transition-colors"
          aria-label="Options"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Meta Row: Salary & Match */}
      <div className="flex items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[#E7E3F5] text-[11px]">
        {salary ? (
          <span className="font-mono font-semibold text-[#1B1535]">{salary}</span>
        ) : (
          <span className="text-[#6B6585] font-mono text-[10px]">Competitive</span>
        )}

        {typeof matchScore === "number" && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F3EFFF] text-[#5B3FD9] font-mono font-bold text-[10px] border border-[#E9E2FF]">
            {matchScore}% match
          </span>
        )}
      </div>

      {/* Next Step / Status Chip */}
      {nextStep && (
        <div className="mt-2.5 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#FAF8FF] border border-[#E7E3F5] text-[11px]">
          <span className="text-[#3B3558] font-medium truncate flex items-center gap-1.5">
            <ArrowRight className="w-3 h-3 text-[#5B3FD9] shrink-0" />
            <span className="truncate">{nextStep}</span>
          </span>
          {date && (
            <span className="text-[10px] text-[#6B6585] font-mono shrink-0 flex items-center gap-1">
              <Calendar className="w-2.5 h-2.5" />
              {date}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default KanbanCard;

