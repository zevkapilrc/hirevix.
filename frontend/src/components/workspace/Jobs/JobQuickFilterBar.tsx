"use client";

import React from "react";
import { SlidersHorizontal, X, ArrowUpDown, Sparkles } from "lucide-react";

export interface ActiveFilterTag {
  id: string;
  label: string;
  onRemove: () => void;
}

interface JobQuickFilterBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  activeFilters: ActiveFilterTag[];
  onClearAll: () => void;
  totalJobs: number;
  highMatchCount: number;
  sortBy: "best_match" | "recent" | "salary";
  onSortChange: (sort: "best_match" | "recent" | "salary") => void;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
}

const QUICK_SEGMENTS = [
  { id: "all", label: "All Opportunities" },
  { id: "high_match", label: "High Match (80%+)", isAi: true },
  { id: "remote", label: "Remote" },
  { id: "full_time", label: "Full-Time" },
  { id: "internship", label: "Internship" },
  { id: "fresher", label: "Entry-Level" },
  { id: "mid", label: "Mid-Level" },
  { id: "recently_posted", label: "Recently Posted" },
];

export const JobQuickFilterBar: React.FC<JobQuickFilterBarProps> = ({
  activeTab,
  onTabChange,
  activeFilters,
  onClearAll,
  totalJobs,
  highMatchCount,
  sortBy,
  onSortChange,
  onOpenMobileFilters,
  activeFilterCount,
}) => {
  return (
    <div className="space-y-3">
      {/* Top Segmented Controls Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Scrollable Quick Segments */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {QUICK_SEGMENTS.map((seg) => {
            const isActive = activeTab === seg.id;
            return (
              <button
                key={seg.id}
                onClick={() => onTabChange(seg.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer select-none ${
                  isActive
                    ? "bg-[#120D2B] text-[#FFFCF7] shadow-xs"
                    : "bg-[#FFFCF7] text-[#6B6585] border border-[#E7E3F5] hover:border-[#E7E3F5] hover:bg-[#EEE9E0]/40"
                }`}
              >
                {seg.isAi && (
                  <Sparkles
                    size={12}
                    className={isActive ? "text-[#B39A72]" : "text-[#120D2B]"}
                  />
                )}
                <span>{seg.label}</span>
                {seg.id === "high_match" && highMatchCount > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive ? "bg-[#FFFCF7]/20 text-[#FFFCF7]" : "bg-[#16A34A]/10 text-[#16A34A]"
                    }`}
                  >
                    {highMatchCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right Sort & Mobile Filter Trigger */}
        <div className="flex items-center gap-2.5 shrink-0 justify-between md:justify-end">
          {/* Mobile Filter Sheet Button */}
          <button
            onClick={onOpenMobileFilters}
            className="lg:hidden px-3.5 py-1.5 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-[#1B1535] text-xs font-semibold flex items-center gap-1.5 shadow-2xs hover:bg-[#EEE9E0]/40 cursor-pointer"
          >
            <SlidersHorizontal size={13} className="text-[#120D2B]" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-4.5 h-4.5 rounded-full bg-[#120D2B] text-[#FFFCF7] text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Control */}
          <div className="flex items-center gap-1.5 text-xs text-[#6B6585]">
            <span className="hidden sm:inline font-medium">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as "best_match" | "recent" | "salary")}
                className="appearance-none bg-[#FFFCF7] border border-[#E7E3F5] hover:border-[#E7E3F5] rounded-xl pl-3 pr-8 py-1.5 text-xs font-bold text-[#1B1535] outline-none cursor-pointer shadow-2xs transition"
              >
                <option value="best_match">Best Match</option>
                <option value="recent">Most Recent</option>
                <option value="salary">Highest Salary</option>
              </select>
              <ArrowUpDown
                size={12}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6585] pointer-events-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter Chips Row (Shown when filters are applied) */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E7E3F5]/60 text-xs">
          <span className="text-[#6B6585] font-medium text-[11px] uppercase tracking-wider">
            Active Filters ({activeFilters.length}):
          </span>

          {activeFilters.map((af) => (
            <span
              key={af.id}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#120D2B]/8 border border-[#120D2B]/20 text-[#120D2B] text-xs font-semibold"
            >
              <span>{af.label}</span>
              <button
                onClick={af.onRemove}
                className="hover:bg-[#120D2B]/15 rounded-full p-0.5 transition cursor-pointer"
                title={`Remove ${af.label}`}
              >
                <X size={11} />
              </button>
            </span>
          ))}

          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-[#6B6585] hover:text-[#120D2B] underline cursor-pointer ml-1 transition"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
};
