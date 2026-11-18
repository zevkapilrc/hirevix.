"use client";

import React, { useState } from "react";
import { Search, Sparkles, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

interface TemplatesHeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onQuickFilter: (tag: string) => void;
  activeQuickTag: string;
}

const QUICK_TAGS = [
  { id: "all", label: "All Templates" },
  { id: "professional", label: "Professional" },
  { id: "modern", label: "Modern" },
  { id: "creative", label: "Creative" },
  { id: "minimal", label: "Minimal" },
  { id: "executive", label: "Executive" },
  { id: "ats-friendly", label: "ATS-Friendly" },
  { id: "student", label: "Student" },
  { id: "tech", label: "Tech" },
  { id: "academic", label: "Academic" },
];

export const TemplatesHero: React.FC<TemplatesHeroProps> = ({
  searchQuery,
  onSearchChange,
  onQuickFilter,
  activeQuickTag,
}) => {
  return (
    <section className="relative pt-12 sm:pt-16 pb-10 sm:pb-12 bg-[#FFFFFF] overflow-hidden text-center border-b border-slate-200">
      {/* Calibrated 18% Black Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} />

      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-3.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-slate-200 shadow-2xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
          <span className="font-ui text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-[#17143F]">
            Hirevix Professional Design Library
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-navy-900 tracking-tight leading-[1.1] max-w-3xl mx-auto m-0">
          Build a resume that gets noticed.
        </h1>

        {/* Supporting text */}
        <p className="mt-3.5 sm:mt-4 text-base sm:text-lg font-body text-[#6B6585] max-w-2xl mx-auto leading-relaxed m-0">
          Choose from professionally designed, ATS-friendly templates built for modern careers. Real documents engineered to pass recruiter screeners and land interviews.
        </p>

        {/* Compact Search & Quick Tags Bar */}
        <div className="mt-8 max-w-xl mx-auto">
          {/* Search Input */}
          <div className="relative shadow-xs rounded-xl bg-white border border-[#D9CDD6] focus-within:border-[#2B5A8F] focus-within:ring-2 focus-within:ring-[#2B5A8F]/20 transition-all">
            <Search 
              size={18} 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B6585]" 
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search templates by role, style, or industry..."
              className="w-full pl-11 pr-4 py-3 bg-transparent rounded-xl text-xs font-ui text-navy-900 placeholder-[#6B6585] focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-ui font-semibold text-[#6B6585] hover:text-navy-900 px-1.5 py-0.5 cursor-pointer border-none bg-transparent"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Filter Tag Buttons (8px radius) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {QUICK_TAGS.map((tag) => {
              const isActive = activeQuickTag === tag.id;
              return (
                <button
                  key={tag.id}
                  onClick={() => onQuickFilter(tag.id)}
                  className={`px-3 py-1 text-xs font-ui font-semibold rounded-lg transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-[#6941F5] text-white border-[#6941F5] shadow-xs"
                      : "bg-[#FFFFFF] text-[#6B6585] border-slate-200 hover:border-[#E7E3F5] hover:text-navy-900"
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-ui text-[#6B6585]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-[#246342]" />
            <span>100% ATS Compatible Syntax</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={15} className="text-[#17143F]" />
            <span>Human-Designed Architecture</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles size={15} className="text-[#F59E0B]" />
            <span>Instant Document Export</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap size={15} className="text-[#17143F]" />
            <span>Instant 1-Click Builder Sync</span>
          </div>
        </div>
      </div>
    </section>
  );
};
