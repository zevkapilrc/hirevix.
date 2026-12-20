"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  AlertCircle,
  AlertTriangle,
  Info,
  PenLine,
  FileText,
} from "lucide-react";

interface SectionIssue {
  id: string;
  severity: "critical" | "major" | "minor";
  title: string;
  evidence: string;
  suggestion: string;
  resumeLine: number | null;
}

interface SectionData {
  id: string;
  title: string;
  score: number;
  issues: SectionIssue[];
}

interface SectionsTabProps {
  sections: SectionData[];
}

const SEVERITY_CONFIG = {
  critical: { icon: <AlertCircle size={14} />, color: "text-[#B74747]", bg: "bg-[#FDF0F0]", border: "border-[#F2D2D2]/50", label: "Critical" },
  major: { icon: <AlertTriangle size={14} />, color: "text-amber-600", bg: "bg-[#FEF8D4]", border: "border-[#E6E1EC]/35", label: "Major" },
  minor: { icon: <Info size={14} />, color: "text-[#5F4A8B]", bg: "bg-[#E8DFF0]", border: "border-[#E6E1EC]", label: "Minor" },
};

function getScoreColor(score: number): string {
  if (score >= 80) return "text-[#287A55]";
  if (score >= 60) return "text-[#5F4A8B]";
  if (score >= 40) return "text-orange-700";
  return "text-[#B74747]";
}

function getScoreBg(score: number): string {
  if (score >= 80) return "bg-[#ECF5F0] border-[#CBE3D6]";
  if (score >= 60) return "bg-[#FEF8D4] border-[#E6E1EC]/35";
  if (score >= 40) return "bg-orange-50 border-orange-200";
  return "bg-[#FDF0F0] border-[#F2D2D2]/50";
}

export function SectionsTab({ sections }: SectionsTabProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(sections.filter((s) => s.issues.length > 0).map((s) => s.id))
  );

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-4" role="tabpanel" id="tabpanel-sections">
      <p className="text-xs text-[#7E778B] m-0">
        Each section of your resume is scored individually. Click on an issue to see evidence and suggested fix.
      </p>

      {sections.map((section) => {
        const isExpanded = expandedSections.has(section.id);
        const issueCount = section.issues.length;

        return (
          <div
            key={section.id}
            className="rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs overflow-hidden transition-all"
          >
            {/* Accordion Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-4 sm:p-5 cursor-pointer bg-transparent border-0 text-left"
              aria-expanded={isExpanded}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] text-[#7E778B] flex items-center justify-center shrink-0">
                  <FileText size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#28252D] m-0">{section.title}</h3>
                  <span className="text-[11px] text-[#7E778B]">
                    {issueCount === 0 ? "No issues found" : `${issueCount} issue${issueCount > 1 ? "s" : ""}`}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {section.score > 0 && (
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getScoreBg(section.score)} ${getScoreColor(section.score)}`}>
                    {section.score}/100
                  </span>
                )}
                {section.score === 0 && (
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-[#FDF0F0] border border-[#F2D2D2]/50 text-[#B74747]">
                    Missing
                  </span>
                )}
                {isExpanded ? (
                  <ChevronUp size={16} className="text-[#7E778B]" />
                ) : (
                  <ChevronDown size={16} className="text-[#7E778B]" />
                )}
              </div>
            </button>

            {/* Accordion Content */}
            {isExpanded && section.issues.length > 0 && (
              <div className="px-4 sm:px-5 pb-5 space-y-3 border-t border-[#E6E1EC] pt-4">
                {section.issues.map((issue) => {
                  const config = SEVERITY_CONFIG[issue.severity];
                  return (
                    <div
                      key={issue.id}
                      className={`p-4 rounded-xl border ${config.bg} ${config.border}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span className={`shrink-0 mt-0.5 ${config.color}`}>{config.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] uppercase tracking-wider font-bold ${config.color}`}>
                              {config.label}
                            </span>
                            {issue.resumeLine && (
                              <span className="text-[10px] text-[#7E778B] font-mono">
                                Line {issue.resumeLine}
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-bold text-[#28252D] m-0 mb-1.5">
                            {issue.title}
                          </h4>

                          {/* Evidence */}
                          <div className="p-2.5 rounded-lg bg-[#FFFFFF]/80 border border-slate-200/60 mb-2.5">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-[#7E778B] block mb-0.5">
                              Evidence from your resume
                            </span>
                            <p className="text-xs text-[#575163] m-0 font-mono leading-relaxed">
                              {issue.evidence}
                            </p>
                          </div>

                          {/* Suggested fix */}
                          <div className="flex items-start gap-2">
                            <PenLine size={13} className="text-[var(--hx-primary)] shrink-0 mt-0.5" />
                            <div>
                              <span className="text-[10px] uppercase tracking-wider font-bold text-[var(--hx-primary)]">
                                Suggested rewrite
                              </span>
                              <p className="text-xs text-[#575163] m-0 mt-0.5 leading-relaxed">
                                {issue.suggestion}
                              </p>
                            </div>
                          </div>

                          {/* Action button */}
                          <Link href={`/resume/builder?section=${section.id}`} className="no-underline">
                            <button
                              type="button"
                              className="mt-3 px-3 py-1.5 rounded-lg bg-[var(--hx-primary)] hover:bg-[var(--hx-primary-hover)] text-white text-[11px] font-bold transition-colors cursor-pointer border-0 shadow-xs"
                            >
                              Rewrite in Builder
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {isExpanded && section.issues.length === 0 && (
              <div className="px-5 pb-5 border-t border-[#E6E1EC] pt-4">
                <div className="flex items-center gap-2 text-emerald-600 text-sm font-semibold">
                  <span className="w-5 h-5 rounded-full bg-[#ECF5F0] flex items-center justify-center">✓</span>
                  This section looks good! No issues detected.
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
