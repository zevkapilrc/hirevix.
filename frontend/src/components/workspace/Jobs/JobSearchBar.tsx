"use client";

import React, { useRef, useState, useEffect } from "react";
import { Search, MapPin, X, ChevronDown, Command, Loader2 } from "lucide-react";

interface JobSearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedLocation: string;
  onLocationChange: (loc: string) => void;
  onSubmitSearch: () => void;
  isLoading?: boolean;
}

const COMMON_LOCATIONS = [
  "All",
  "Remote",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Pune",
  "Mumbai",
  "Delhi NCR",
  "India",
];

const SEARCH_SUGGESTIONS = [
  "AI Engineer",
  "Python Developer",
  "Machine Learning Engineer",
  "Full Stack Developer",
  "React Developer",
  "Data Scientist",
  "DevOps Engineer",
];

export function JobSearchBar({
  searchQuery,
  onSearchChange,
  selectedLocation,
  onLocationChange,
  onSubmitSearch,
  isLoading = false,
}: JobSearchBarProps) {
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const locationMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close location menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (locationMenuRef.current && !locationMenuRef.current.contains(e.target as Node)) {
        setIsLocationDropdownOpen(false);
      }
    };
    if (isLocationDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isLocationDropdownOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSubmitSearch();
    }
  };

  return (
    <div className="space-y-3">
      {/* ── Search Bar Container ── */}
      <div
        className={`bg-[#FFFCF7] rounded-2xl border transition-all duration-200 shadow-xs p-1.5 sm:p-2 flex flex-col md:flex-row items-stretch md:items-center gap-2 ${
          isFocused
            ? "border-[#120D2B] ring-2 ring-[#120D2B]/10"
            : "border-[#E7E3F5] hover:border-[#E7E3F5]"
        }`}
      >
        {/* Left: Role / Skill / Company Search Input */}
        <div className="relative flex-1 flex items-center min-w-0 px-2.5 py-1">
          <Search size={18} className="text-[#6B6585] shrink-0 mr-2.5" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Search jobs, skills, companies or roles"
            className="w-full bg-transparent text-xs sm:text-[13.5px] font-medium text-[#1B1535] placeholder:text-[#6B6585] outline-none"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="p-1 rounded-full text-[#6B6585] hover:text-[#1B1535] hover:bg-[#EEE9E0]/40 transition-colors cursor-pointer mr-1"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}

          <div className="hidden lg:flex items-center gap-1 text-[10px] font-mono text-[#6B6585] bg-[#EEE9E0]/40 px-1.5 py-0.5 rounded border border-[#E7E3F5] select-none shrink-0">
            <Command size={10} />
            <span>K</span>
          </div>
        </div>

        {/* Divider for Desktop */}
        <div className="hidden md:block w-[1px] h-8 bg-[#E7E3F5] shrink-0" />

        {/* Center: Location Selector */}
        <div ref={locationMenuRef} className="relative shrink-0 md:w-48 px-2.5 py-1">
          <button
            type="button"
            onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
            className="w-full flex items-center justify-between text-left text-xs sm:text-[13px] font-medium text-[#1B1535] bg-[#EEE9E0]/30 md:bg-transparent py-1.5 px-2 md:p-0 rounded-lg cursor-pointer outline-none group"
          >
            <div className="flex items-center gap-1.5 truncate">
              <MapPin size={15} className="text-[#120D2B] shrink-0" />
              <span className="truncate">
                {selectedLocation === "All" ? "All Locations" : selectedLocation}
              </span>
            </div>
            <ChevronDown
              size={14}
              className={`text-[#6B6585] transition-transform duration-200 shrink-0 ml-1 ${
                isLocationDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Location Dropdown Menu */}
          {isLocationDropdownOpen && (
            <div className="absolute left-0 right-0 md:left-auto md:right-0 top-full mt-2 w-full md:w-56 bg-[#FFFCF7] rounded-xl border border-[#E7E3F5] shadow-lg p-1.5 z-30 max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-150">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B6585] px-2.5 py-1">
                Filter by Location
              </div>
              {COMMON_LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    onLocationChange(loc);
                    setIsLocationDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer text-left ${
                    selectedLocation === loc
                      ? "bg-[#120D2B]/8 text-[#120D2B] font-semibold"
                      : "text-[#1B1535] hover:bg-[#EEE9E0]/40"
                  }`}
                >
                  <span>{loc === "All" ? "All Locations" : loc}</span>
                  {selectedLocation === loc && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#120D2B]" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Submit Search Button */}
        <button
          type="button"
          onClick={onSubmitSearch}
          disabled={isLoading}
          className="h-9 sm:h-10 px-5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] text-xs sm:text-[13px] font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors shrink-0 cursor-pointer disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Search size={15} />
          )}
          <span>Search</span>
        </button>
      </div>

      {/* Suggested Search Prompts */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B6585]">
        <span className="text-[11px] font-bold text-[#1B1535] uppercase tracking-wider mr-1">
          Trending Roles:
        </span>
        {SEARCH_SUGGESTIONS.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => onSearchChange(role)}
            className="px-2.5 py-1 rounded-lg bg-[#FFFCF7] hover:bg-[#EEE9E0]/40 text-[#6B6585] hover:text-[#1B1535] border border-[#E7E3F5] text-[11px] font-medium transition-colors cursor-pointer"
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
}
