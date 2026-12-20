"use client";

import React from "react";
import { TrendingUp, Compass, ArrowRight } from "lucide-react";

interface CareerPathSuggestion {
  role: string;
  fit_score: number;
  reasoning: string;
}

interface CareerPathPanelProps {
  suggestions?: CareerPathSuggestion[];
}

export const CareerPathPanel: React.FC<CareerPathPanelProps> = ({ suggestions = [] }) => {
  if (!suggestions || suggestions.length === 0) {
    return null;
  }

  // Ensure sorted by fit_score descending
  const sortedSuggestions = [...suggestions].sort((a, b) => b.fit_score - a.fit_score);

  return (
    <div className="rounded-2xl bg-[#18181B] border border-[#28252D] p-6 space-y-4 shadow-xl">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#A63A5C]" /> Recommended Career Path Progression
        </h2>
        <p className="text-xs text-[#7E778B]">
          Optimal target roles mapped from your verified skill profile and experience trajectory.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sortedSuggestions.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl bg-[#0B0B0C] border border-[#28252D] hover:border-[#5F4A8B]/60 space-y-3 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#7E778B] font-mono">Rank #{idx + 1}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#5F4A8B]/30 border border-[#5F4A8B]/50 text-rose-300 text-xs font-black font-mono">
                {item.fit_score}% Fit
              </span>
            </div>

            <div className="space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-rose-300 transition-colors">
                {item.role}
              </h3>
              <p className="text-xs text-[#575163] leading-relaxed font-sans">{item.reasoning}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
