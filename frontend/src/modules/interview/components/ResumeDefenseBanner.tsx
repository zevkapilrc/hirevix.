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
    <div className="bg-[#FFFFFF] rounded-3xl border border-[#E7E3F5] p-6 sm:p-7 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E3F5] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#28252D] bg-[#F7F5F2] px-2 py-0.5 rounded-full border border-[#E7E3F5] flex items-center gap-1">
              <FileText size={11} />
              <span>Resume Project Defense</span>
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-[#575163] tracking-tight">
            Anticipate Questions on Your Actual Projects
          </h3>
          <p className="text-xs text-[#7E778B]">
            Synthesized from projects and experience bullets in your Hirevix. profile and uploaded resume.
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
                  ? "bg-[#5F4A8B] text-white shadow-2xs"
                  : "bg-[#F7F5F2]/60 text-[#7E778B] hover:bg-[#F7F5F2] border border-[#E7E3F5]"
              }`}
            >
              {q.projectOrExperience}
            </button>
          ))}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-[#F7F5F2]/40 p-4.5 rounded-2xl border border-[#E7E3F5] space-y-3 text-xs">
        <div>
          <span className="font-extrabold text-[#575163] block mb-1">
            Expected Technical Interrogation:
          </span>
          <p className="text-sm font-extrabold text-[#575163] leading-snug italic">
            &ldquo;{currentQ.question}&rdquo;
          </p>
        </div>

        <div className="pt-2 border-t border-[#E7E3F5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-[#7E778B] text-[11px]">
            <strong className="text-[#575163]">Why Interviewers Probe This: </strong>{currentQ.whyAsked}
          </p>

          <span className="font-bold text-[#5F4A8B] hover:text-[#49376F] hover:underline flex items-center gap-1 cursor-pointer shrink-0 self-end sm:self-auto">
            <span>Practice Defense Answer</span>
            <ChevronRight size={13} />
          </span>
        </div>
      </div>
    </div>
  );
};
