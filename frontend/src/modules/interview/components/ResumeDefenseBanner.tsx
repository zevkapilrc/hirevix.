"use client";

import React, { useState } from "react";
import { FileText, Sparkles, ChevronRight, HelpCircle, CheckCircle2 } from "lucide-react";
import { ResumeDefenseQuestion } from "../types";

interface ResumeDefenseBannerProps {
  questions: ResumeDefenseQuestion[];
  onPracticeQuestion?: (q: ResumeDefenseQuestion) => void;
}

export const ResumeDefenseBanner: React.FC<ResumeDefenseBannerProps> = ({
  questions,
  onPracticeQuestion,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (questions.length === 0) return null;

  const currentQ = questions[selectedIdx];

  return (
    <div className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-6 sm:p-7 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E3F5] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#EEE9E0] px-2 py-0.5 rounded-full border border-[#E7E3F5] flex items-center gap-1">
              <FileText size={11} />
              <span>Resume Project Defense</span>
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#1B1535] tracking-tight">
            Anticipate Questions on Your Actual Projects
          </h3>
          <p className="text-xs text-[#6B6585]">
            Synthesized from projects and experience bullets in your Hirevix profile and uploaded resume.
          </p>
        </div>

        {/* Project Selector Pills */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto overflow-x-auto max-w-full">
          {questions.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => setSelectedIdx(idx)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer whitespace-nowrap ${
                selectedIdx === idx
                  ? "bg-[#120D2B] text-[#FFFCF7] shadow-2xs"
                  : "bg-[#EEE9E0]/60 text-[#6B6585] hover:bg-[#EEE9E0] border border-[#E7E3F5]"
              }`}
            >
              {q.projectOrExperience}
            </button>
          ))}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-[#EEE9E0]/40 p-4.5 rounded-2xl border border-[#E7E3F5] space-y-3 text-xs">
        <div>
          <span className="font-extrabold text-[#1B1535] block mb-1">
            Expected Technical Interrogation:
          </span>
          <p className="text-sm font-extrabold text-[#1B1535] leading-snug italic">
            &ldquo;{currentQ.question}&rdquo;
          </p>
        </div>

        <div className="pt-2 border-t border-[#E7E3F5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-[#6B6585] text-[11px]">
            <strong className="text-[#1B1535]">Why Interviewers Probe This: </strong>{currentQ.whyAsked}
          </p>

          <span className="font-bold text-[#120D2B] hover:text-[#0A1F5C] hover:underline flex items-center gap-1 cursor-pointer shrink-0 self-end sm:self-auto">
            <span>Practice Defense Answer</span>
            <ChevronRight size={13} />
          </span>
        </div>
      </div>
    </div>
  );
};
