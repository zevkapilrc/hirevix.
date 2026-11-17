"use client";

import React from "react";
import { Check, ShieldCheck, Info } from "lucide-react";
import { FAIRNESS_CAREER_RISKS } from "../../data/mockReportData";

export function FairnessCareerRisksSection() {
  return (
    <section id="career-risks" className="scroll-mt-28 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-[#FAF8FF]">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6941F5]">
            Section 05
          </span>
          <h2 className="text-xl font-serif font-bold tracking-tight text-[#120D2B]">Fairness, Bias & Risk Screening</h2>
          <p className="text-xs text-[#6B6585] font-medium">
            Objective evaluation of chronological date bias, employment gap risks, and compliance standards
          </p>
        </div>
        <div className="text-xs font-bold text-[#16A34A] bg-[#FAF8FF] px-2.5 py-1 rounded-full border border-[#10B981]/30 sm:text-right">
          ✓ Low Risk Profile
        </div>
      </div>

      <div className="rounded-2xl border border-[#FAF8FF] bg-white divide-y divide-[#FAF8FF] shadow-sm overflow-hidden">
        {/* Date & Age Bias */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xs font-bold text-[#120D2B]">Age & Chronological Bias Evaluation</h3>
            <p className="text-[11.5px] text-[#6B6585] mt-0.5 leading-relaxed font-medium">
              {FAIRNESS_CAREER_RISKS.dateBias.assessment}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FAF8FF] text-[#16A34A] border border-[#10B981]/30 shrink-0">
            {FAIRNESS_CAREER_RISKS.dateBias.level} Bias Risk
          </span>
        </div>

        {/* Employment Gaps */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xs font-bold text-[#120D2B]">Employment Gap Chronology</h3>
            <p className="text-[11.5px] text-[#6B6585] mt-0.5 leading-relaxed font-medium">
              {FAIRNESS_CAREER_RISKS.employmentGaps.assessment}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FAF8FF] text-[#16A34A] border border-[#10B981]/30 shrink-0">
            0 Gaps Flagged
          </span>
        </div>

        {/* Personal Compliance Information */}
        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xs font-bold text-[#120D2B]">Personal Information Compliance (EEOC)</h3>
            <p className="text-[11.5px] text-[#6B6585] mt-0.5 leading-relaxed font-medium">
              {FAIRNESS_CAREER_RISKS.personalInformation.assessment}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#FAF8FF] text-[#16A34A] border border-[#10B981]/30 shrink-0">
            100% Compliant
          </span>
        </div>
      </div>
    </section>
  );
}
