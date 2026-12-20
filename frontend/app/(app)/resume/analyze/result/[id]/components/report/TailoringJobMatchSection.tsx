"use client";

import React, { useState } from "react";
import { Check, AlertTriangle, X, ArrowRight, Target, Info, Sparkles } from "lucide-react";
import { TAILORING_DATA } from "../../data/mockReportData";

interface TailoringJobMatchSectionProps {
  onTailorClick: () => void;
}

export function TailoringJobMatchSection({ onTailorClick }: TailoringJobMatchSectionProps) {
  const [hasJD, setHasJD] = useState(true);

  return (
    <section id="tailoring" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#E6E1EC]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B]">
            Section 08
          </span>
          <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">Tailoring & Target Job Alignment</h2>
          <p className="text-xs text-[#7E778B] font-medium">
            Alignment against {TAILORING_DATA.targetRole} enterprise market benchmarks
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right font-mono">
          {TAILORING_DATA.matchScore}% <span className="text-xs text-[#7E778B] font-normal">Match Rate</span>
        </div>
      </div>

      <div className="rounded-2xl border border-[#E6E1EC] bg-[#FFFFFF] divide-y divide-[#E6E1EC] shadow-2xs overflow-hidden">
        {/* Breakdown bar */}
        <div className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-navy-900">Competency Breakdown</h3>
            <span className="text-xs font-bold text-[#287A55] bg-[#ECF5F0] px-2.5 py-0.5 rounded-full border border-[#CBE3D6]">
              {TAILORING_DATA.matchScore}% Overall Compatibility
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
            {TAILORING_DATA.breakdown.map((b) => (
              <div key={b.category} className="p-3 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] space-y-0.5">
                <span className="text-[10px] text-[#7E778B] font-semibold truncate block">{b.category}</span>
                <div className="font-bold text-navy-900 font-mono text-sm">{b.match}%</div>
              </div>
            ))}
          </div>
        </div>

        {/* Job Requirement & Evidence Match */}
        <div className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-navy-900">Required Competencies vs Document Evidence</h3>
            <span className="text-[11px] text-[#7E778B] font-medium">Deterministic semantic verification</span>
          </div>

          <div className="divide-y divide-[#E6E1EC] rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] text-xs overflow-hidden">
            {TAILORING_DATA.requirements.map((req) => (
              <div key={req.skill} className="p-3.5 flex items-start justify-between gap-3 bg-[#FFFFFF] hover:bg-[#FFFFFF] transition-colors">
                <div className="flex items-start gap-2.5 min-w-0">
                  {req.status === "found" ? (
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : req.status === "weak" ? (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  ) : (
                    <X className="w-4 h-4 text-[#B74747] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold text-navy-900">{req.skill}</span>
                    <p className="text-[11px] text-[#7E778B] mt-0.5 font-medium leading-relaxed">{req.evidence}</p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase shrink-0 border ${
                    req.status === "found"
                      ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                      : req.status === "weak"
                      ? "bg-[#FEF8D4] text-[#5F4A8B] border-[#E6E1EC]/35"
                      : "bg-[#FDF0F0] text-[#B74747] border-[#F2D2D2]/50"
                  }`}
                >
                  {req.status === "found" ? "Strong match" : req.status === "weak" ? "Weak signal" : "Missing keyword"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tailoring Recommendations & CTA */}
        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              Hirevix. Precision Tailoring Directives
            </span>
            <ul className="space-y-2 text-xs text-navy-900">
              {TAILORING_DATA.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2.5 bg-[#FFFFFF] p-2.5 rounded-xl border border-[#E6E1EC] font-medium">
                  <span className="font-mono text-[11px] text-[#5F4A8B] font-bold">{idx + 1}.</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E6E1EC]">
            <p className="text-[11px] text-[#7E778B] font-medium">
              Never inject false claims. Hirevix. reframes your verified engineering impact to mirror company terminology.
            </p>

            <button
              onClick={onTailorClick}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#5F4A8B] hover:bg-[#392A59] text-white rounded-lg text-xs font-bold shadow-xs shrink-0 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Tailor Against Target JD</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
