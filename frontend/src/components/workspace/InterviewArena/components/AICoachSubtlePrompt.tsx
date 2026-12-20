"use client";

import React from "react";
import { Sparkles, ArrowRight, MessageSquare } from "lucide-react";

interface Props {
  insightText?: string;
  targetRole?: string;
  onAskAI: (prompt?: string) => void;
}

export function AICoachSubtlePrompt({
  insightText = "Based on your recent practice, system design is your biggest opportunity.",
  targetRole = "Machine Learning / AI Engineer",
  onAskAI,
}: Props) {
  const PROMPT_CHIPS = [
    "Why is my score low?",
    "How can I improve system design?",
    "What questions should I practice?",
    `Am I ready for an ${targetRole} interview?`,
  ];

  return (
    <div className="w-full bg-[#FFFFFF] rounded-xl border border-[#E5E2DC] p-5 sm:p-6 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#5F4A8B]/10 text-white flex items-center justify-center shrink-0">
            <Sparkles size={16} />
          </div>
          <div>
            <div className="text-[12px] font-medium text-[#28252D]">
              Hirevix. AI
            </div>
            <p className="text-[14px] text-[#28252D] mt-0.5 m-0 font-normal">
              &ldquo;{insightText}&rdquo;
            </p>
          </div>
        </div>

        <button
          onClick={() => onAskAI()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#28252D] text-[13px] font-medium border border-[#E6E1EC] transition-colors shadow-2xs shrink-0 cursor-pointer"
        >
          <MessageSquare size={14} className="text-[#28252D]" />
          <span>Ask Hirevix. AI</span>
        </button>
      </div>

      {/* Suggested prompt chips */}
      <div className="flex flex-wrap items-center gap-2 mt-4 pt-3.5 border-t border-[#E5E2DC]">
        <span className="text-[11px] font-medium text-[#7E778B] mr-1">
          Suggestions:
        </span>
        {PROMPT_CHIPS.map((chip) => (
          <button
            key={chip}
            onClick={() => onAskAI(chip)}
            className="text-[12px] text-[#4B5563] bg-[#FFFFFF]/80 hover:bg-[#FFFFFF] hover:text-[#28252D] px-2.5 py-1 rounded-md border border-[#E5E2DC] transition-colors cursor-pointer"
          >
            {chip}
          </button>
        ))}
      </div>
    </div>
  );
}
