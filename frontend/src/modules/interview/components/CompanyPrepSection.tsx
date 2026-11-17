"use client";

import React, { useState } from "react";
import { Building2, Clock, CheckCircle2, ShieldCheck, ChevronRight, ExternalLink } from "lucide-react";
import { COMPANY_PREP_CATALOG } from "../data/companyPrepCatalog";
import { CompanyInterviewProfile } from "../types";

export const CompanyPrepSection: React.FC = () => {
  const [selectedCompany, setSelectedCompany] = useState<CompanyInterviewProfile>(COMPANY_PREP_CATALOG[0]);

  return (
    <section className="bg-[#FFFCF7] rounded-3xl border border-[#E7E3F5] p-6 sm:p-8 shadow-xs space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E7E3F5] pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold font-mono uppercase tracking-wider text-[#120D2B] bg-[#120D2B]/8 px-2 py-0.5 rounded-full border border-[#120D2B]/20">
              Employer Intelligence
            </span>
            <span className="text-xs text-[#6B6585]">•</span>
            <span className="text-xs text-[#6B6585] font-semibold">Verified Company Loops</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1535] tracking-tight">
            Target Company Interview Preparation
          </h2>
          <p className="text-xs text-[#6B6585] mt-0.5">
            Verified technical evaluation rubrics, known interview stages, and behavioral themes across major tech employers.
          </p>
        </div>
      </div>

      {/* Company Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {COMPANY_PREP_CATALOG.map((c) => {
          const isSelected = selectedCompany.id === c.id;

          return (
            <button
              key={c.id}
              onClick={() => setSelectedCompany(c)}
              className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex items-center gap-3 ${
                isSelected
                  ? "bg-[#EEE9E0]/50 border-[#120D2B] shadow-2xs ring-1 ring-[#120D2B]/20"
                  : "bg-[#FFFCF7] border-[#E7E3F5] hover:bg-[#EEE9E0]/30"
              }`}
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 ${
                isSelected ? "bg-[#120D2B] text-[#FFFCF7]" : "bg-[#EEE9E0] text-[#1B1535]"
              }`}>
                {c.logoInitial}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-extrabold text-[#1B1535] truncate">{c.company}</h4>
                <span className="text-[10px] text-[#6B6585] font-medium block truncate">
                  {c.roundsCount} Interview Rounds
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Company Deep Breakdown */}
      <div className="bg-[#EEE9E0]/40 rounded-2xl border border-[#E7E3F5] p-6 space-y-6">
        
        {/* Company Title & Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E3F5] pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B6585] block mb-0.5">
              Verified Interview Loop
            </span>
            <h3 className="text-xl font-extrabold text-[#1B1535]">
              {selectedCompany.company} Engineering Loop
            </h3>
            <p className="text-xs text-[#6B6585] mt-1 leading-relaxed max-w-2xl">
              {selectedCompany.roleExpectations}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF8FF] text-[#DC2626] border border-[#DC2626]/30">
              {selectedCompany.difficulty} Rigor
            </span>
          </div>
        </div>

        {/* Known Interview Stages Timeline */}
        <div className="space-y-3">
          <span className="font-extrabold uppercase tracking-wider text-[#6B6585] text-[10px] block">
            Typical Interview Stages & Schedule
          </span>
          <div className="space-y-2">
            {selectedCompany.interviewStages.map((stage) => (
              <div
                key={stage.stageNumber}
                className="bg-[#FFFCF7] p-3.5 rounded-xl border border-[#E7E3F5] flex items-start gap-3 text-xs"
              >
                <span className="w-6 h-6 rounded-md bg-[#120D2B]/8 text-[#120D2B] font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {stage.stageNumber}
                </span>
                <div className="space-y-0.5 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-[#1B1535]">{stage.title}</span>
                    <span className="text-[10px] font-mono text-[#6B6585] font-semibold">{stage.duration}</span>
                  </div>
                  <p className="text-[11px] text-[#6B6585] leading-snug">{stage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Topics & Behavioral Themes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#FFFCF7] p-4 rounded-xl border border-[#E7E3F5] space-y-2 text-xs">
            <span className="font-extrabold text-[#1B1535] block">High-Frequency Technical Topics:</span>
            <div className="flex flex-wrap gap-1">
              {selectedCompany.technicalTopics.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded-md bg-[#EEE9E0]/50 border border-[#E7E3F5] text-[#1B1535] text-[11px] font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-[#FFFCF7] p-4 rounded-xl border border-[#E7E3F5] space-y-2 text-xs">
            <span className="font-extrabold text-[#1B1535] block">Core Behavioral Themes:</span>
            <div className="flex flex-wrap gap-1">
              {selectedCompany.behavioralThemes.map((b) => (
                <span key={b} className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#16A34A]/30 text-[#16A34A] text-[11px] font-semibold">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Source Attribution Notice (Section 29 & 56) */}
        <div className="pt-2 border-t border-[#E7E3F5] flex items-center justify-between text-[11px] text-[#6B6585]">
          <span>Source: {selectedCompany.verifiedSource}</span>
          <span className="font-mono">{selectedCompany.lastUpdated}</span>
        </div>

      </div>

    </section>
  );
};
