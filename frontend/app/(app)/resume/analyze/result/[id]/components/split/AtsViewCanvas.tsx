"use client";

import React from "react";
import { Check, AlertTriangle, X, ShieldCheck } from "lucide-react";
import { ATS_PARSED_VIEW } from "../../data/mockSplitViewData";

interface AtsViewCanvasProps {
  onClose: () => void;
}

export function AtsViewCanvas({ onClose }: AtsViewCanvasProps) {
  const getStatusBadge = (status: "success" | "partial" | "error") => {
    switch (status) {
      case "success":
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#16A34A]">
            <Check className="w-3.5 h-3.5" />
            <span>Successfully parsed</span>
          </span>
        );
      case "partial":
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B45309]">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Partially parsed</span>
          </span>
        );
      case "error":
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B42318]">
            <X className="w-3.5 h-3.5" />
            <span>Not detected</span>
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-[660px] bg-white rounded-lg shadow-sm border border-[#E7E3F5] p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E7E3F5]">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-[#1C1917]">
              ATS Plain-Text Extracted View
            </h3>
            <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[#16A34A]/10 text-[#16A34A] border border-[#16A34A]/20">
              ATS Confidence: {ATS_PARSED_VIEW.confidence}%
            </span>
          </div>
          <p className="text-xs text-[#6B6585]">
            How enterprise parsers (Taleo, Greenhouse, Workday) read and index your document.
          </p>
        </div>

        <button
          onClick={onClose}
          className="px-2.5 py-1 text-xs font-medium text-[#6B6585] hover:text-[#1C1917] bg-[#FAF8FF] hover:bg-stone-200/60 rounded border border-[#E7E3F5]"
        >
          Back to Document
        </button>
      </div>

      {/* Extracted Sections */}
      <div className="space-y-4">
        {ATS_PARSED_VIEW.sections.map((sec, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-[#E7E3F5] bg-[#FAFAF8] overflow-hidden"
          >
            <div className="px-3.5 py-2 bg-white border-b border-[#E7E3F5] flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1C1917]">{sec.name}</span>
              {getStatusBadge(sec.status)}
            </div>

            <pre className="p-3.5 font-mono text-[11.5px] text-[#1C1917] whitespace-pre-wrap leading-relaxed select-text bg-[#FAFAF8]">
              {sec.text}
            </pre>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 bg-[#FAF8FF] rounded-lg border border-[#E7E3F5] text-xs text-[#6B6585] flex items-center justify-between">
        <span>Parser encoding: UTF-8 plain-text stream</span>
        <span className="font-semibold text-[#1C1917]">100% vector text readability</span>
      </div>
    </div>
  );
}
