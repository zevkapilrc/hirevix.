"use client";

import React, { useState } from "react";
import { Check, AlertTriangle, ArrowRight, Plus, Target, Info } from "lucide-react";
import { JOB_MATCH_DATA } from "../../data/mockSplitViewData";

interface JobMatchViewProps {
  onAddSkill: (skill: string) => void;
  addedSkills: string[];
  onTailorResume: () => void;
  onBackToResume: () => void;
}

export function JobMatchView({
  onAddSkill,
  addedSkills,
  onTailorResume,
  onBackToResume,
}: JobMatchViewProps) {
  const [hasCustomJD, setHasCustomJD] = useState(JOB_MATCH_DATA.hasUserJD);

  return (
    <div className="w-full max-w-[720px] bg-white rounded-lg shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#10B981]" />
            <h2 className="text-base font-bold text-navy-900">Job Match Analysis</h2>
            <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              {JOB_MATCH_DATA.matchPercentage}% match
            </span>
          </div>

          <p className="text-xs text-[#6B6585]">
            {hasCustomJD ? (
              <span>Target Role: <strong>{JOB_MATCH_DATA.targetTitle}</strong> at {JOB_MATCH_DATA.targetCompany}</span>
            ) : (
              <span className="text-[#D97706]">
                Role benchmark: based on AI Engineer (not a job-specific match)
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onBackToResume}
            className="px-3 py-1.5 text-xs font-medium text-[#6B6585] hover:text-navy-900 bg-[#FAF8FF] rounded border border-slate-200 cursor-pointer"
          >
            Resume Document
          </button>

          <button
            onClick={onTailorResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#6941F5] hover:bg-[#5B3FD9] text-white rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <span>Tailor Resume</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 22. Keyword Coverage */}
      <div className="p-4 rounded-xl bg-[#FAFAF8] border border-[#E7E3F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#51607A]">
            Keyword Coverage
          </span>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-2xl font-bold text-[#1C1917]">
              {JOB_MATCH_DATA.coverage.matched} / {JOB_MATCH_DATA.coverage.total}
            </span>
            <span className="text-xs text-[#6B6585]">verified technical competencies</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-2 py-1 rounded bg-white border border-[#E7E3F5] text-[#16A34A] font-semibold">
            Python ✓
          </span>
          <span className="px-2 py-1 rounded bg-white border border-[#E7E3F5] text-[#16A34A] font-semibold">
            SQL ✓
          </span>
          <span className="px-2 py-1 rounded bg-white border border-[#E7E3F5] text-[#16A34A] font-semibold">
            FastAPI ✓
          </span>
          <span className="px-2 py-1 rounded bg-white border border-[#E7E3F5] text-[#B45309] font-semibold">
            Docker ⚠
          </span>
          <span className="px-2 py-1 rounded bg-white border border-[#E7E3F5] text-[#B42318] font-semibold">
            AWS ✕
          </span>
        </div>
      </div>

      {/* 21. Strong Matches vs Missing Matches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Strong Matches */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#1C1917]">
            <span>Strong matches</span>
            <span className="text-[#16A34A] text-[11px]">
              {JOB_MATCH_DATA.strongMatches.length} validated
            </span>
          </div>

          <div className="divide-y divide-[#E7E3F5] rounded-lg border border-[#E7E3F5] bg-white text-xs">
            {JOB_MATCH_DATA.strongMatches.map((m, idx) => (
              <div key={idx} className="p-3 flex items-start gap-2.5">
                <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="font-semibold text-[#1C1917]">{m.skill}</div>
                  <div className="text-[11px] text-[#6B6585] mt-0.5">{m.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Missing / Weak Matches */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#1C1917]">
            <span>Missing / weak matches</span>
            <span className="text-[#B45309] text-[11px]">
              {JOB_MATCH_DATA.missingMatches.length} opportunities
            </span>
          </div>

          <div className="divide-y divide-[#E7E3F5] rounded-lg border border-[#E7E3F5] bg-white text-xs">
            {JOB_MATCH_DATA.missingMatches.map((m, idx) => {
              const isAdded = addedSkills.includes(m.skill);

              return (
                <div key={idx} className="p-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="font-semibold text-[#1C1917]">{m.skill}</div>
                      <div className="text-[11px] text-[#6B6585] mt-0.5">{m.note}</div>
                      <div className="text-[10px] text-[#51607A] mt-1">
                        This keyword appears in the job description but is not detected in your resume.
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 pt-0.5">
                    {isAdded ? (
                      <span className="text-[11px] font-semibold text-[#16A34A] flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        <span>Added</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => onAddSkill(m.skill)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[#1C1917] bg-[#FAF8FF] hover:bg-stone-200/60 rounded border border-[#E7E3F5] transition-colors"
                        title="Where appropriate: Add skill"
                      >
                        <Plus className="w-3 h-3 text-[#51607A]" />
                        <span>Add skill</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Honest AI Policy Callout */}
      <div className="p-3.5 rounded-lg bg-[#FAF8FF] border border-slate-200 text-xs text-[#6B6585] flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#6941F5] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Honest AI Principle:</strong> Never add a skill you do not actually possess. 
          Hyrevix tailors your wording based strictly on verifiable hands-on evidence.
        </p>
      </div>
    </div>
  );
}
