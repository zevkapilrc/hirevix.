"use client";

import React from "react";
import { X, Check, AlertTriangle, Eye, Clock, ShieldCheck } from "lucide-react";
import { RECRUITER_VIEW_DATA } from "../../data/mockSplitViewData";

interface RecruiterOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RecruiterOverlay({ isOpen, onClose }: RecruiterOverlayProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/35 backdrop-blur-2xs transition-opacity"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-[#FFFFFF] shadow-xl border-l border-[#E6E1EC] flex flex-col animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E6E1EC] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#5F4A8B]" />
            <h3 className="text-sm font-bold text-navy-900">Recruiter 6-Second Review</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-[#7E778B] hover:text-navy-900 hover:bg-[#FFFFFF] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 text-xs select-none">
          {/* Top Banner */}
          <div className="rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-navy-900">
              <Clock className="w-3.5 h-3.5 text-[#5F4A8B]" />
              <span>Initial Scan Duration: 6.4 seconds</span>
            </div>
            <p className="text-[11px] text-[#7E778B] leading-relaxed">
              Recruiters scan in an F-pattern: Headline first, recent corporate role second, technical frameworks third.
            </p>
          </div>

          {/* 23. First Impression (Strong vs Weak) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900">
              First Impression
            </h4>

            {/* Strong Points */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-[#10B981]">Strong</span>
              <div className="divide-y divide-[#E6E1EC] rounded-lg border border-[#E6E1EC] bg-[#FFFFFF]">
                {RECRUITER_VIEW_DATA.firstImpression.strong.map((item, idx) => (
                  <div key={idx} className="p-2.5 flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="text-navy-900 leading-snug">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Weak Points */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-[#F59E0B]">Needs Attention</span>
              <div className="divide-y divide-[#E6E1EC] rounded-lg border border-[#E6E1EC] bg-[#FFFFFF]">
                {RECRUITER_VIEW_DATA.firstImpression.weak.map((item, idx) => (
                  <div key={idx} className="p-2.5 flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span className="text-navy-900 leading-snug">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chronological Attention Zones */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                Attention Map
              </h4>
              <span className="text-[11px] text-[#7E778B]">Scan Chronology</span>
            </div>

            <div className="space-y-2">
              {RECRUITER_VIEW_DATA.attentionZones.map((z) => (
                <div
                  key={z.priority}
                  className="p-3 rounded-lg border border-[#E6E1EC] bg-[#FFFFFF] flex items-start gap-3 hover:border-[#5F4A8B]/30 hover:shadow-xs transition-all"
                >
                  <div className="w-5 h-5 rounded-full bg-navy-900 text-white font-bold text-[10px] flex items-center justify-center shrink-0">
                    {z.priority}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-navy-900">{z.zone}</span>
                      <span className="font-mono text-[11px] text-[#5F4A8B] font-bold">
                        {z.duration}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#7E778B] mt-0.5 leading-normal">
                      {z.note}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E6E1EC] bg-[#FFFFFF]">
          <button
            onClick={onClose}
            className="w-full py-2 bg-[#1C1917] hover:bg-stone-800 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Close Recruiter View
          </button>
        </div>
      </div>
    </div>
  );
}
