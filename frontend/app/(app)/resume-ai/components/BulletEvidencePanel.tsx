"use client";

import React, { useState } from "react";
import { Sparkles, ChevronDown, ChevronUp, CheckCircle, AlertTriangle, HelpCircle } from "lucide-react";

interface BulletAnalysisItem {
  bullet: string;
  has_metric: boolean;
  metric_type: string | null;
  strength: "weak" | "moderate" | "strong";
  rewrite_suggestion: string;
}

interface BulletEvidencePanelProps {
  bullets?: BulletAnalysisItem[];
}

export const BulletEvidencePanel: React.FC<BulletEvidencePanelProps> = ({ bullets = [] }) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  if (!bullets || bullets.length === 0) {
    return null;
  }

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <div className="rounded-2xl bg-[#18181B] border border-[#51607A] p-6 space-y-4 shadow-xl">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#A63A5C]" /> Bullet-by-Bullet Evidence Audit
          </h2>
          <p className="text-xs text-slate-400">
            Evaluating quantifiable impact metrics (%, $, scale, time) and STAR rewrite suggestions.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-[#6941F5]/30 border border-[#6941F5]/50 text-rose-300 text-xs font-semibold font-mono">
          {bullets.length} Bullets Analyzed
        </span>
      </div>

      <div className="space-y-3">
        {bullets.map((item, idx) => {
          const isExpanded = expandedIndex === idx;
          const strengthColor =
            item.strength === "strong"
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
              : item.strength === "moderate"
              ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
              : "bg-rose-500/10 text-rose-400 border-rose-500/30";

          return (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#0B0B0C] border border-[#51607A] space-y-2.5 transition-all"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border uppercase tracking-wider ${strengthColor}`}>
                      {item.strength}
                    </span>
                    {item.has_metric && item.metric_type && (
                      <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-slate-300">
                        Metric: {item.metric_type}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed font-sans">{item.bullet}</p>
                </div>

                {item.rewrite_suggestion && (
                  <button
                    onClick={() => toggleExpand(idx)}
                    className="px-3 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#51607A] text-slate-300 text-xs font-medium flex items-center gap-1 shrink-0 transition-all"
                  >
                    {isExpanded ? "Hide Rewrite" : "View Rewrite"}
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>

              {/* Expandable Rewrite Suggestion */}
              {isExpanded && item.rewrite_suggestion && (
                <div className="p-3.5 rounded-xl bg-[#6941F5]/20 border border-[#6941F5]/40 space-y-1 text-xs mt-2">
                  <span className="text-[11px] font-bold text-rose-300 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-rose-400" /> STAR Quantified Rewrite Suggestion:
                  </span>
                  <p className="text-slate-200 font-mono text-[11px] leading-relaxed pt-1">
                    &quot;{item.rewrite_suggestion}&quot;
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
