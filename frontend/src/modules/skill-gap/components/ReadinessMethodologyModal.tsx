"use client";

import React from "react";
import { X, ShieldAlert, CheckCircle2, HelpCircle, FileText, UserCheck, BookOpen, FolderGit2, Info } from "lucide-react";

interface ReadinessMethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetRole: string;
}

export const ReadinessMethodologyModal: React.FC<ReadinessMethodologyModalProps> = ({
  isOpen,
  onClose,
  targetRole,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E3F5] pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#EEE9E0] px-2.5 py-0.5 rounded-full border border-[#E7E3F5] flex items-center gap-1">
                <HelpCircle size={11} />
                <span>Methodology & Transparency</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
              How Career Readiness is Calculated
            </h2>
            <p className="text-xs text-[#6B6585]">
              Understanding the Hirevix competency benchmarking model for {targetRole}.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#EEE9E0] hover:bg-[#E5DED3] text-[#6B6585] hover:text-[#1B1535] flex items-center justify-center transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Critical Transparency Notice */}
        <div className="bg-[#FAF8FF]/80 border border-[#D97706]/30 rounded-2xl p-4 flex items-start gap-3 text-[#D97706]">
          <ShieldAlert size={20} className="text-[#D97706] shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed space-y-1">
            <p className="font-bold text-[#D97706]">
              Not a Guarantee of Employment
            </p>
            <p className="text-[#D97706]/90">
              This score represents an internal competency benchmark based strictly on detectable evidence within your Hirevix profile, resume, and learning history. It does not calculate hiring probability or market guarantees, as real hiring decisions involve interview dynamics, portfolio evaluation, and company culture fit.
            </p>
          </div>
        </div>

        {/* Section 1: Inputs */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6585]">
            1. Evidence Inputs Analyzed
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl border border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-start gap-2.5">
              <FileText size={16} className="text-[#120D2B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#1B1535] block">Resume Analysis</span>
                <span className="text-[#6B6585] text-[11px] leading-snug block">
                  Extracted technical skills, work experience bullet points, and demonstrated achievements.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-start gap-2.5">
              <UserCheck size={16} className="text-[#120D2B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#1B1535] block">Career Profile</span>
                <span className="text-[#6B6585] text-[11px] leading-snug block">
                  Self-assessed skills, declared proficiency tiers, and career interest domains.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-start gap-2.5">
              <BookOpen size={16} className="text-[#120D2B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#1B1535] block">Learning History</span>
                <span className="text-[#6B6585] text-[11px] leading-snug block">
                  Completed Hirevix modules, quizzes, and external certified courses logged.
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-[#E7E3F5] bg-[#EEE9E0]/40 flex items-start gap-2.5">
              <FolderGit2 size={16} className="text-[#120D2B] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#1B1535] block">Portfolio Projects</span>
                <span className="text-[#6B6585] text-[11px] leading-snug block">
                  Production code repositories, architecture complexity, and hands-on deliverables.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Status Definitions */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6585]">
            2. Skill Status Definitions
          </h3>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-xl border border-[#16A34A]/30 bg-[#FAF8FF]/70 flex items-start gap-2">
              <CheckCircle2 size={14} className="text-[#16A34A] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#16A34A]">Strong:</span>
                <span className="text-[#16A34A]/90 ml-1">
                  Multiple corroborating evidence sources verified (e.g. resume bullet + real project or learning completion).
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl border border-[#3D66A8]/30 bg-[#FAF8FF]/70 flex items-start gap-2">
              <Info size={14} className="text-[#3D66A8] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#3D66A8]">Developing:</span>
                <span className="text-[#3D66A8]/90 ml-1">
                  Partial evidence found or ongoing coursework recorded; practical production depth still emerging.
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl border border-[#D97706]/30 bg-[#FAF8FF]/70 flex items-start gap-2">
              <Info size={14} className="text-[#D97706] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#D97706]">Needs Development:</span>
                <span className="text-[#D97706]/90 ml-1">
                  Single mention or beginner proficiency detected for a skill requiring intermediate or advanced mastery.
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl border border-[#E7E3F5] bg-[#EEE9E0]/50 flex items-start gap-2">
              <Info size={14} className="text-[#6B6585] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#1B1535]">No Evidence Found:</span>
                <span className="text-[#6B6585] ml-1">
                  No verifiable record in your current resume or profile. We do NOT assume you never learned it — simply that we cannot verify it yet.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Priority Model */}
        <div className="space-y-2 text-xs text-[#6B6585] leading-relaxed border-t border-[#E7E3F5] pt-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B6585]">
            3. Prioritization Model
          </h3>
          <p>
            Gaps are prioritized based on role criticality (Required vs Strongly Recommended) and the magnitude of the verified gap. Critical gaps are core competencies that employers non-negotiably filter on in initial screening.
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-[#E7E3F5] pt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] text-[#FFFCF7] text-xs font-bold transition cursor-pointer"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
