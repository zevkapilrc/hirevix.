"use client";

import React from "react";
import { SearchX, RotateCcw, SlidersHorizontal } from "lucide-react";

interface JobEmptyStateProps {
  onClearFilters: () => void;
  onModifySearch: () => void;
  searchQuery?: string;
}

export function JobEmptyState({
  onClearFilters,
  onModifySearch,
  searchQuery,
}: JobEmptyStateProps) {
  return (
    <div className="p-8 sm:p-12 text-center bg-[#FFFFFF] rounded-2xl border border-[#E6E1EC] shadow-xs space-y-4 max-w-xl mx-auto">
      <div className="w-12 h-12 rounded-2xl bg-[#000000]/8 text-[#28252D] border border-[#000000]/20 flex items-center justify-center mx-auto">
        <SearchX size={24} />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-base sm:text-lg font-bold text-[#28252D] tracking-tight">
          No matching jobs found
        </h3>
        {searchQuery ? (
          <p className="text-xs sm:text-[13px] text-[#7E778B] leading-relaxed">
            We couldn&apos;t find opportunities matching &ldquo;<span className="font-semibold text-[#28252D]">{searchQuery}</span>&rdquo; with your active filters.
          </p>
        ) : (
          <p className="text-xs sm:text-[13px] text-[#7E778B] leading-relaxed">
            No opportunities match your current filter selection.
          </p>
        )}
      </div>

      <div className="bg-[#F7F5F2]/40 rounded-xl p-3 text-left border border-[#E6E1EC] max-w-md mx-auto space-y-1.5">
        <span className="text-[11px] font-bold text-[#28252D] uppercase tracking-wider block">
          Suggestions:
        </span>
        <ul className="text-xs text-[#7E778B] space-y-1 pl-4 list-disc">
          <li>Try removing specific location or work mode restrictions</li>
          <li>Search a broader role title (e.g. &ldquo;Software Engineer&rdquo; instead of specific frameworks)</li>
          <li>Clear active filters to view all opportunities matching your profile</li>
        </ul>
      </div>

      <div className="pt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={onClearFilters}
          className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw size={13} />
          <span>Clear All Filters</span>
        </button>

        <button
          type="button"
          onClick={onModifySearch}
          className="px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#28252D] border border-[#E6E1EC] text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <SlidersHorizontal size={13} />
          <span>Modify Search</span>
        </button>
      </div>
    </div>
  );
}
