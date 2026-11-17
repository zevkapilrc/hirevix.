"use client";

import React, { useState } from "react";
import { Check, AlertTriangle, ChevronDown, ChevronUp, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { SECTIONS_DATA } from "../../data/mockReportData";

export function SectionsAnalysisSection() {
  const [expandedRow, setExpandedRow] = useState<string | null>("contact");

  return (
    <section id="sections" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-slate-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
            Section 02
          </span>
          <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">Structural Sections & Geometry</h2>
          <p className="text-xs text-[#6B6585] font-medium">
            Verifies essential section detection, hierarchy flow, and contact parsing integrity
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right font-mono">
          {SECTIONS_DATA.overallScore} <span className="text-xs text-[#6B6585] font-normal">/ 100</span>
        </div>
      </div>

      {/* Editorial rows */}
      <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 shadow-2xs overflow-hidden">
        {/* Essential Sections */}
        <div className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-navy-900">Core Essential Sections</h3>
              <p className="text-[11px] text-[#6B6585] font-medium">Structural sections required for technical roles</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              ✓ All 6 Present
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-1 text-xs">
            {SECTIONS_DATA.essentialSections.map((sec) => (
              <div
                key={sec.name}
                className="p-3 rounded-xl bg-[#FAF8FF] border border-slate-200 flex items-center gap-2"
              >
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="font-bold text-navy-900 text-[11.5px]">{sec.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="transition-colors">
          <button
            onClick={() => setExpandedRow(expandedRow === "contact" ? null : "contact")}
            className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer"
          >
            <div>
              <h3 className="text-xs font-black text-slate-900">Contact & Profile Data Parsing</h3>
              <p className="text-[11px] text-slate-400 font-medium">Email integrity, GitHub URL, LinkedIn handle, and phone</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                ✓ 100% Verified
              </span>
              {expandedRow === "contact" ? (
                <ChevronUp className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              )}
            </div>
          </button>

          {expandedRow === "contact" && (
            <div className="px-5 pb-5 pt-2 bg-slate-50/70 text-xs text-slate-600 space-y-3 border-t border-slate-100 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {SECTIONS_DATA.contactDetails.map((c) => (
                  <div
                    key={c.label}
                    className="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between shadow-2xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 mr-2">{c.label}:</span>
                      <span className="text-slate-600 font-mono text-[11px]">{c.value}</span>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                        c.status === "detected"
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recommended Section Order & Naming */}
        <div className="p-5 space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-black text-slate-900">Section Sequence & Reading Order</h3>
              <p className="text-[11px] text-slate-400 font-medium">Calibrated for human scanning flow and ATS parser predictability</p>
            </div>
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
              ✓ Optimal Flow
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {SECTIONS_DATA.recommendedSequence.map((seq, idx) => (
              <React.Fragment key={seq.step}>
                <div className="px-3.5 py-2 rounded-xl bg-[#FAF8FF] border border-slate-200 text-navy-900 font-bold flex items-center gap-2">
                  <span className="font-mono text-[10px] text-[#6941F5] font-bold">{seq.step}</span>
                  <span>{seq.section}</span>
                </div>
                {idx < SECTIONS_DATA.recommendedSequence.length - 1 && (
                  <span className="text-[#E7E3F5] text-xs font-bold">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed font-medium pt-1">
            Positioning verified Technical Skills directly above Work Experience enables technical screeners to validate stack depth in under 2 seconds.
          </p>
        </div>
      </div>
    </section>
  );
}
