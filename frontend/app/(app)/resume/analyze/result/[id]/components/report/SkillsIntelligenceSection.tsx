"use client";

import React, { useState } from "react";
import { Check, AlertTriangle, X, ChevronDown, ChevronUp, Layers, Award, Sparkles } from "lucide-react";
import { SKILLS_EVIDENCE_DATA } from "../../data/mockReportData";

interface SkillsIntelligenceSectionProps {
  onViewEvidenceModal?: (skill: string, evidence: string[]) => void;
}

export function SkillsIntelligenceSection({ onViewEvidenceModal }: SkillsIntelligenceSectionProps) {
  const [expandedSkill, setExpandedSkill] = useState<string | null>("Python");

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "Strong":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "Weak evidence":
        return "bg-amber-50 text-amber-800 border-amber-200";
      default:
        return "bg-rose-50 text-rose-800 border-rose-200";
    }
  };

  return (
    <section id="skills" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-slate-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
            Section 07
          </span>
          <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">Skills & Evidence Taxonomy</h2>
          <p className="text-xs text-[#6B6585] font-medium">
            Skills indexed versus verifiable project and work experience citation evidence
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right font-mono">
          24 <span className="text-xs text-[#6B6585] font-normal">Skills Parsed</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10.5px] text-[#6B6585] font-semibold">Total Skills Extracted</span>
          <div className="text-2xl font-bold font-mono text-navy-900">24</div>
          <span className="text-[10px] text-[#6B6585] font-medium">Across all sections</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#10B981]/30 shadow-2xs space-y-1">
          <span className="text-[10.5px] text-[#16A34A] font-bold">Strongly Evidenced</span>
          <div className="text-2xl font-bold font-mono text-[#10B981]">18</div>
          <span className="text-[10px] text-[#16A34A] font-medium">Multiple project citations</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#F59E0B]/30 shadow-2xs space-y-1">
          <span className="text-[10.5px] text-[#D97706] font-bold">Weakly Evidenced</span>
          <div className="text-2xl font-bold font-mono text-[#F59E0B]">4</div>
          <span className="text-[10px] text-[#D97706] font-medium">Mentioned without metric</span>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 shadow-2xs space-y-1">
          <span className="text-[10.5px] text-rose-800 font-bold">Not Demonstrated</span>
          <div className="text-2xl font-bold font-mono text-[#DC2626]">2</div>
          <span className="text-[10px] text-rose-700 font-medium">Missing supporting bullets</span>
        </div>
      </div>

      {/* Editorial Skill Rows */}
      <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 shadow-2xs overflow-hidden">
        {SKILLS_EVIDENCE_DATA.map((item) => {
          const isExpanded = expandedSkill === item.skill;

          return (
            <div key={item.skill} className="transition-colors">
              <button
                onClick={() => setExpandedSkill(isExpanded ? null : item.skill)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#FAF8FF] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-navy-900">{item.skill}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getLevelBadge(
                      item.level
                    )}`}
                  >
                    {item.level}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-[#6B6585] font-medium hidden sm:inline">
                    {item.evidence.length} evidence {item.evidence.length === 1 ? "point" : "points"}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#6B6585]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#6B6585]" />
                  )}
                </div>
              </button>

              {/* Expanded Evidence List */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-2 bg-[#FAF8FF] text-xs text-[#6B6585] space-y-2.5 border-t border-slate-200 animate-fade-in">
                  <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#6B6585]">
                    Verifiable Citations in Your Resume
                  </span>

                  <ul className="space-y-2 text-xs">
                    {item.evidence.map((ev, idx) => (
                      <li
                        key={idx}
                        className="p-3 rounded-xl bg-white border border-slate-200 text-navy-900 font-mono text-[11px] flex items-center gap-2.5 shadow-2xs"
                      >
                        <span className="text-[#6941F5] font-bold">•</span>
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>

                  {item.level !== "Strong" && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 font-medium">
                      <strong>Hyrevix Recommendation:</strong> If you have utilized {item.skill} in production, add a bullet in Experience or Projects detailing the scale and outcomes.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
