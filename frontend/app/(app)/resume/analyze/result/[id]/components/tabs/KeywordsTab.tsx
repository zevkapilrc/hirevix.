"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  ChevronDown,
  ChevronUp,
  BarChart3,
} from "lucide-react";

interface MatchedKeyword {
  keyword: string;
  count: number;
  locations: string[];
}

interface MissingKeyword {
  keyword: string;
  importance: "high" | "medium" | "low";
  suggestion: string;
}

interface ExtraKeyword {
  keyword: string;
  note: string;
}

interface HeatmapRow {
  section: string;
  keywords: string[];
}

interface KeywordsTabProps {
  matched: MatchedKeyword[];
  missing: MissingKeyword[];
  extra: ExtraKeyword[];
  heatmap: HeatmapRow[];
  hardSkills: string[];
  softSkills: string[];
  tools: string[];
  stuffingWarnings: string[];
  jdProvided: boolean;
}

const IMPORTANCE_CONFIG = {
  high: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200", label: "High" },
  medium: { bg: "bg-amber-50", text: "text-amber-800", border: "border-amber-200", label: "Med" },
  low: { bg: "bg-[#FAF8FF]", text: "text-[#6B6585]", border: "border-slate-200", label: "Low" },
};

export function KeywordsTab({
  matched,
  missing,
  extra,
  heatmap,
  hardSkills,
  softSkills,
  tools,
  stuffingWarnings,
  jdProvided,
}: KeywordsTabProps) {
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [addedKeywords, setAddedKeywords] = useState<Record<string, boolean>>({});
  const total = matched.length + missing.length;

  return (
    <div className="space-y-6" role="tabpanel" id="tabpanel-keywords">
      {/* Match Meter */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-navy-900 m-0 mb-3">Keyword Match Overview</h3>
        <div className="flex items-center gap-4 mb-3">
          <div className="flex-1 h-3.5 rounded-full bg-[#FAF8FF] border border-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#10B981] transition-all"
              style={{ width: `${(matched.length / total) * 100}%` }}
            />
          </div>
          <span className="text-sm font-bold font-mono text-navy-900 shrink-0">
            {matched.length}/{total}
          </span>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <span className="text-[#6B6585]">Matched: {matched.length}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
            <span className="text-[#6B6585]">Missing: {missing.length}</span>
          </span>
          {extra.length > 0 && (
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6B6585]" />
              <span className="text-[#6B6585]">Extra: {extra.length}</span>
            </span>
          )}
        </div>
      </div>

      {/* Skills Split: Feature Accents (Hard = Emerald, Soft = Amber, Tools = Indigo) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <h4 className="text-xs font-bold text-[#16A34A] uppercase tracking-wider m-0 mb-2">
            Hard Skills ({hardSkills.length})
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {hardSkills.map((s) => (
              <span key={s} className="px-2 py-1 rounded-md bg-[#FAF8FF] text-[#16A34A] text-[11px] font-semibold border border-[#10B981]/20">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <h4 className="text-xs font-bold text-[#D97706] uppercase tracking-wider m-0 mb-2">
            Soft Skills ({softSkills.length})
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {softSkills.map((s) => (
              <span key={s} className="px-2 py-1 rounded-md bg-[#FAF8FF] text-[#D97706] text-[11px] font-semibold border border-[#F59E0B]/20">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
          <h4 className="text-xs font-bold text-[#5B3FD9] uppercase tracking-wider m-0 mb-2">
            Tools & Infra ({tools.length})
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {tools.map((s) => (
              <span key={s} className="px-2 py-1 rounded-md bg-[#FAF8FF] text-[#5B3FD9] text-[11px] font-semibold border border-[#4F46E5]/20">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Matched Keywords */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-[#16A34A] m-0 mb-3 flex items-center gap-2">
          <CheckCircle2 size={16} />
          Matched Keywords ({matched.length})
        </h3>
        <div className="flex flex-wrap gap-2">
          {matched.map((kw) => (
            <div
              key={kw.keyword}
              className="group relative px-3 py-1.5 rounded-lg bg-[#FAF8FF] border border-[#10B981]/30 text-xs font-semibold text-[#16A34A] cursor-default"
            >
              {kw.keyword}
              <span className="ml-1 text-[#10B981] font-normal">x{kw.count}</span>
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2.5 py-1.5 rounded-lg bg-navy-900 text-white text-[10px] font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-lg">
                Found in: {kw.locations.join(", ")}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Missing Keywords */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h3 className="text-sm font-bold text-[#DC2626] m-0 mb-3 flex items-center gap-2">
          <XCircle size={16} />
          Missing Keywords ({missing.length})
          {!jdProvided && (
            <span className="text-[10px] text-[#6B6585] font-normal ml-1">from role benchmark</span>
          )}
        </h3>
        <div className="space-y-2">
          {missing.map((kw) => {
            const config = IMPORTANCE_CONFIG[kw.importance];
            return (
              <div
                key={kw.keyword}
                className="flex items-center justify-between p-3 rounded-xl bg-[#FAF8FF] border border-slate-200 hover:border-[#E7E3F5] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${config.bg} ${config.text} ${config.border} border`}>
                    {config.label}
                  </span>
                  <span className="text-sm font-semibold text-navy-900">{kw.keyword}</span>
                  <span className="text-[11px] text-[#6B6585] hidden sm:inline">{kw.suggestion}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAddedKeywords(prev => ({ ...prev, [kw.keyword]: !prev[kw.keyword] }))}
                  className={cn(
                    "shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer border",
                    addedKeywords[kw.keyword]
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-[#5B3FD9] hover:bg-[#4A31B8] text-white border-transparent"
                  )}
                >
                  {addedKeywords[kw.keyword] ? (
                    <>
                      <CheckCircle2 size={12} className="text-emerald-600" />
                      Added
                    </>
                  ) : (
                    <>
                      <Plus size={12} />
                      Add to Skills
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Extra Keywords */}
      {extra.length > 0 && (
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <h3 className="text-sm font-bold text-[#6B6585] m-0 mb-3 flex items-center gap-2">
            <AlertTriangle size={16} className="text-[#6B6585]" />
            Extra Keywords (not in JD)
          </h3>
          <div className="space-y-2">
            {extra.map((kw) => (
              <div key={kw.keyword} className="flex items-center gap-3 p-2.5 rounded-lg bg-[#FAF8FF] border border-slate-200">
                <span className="text-sm font-semibold text-navy-900">{kw.keyword}</span>
                <span className="text-[11px] text-[#6B6585]">{kw.note}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Keyword Heatmap */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <button
          onClick={() => setShowHeatmap(!showHeatmap)}
          className="w-full flex items-center justify-between text-sm font-bold text-navy-900 cursor-pointer bg-transparent border-0 p-0"
        >
          <span className="flex items-center gap-2">
            <BarChart3 size={16} className="text-[#4F46E5]" />
            Keyword Heatmap: Where Keywords Appear
          </span>
          {showHeatmap ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showHeatmap && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-2 font-bold text-slate-500 border-b border-slate-200">Section</th>
                  <th className="text-left p-2 font-bold text-slate-500 border-b border-slate-200">Keywords Found</th>
                </tr>
              </thead>
              <tbody>
                {heatmap.map((row) => (
                  <tr key={row.section} className="border-b border-slate-100 last:border-0">
                    <td className="p-2 font-semibold text-slate-800 whitespace-nowrap">{row.section}</td>
                    <td className="p-2">
                      {row.keywords.length === 0 ? (
                        <span className="text-slate-400 italic">No keywords detected</span>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {row.keywords.map((k) => (
                            <span key={k} className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-semibold border border-emerald-100">
                              {k}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Stuffing Warning */}
      {stuffingWarnings.length > 0 && (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div className="flex items-start gap-2">
            <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-amber-800 m-0 mb-1">Keyword Stuffing Warning</h4>
              <p className="text-xs text-amber-700 m-0">
                These keywords appear unnaturally often: {stuffingWarnings.join(", ")}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
