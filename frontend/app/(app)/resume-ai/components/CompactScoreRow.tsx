"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Award, TrendingUp, CheckCircle, AlertTriangle } from "lucide-react";

interface CompactScoreRowProps {
  data: any;
}

export const CompactScoreRow: React.FC<CompactScoreRowProps> = ({ data }) => {
  const [evidenceExpanded, setEvidenceExpanded] = useState(false);
  const [criExpanded, setCriExpanded] = useState(false);

  const strict = data?.strict_analysis || {};
  const evidenceScore = strict?.evidence_score?.overall ?? data?.scores?.contentImpact ?? 75;
  const criScore = strict?.career_readiness_index?.overall ?? data?.scores?.overall ?? 80;

  const atsBreakdown = strict?.ats_score?.breakdown || {
    keyword_coverage: data?.scores?.keywordStrength || 70,
    formatting_parseability: data?.scores?.formatting || 80,
    section_structure: data?.scores?.completeness || 85,
    contact_completeness: data?.scores?.contactInformation || 90,
  };

  const criBreakdown = strict?.career_readiness_index || {
    overall: criScore,
    skill_depth: data?.scores?.technicalSkills || 75,
    domain_balance: data?.career?.promotion_readiness_score || 75,
    experience_trajectory: data?.scores?.experience || 80,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Evidence Score Card */}
      <div className="rounded-2xl bg-[#18181B] border border-[#51607A] p-6 space-y-4 shadow-xl transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6941F5]/30 border border-[#6941F5]/50 flex items-center justify-center text-rose-300">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Evidence Score
              </span>
              <span className="text-2xl font-black text-white">{evidenceScore}%</span>
            </div>
          </div>

          <button
            onClick={() => setEvidenceExpanded(!evidenceExpanded)}
            className="px-3 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#51607A] text-xs font-semibold text-slate-300 flex items-center gap-1 transition-all"
          >
            {evidenceExpanded ? "Hide Breakdown" : "View Breakdown"}
            {evidenceExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Expandable Evidence Breakdown */}
        {evidenceExpanded && (
          <div className="pt-3 border-t border-white/10 space-y-2.5 text-xs text-slate-300">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Keyword Coverage:</span>
              <span className="font-mono font-bold text-white">{atsBreakdown.keyword_coverage}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Formatting & Parseability:</span>
              <span className="font-mono font-bold text-white">{atsBreakdown.formatting_parseability}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Section Structure:</span>
              <span className="font-mono font-bold text-white">{atsBreakdown.section_structure}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Contact Completeness:</span>
              <span className="font-mono font-bold text-white">{atsBreakdown.contact_completeness}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Career Readiness Index (CRI) Card */}
      <div className="rounded-2xl bg-[#18181B] border border-[#51607A] p-6 space-y-4 shadow-xl transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Career Readiness Index (CRI)
              </span>
              <span className="text-2xl font-black text-white">{criScore}%</span>
            </div>
          </div>

          <button
            onClick={() => setCriExpanded(!criExpanded)}
            className="px-3 py-1.5 rounded-lg bg-[#27272A] hover:bg-[#51607A] text-xs font-semibold text-slate-300 flex items-center gap-1 transition-all"
          >
            {criExpanded ? "Hide Breakdown" : "View Breakdown"}
            {criExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Expandable CRI Breakdown */}
        {criExpanded && (
          <div className="pt-3 border-t border-white/10 space-y-2.5 text-xs text-slate-300">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Skill Technical Depth:</span>
              <span className="font-mono font-bold text-white">{criBreakdown.skill_depth}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Domain Balance & Scope:</span>
              <span className="font-mono font-bold text-white">{criBreakdown.domain_balance}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Experience Trajectory:</span>
              <span className="font-mono font-bold text-white">{criBreakdown.experience_trajectory}%</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
