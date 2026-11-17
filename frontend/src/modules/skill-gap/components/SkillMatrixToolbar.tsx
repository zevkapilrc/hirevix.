"use client";

import React from "react";
import { Search, Filter, ArrowUpDown, X } from "lucide-react";
import { SkillStatus, SkillPriority, SkillCategory } from "../types";

interface SkillMatrixToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: SkillStatus | "all";
  onStatusFilterChange: (status: SkillStatus | "all") => void;
  priorityFilter: SkillPriority | "all";
  onPriorityFilterChange: (priority: SkillPriority | "all") => void;
  categoryFilter: SkillCategory | "all";
  onCategoryFilterChange: (cat: SkillCategory | "all") => void;
  sortBy: "priority" | "gap" | "name" | "status";
  onSortByChange: (sort: "priority" | "gap" | "name" | "status") => void;
  totalFiltered: number;
}

const CATEGORIES: SkillCategory[] = [
  "Foundation",
  "Data & Analytics",
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "Engineering & APIs",
  "Cloud & MLOps",
];

export const SkillMatrixToolbar: React.FC<SkillMatrixToolbarProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  sortBy,
  onSortByChange,
  totalFiltered,
}) => {
  const hasActiveFilters =
    searchQuery !== "" ||
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    categoryFilter !== "all";

  const clearAllFilters = () => {
    onSearchChange("");
    onStatusFilterChange("all");
    onPriorityFilterChange("all");
    onCategoryFilterChange("all");
  };

  return (
    <div className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-4 sm:p-5 shadow-xs space-y-4">
      {/* Top Row: Search Input + Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6585]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search skills, tools, or concepts (e.g. Docker, PyTorch, SQL)..."
            className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-[#E7E3F5] bg-[#EEE9E0]/40 text-xs font-medium text-[#1B1535] placeholder:text-[#6B6585] outline-none focus:border-[#120D2B] focus:bg-[#FFFCF7] transition"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6585] hover:text-[#1B1535] cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Sort By Dropdown */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-bold text-[#6B6585] uppercase tracking-wider flex items-center gap-1">
            <ArrowUpDown size={12} />
            <span>Sort:</span>
          </span>
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as any)}
            className="py-2 px-3 rounded-xl border border-[#E7E3F5] bg-[#FFFCF7] text-xs font-bold text-[#1B1535] outline-none focus:border-[#120D2B] cursor-pointer"
          >
            <option value="priority">Priority (Critical First)</option>
            <option value="gap">Largest Gap Magnitude</option>
            <option value="name">Alphabetical (A - Z)</option>
            <option value="status">Status (Missing First)</option>
          </select>
        </div>
      </div>

      {/* Second Row: Filters for Status, Category, Priority */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E7E3F5] text-xs">
        
        {/* Status Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-bold text-[#6B6585] uppercase tracking-wider mr-1">
            Status:
          </span>
          <button
            onClick={() => onStatusFilterChange("all")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              statusFilter === "all"
                ? "bg-[#120D2B] text-[#FFFCF7]"
                : "bg-[#EEE9E0] text-[#6B6585] hover:bg-[#E5DED3]"
            }`}
          >
            All
          </button>
          <button
            onClick={() => onStatusFilterChange("strong")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              statusFilter === "strong"
                ? "bg-[#16A34A] text-white"
                : "bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30 hover:bg-[#FAF8FF]/80"
            }`}
          >
            Strong
          </button>
          <button
            onClick={() => onStatusFilterChange("developing")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              statusFilter === "developing"
                ? "bg-[#3D66A8] text-white"
                : "bg-[#FAF8FF] text-[#3D66A8] border border-[#3D66A8]/30 hover:bg-[#FAF8FF]/80"
            }`}
          >
            Developing
          </button>
          <button
            onClick={() => onStatusFilterChange("needs_development")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              statusFilter === "needs_development"
                ? "bg-[#D97706] text-white"
                : "bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/30 hover:bg-[#FAF8FF]/80"
            }`}
          >
            Needs Dev
          </button>
          <button
            onClick={() => onStatusFilterChange("missing")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
              statusFilter === "missing"
                ? "bg-[#6B6585] text-white"
                : "bg-[#EEE9E0] text-[#6B6585] border border-[#E7E3F5] hover:bg-[#E5DED3]"
            }`}
          >
            No Evidence
          </button>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-[#6B6585] uppercase tracking-wider">
            Priority:
          </span>
          <select
            value={priorityFilter}
            onChange={(e) => onPriorityFilterChange(e.target.value as any)}
            className="py-1 px-2.5 rounded-lg border border-[#E7E3F5] bg-[#FFFCF7] text-[11px] font-bold text-[#1B1535] outline-none focus:border-[#120D2B] cursor-pointer"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold text-[#6B6585] uppercase tracking-wider">
            Category:
          </span>
          <select
            value={categoryFilter}
            onChange={(e) => onCategoryFilterChange(e.target.value as any)}
            className="py-1 px-2.5 rounded-lg border border-[#E7E3F5] bg-[#FFFCF7] text-[11px] font-bold text-[#1B1535] outline-none focus:border-[#120D2B] cursor-pointer"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Active Filters Clear & Count */}
        <div className="flex items-center gap-3 ml-auto">
          <span className="text-xs text-[#6B6585] font-medium">
            Showing <strong className="text-[#1B1535]">{totalFiltered}</strong> skills
          </span>
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="text-xs font-bold text-[#120D2B] hover:text-[#0A1F5C] hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>Reset</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
