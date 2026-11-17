"use client";

import React, { useState } from "react";
import { Target, CheckCircle2, AlertCircle, Sparkles, ArrowRight } from "lucide-react";

interface JDMatchData {
  provided: boolean;
  overall_score: number;
  matched_requirements: string[];
  partial_matches: string[];
  missing_requirements: string[];
}

interface JDMatchPanelProps {
  jdMatch?: JDMatchData;
  onAddJD?: (jdText: string) => void;
}

export const JDMatchPanel: React.FC<JDMatchPanelProps> = ({ jdMatch, onAddJD }) => {
  const [jdInput, setJdInput] = useState("");
  const [showInputModal, setShowInputModal] = useState(false);

  const provided = jdMatch?.provided || false;
  const overallScore = jdMatch?.overall_score || 0;
  const matched = jdMatch?.matched_requirements || [];
  const partial = jdMatch?.partial_matches || [];
  const missing = jdMatch?.missing_requirements || [];

  const handleAddSubmit = () => {
    if (onAddJD && jdInput.trim()) {
      onAddJD(jdInput.trim());
      setShowInputModal(false);
    }
  };

  // Render CTA Card if no Job Description was provided
  if (!provided) {
    return (
      <div className="rounded-2xl bg-[#18181B] border border-[#51607A] p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-base font-bold text-white flex items-center justify-center sm:justify-start gap-2">
            <Target className="w-5 h-5 text-[#A63A5C]" /> Want 1:1 Job Description Matching?
          </h3>
          <p className="text-xs text-slate-400 max-w-xl">
            Paste a target Job Description to generate a semantic match score, matched requirements, and missing skills diff.
          </p>
        </div>

        {!showInputModal ? (
          <button
            onClick={() => setShowInputModal(true)}
            className="px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#B42318] text-white text-xs font-bold flex items-center gap-2 shadow-lg shrink-0 transition-all"
          >
            <Sparkles className="w-4 h-4" /> Add Job Description
          </button>
        ) : (
          <div className="w-full sm:w-auto space-y-2">
            <textarea
              value={jdInput}
              onChange={(e) => setJdInput(e.target.value)}
              placeholder="Paste Job Description here..."
              rows={3}
              className="w-full sm:w-80 p-3 rounded-xl bg-[#0B0B0C] border border-[#51607A] text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#6941F5]"
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddSubmit}
                className="flex-1 py-2 rounded-lg bg-[#6941F5] hover:bg-[#B42318] text-white text-xs font-semibold"
              >
                Analyze Match
              </button>
              <button
                onClick={() => setShowInputModal(false)}
                className="py-2 px-3 rounded-lg bg-[#27272A] text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Render JD Match Breakdown if JD was provided
  return (
    <div className="rounded-2xl bg-[#18181B] border border-[#51607A] p-6 space-y-6 shadow-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Target className="w-5 h-5 text-[#A63A5C]" /> Target Job Description Match
          </h2>
          <p className="text-xs text-slate-400">
            Semantic embedding similarity against supplied target job requirements.
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Match Score</span>
          <span className="text-3xl font-black text-white">{overallScore}%</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Matched Requirements */}
        <div className="space-y-3 p-4 rounded-xl bg-[#0B0B0C] border border-[#51607A]">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/10 pb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Matched ({matched.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {matched.map((req, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 text-xs font-medium">
                {req}
              </span>
            ))}
          </div>
        </div>

        {/* Partial Matches */}
        <div className="space-y-3 p-4 rounded-xl bg-[#0B0B0C] border border-[#51607A]">
          <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/10 pb-2">
            <Sparkles className="w-4 h-4 text-amber-300" /> Partial ({partial.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {partial.map((req, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-200 text-xs font-medium">
                {req}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Requirements */}
        <div className="space-y-3 p-4 rounded-xl bg-[#0B0B0C] border border-[#51607A]">
          <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-white/10 pb-2">
            <AlertCircle className="w-4 h-4 text-rose-400" /> Missing ({missing.length})
          </span>
          <div className="flex flex-wrap gap-1.5">
            {missing.map((req, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-300 text-xs font-medium">
                {req}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
