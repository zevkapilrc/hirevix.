"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  RefreshCw,
  Search,
  Sparkles,
  FileText,
  Target,
  GraduationCap,
  Mic,
  ShieldCheck,
  Briefcase,
} from "lucide-react";

interface CareerRadarHeaderProps {
  lastUpdatedText: string;
  isRefreshing: boolean;
  onRefresh: () => void;
  onOpenHelix?: () => void;
}

export function CareerRadarHeader({
  lastUpdatedText,
  isRefreshing,
  onRefresh,
  onOpenHelix,
}: CareerRadarHeaderProps) {
  return (
    <div className="w-full bg-[#FFFFFF] border-b border-[#E8E5E0] sticky top-0 z-30 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Brand Badge & Status */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium text-sm text-[#28252D] tracking-tight">
              Career path
            </span>
          </div>

          <span className="text-[#575163] hidden sm:inline">|</span>

          <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#7E778B]">
            <ShieldCheck size={13} className="text-emerald-600" />
            <span>AI insight</span>
            <span className="text-[#575163]">•</span>
            <span className="text-[11px] text-[#7E778B]">Updated {lastUpdatedText}</span>
          </div>
        </div>

        {/* Center/Right: Quick Actions & Refresh */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Quick Action Navigation Buttons */}
          <div className="hidden lg:flex items-center gap-1 bg-[#F6F5F2] p-1 rounded-xl border border-[#E8E5E0]">
            <Link
              href="/resume-ai"
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#575163] hover:text-[#5F4A8B] hover:bg-[#FFFFFF] transition flex items-center gap-1 no-underline"
            >
              <FileText size={12} className="text-[#7E778B]" />
              <span>Resume health</span>
            </Link>

            <Link
              href="/jobs"
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#575163] hover:text-[#5F4A8B] hover:bg-[#FFFFFF] transition flex items-center gap-1 no-underline"
            >
              <Briefcase size={12} className="text-[#7E778B]" />
              <span>Job matches</span>
            </Link>

            <Link
              href="/learning-hub"
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#575163] hover:text-[#5F4A8B] hover:bg-[#FFFFFF] transition flex items-center gap-1 no-underline"
            >
              <GraduationCap size={12} className="text-[#7E778B]" />
              <span>Skill gaps</span>
            </Link>

            <Link
              href="/interview"
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#575163] hover:text-[#5F4A8B] hover:bg-[#FFFFFF] transition flex items-center gap-1 no-underline"
            >
              <Mic size={12} className="text-[#7E778B]" />
              <span>Interview readiness</span>
            </Link>
          </div>

          {/* Refresh Radar Button */}
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E6E1EC] text-[#575163] text-xs font-medium transition flex items-center gap-1.5 shadow-2xs cursor-pointer disabled:opacity-50"
            title="Refresh career path and recommendations"
          >
            <RefreshCw
              size={12}
              className={`text-[#28252D] ${isRefreshing ? "animate-spin" : ""}`}
            />
            <span>{isRefreshing ? "Refreshing…" : "Refresh"}</span>
          </button>

          {/* Ask AI Copilot Button */}
          {onOpenHelix && (
            <button
              type="button"
              onClick={onOpenHelix}
              className="px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#E5DED3] border border-[#E6E1EC] text-[#28252D] text-xs font-medium transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Sparkles size={12} className="text-[#B39A72]" />
              <span>Ask Hirevix. AI</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
