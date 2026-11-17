"use client";

import React from "react";
import { CheckCircle2, AlertTriangle, AlertCircle, HelpCircle, ChevronRight, FileText, UserCheck, BookOpen, FolderGit2, ArrowRight } from "lucide-react";
import { AnalyzedSkill, SkillStatus, SkillPriority } from "../types";

interface SkillMatrixTableProps {
  skills: AnalyzedSkill[];
  onSelectSkill: (skill: AnalyzedSkill) => void;
}

export const SkillMatrixTable: React.FC<SkillMatrixTableProps> = ({
  skills,
  onSelectSkill,
}) => {
  if (skills.length === 0) {
    return (
      <div className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-8 text-center space-y-2">
        <p className="text-sm font-bold text-[#1B1535]">No skills match your active filters.</p>
        <p className="text-xs text-[#6B6585]">
          Try resetting your search query or selecting a different status/priority filter.
        </p>
      </div>
    );
  }

  const renderStatusBadge = (status: SkillStatus) => {
    switch (status) {
      case "strong":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30">
            <CheckCircle2 size={12} className="text-[#16A34A]" />
            <span>Strong</span>
          </span>
        );
      case "developing":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FAF8FF] text-[#3D66A8] border border-[#3D66A8]/30">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3D66A8]" />
            <span>Developing</span>
          </span>
        );
      case "needs_development":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/30">
            <AlertTriangle size={12} className="text-[#D97706]" />
            <span>Needs Dev</span>
          </span>
        );
      case "missing":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#EEE9E0] text-[#6B6585] border border-[#E7E3F5]">
            <AlertCircle size={12} className="text-[#6B6585]" />
            <span>No Evidence</span>
          </span>
        );
    }
  };

  const renderPriorityBadge = (priority: SkillPriority) => {
    switch (priority) {
      case "critical":
        return (
          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-[#FAF8FF] text-[#DC2626] border border-[#DC2626]/30">
            Critical
          </span>
        );
      case "high":
        return (
          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/30">
            High
          </span>
        );
      case "medium":
        return (
          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#EEE9E0] text-[#6B6585] border border-[#E7E3F5]">
            Medium
          </span>
        );
      case "low":
        return (
          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#FFFCF7] text-[#6B6585] border border-[#E7E3F5]">
            Low
          </span>
        );
    }
  };

  const renderEvidenceIcons = (skill: AnalyzedSkill) => {
    if (skill.evidence.length === 0) {
      return (
        <span className="text-[11px] text-[#6B6585] italic">No sources</span>
      );
    }

    return (
      <div className="flex items-center gap-1" title={`${skill.evidence.length} evidence sources found`}>
        {skill.evidence.some((e) => e.sourceType === "resume") && (
          <span className="w-5 h-5 rounded bg-[#FAF8FF] text-[#16A34A] border border-[#16A34A]/30 flex items-center justify-center text-[10px]" title="Resume evidence">
            <FileText size={10} />
          </span>
        )}
        {skill.evidence.some((e) => e.sourceType === "project") && (
          <span className="w-5 h-5 rounded bg-[#FAF8FF] text-[#3D66A8] border border-[#3D66A8]/30 flex items-center justify-center text-[10px]" title="Project evidence">
            <FolderGit2 size={10} />
          </span>
        )}
        {skill.evidence.some((e) => e.sourceType === "learning") && (
          <span className="w-5 h-5 rounded bg-[#E7E3F5] text-[#120D2B] border border-[#B39A72]/40 flex items-center justify-center text-[10px]" title="Learning module completed">
            <BookOpen size={10} />
          </span>
        )}
        {skill.evidence.some((e) => e.sourceType === "self_assessed") && (
          <span className="w-5 h-5 rounded bg-[#FAF8FF] text-[#D97706] border border-[#D97706]/30 flex items-center justify-center text-[10px]" title="Self-assessed">
            <UserCheck size={10} />
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* ── DESKTOP TABLE VIEW (Section 14) ── */}
      <div className="hidden lg:block bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#EEE9E0]/60 border-b border-[#E7E3F5] text-[11px] font-bold uppercase tracking-wider text-[#6B6585]">
                <th className="py-3.5 px-5">Skill & Category</th>
                <th className="py-3.5 px-4">Current Evidence</th>
                <th className="py-3.5 px-4">Target Requirement</th>
                <th className="py-3.5 px-4">Gap Magnitude</th>
                <th className="py-3.5 px-4">Competency Status</th>
                <th className="py-3.5 px-4">Priority</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7E3F5] text-xs">
              {skills.map((skill) => (
                <tr
                  key={skill.id}
                  onClick={() => onSelectSkill(skill)}
                  className="hover:bg-[#EEE9E0]/30 transition cursor-pointer group"
                >
                  {/* Skill & Category */}
                  <td className="py-3.5 px-5">
                    <div className="space-y-0.5">
                      <span className="font-extrabold text-[#1B1535] group-hover:text-[#120D2B] transition">
                        {skill.name}
                      </span>
                      <span className="block text-[10px] font-medium text-[#6B6585]">
                        {skill.category}
                      </span>
                    </div>
                  </td>

                  {/* Current Evidence */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#6B6585]">
                        {skill.currentLevel}
                      </span>
                      {renderEvidenceIcons(skill)}
                    </div>
                  </td>

                  {/* Target Requirement */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block font-medium ${
                        skill.targetRequirement === "Required"
                          ? "text-[#1B1535] font-bold"
                          : "text-[#6B6585]"
                      }`}
                    >
                      {skill.targetRequirement}
                    </span>
                  </td>

                  {/* Gap Magnitude */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-block font-semibold ${
                        skill.gapMagnitude === "Large"
                          ? "text-[#DC2626]"
                          : skill.gapMagnitude === "Moderate"
                          ? "text-[#D97706]"
                          : skill.gapMagnitude === "Low"
                          ? "text-[#3D66A8]"
                          : "text-[#16A34A]"
                      }`}
                    >
                      {skill.gapMagnitude}
                    </span>
                  </td>

                  {/* Competency Status */}
                  <td className="py-3.5 px-4">
                    {renderStatusBadge(skill.status)}
                  </td>

                  {/* Priority */}
                  <td className="py-3.5 px-4">
                    {renderPriorityBadge(skill.priority)}
                  </td>

                  {/* Action */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSkill(skill);
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFFCF7] group-hover:bg-[#120D2B] text-[#6B6585] group-hover:text-[#FFFCF7] font-bold text-[11px] border border-[#E7E3F5] group-hover:border-[#120D2B] transition cursor-pointer shadow-2xs"
                    >
                      <span>Action Center</span>
                      <ChevronRight size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── MOBILE / TABLET RESPONSIVE CARDS VIEW (Section 55 & 56) ── */}
      <div className="block lg:hidden space-y-3">
        {skills.map((skill) => (
          <div
            key={skill.id}
            onClick={() => onSelectSkill(skill)}
            className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-4.5 space-y-3 shadow-xs hover:border-[#120D2B]/40 transition cursor-pointer"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-[#6B6585] uppercase tracking-wider block">
                  {skill.category}
                </span>
                <h4 className="text-base font-extrabold text-[#1B1535]">
                  {skill.name}
                </h4>
              </div>
              <div className="flex items-center gap-1.5">
                {renderPriorityBadge(skill.priority)}
                {renderStatusBadge(skill.status)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs bg-[#EEE9E0]/50 p-2.5 rounded-xl border border-[#E7E3F5]">
              <div>
                <span className="text-[10px] text-[#6B6585] block font-medium">Current Level:</span>
                <span className="font-bold text-[#1B1535]">{skill.currentLevel}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#6B6585] block font-medium">Target Requirement:</span>
                <span className="font-bold text-[#1B1535]">{skill.targetRequirement}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-[#6B6585] font-medium">Evidence:</span>
                {renderEvidenceIcons(skill)}
              </div>
              <span className="text-xs font-bold text-[#120D2B] flex items-center gap-1">
                <span>View Details</span>
                <ArrowRight size={12} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
