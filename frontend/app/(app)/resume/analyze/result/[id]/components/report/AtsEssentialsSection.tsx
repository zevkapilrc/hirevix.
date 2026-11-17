"use client";

import React, { useState } from "react";
import { Check, AlertTriangle, ShieldCheck, ChevronDown, ChevronUp, FileCode, CheckCircle2 } from "lucide-react";
import { ATS_ESSENTIALS_DATA } from "../../data/mockReportData";

export function AtsEssentialsSection() {
  const [showParsingDetails, setShowParsingDetails] = useState(false);

  return (
    <section id="ats" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-slate-200">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
            Section 03
          </span>
          <h2 className="font-serif text-xl font-bold tracking-tight text-navy-900">ATS Essentials & Geometry</h2>
          <p className="text-xs text-[#6B6585] font-medium">
            How reliably do enterprise applicant tracking engines (Workday, Greenhouse, Taleo) extract and index your resume?
          </p>
        </div>
        <div className="text-sm font-bold text-navy-900 sm:text-right font-mono">
          {ATS_ESSENTIALS_DATA.overallScore} <span className="text-xs text-[#6B6585] font-normal">/ 100</span>
        </div>
      </div>

      {/* Editorial rows */}
      <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 shadow-2xs overflow-hidden">
        {/* File Format & Size */}
        <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xs font-bold text-navy-900">File Format & Memory Footprint</h3>
            <p className="text-[11px] text-[#6B6585] mt-0.5 font-medium">
              {ATS_ESSENTIALS_DATA.fileFormat.format} • {ATS_ESSENTIALS_DATA.fileFormat.size} • Clean vector text layer without rasterized image flattening
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
            ✓ 100% Extractable
          </span>
        </div>

        {/* ATS Design & Template Compatibility */}
        <div className="p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-navy-900">ATS Column & Geometry Compatibility</h3>
              <p className="text-[11px] text-[#6B6585] font-medium">Evaluates single-column reading order, invisible table traps, and margins</p>
            </div>
            <span className="font-mono text-xs font-bold text-navy-900 bg-[#FAF8FF] px-2 py-0.5 rounded-md border border-slate-200">
              {ATS_ESSENTIALS_DATA.designCompatibility.score}%
            </span>
          </div>

          <p className="text-xs text-navy-900 leading-relaxed font-medium">
            {ATS_ESSENTIALS_DATA.designCompatibility.assessment}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
              ✓ Zero tables detected
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
              ✓ Zero text boxes
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
              ✓ Standard UTF-8 font mapping
            </span>
          </div>
        </div>

        {/* Header Links & Email Verification */}
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-bold text-navy-900">Contact & Hyperlink Extraction</h3>
            <p className="text-[11px] text-[#6B6585] mt-0.5 font-medium">
              {ATS_ESSENTIALS_DATA.emailCheck.address} • Direct GitHub and LinkedIn links recognized
            </p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
            ✓ 100% Parsed
          </span>
        </div>

        {/* Advanced Parsing Risk */}
        <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 border border-emerald-200">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-navy-900">Advanced Parsing Risk Assessment</h3>
              <p className="text-[11px] text-[#6B6585] mt-0.5 font-medium">
                Zero hidden text layers, decorative graphic traps, or multi-column overlaps detected.
              </p>
            </div>
          </div>

          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">
            {ATS_ESSENTIALS_DATA.parsingRisk}
          </span>
        </div>
      </div>
    </section>
  );
}
