"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Briefcase,
  BookmarkCheck,
  Split,
  Sparkles,
  MapPin,
  Target,
  Search,
  Code2,
  Palette,
  DollarSign,
  HeartPulse,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

interface JobWorkspaceHeaderProps {
  totalJobsCount: number;
  stronglyAlignedCount: number;
  targetRole: string;
  preferredLocations: string[];
  candidateExperience: string;
  rootView: "opportunities" | "tracker";
  onSelectView: (view: "opportunities" | "tracker") => void;
  savedJobsCount: number;
  compareCount: number;
  onOpenCompare: () => void;
  onSearchSubmit?: (query: string) => void;
  onCategorySelect?: (cat: string) => void;
}

export function JobWorkspaceHeader({
  totalJobsCount,
  stronglyAlignedCount,
  targetRole,
  preferredLocations,
  candidateExperience,
  rootView,
  onSelectView,
  savedJobsCount,
  compareCount,
  onOpenCompare,
  onSearchSubmit,
  onCategorySelect,
}: JobWorkspaceHeaderProps) {
  const [internalQuery, setInternalQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(internalQuery);
    }
  };

  return (
    <div className="space-y-6">
      {/* ── PANEL 5 HERO BANNER: FIND YOUR DREAM JOB ── */}
      <section className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#FFFFFF] via-[#F7F5F2] to-[#FFFFFF] border border-[#E6E1EC] p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Opportunity Intelligence</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#28252D] tracking-tight m-0">
              Find Your Dream Job
            </h1>

            <p className="text-base text-[#575163] leading-relaxed max-w-xl m-0">
              Discover opportunities that match your skills. Transparent match scores, keyword gap diagnostics, and direct recruiter alignment.
            </p>

            {/* Centered Pill Search Form */}
            <form onSubmit={handleSearch} className="pt-2 max-w-xl">
              <div className="flex items-center gap-2 p-1.5 bg-[#FFFFFF] rounded-full border border-[#E6E1EC] shadow-md shadow-[#5F4A8B]/5 focus-within:border-[#5F4A8B] transition-colors">
                <Search className="w-4 h-4 text-[#575163] ml-3 shrink-0" />
                <input
                  type="text"
                  value={internalQuery}
                  onChange={(e) => setInternalQuery(e.target.value)}
                  placeholder="Search jobs, tech stacks, or companies..."
                  className="w-full bg-transparent border-none outline-none text-xs sm:text-sm text-[#28252D] placeholder:text-[#575163] px-2 py-1.5 font-sans"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] active:bg-[#4D28C4] text-white text-xs font-semibold transition-all shrink-0 cursor-pointer border-none shadow-sm"
                >
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Right Visual Image: City Skyline */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[340px] aspect-[4/3] rounded-[20px] overflow-hidden border border-[#E6E1EC] bg-[#FFFFFF] shadow-md">
              <Image
                src="/marketing/jobs_skyline.png"
                alt="Find Jobs Skyline"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>

        {/* Popular Categories Row */}
        <div className="mt-8 pt-8 border-t border-[#E6E1EC] text-left">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#575163]">Popular Categories</span>
            <span className="text-xs text-[#5F4A8B] font-semibold">Over 10,000+ Verified Positions</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: "Technology", count: "2.5k+ jobs", icon: Code2, query: "Software Engineer" },
              { label: "Design", count: "1.8k+ jobs", icon: Palette, query: "Product Designer" },
              { label: "Finance", count: "1.2k+ jobs", icon: DollarSign, query: "Financial Analyst" },
              { label: "Healthcare", count: "1.1k+ jobs", icon: HeartPulse, query: "Healthcare" },
              { label: "Sales & Growth", count: "1.5k+ jobs", icon: TrendingUp, query: "Sales" },
            ].map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (onCategorySelect) onCategorySelect(cat.query);
                    if (onSearchSubmit) onSearchSubmit(cat.query);
                  }}
                  className="flex flex-col items-center justify-center p-4 rounded-[18px] bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 shadow-2xs hover:shadow-sm transition-all text-center group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E8DFF0] text-[#5F4A8B] flex items-center justify-center mb-2.5 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors">
                    {cat.label}
                  </span>
                  <span className="text-[10px] text-[#575163] mt-0.5">{cat.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── View Switcher & Context Bar ── */}
      <section className="bg-[#FFFFFF] rounded-[20px] border border-[#E6E1EC] p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectView("opportunities")}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer border-none ${
              rootView === "opportunities"
                ? "bg-[#5F4A8B] text-white shadow-sm"
                : "bg-[#FFFFFF] text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] border border-[#E6E1EC]"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>All Opportunities ({totalJobsCount})</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView("tracker")}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer border-none ${
              rootView === "tracker"
                ? "bg-[#5F4A8B] text-white shadow-sm"
                : "bg-[#FFFFFF] text-[#575163] hover:text-[#28252D] hover:bg-[#FFFFFF] border border-[#E6E1EC]"
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>Saved & Applied ({savedJobsCount})</span>
          </button>

          {compareCount > 0 && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="px-4 py-2 rounded-full bg-[#E8DFF0] text-[#5F4A8B] border border-[#E6E1EC] text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Split className="w-3.5 h-3.5" />
              <span>Compare Matrix ({compareCount}/3)</span>
            </button>
          )}
        </div>

        {/* Profile Context Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
            <Target className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span>Target:</span>
            <strong className="text-[#28252D] font-semibold">{targetRole}</strong>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163]">
            <MapPin className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span>Location:</span>
            <strong className="text-[#28252D] font-semibold">{preferredLocations?.[0] || "Remote / India"}</strong>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{stronglyAlignedCount} High Matches</span>
          </div>
        </div>
      </section>
    </div>
  );
}
