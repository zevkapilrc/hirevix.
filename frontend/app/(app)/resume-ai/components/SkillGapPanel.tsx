"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, ArrowUpRight, Target, Brain } from "lucide-react";

interface SkillGapData {
  matched_skills?: string[];
  missing_skills?: string[];
  adjacent_skills_to_learn?: string[];
}

interface SkillGapPanelProps {
  skillGap?: SkillGapData;
}

export const SkillGapPanel: React.FC<SkillGapPanelProps> = ({ skillGap = {} }) => {
  const [activeTab, setActiveTab] = useState<"matched" | "missing" | "adjacent">("matched");

  const matched = skillGap.matched_skills || [];
  const missing = skillGap.missing_skills || [];
  const adjacent = skillGap.adjacent_skills_to_learn || [];

  return (
    <div className="rounded-2xl bg-[#18181B] border border-[#28252D] p-6 space-y-4 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-[#A63A5C]" /> Skill Gap & Capability Visual Diff
          </h2>
          <p className="text-xs text-[#7E778B]">
            Comparing verified resume skills against industry target role expectations.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-1.5 bg-[#0B0B0C] p-1 rounded-xl border border-[#28252D]">
          <button
            onClick={() => setActiveTab("matched")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "matched"
                ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                : "text-[#7E778B] hover:text-white"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> Matched ({matched.length})
          </button>
          <button
            onClick={() => setActiveTab("missing")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "missing"
                ? "bg-rose-500/20 border border-rose-500/40 text-rose-400"
                : "text-[#7E778B] hover:text-white"
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" /> Missing ({missing.length})
          </button>
          <button
            onClick={() => setActiveTab("adjacent")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeTab === "adjacent"
                ? "bg-[#5F4A8B]/40 border border-[#5F4A8B]/60 text-rose-300"
                : "text-[#7E778B] hover:text-white"
            }`}
          >
            <Brain className="w-3.5 h-3.5" /> Adjacent ({adjacent.length})
          </button>
        </div>
      </div>

      {/* Skill List Content */}
      <div className="pt-2">
        {activeTab === "matched" && (
          <div className="flex flex-wrap gap-2">
            {matched.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {skill}
              </span>
            ))}
          </div>
        )}

        {activeTab === "missing" && (
          <div className="flex flex-wrap gap-2">
            {missing.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 text-rose-400" /> {skill}
              </span>
            ))}
          </div>
        )}

        {activeTab === "adjacent" && (
          <div className="flex flex-wrap gap-2">
            {adjacent.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-[#5F4A8B]/20 border border-[#5F4A8B]/40 text-rose-200 text-xs font-medium flex items-center gap-1.5"
              >
                <ArrowUpRight className="w-3.5 h-3.5 text-rose-400" /> {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
