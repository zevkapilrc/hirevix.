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
    <section className="relative pt-8 sm:pt-10 pb-8 sm:pb-10 bg-page overflow-hidden text-center border-b border-line">
      {/* Subtle Porcelain Trellis Architectural Pattern Overlay */}
      <HeroPatternOverlay opacity={0.14} />

      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 mb-3.5 px-3 py-1 rounded-full bg-surface border border-line shadow-level-1">
          <span className="w-1.5 h-1.5 rounded-full bg-forest-900" />
          <span className="font-ui text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-ink-950">
            Hirevix Professional Design Library
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-2xl sm:text-4xl lg:text-[40px] font-bold text-ink-950 tracking-tight leading-[1.12] max-w-3xl mx-auto m-0">
          Choose a structured layout calibrated for readability.
        </h1>

        {/* Supporting text */}
        <p className="mt-3.5 sm:mt-4 text-base sm:text-lg font-body text-ink-700 max-w-2xl mx-auto leading-relaxed m-0">
          Professionally structured A4 templates engineered to parse cleanly across modern hiring systems without sacrificing human typography.
        </p>

        {/* Compact Search & Quick Tags Bar */}
        <div className="mt-8 max-w-xl mx-auto">
          {/* Search Input */}
          <div className="relative shadow-level-1 rounded-xl bg-surface border border-line focus-within:border-forest-900 focus-within:ring-2 focus-within:ring-forest-900/15 transition-all">
            <Search 
              size={18} 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" 
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search templates by role, style, or industry..."
              className="w-full pl-11 pr-4 py-3 bg-transparent rounded-xl text-xs font-ui text-ink-950 placeholder-ink-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-ui font-semibold text-ink-500 hover:text-ink-950 px-1.5 py-0.5 cursor-pointer border-none bg-transparent"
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
                  className={`px-3 py-1.5 text-xs font-ui font-semibold rounded-lg transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-forest-900 text-white border-forest-900 shadow-level-1"
                      : "bg-surface text-ink-700 border-line hover:border-forest-300 hover:text-ink-950"
                  }`}
                >
                  {tag.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-8 pt-6 border-t border-[#E6E1EC] flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-ui text-[#7E778B]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={15} className="text-[#246342]" />
            <span>100% ATS Compatible Syntax</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 size={15} className="text-[#28252D]" />
            <span>Human-Designed Architecture</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles size={15} className="text-[#F59E0B]" />
            <span>Instant Document Export</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap size={15} className="text-[#28252D]" />
            <span>Instant 1-Click Builder Sync</span>
          </div>
        </div>
      </div>
    </section>
  );
};
