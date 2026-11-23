"use client";

import React from "react";
import { Check, FileEdit, AlertCircle } from "lucide-react";

interface SummaryEditorProps {
  summary: string;
  onChange: (updated: string) => void;
  onTriggerAI?: (currentText: string) => void;
  onAIImprove?: (text: string, onApply: (improved: string) => void) => void;
}

export function SummaryEditor({
  summary,
  onChange,
  onTriggerAI,
  onAIImprove,
}: SummaryEditorProps) {
  const words = summary.trim() ? summary.trim().split(/\s+/).filter(Boolean).length : 0;
  const chars = summary.length;

  const isIdealLength = words >= 35 && words <= 90;
  const isTooShort = words > 0 && words < 35;
  const isTooLong = words > 110;

  const handleAI = () => {
    if (onAIImprove) {
      onAIImprove(summary, onChange);
    } else if (onTriggerAI) {
      onTriggerAI(summary);
    }
  };

  return (
    <div className="space-y-3">
      {/* ── Top Bar: Label & Action ── */}
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
          Executive Career Summary
        </label>

        {(onAIImprove || onTriggerAI) && (
          <button
            type="button"
            onClick={handleAI}
            className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-[#F0ECFF] hover:bg-[#6941F5] text-[#6941F5] hover:text-white border border-[#6941F5]/25 text-xs font-semibold transition-all duration-150 cursor-pointer shadow-xs group"
            title="Enhance executive summary phrasing and impact"
          >
            <FileEdit size={11} className="text-[#6941F5] group-hover:text-white transition-colors" />
            <span>Refine Phrasing</span>
          </button>
        )}
      </div>

      {/* ── Textarea ── */}
      <div className="relative">
        <textarea
          rows={5}
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Results-oriented Software Engineer with 6+ years designing fault-tolerant distributed cloud services, high-throughput streaming pipelines, and leading cross-functional engineering teams..."
          className="w-full p-3 text-xs leading-relaxed rounded-lg bg-white border border-[#E2E8F0] focus:border-[#6941F5] focus:ring-1 focus:ring-[#6941F5]/20 text-[#17143F] outline-none transition-all placeholder:text-[#94A3B8] resize-y font-normal"
        />
      </div>

      {/* ── Below Editor Metrics & Relevance ── */}
      <div className="flex items-center justify-between text-[11px] text-[#64748B] px-0.5">
        <div className="flex items-center gap-2">
          <span>
            <strong className="font-semibold text-[#17143F]">{words}</strong> words ({chars} chars)
          </span>

          <span className="text-[#E2E8F0]">•</span>

          {isIdealLength ? (
            <span className="text-[#10B981] font-medium inline-flex items-center gap-1">
              <Check size={11} strokeWidth={2.5} /> Ideal length (35–90 words)
            </span>
          ) : isTooShort ? (
            <span className="text-amber-700 font-medium">
              Aim for 35+ words
            </span>
          ) : isTooLong ? (
            <span className="text-rose-600 font-medium">
              Consider condensing (100+ words)
            </span>
          ) : (
            <span className="text-[#64748B]">
              Recommended: 3–4 impactful sentences
            </span>
          )}
        </div>

        {/* ATS Relevance indicator */}
        <div className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-[#10B981] bg-[#F5FAF7] border border-[#A8E1CD] px-2 py-0.5 rounded-md">
          <span>ATS Readable</span>
        </div>
      </div>
    </div>
  );
}
