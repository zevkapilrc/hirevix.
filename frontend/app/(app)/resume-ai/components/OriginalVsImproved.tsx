"use client";

import React, { useState } from "react";
import { Sparkles, ArrowRight, Wand2, Check, Copy } from "lucide-react";
import type { ImprovementsData } from "@/src/modules/resume-ai/types";

interface OriginalVsImprovedProps {
  improvements: ImprovementsData;
  onFixWithAI?: (sectionType: string, content: string) => void;
}

export const OriginalVsImproved: React.FC<OriginalVsImprovedProps> = ({
  improvements,
  onFixWithAI,
}) => {
  const rewrites = improvements?.rewrites || {};
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const sectionsToDisplay = Object.entries(rewrites).filter(
    ([_, data]: [string, any]) => data && (data.original || data.rewritten)
  ) as Array<[string, { original: string; rewritten: string; reason: string }]>;

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (sectionsToDisplay.length === 0) {
    return (
      <div className="p-8 rounded-3xl bg-[#0C0C10] border border-white/10 text-center space-y-3">
        <Sparkles className="w-8 h-8 text-rose-400 mx-auto" />
        <h3 className="text-base font-bold text-white">STAR Rewrite Engine Ready</h3>
        <p className="text-xs text-[#7E778B] max-w-md mx-auto">
          Upload a resume with work experience or summary sections to generate side-by-side STAR methodology bullet rewrites.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-rose-400" />
            <h3 className="text-lg font-bold text-white">STAR Methodology Rewrites</h3>
          </div>
          <p className="text-xs text-[#7E778B]">
            Compare original resume snippets against STAR-optimized, recruiter-friendly versions.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {sectionsToDisplay.map(([secKey, rw]) => (
          <div key={secKey} className="p-6 rounded-3xl bg-[#0C0C10] border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                {secKey} Section Upgrade
              </span>

              {onFixWithAI && rw.original && (
                <button
                  onClick={() => onFixWithAI(secKey, rw.original)}
                  className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
                >
                  <Wand2 className="w-3.5 h-3.5" /> Fix with AI
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Original */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider block">
                  Original Text
                </span>
                <p className="text-[#575163] font-mono leading-relaxed">
                  {rw.original || "No content present."}
                </p>
              </div>

              {/* Improved */}
              <div className="p-4 rounded-2xl bg-[#000000]/15 border border-[#000000]/40 space-y-2 relative group">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                    STAR Recruiter Optimized
                  </span>

                  <button
                    onClick={() => handleCopy(rw.rewritten, secKey)}
                    className="text-[#7E778B] hover:text-white p-1 rounded transition-colors"
                    title="Copy rewrite"
                  >
                    {copiedKey === secKey ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <p className="text-white font-medium leading-relaxed">
                  {rw.rewritten || "Add content to generate rewrite."}
                </p>
              </div>
            </div>

            {rw.reason && (
              <p className="text-[11px] text-[#7E778B] italic bg-white/[0.01] p-3 rounded-xl border border-white/5">
                <strong>Why this change helps:</strong> {rw.reason}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
