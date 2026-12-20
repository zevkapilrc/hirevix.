"use client";

import React from "react";
import { Key, Target, AlertCircle, CheckCircle2 } from "lucide-react";
import type { FullAnalysisResult } from "@/src/modules/resume-ai/types";

interface KeywordAnalysisProps {
  data: FullAnalysisResult;
  hasJobDescription?: boolean;
}

export const KeywordAnalysis: React.FC<KeywordAnalysisProps> = ({ data, hasJobDescription }) => {
  const jobMatch = data.job_match || ({} as any);
  const explanations = data.scoreExplanations || {};
  const kwExp = explanations.keywordStrength;

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-rose-400" />
            <h3 className="text-lg font-bold text-white">Keyword Intelligence & ATS Match</h3>
          </div>
          <p className="text-xs text-[#7E778B]">
            {hasJobDescription
              ? "Matched strictly against the provided job description requirements."
              : "Resume-only keyword density evaluation. Provide a Job Description for exact match analysis."}
          </p>
        </div>

        <span className="px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-rose-300">
          {hasJobDescription ? "Mode 2: Job Description Match" : "Mode 1: General Tech Keywords"}
        </span>
      </div>

      {/* Mode Warning if no JD */}
      {!hasJobDescription && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3 text-xs text-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Job description was not provided during upload. Showing general technical keyword coverage. Upload with a Job Description for 1:1 match matrix.
          </span>
        </div>
      )}

      {/* Verified Positives & Concerns */}
      {kwExp && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Positives */}
          <div className="p-5 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Matched Industry Keywords
            </span>
            {kwExp.positives.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-[#575163]">
                {kwExp.positives.map((pos, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{pos}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#7E778B] italic">No specific keyword matches found.</p>
            )}
          </div>

          {/* Negatives / Recommendations */}
          <div className="p-5 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> Missing Keywords
            </span>
            {kwExp.negatives.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-[#575163]">
                {kwExp.negatives.map((neg, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{neg}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-emerald-400 italic">Good keyword density.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
