"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  FileText,
  UserCheck,
  BookOpen,
  FolderGit2,
  Briefcase,
  ExternalLink,
  Code,
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Check,
  ChevronRight,
  HelpCircle
} from "lucide-react";
import { AnalyzedSkill, SkillStatus, SkillPriority } from "../types";

interface SkillDetailDrawerProps {
  skill: AnalyzedSkill | null;
  onClose: () => void;
  targetRole: string;
  onUpdateSelfAssessment?: (skillName: string, level: string) => void;
}

export const SkillDetailDrawer: React.FC<SkillDetailDrawerProps> = ({
  skill,
  onClose,
  targetRole,
  onUpdateSelfAssessment,
}) => {
  const [selfAssessmentLevel, setSelfAssessmentLevel] = useState<string>("");
  const [assessmentSaved, setAssessmentSaved] = useState(false);

  if (!skill) return null;

  const handleSaveSelfAssessment = (level: string) => {
    setSelfAssessmentLevel(level);
    setAssessmentSaved(true);
    if (onUpdateSelfAssessment) {
      onUpdateSelfAssessment(skill.name, level);
    }
    setTimeout(() => setAssessmentSaved(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl bg-[#FFFFFF] h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-6 border-b border-[#E7E3F5] flex items-start justify-between gap-4 sticky top-0 bg-[#FFFFFF] z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#7E778B] bg-[#F7F5F2] px-2 py-0.5 rounded">
                {skill.category}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-full border border-[#E7E3F5]">
                {targetRole} Benchmark
              </span>
            </div>

            <h2 className="text-2xl font-extrabold text-[#575163] tracking-tight">
              {skill.name}
            </h2>

            <div className="flex items-center gap-2 pt-1 text-xs">
              <span className="text-[#7E778B]">Requirement:</span>
              <span className="font-bold text-[#575163]">{skill.targetRequirement}</span>
              <span className="text-[#7E778B]">•</span>
              <span className="text-[#7E778B]">Gap:</span>
              <span className="font-bold text-[#DC2626]">{skill.gapMagnitude}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F7F5F2] hover:bg-[#E5DED3] text-[#7E778B] hover:text-[#575163] flex items-center justify-center transition cursor-pointer shrink-0"
          >
            <X size={16} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-6 flex-1">
          
          {/* Status & Priority Badge Banner */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#F7F5F2]/40 border border-[#E7E3F5] space-y-1">
              <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider block">
                Current Status
              </span>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  skill.status === "strong" ? "bg-[#16A34A]" :
                  skill.status === "developing" ? "bg-[#5F4A8B]" :
                  skill.status === "needs_development" ? "bg-[#D97706]" : "bg-[#575163]"
                }`} />
                <span className="text-sm font-extrabold text-[#575163] capitalize">
                  {skill.status === "missing" ? "No Evidence Found" : skill.status.replace("_", " ")}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7F5F2]/40 border border-[#E7E3F5] space-y-1">
              <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider block">
                Priority Ranking
              </span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold text-[#DC2626] capitalize">
                  {skill.priority} Priority
                </span>
              </div>
            </div>
          </div>

          {/* Section: Why it matters & Where it is used (Section 16 & 18) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7E778B]">
              Role Context & Application
            </h3>
            <div className="bg-[#F7F5F2]/40 rounded-2xl p-4 border border-[#E7E3F5] space-y-3 text-xs leading-relaxed">
              <div>
                <span className="font-bold text-[#575163] block mb-1">Why it matters for {targetRole}:</span>
                <p className="text-[#7E778B]">{skill.whyItMatters}</p>
              </div>

              <div className="pt-2 border-t border-[#E7E3F5]">
                <span className="font-bold text-[#575163] block mb-1">Where it is used in production:</span>
                <p className="text-[#7E778B]">{skill.whereItIsUsed}</p>
              </div>

              {skill.priorityRationale && (
                <div className="pt-2 border-t border-[#E7E3F5]">
                  <span className="font-bold text-[#575163] block mb-1">Why this Priority is assigned:</span>
                  <p className="text-[#7E778B]">{skill.priorityRationale}</p>
                </div>
              )}
            </div>
          </div>

          {/* Section: Evidence Breakdown (Section 11 & 12) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#7E778B]">
                Verifiable Evidence Breakdown
              </h3>
              <span className="text-[11px] font-mono text-[#7E778B]">
                Confidence: <strong className="text-[#575163]">{skill.confidence}</strong>
              </span>
            </div>

            {skill.evidence.length > 0 ? (
              <div className="space-y-2">
                {skill.evidence.map((ev, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-[#16A34A]/30 bg-[#FAF8FF]/70 flex items-start gap-3 text-xs"
                  >
                    <div className="w-6 h-6 rounded-md bg-[#FFFFFF] text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5 border border-[#16A34A]/30">
                      {ev.sourceType === "resume" && <FileText size={12} />}
                      {ev.sourceType === "project" && <FolderGit2 size={12} />}
                      {ev.sourceType === "learning" && <BookOpen size={12} />}
                      {ev.sourceType === "self_assessed" && <UserCheck size={12} />}
                    </div>
                    <div className="flex-1 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#16A34A] capitalize">
                          {ev.sourceType.replace("_", " ")}: {ev.sourceName}
                        </span>
                        {ev.verified && (
                          <span className="text-[10px] font-bold text-[#16A34A] bg-[#FFFFFF] px-2 py-0.2 rounded-full border border-[#16A34A]/30">
                            Verified
                          </span>
                        )}
                      </div>
                      <p className="text-[#16A34A]/90 text-[11px] leading-snug">
                        {ev.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#F7F5F2]/50 border border-[#E7E3F5] rounded-2xl p-4 space-y-3 text-xs">
                <div className="flex items-center gap-2 text-[#575163] font-bold">
                  <AlertCircle size={16} className="text-[#7E778B]" />
                  <span>No supporting evidence found</span>
                </div>
                <p className="text-[#7E778B] text-[11px] leading-relaxed">
                  Hirevix. could not detect verifiable records of <strong>{skill.name}</strong> in your uploaded resume, active projects, or completed learning modules.
                </p>

                <div className="pt-2 border-t border-[#E7E3F5] space-y-1.5 text-[11px]">
                  <span className="font-bold text-[#575163] block">Recommended evidence building:</span>
                  <ul className="list-disc pl-4 space-y-1 text-[#7E778B]">
                    <li>Complete the free curated learning resource below.</li>
                    <li>Build and deploy the recommended production project.</li>
                    <li>Add the completed project and bullet points to your resume.</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Self-Assessment Quick Widget (Section 37) */}
            <div className="bg-[#F7F5F2]/40 rounded-2xl p-4 border border-[#E7E3F5] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#575163]">
                  Self-Assess Your Comfort
                </span>
                <span className="text-[10px] uppercase font-bold text-[#5F4A8B] bg-[#FFFFFF] px-2 py-0.5 rounded border border-[#D97706]/30">
                  Self-Assessed Label
                </span>
              </div>
              <p className="text-[11px] text-[#7E778B] leading-snug">
                Already have experience with {skill.name} not reflected in your resume? Set your comfort level to adjust your profile:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
                {["Basic", "With Guidance", "Comfortable", "Advanced"].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => handleSaveSelfAssessment(tier)}
                    className={`py-1.5 px-2 rounded-lg font-bold text-[11px] transition border cursor-pointer ${
                      selfAssessmentLevel === tier
                        ? "bg-[#5F4A8B] text-white border-[#28252D]"
                        : "bg-[#FFFFFF] text-[#7E778B] border-[#E7E3F5] hover:bg-[#F7F5F2]"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              {assessmentSaved && (
                <div className="text-[11px] font-bold text-[#16A34A] flex items-center gap-1 animate-in fade-in">
                  <Check size={12} />
                  <span>Logged as self-assessed competency</span>
                </div>
              )}
            </div>
          </div>

          {/* Section: Job Market Signal (Section 19 & 20) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7E778B]">
              Aggregated Job Market Signal
            </h3>
            <div className="bg-[#F7F5F2]/40 rounded-2xl p-4 border border-[#E7E3F5] flex items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <span className="text-[11px] text-[#7E778B] font-medium block">
                  {skill.marketDemandNote || `Required across active ${targetRole} positions.`}
                </span>
                {skill.relevantJobsCount && (
                  <div className="flex items-center gap-1.5 text-[#575163] font-extrabold text-sm">
                    <Briefcase size={14} className="text-[#28252D]" />
                    <span>~{skill.relevantJobsCount} matching openings in Hirevix. database</span>
                  </div>
                )}
              </div>

              <Link
                href={`/jobs?keyword=${encodeURIComponent(skill.name)}`}
                className="shrink-0 px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] font-bold border border-[#E7E3F5] text-xs transition flex items-center gap-1 cursor-pointer"
              >
                <span>View Jobs</span>
                <ExternalLink size={12} />
              </Link>
            </div>
          </div>

          {/* Section: Curated Free Learning & Projects (Section 21, 22, 23) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7E778B]">
              Next Action: Close This Gap
            </h3>

            {/* Learning Resource Card */}
            {skill.suggestedLearning ? (
              <div className="p-4 rounded-2xl border border-[#E7E3F5] bg-[#FFFFFF] space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                        Recommended Learning
                      </span>
                      <span className="text-[9px] font-mono font-bold text-[#16A34A] bg-[#FFFFFF] px-1.5 py-0.2 rounded border border-[#16A34A]/30">
                        FREE
                      </span>
                    </div>
                    <h4 className="text-sm font-extrabold text-[#575163]">
                      {skill.suggestedLearning.title}
                    </h4>
                    <p className="text-xs text-[#7E778B]">
                      By {skill.suggestedLearning.provider} • Duration: {skill.suggestedLearning.duration}
                    </p>
                  </div>
                </div>

                <a
                  href={skill.suggestedLearning.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <BookOpen size={14} />
                  <span>Start Free Learning</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            ) : (
              <div className="p-4 rounded-2xl border border-[#E7E3F5] bg-[#FFFFFF] text-xs text-[#7E778B]">
                Explore our full <Link href="/learning-hub" className="text-[#28252D] font-bold underline">Learning Hub</Link> for structured tracks covering {skill.name}.
              </div>
            )}

            {/* Project Recommendation Card */}
            {skill.suggestedProject && (
              <div className="p-4 rounded-2xl border border-[#E7E3F5] bg-[#F7F5F2]/40 space-y-3">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-[#7E778B] uppercase tracking-wider">
                    Hands-On Project To Build Evidence
                  </span>
                  <h4 className="text-sm font-extrabold text-[#575163]">
                    {skill.suggestedProject.title}
                  </h4>
                  <p className="text-xs text-[#7E778B]">
                    Estimated scope: ~{skill.suggestedProject.estimatedHours} hours • Production Ready Spec
                  </p>
                </div>

                <Link
                  href="/learning-hub?tab=projects"
                  className="w-full py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] font-bold text-xs border border-[#E7E3F5] transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FolderGit2 size={14} className="text-[#28252D]" />
                  <span>View Project Blueprint</span>
                </Link>
              </div>
            )}
          </div>

          {/* Section: Signature Skill Journey (Section 26) */}
          <div className="p-4 rounded-2xl bg-[#F7F5F2]/40 border border-[#E7E3F5] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7E778B] block">
              Hirevix. Competency Journey
            </span>
            <div className="flex items-center justify-between text-[10px] font-bold text-[#7E778B] overflow-x-auto py-1 gap-1">
              <span className={`px-2 py-1 rounded ${skill.status === "missing" ? "bg-[#F7F5F2] text-[#575163]" : "bg-[#F7F5F2]/60"}`}>
                1. Missing
              </span>
              <ChevronRight size={12} className="text-[#7E778B] shrink-0" />
              <span className="px-2 py-1 rounded bg-[#F7F5F2]/60">2. Learn</span>
              <ChevronRight size={12} className="text-[#7E778B] shrink-0" />
              <span className="px-2 py-1 rounded bg-[#F7F5F2]/60">3. Practice</span>
              <ChevronRight size={12} className="text-[#7E778B] shrink-0" />
              <span className="px-2 py-1 rounded bg-[#F7F5F2]/60">4. Build</span>
              <ChevronRight size={12} className="text-[#7E778B] shrink-0" />
              <span className={`px-2 py-1 rounded ${skill.status === "strong" ? "bg-[#FFFFFF] text-[#16A34A]" : "bg-[#F7F5F2]/60"}`}>
                5. Verified
              </span>
            </div>
          </div>

        </div>

        {/* Footer CTAs: Interview Practice & Resume Integration (Section 24 & 25) */}
        <div className="p-5 border-t border-[#E7E3F5] bg-[#F7F5F2]/50 flex flex-wrap items-center justify-between gap-3 sticky bottom-0 z-10">
          <Link
            href={`/interview?role=${encodeURIComponent(skill.name)}`}
            className="flex-1 py-2.5 px-3 rounded-xl bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#575163] text-xs font-bold border border-[#E7E3F5] transition text-center cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Code size={13} className="text-[#28252D]" />
            <span>Practice Interview</span>
          </Link>

          <Link
            href="/resume-ai"
            className="flex-1 py-2.5 px-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold transition text-center cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Sparkles size={13} />
            <span>Update Resume</span>
          </Link>
        </div>

      </div>
    </div>
  );
};
