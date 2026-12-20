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

  const pct = Math.min(100, Math.round((words / 90) * 100));

  return (
    <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] shadow-[0_1px_3px_rgba(20,31,25,0.04)] p-3.5 space-y-3">
      {/* ── Top Bar: Label & Action ── */}
      <div className="flex items-center justify-between pb-1.5 border-b border-[#ECFEFF]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-3.5 rounded-full bg-[#0891B2]" />
          <label className="text-[10.5px] font-bold uppercase tracking-wider text-[#28252D]">
            Executive Summary
          </label>
        </div>

        {(onAIImprove || onTriggerAI) && (
          <button
            type="button"
            onClick={handleAI}
            className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg bg-[#ECFEFF] hover:bg-[#CFFAFE] text-[#0E7490] border border-[#A5F3FC] text-[11px] font-bold transition-all duration-150 cursor-pointer"
            title="Enhance executive summary phrasing and impact"
          >
            <FileEdit size={11} className="text-[#0E7490]" />
            <span>Refine Phrasing</span>
          </button>
        )}
      </div>

      {/* ── Textarea ── */}
      <div className="relative">
        <textarea
          rows={6}
          value={summary}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Results-oriented Software Engineer with 6+ years designing fault-tolerant distributed cloud services, high-throughput streaming pipelines, and leading cross-functional engineering teams..."
          className="w-full p-3 text-xs leading-relaxed rounded-xl bg-[#F7FAF9] focus:bg-[#FFFFFF] border border-[#E6E1EC] focus:border-[#5F4A8B] focus:ring-2 focus:ring-[#5F4A8B]/10 text-[#28252D] outline-none transition-all placeholder:text-[#94A3B8] resize-y font-normal"
        />
      </div>

      {/* ── Live Word Sweet-Spot Meter ── */}
      <div className="space-y-1.5">
        <div className="h-1.5 w-full rounded-full bg-[#F7F5F2] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              isIdealLength ? "bg-emerald-500" : isTooLong ? "bg-amber-500" : "bg-[#5F4A8B]"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#7E778B]">
          <div className="flex items-center gap-2">
            <span>
              <strong className="font-bold text-[#28252D] tabular-nums">{words}</strong> words
            </span>
            <span className="text-[#E6E1EC]">•</span>
            {isIdealLength ? (
              <span className="text-[#287A55] font-semibold inline-flex items-center gap-1">
                <Check size={11} strokeWidth={2.5} /> Ideal length (35–90 words)
              </span>
            ) : isTooShort ? (
              <span className="text-[#5F4A8B] font-semibold">
                Aim for 35+ words
              </span>
            ) : isTooLong ? (
              <span className="text-[#B74747] font-semibold">
                Consider condensing (100+ words)
              </span>
            ) : (
              <span className="text-[#7E778B]">
                Target: 3–4 impactful sentences
              </span>
            )}
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-[#287A55] bg-[#ECF5F0] border border-[#CBE3D6] px-2 py-0.5 rounded-full">
            ATS Ready
          </span>
        </div>
      </div>
    </div>
  );
}
