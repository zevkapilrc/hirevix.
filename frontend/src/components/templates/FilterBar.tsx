"use client";

import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

export interface FilterBarProps {
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  searchPlaceholder?: string;
  categories?: FilterOption[];
  activeCategory?: string;
  onCategoryChange?: (id: string) => void;
  totalCount?: number;
  itemNoun?: string;
  sortOptions?: { id: string; label: string }[];
  activeSort?: string;
  onSortChange?: (id: string) => void;
  sticky?: boolean;
  className?: string;
}

export function FilterBar({
  searchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search...",
  categories = [],
  activeCategory,
  onCategoryChange,
  totalCount,
  itemNoun = "items",
  sortOptions,
  activeSort,
  onSortChange,
  sticky = false,
  className = "",
}: FilterBarProps) {
  return (
    <div
      className={cn(
        "w-full transition-all duration-150 py-3",
        sticky && "sticky top-[72px] z-30 bg-white/95 dark:bg-ink-950/95 backdrop-blur-md border-b border-border-light dark:border-border-dark",
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search & Total Count */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          {onSearchChange && (
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-lavender-50 dark:bg-ink-900 border border-border-light dark:border-border-dark text-xs text-ink-950 dark:text-white placeholder-ink-400 focus:outline-none focus:ring-2 focus:ring-violet-500/30 focus:border-violet-500 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-600 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {typeof totalCount === "number" && (
            <div className="text-xs text-ink-500 whitespace-nowrap shrink-0">
              <span className="font-bold text-ink-950 dark:text-white font-mono">
                {totalCount}
              </span>{" "}
              {itemNoun}
            </div>
          )}
        </div>

        {/* Category Pills & Sort */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange?.(cat.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border",
                  isActive
                    ? "bg-violet-600 text-white border-violet-600 shadow-xs"
                    : "bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-300 border-border-light dark:border-border-dark hover:border-violet-300"
                )}
              >
                <span>{cat.label}</span>
                {typeof cat.count === "number" && (
                  <span
                    className={cn(
                      "ml-1.5 text-[10px] font-mono",
                      isActive ? "text-violet-200" : "text-ink-400"
                    )}
                  >
                    ({cat.count})
                  </span>
                )}
              </button>
            );
          })}

          {sortOptions && onSortChange && (
            <div className="ml-auto pl-2 border-l border-border-light dark:border-border-dark shrink-0 flex items-center gap-1.5 text-xs">
              <SlidersHorizontal className="w-3.5 h-3.5 text-ink-400" />
              <select
                value={activeSort}
                onChange={(e) => onSortChange(e.target.value)}
                className="bg-transparent text-ink-700 dark:text-ink-300 font-semibold focus:outline-none cursor-pointer text-xs"
                aria-label="Sort options"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilterBar;

