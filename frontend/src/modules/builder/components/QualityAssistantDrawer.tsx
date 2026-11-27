"use client";

import React, { useState, useMemo, useRef } from "react";
import { useModalScrollLock } from "../hooks/useModalScrollLock";
import {
  X,
  ShieldCheck,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BarChart3,
  ExternalLink
} from "lucide-react";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import { evaluateResumeQuality, QualityReport, QualityIssue } from "../qualityAssistant";

interface QualityAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onNavigateToSection: (sectionKey: string) => void;
  onOpenATSAnalyzer?: () => void;
}

export function QualityAssistantDrawer({
  isOpen,
  onClose,
  resumeData,
  onNavigateToSection,
  onOpenATSAnalyzer,
}: QualityAssistantDrawerProps) {
  const [filter, setFilter] = useState<"all" | "issues" | "passed">("all");
  const overlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(isOpen, onClose, overlayRef);

  const report: QualityReport = useMemo(() => {
    return evaluateResumeQuality(resumeData);
  }, [resumeData]);

  if (!isOpen) return null;

  const filteredIssues =
    filter === "passed"
      ? []
      : report.issues.filter((i) => {
          if (filter === "issues") return true;
          return true;
        });

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-[#10B981] bg-[#ECFDF5] border-[#A7F3D0]";
    if (score >= 70) return "text-[#F59E0B] bg-[#FFFBEB] border-[#FDE68A]";
    return "text-[#EF4444] bg-[#FEF2F2] border-[#FECACA]";
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quality-drawer-title"
      data-lenis-prevent="true"
      onClick={onClose}
      className="fixed inset-0 bg-[#0E0C22]/40 backdrop-blur-xs z-[70] flex justify-end animate-in fade-in duration-200 overscroll-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col border-l border-[#E9E2FF] animate-in slide-in-from-right duration-250 select-none"
      >
        {/* ── Drawer Header ── */}
        <div className="p-5 border-b border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#6941F5] flex items-center justify-center text-white shadow-xs">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 id="quality-drawer-title" className="text-sm font-bold text-[#17143F]">
                Resume Quality Assistant
              </h2>
              <p className="text-xs text-[#51607A]">
                Writing hygiene, metric density & action verbs
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="quality-drawer-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#51607A] hover:text-[#17143F] hover:bg-[#E9E2FF]/60 transition-colors border-none bg-transparent cursor-pointer"
            aria-label="Close quality assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Score & Stats Overview Card ── */}
        <div className="p-5 bg-white border-b border-[#E9E2FF]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A]">
                Overall Quality Score
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-3xl font-extrabold text-[#17143F]">{report.score}</span>
                <span className="text-xs font-semibold text-[#51607A]">/ 100</span>
              </div>
              <p className="text-[11px] text-[#51607A] mt-0.5">
                {report.score >= 85
                  ? "Excellent! High impact phrasing and complete sections."
                  : report.score >= 70
                  ? "Good foundation with a few actionable improvements."
                  : "Needs attention on metrics, dates, and contact details."}
              </p>
            </div>

            <div
              className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center border ${getScoreColor(
                report.score
              )}`}
            >
              <span className="text-lg font-black">{report.score}</span>
              <span className="text-[9px] font-bold uppercase">
                {report.score >= 85 ? "Great" : report.score >= 70 ? "Fair" : "Needs Work"}
              </span>
            </div>
          </div>

          {/* Counts pill row */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            <div className="p-2 rounded-xl bg-red-50/60 border border-red-200/60 text-center">
              <span className="text-xs font-bold text-red-600 block">{report.criticalCount}</span>
              <span className="text-[9px] font-medium text-red-500 uppercase">Critical</span>
            </div>
            <div className="p-2 rounded-xl bg-amber-50/60 border border-amber-200/60 text-center">
              <span className="text-xs font-bold text-amber-600 block">{report.warningCount}</span>
              <span className="text-[9px] font-medium text-amber-500 uppercase">Warnings</span>
            </div>
            <div className="p-2 rounded-xl bg-blue-50/60 border border-blue-200/60 text-center">
              <span className="text-xs font-bold text-blue-600 block">{report.suggestionCount}</span>
              <span className="text-[9px] font-medium text-blue-500 uppercase">Tips</span>
            </div>
            <div className="p-2 rounded-xl bg-emerald-50/60 border border-emerald-200/60 text-center">
              <span className="text-xs font-bold text-emerald-600 block">{report.passedChecks.length}</span>
              <span className="text-[9px] font-medium text-emerald-600 uppercase">Passed</span>
            </div>
          </div>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="px-5 py-2.5 bg-[#FAF8FF] border-b border-[#E9E2FF] flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
              filter === "all"
                ? "bg-[#6941F5] text-white border-[#6941F5]"
                : "bg-white text-[#51607A] border-[#E9E2FF]"
            }`}
          >
            All Items ({report.issues.length + report.passedChecks.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("issues")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
              filter === "issues"
                ? "bg-[#6941F5] text-white border-[#6941F5]"
                : "bg-white text-[#51607A] border-[#E9E2FF]"
            }`}
          >
            Issues ({report.issues.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("passed")}
            className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer border ${
              filter === "passed"
                ? "bg-[#6941F5] text-white border-[#6941F5]"
                : "bg-white text-[#51607A] border-[#E9E2FF]"
            }`}
          >
            Passed ({report.passedChecks.length})
          </button>
        </div>

        {/* ── Scrollable List ── */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filter !== "passed" && (
            <div className="space-y-2.5">
              {filteredIssues.length === 0 ? (
                <div className="text-center py-6">
                  <CheckCircle2 className="w-8 h-8 text-[#10B981] mx-auto mb-2" />
                  <p className="text-xs font-bold text-[#17143F]">Zero Critical Issues Found</p>
                  <p className="text-[11px] text-[#51607A] mt-0.5">Your resume adheres to high writing standards.</p>
                </div>
              ) : (
                filteredIssues.map((issue) => (
                  <div
                    key={issue.id}
                    className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                      issue.severity === "critical"
                        ? "bg-red-50/50 border-red-200"
                        : issue.severity === "warning"
                        ? "bg-amber-50/50 border-amber-200"
                        : "bg-blue-50/50 border-blue-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {issue.severity === "critical" ? (
                          <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
                        ) : issue.severity === "warning" ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        ) : (
                          <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        )}
                        <span
                          className={`font-bold capitalize ${
                            issue.severity === "critical"
                              ? "text-red-700"
                              : issue.severity === "warning"
                              ? "text-amber-700"
                              : "text-blue-700"
                          }`}
                        >
                          {issue.title || issue.category.replace("_", " ")}
                        </span>
                      </div>

                      <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/80 text-[#51607A]">
                        {issue.severity}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#17143F] font-medium leading-relaxed">
                      {issue.explanation}
                    </p>

                    <div className="pt-1 flex items-center justify-between border-t border-black/5">
                      <span className="text-[10px] text-[#51607A] italic">
                        Tip: {issue.suggestedCorrection}
                      </span>
                      {issue.targetSection && (
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateToSection(issue.targetSection!);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6941F5] hover:underline cursor-pointer border-none bg-transparent"
                        >
                          <span>Fix</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {filter !== "issues" && report.passedChecks.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#51607A] block px-1">
                Verified Standards ({report.passedChecks.length})
              </span>
              {report.passedChecks.map((check, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-emerald-50/40 border border-emerald-200/50 flex items-center gap-2 text-xs text-[#065F46]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                  <span className="text-[11px] font-medium">{check}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Footer: Path to 28-point ATS Lab ── */}
        <div className="p-4 border-t border-[#E9E2FF] bg-[#FAF8FF] flex items-center justify-between">
          <div className="text-[11px] text-[#51607A]">
            <span className="font-semibold text-[#17143F]">Need full ATS parsing?</span>
            <p className="text-[10px]">Test job description alignment in ATS Lab</p>
          </div>

          {onOpenATSAnalyzer && (
            <button
              type="button"
              onClick={onOpenATSAnalyzer}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#F0ECFF] text-[#6941F5] border border-[#6941F5]/30 text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>ATS Lab</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
