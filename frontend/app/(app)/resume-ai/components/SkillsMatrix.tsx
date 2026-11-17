"use client";

import React, { useState } from "react";
import { Code2, AlertTriangle, CheckCircle2, Search } from "lucide-react";
import type { SkillsData } from "@/src/modules/resume-ai/types";

interface SkillsMatrixProps {
  skills: SkillsData;
}

export const SkillsMatrix: React.FC<SkillsMatrixProps> = ({ skills }) => {
  const [filter, setFilter] = useState("");
  const byCat = skills?.by_category || {};
  const totalCount = skills?.total_count || skills?.all_detected?.length || 0;

  const categories = Object.entries(byCat).filter(
    ([_, list]) => Array.isArray(list) && list.length > 0
  ) as Array<[string, string[]]>;

  const filteredCategories = categories.map(([cat, list]: [string, string[]]) => {
    if (!filter) return [cat, list] as [string, string[]];
    const filtered = list.filter((s: string) => s.toLowerCase().includes(filter.toLowerCase()));
    return [cat, filtered] as [string, string[]];
  }).filter(([_, list]) => list.length > 0);

  return (
    <div className="space-y-6">
      {/* Top Banner & Search */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-rose-400" />
            <h3 className="text-lg font-bold text-white">Categorized Skill Intelligence Matrix</h3>
          </div>
          <p className="text-xs text-slate-400">
            Automatically indexed across technical domains with context verification.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search skills..."
              className="pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#1B1535]"
            />
          </div>

          <span className="px-3.5 py-1 rounded-full bg-[#1B1535]/30 border border-[#1B1535]/50 text-rose-300 text-xs font-bold font-mono">
            {totalCount} Verified Skills
          </span>
        </div>
      </div>

      {/* Skills Grid */}
      {filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.map(([category, skillList]) => (
            <div key={category} className="p-5 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                  {category}
                </h4>
                <span className="text-[10px] text-slate-500 font-mono">
                  {skillList.length} skill(s)
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {skillList.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-slate-200 hover:border-rose-500/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-8 rounded-3xl bg-[#0C0C10] border border-white/10 text-center text-slate-400 text-xs">
          No skills matching &quot;{filter}&quot;.
        </div>
      )}
    </div>
  );
};
