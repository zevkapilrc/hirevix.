"use client";

import React from "react";
import { ShieldCheck, AlertCircle, CheckCircle, HelpCircle } from "lucide-react";
import type { FullAnalysisResult } from "@/src/modules/resume-ai/types";

interface ATSAnalysisPanelProps {
  data: FullAnalysisResult;
}

export const ATSAnalysisPanel: React.FC<ATSAnalysisPanelProps> = ({ data }) => {
  const scores = data.scores || ({} as any);
  const verdict = data.finalVerdict || { atsStatus: "Mostly ATS Compatible" };
  const explanations = data.scoreExplanations || {};
  const atsExp = explanations.atsCompatibility || explanations.contactInformation;

  const atsCategories = [
    { name: "Header & Contact Parsing", score: scores.contactInformation || 70, weight: "5%" },
    { name: "Summary Indexing", score: scores.professionalSummary || 65, weight: "8%" },
    { name: "Education Keyword Search", score: scores.education || 80, weight: "8%" },
    { name: "Experience Parsing", score: scores.experience || 60, weight: "15%" },
    { name: "Projects Indexing", score: scores.projects || 70, weight: "14%" },
    { name: "Technical Skill Extraction", score: scores.technicalSkills || 75, weight: "12%" },
    { name: "Keyword Density", score: scores.keywordStrength || 70, weight: "8%" },
    { name: "Machine Readability (Tables/Fonts)", score: scores.formatting || 85, weight: "2%" },
  ];

  return (
    <div className="space-y-6">
      {/* ATS Status Banner */}
      <div className="p-6 rounded-3xl bg-[#0C0C10] border border-[#1B1535]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-rose-400" />
            <h3 className="text-lg font-bold text-white">ATS Parser Simulation Audit</h3>
          </div>
          <p className="text-xs text-slate-400">
            Simulates text extraction across Workday, Taleo, Greenhouse, Lever, and iCIMS.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-2xl font-black text-white font-mono">{scores.ats || 70}/100</span>
            <span className="text-[10px] text-slate-400 block font-mono">ATS Score</span>
          </div>
          <span
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              verdict.atsStatus === "ATS Ready"
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : verdict.atsStatus === "Mostly ATS Compatible"
                ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                : "bg-rose-500/10 border-rose-500/30 text-rose-400"
            }`}
          >
            {verdict.atsStatus}
          </span>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {atsCategories.map((cat, idx) => {
          const isPass = cat.score >= 70;
          const isWarn = cat.score >= 50 && cat.score < 70;

          return (
            <div key={idx} className="p-4 rounded-2xl bg-[#0C0C10] border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">{cat.name}</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    isPass
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : isWarn
                      ? "bg-amber-500/10 text-amber-300 border border-amber-500/20"
                      : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                  }`}
                >
                  {isPass ? "PASS" : isWarn ? "WARN" : "FAIL"}
                </span>
              </div>

              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                <div
                  className={`h-full rounded-full ${
                    isPass ? "bg-emerald-500" : isWarn ? "bg-amber-500" : "bg-rose-600"
                  }`}
                  style={{ width: `${cat.score}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                <span>Score: {cat.score}/100</span>
                <span>Weight: {cat.weight}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Verified ATS Recommendations */}
      {atsExp?.recommendations && atsExp.recommendations.length > 0 && (
        <div className="p-5 rounded-2xl bg-[#1B1535]/15 border border-[#1B1535]/30 space-y-2">
          <span className="text-xs font-bold text-rose-300 uppercase tracking-wider block">
            Priority ATS Compliance Fixes
          </span>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {atsExp.recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
