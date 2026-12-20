"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, BookOpen, FolderGit2, Briefcase, Sparkles, CheckCircle2, ChevronRight } from "lucide-react";
import { AnalyzedSkill } from "../types";

interface PriorityGapsSectionProps {
  priorityGaps: AnalyzedSkill[];
  onSelectSkill: (skill: AnalyzedSkill) => void;
}

export const PriorityGapsSection: React.FC<PriorityGapsSectionProps> = ({
  priorityGaps,
  onSelectSkill,
}) => {
  if (priorityGaps.length === 0) {
    return (
      <section className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 text-[#16A34A]">
          <CheckCircle2 size={24} className="text-[#16A34A] shrink-0" />
          <div>
            <h3 className="text-base font-extrabold text-[#575163]">
              No Major Critical Gaps Detected
            </h3>
            <p className="text-xs text-[#7E778B] mt-0.5">
              Hirevix. found no unaddressed required skills based on your verified evidence. Explore advanced production specializations below.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E3F5] pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-full border border-[#E7E3F5]">
              Immediate Focus
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#575163] tracking-tight">
            Your Highest-Priority Skill Gaps
          </h2>
          <p className="text-xs text-[#7E778B] mt-1">
            Prioritized by target career criticality and verifiable evidence shortfall. Address these first to unlock the most job requisitions.
          </p>
        </div>
      </div>

      {/* Grid of Priority Gaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {priorityGaps.map((skill, index) => {
          const isCritical = skill.priority === "critical";

          return (
            <div
              key={skill.id}
              className={`rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between space-y-4 hover:shadow-sm ${
                isCritical
                  ? "bg-[#FAF8FF]/60 border-[#DC2626]/30 hover:border-[#DC2626]/50"
                  : "bg-[#FAF8FF]/60 border-[#D97706]/30 hover:border-[#D97706]/50"
              }`}
            >
              {/* Card Top: Sequence, Skill Name, Priority Badge */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#7E778B]">
                      0{index + 1}
                    </span>
                    <span className="text-[11px] font-bold text-[#7E778B] px-2 py-0.5 rounded-md bg-[#FFFFFF] border border-[#E7E3F5]">
                      {skill.category}
                    </span>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                      isCritical
                        ? "bg-[#FFFFFF] text-[#DC2626] border-[#DC2626]/30"
                        : "bg-[#FFFFFF] text-[#5F4A8B] border-[#D97706]/30"
                    }`}
                  >
                    <AlertTriangle size={11} />
                    <span>{skill.priority} Priority</span>
                  </span>
                </div>

                <div>
                  <h3
                    onClick={() => onSelectSkill(skill)}
                    className="text-lg font-extrabold text-[#575163] tracking-tight hover:text-[#28252D] cursor-pointer transition flex items-center gap-1.5"
                  >
                    <span>{skill.name}</span>
                    <ChevronRight size={16} className="text-[#7E778B]" />
                  </h3>
                  <p className="text-xs text-[#7E778B] mt-1 leading-relaxed">
                    {skill.whyItMatters}
                  </p>
                </div>

                {/* State & Rationale */}
                <div className="bg-[#FFFFFF]/90 rounded-xl p-3 border border-[#E7E3F5] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#7E778B] font-medium">Current Status:</span>
                    <span className="font-bold text-[#DC2626]">
                      {skill.status === "missing" ? "No evidence found" : "Needs Development"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#7E778B] font-medium">Target Requirement:</span>
                    <span className="font-bold text-[#575163]">{skill.targetRequirement}</span>
                  </div>
                  <div className="pt-1.5 border-t border-[#E7E3F5] text-[11px] text-[#7E778B] leading-snug">
                    <span className="font-semibold text-[#575163]">Why Priority: </span>
                    {skill.priorityRationale}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                {skill.suggestedLearning && (
                  <a
                    href={skill.suggestedLearning.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white font-bold transition shadow-xs cursor-pointer"
                  >
                    <BookOpen size={12} />
                    <span>Learn {skill.name}</span>
                    <span className="bg-white/20 text-[9px] px-1.5 py-0.2 rounded font-mono">
                      FREE
                    </span>
                  </a>
                )}

                {skill.suggestedProject && (
                  <button
                    onClick={() => onSelectSkill(skill)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] font-bold border border-[#E7E3F5] transition cursor-pointer"
                  >
                    <FolderGit2 size={12} className="text-[#28252D]" />
                    <span>Build Project</span>
                  </button>
                )}

                <Link
                  href={`/jobs?keyword=${encodeURIComponent(skill.name)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#7E778B] hover:text-[#575163] font-medium border border-[#E7E3F5] transition cursor-pointer"
                >
                  <Briefcase size={12} />
                  <span>View Jobs</span>
                </Link>

                <button
                  onClick={() => onSelectSkill(skill)}
                  className="ml-auto text-xs font-bold text-[#5F4A8B] hover:text-[#49376F] hover:underline cursor-pointer flex items-center gap-0.5"
                >
                  <span>Details</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
