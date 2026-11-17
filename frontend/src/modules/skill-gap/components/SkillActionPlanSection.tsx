"use client";

import React from "react";
import Link from "next/link";
import {
  Calendar,
  BookOpen,
  FolderGit2,
  Code,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Layers,
  ChevronRight,
  GitBranch
} from "lucide-react";
import { AnalyzedSkill } from "../types";

interface SkillActionPlanSectionProps {
  skills: AnalyzedSkill[];
  topGaps: AnalyzedSkill[];
  onSelectSkill: (skill: AnalyzedSkill) => void;
  targetRole: string;
}

export const SkillActionPlanSection: React.FC<SkillActionPlanSectionProps> = ({
  skills,
  topGaps,
  onSelectSkill,
  targetRole,
}) => {
  const gap1 = topGaps[0] || skills.find((s) => s.status === "missing") || skills[0];
  const gap2 = topGaps[1] || skills.find((s) => s.status === "needs_development") || skills[1];

  return (
    <section className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-8">
      {/* Header */}
      <div className="border-b border-[#E7E3F5] pb-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#EEE9E0] px-2 py-0.5 rounded-full border border-[#E7E3F5] flex items-center gap-1">
            <Sparkles size={11} />
            <span>Structured Execution</span>
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
          Your 4-Week Skill Gap Action Plan
        </h2>
        <p className="text-xs text-[#6B6585] mt-1">
          A sequenced execution roadmap to systematically convert high-priority gaps into verified resume achievements.
        </p>
      </div>

      {/* "What Should You Learn First?" Sequenced Recommendation (Section 28) */}
      <div className="bg-[#EEE9E0]/50 rounded-2xl p-5 border border-[#E7E3F5] space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#120D2B]/10 text-[#120D2B] flex items-center justify-center">
              <Layers size={15} />
            </div>
            <h3 className="text-sm font-extrabold text-[#1B1535]">
              What Should You Focus On First?
            </h3>
          </div>
          <span className="text-[10px] font-bold text-[#6B6585] uppercase tracking-wider">
            Sequenced by Dependency & Impact
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {topGaps.slice(0, 3).map((gap, idx) => (
            <div
              key={gap.id}
              onClick={() => onSelectSkill(gap)}
              className="bg-[#FFFCF7] rounded-xl p-3.5 border border-[#E7E3F5] hover:border-[#120D2B]/40 transition cursor-pointer space-y-2 group"
            >
              <div className="flex items-center justify-between">
                <span className="w-5 h-5 rounded-full bg-[#120D2B]/10 text-[#120D2B] font-extrabold text-xs flex items-center justify-center font-mono">
                  {idx + 1}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] bg-[#FAF8FF] px-2 py-0.5 rounded border border-[#DC2626]/20">
                  {gap.priority}
                </span>
              </div>

              <div>
                <h4 className="text-sm font-extrabold text-[#1B1535] group-hover:text-[#120D2B] transition">
                  {gap.name}
                </h4>
                <p className="text-[11px] text-[#6B6585] mt-0.5 leading-snug line-clamp-2">
                  {gap.whyItMatters}
                </p>
              </div>

              <div className="text-[10px] font-bold text-[#120D2B] flex items-center gap-1 pt-1">
                <span>Inspect Priority Rationale</span>
                <ChevronRight size={11} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Week Milestone Timeline (Section 27) */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6585]">
          Four-Week Milestone Progression
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Week 1 */}
          <div className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-4.5 space-y-3 flex flex-col justify-between hover:shadow-xs transition">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold font-mono text-[#120D2B] bg-[#EEE9E0] px-2 py-0.5 rounded border border-[#E7E3F5]">
                  WEEK 01
                </span>
                <span className="text-[10px] text-[#6B6585] font-bold uppercase">Foundation Gap</span>
              </div>
              <h4 className="text-sm font-extrabold text-[#1B1535]">
                {gap1?.name || "Core Framework"} Fundamentals
              </h4>
              <p className="text-xs text-[#6B6585] leading-relaxed">
                Complete core syntax, async patterns, and foundational tutorials with 100% active code replication.
              </p>
            </div>

            {gap1?.suggestedLearning ? (
              <a
                href={gap1.suggestedLearning.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <BookOpen size={12} />
                <span>Start Learning</span>
              </a>
            ) : (
              <button
                onClick={() => gap1 && onSelectSkill(gap1)}
                className="w-full py-2 px-3 rounded-xl bg-[#EEE9E0] hover:bg-[#E5DED3] text-[#1B1535] font-bold text-xs transition cursor-pointer"
              >
                Inspect Plan
              </button>
            )}
          </div>

          {/* Week 2 */}
          <div className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-4.5 space-y-3 flex flex-col justify-between hover:shadow-xs transition">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold font-mono text-[#6B6585] bg-[#EEE9E0] px-2 py-0.5 rounded border border-[#E7E3F5]">
                  WEEK 02
                </span>
                <span className="text-[10px] text-[#6B6585] font-bold uppercase">Production Tooling</span>
              </div>
              <h4 className="text-sm font-extrabold text-[#1B1535]">
                {gap2?.name || "MLOps & Docker"} Integration
              </h4>
              <p className="text-xs text-[#6B6585] leading-relaxed">
                Connect the core competency with containerization, API routing, and continuous integration tests.
              </p>
            </div>

            {gap2?.suggestedLearning ? (
              <a
                href={gap2.suggestedLearning.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <BookOpen size={12} />
                <span>Start Learning</span>
              </a>
            ) : (
              <button
                onClick={() => gap2 && onSelectSkill(gap2)}
                className="w-full py-2 px-3 rounded-xl bg-[#EEE9E0] hover:bg-[#E5DED3] text-[#1B1535] font-bold text-xs transition cursor-pointer"
              >
                Inspect Plan
              </button>
            )}
          </div>

          {/* Week 3 */}
          <div className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-4.5 space-y-3 flex flex-col justify-between hover:shadow-xs transition">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold font-mono text-[#6B6585] bg-[#EEE9E0] px-2 py-0.5 rounded border border-[#E7E3F5]">
                  WEEK 03
                </span>
                <span className="text-[10px] text-[#6B6585] font-bold uppercase">Evidence Creation</span>
              </div>
              <h4 className="text-sm font-extrabold text-[#1B1535]">
                Deploy End-to-End Capstone
              </h4>
              <p className="text-xs text-[#6B6585] leading-relaxed">
                Build a production-grade portfolio repository with complete README documentation, architecture diagrams, and tests.
              </p>
            </div>

            <Link
              href="/learning-hub?tab=projects"
              className="w-full py-2 px-3 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] font-bold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
            >
              <FolderGit2 size={12} />
              <span>Select Project</span>
            </Link>
          </div>

          {/* Week 4 */}
          <div className="bg-[#FFFCF7] rounded-2xl border border-[#E7E3F5] p-4.5 space-y-3 flex flex-col justify-between hover:shadow-xs transition">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold font-mono text-[#6B6585] bg-[#EEE9E0] px-2 py-0.5 rounded border border-[#E7E3F5]">
                  WEEK 04
                </span>
                <span className="text-[10px] text-[#6B6585] font-bold uppercase">Interview & Market</span>
              </div>
              <h4 className="text-sm font-extrabold text-[#1B1535]">
                Interview Arena & Job Match
              </h4>
              <p className="text-xs text-[#6B6585] leading-relaxed">
                Run AI technical mock interviews, add demonstrated bullet points to your resume, and submit targeted applications.
              </p>
            </div>

            <Link
              href={`/interview?role=${encodeURIComponent(targetRole)}`}
              className="w-full py-2 px-3 rounded-xl bg-[#FFFCF7] hover:bg-[#EEE9E0] text-[#1B1535] font-bold text-xs border border-[#E7E3F5] transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Code size={12} className="text-[#120D2B]" />
              <span>Mock Interview</span>
            </Link>
          </div>

        </div>
      </div>

      {/* Interactive Skill Roadmap (Section 29 & 30) */}
      <div className="pt-2 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch size={16} className="text-[#120D2B]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6585]">
              Interactive Career Roadmap Progression
            </h3>
          </div>
          <span className="text-[11px] text-[#6B6585]">
            Click any node to inspect details
          </span>
        </div>

        <div className="bg-[#EEE9E0]/50 rounded-2xl p-5 border border-[#E7E3F5] overflow-x-auto">
          <div className="flex items-center min-w-[700px] justify-between relative">
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-[#E7E3F5] -z-0" />

            {skills.slice(0, 7).map((skill, idx) => {
              const isStrong = skill.status === "strong";
              const isDev = skill.status === "developing";
              const isMissing = skill.status === "missing";

              return (
                <div
                  key={skill.id}
                  onClick={() => onSelectSkill(skill)}
                  className="relative z-10 flex flex-col items-center cursor-pointer group px-2"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                      isStrong
                        ? "bg-[#16A34A] text-[#FFFCF7] ring-4 ring-[#FAF8FF]"
                        : isDev
                        ? "bg-[#3D66A8] text-[#FFFCF7] ring-4 ring-[#FAF8FF]"
                        : isMissing
                        ? "bg-[#FFFCF7] text-[#6B6585] border-2 border-[#E7E3F5] group-hover:border-[#120D2B]"
                        : "bg-[#D97706] text-[#FFFCF7] ring-4 ring-[#FAF8FF]"
                    }`}
                  >
                    {isStrong ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <span className="font-mono text-[11px]">{idx + 1}</span>
                    )}
                  </div>

                  <span className="text-xs font-extrabold text-[#1B1535] mt-2 group-hover:text-[#120D2B] transition max-w-[100px] text-center truncate">
                    {skill.name}
                  </span>
                  <span className="text-[10px] text-[#6B6585] capitalize">
                    {skill.status.replace("_", " ")}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
