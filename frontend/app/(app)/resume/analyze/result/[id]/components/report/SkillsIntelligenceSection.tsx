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
        return "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]";
      case "Weak evidence":
        return "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35";
      default:
        return "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/50";
    }
  };

  return (
    <section id="skills" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#E6E1EC]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B]">
            Section 07
          </span>
          <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">Skills & Evidence Taxonomy</h2>
          <p className="text-xs text-[#7E778B] font-medium">
            Skills indexed versus verifiable project and work experience citation evidence
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right font-mono">
          24 <span className="text-xs text-[#7E778B] font-normal">Skills Parsed</span>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-1">
          <span className="text-[10.5px] text-[#7E778B] font-semibold">Total Skills Extracted</span>
          <div className="text-2xl font-bold font-mono text-navy-900">24</div>
          <span className="text-[10px] text-[#7E778B] font-medium">Across all sections</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#10B981]/30 shadow-2xs space-y-1">
          <span className="text-[10.5px] text-[#16A34A] font-bold">Strongly Evidenced</span>
          <div className="text-2xl font-bold font-mono text-[#10B981]">18</div>
          <span className="text-[10px] text-[#16A34A] font-medium">Multiple project citations</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#F59E0B]/30 shadow-2xs space-y-1">
          <span className="text-[10.5px] text-[#5F4A8B] font-bold">Weakly Evidenced</span>
          <div className="text-2xl font-bold font-mono text-[#F59E0B]">4</div>
          <span className="text-[10px] text-[#5F4A8B] font-medium">Mentioned without metric</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#FDF0F0] border border-[#F2D2D2]/50 shadow-2xs space-y-1">
          <span className="text-[10.5px] text-[#B74747] font-bold">Not Demonstrated</span>
          <div className="text-2xl font-bold font-mono text-[#DC2626]">2</div>
          <span className="text-[10px] text-[#B74747] font-medium">Missing supporting bullets</span>
        </div>
      </div>

      {/* Editorial Skill Rows */}
      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] divide-y divide-[#E6E1EC] shadow-2xs overflow-hidden">
        {SKILLS_EVIDENCE_DATA.map((item) => {
          const isExpanded = expandedSkill === item.skill;

          return (
            <div key={item.skill} className="transition-colors">
              <button
                onClick={() => setExpandedSkill(isExpanded ? null : item.skill)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-[#FFFFFF] transition-colors cursor-pointer"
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
                  <span className="text-[11px] text-[#7E778B] font-medium hidden sm:inline">
                    {item.evidence.length} evidence {item.evidence.length === 1 ? "point" : "points"}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#7E778B]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#7E778B]" />
                  )}
                </div>
              </button>

              {/* Expanded Evidence List */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-2 bg-[#FFFFFF] text-xs text-[#7E778B] space-y-2.5 border-t border-[#E6E1EC] animate-fade-in">
                  <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#7E778B]">
                    Verifiable Citations in Your Resume
                  </span>

                  <ul className="space-y-2 text-xs">
                    {item.evidence.map((ev, idx) => (
                      <li
                        key={idx}
                        className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-navy-900 font-mono text-[11px] flex items-center gap-2.5 shadow-2xs"
                      >
                        <span className="text-[#5F4A8B] font-bold">•</span>
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>

                  {item.level !== "Strong" && (
                    <div className="p-3 rounded-xl bg-[#FEF8D4] border border-[#E6E1EC]/35 text-[11px] text-[#5F4A8B] font-medium">
                      <strong>Hirevix. Recommendation:</strong> If you have utilized {item.skill} in production, add a bullet in Experience or Projects detailing the scale and outcomes.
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
