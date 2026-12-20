"use client";

import React, { useMemo, useState } from "react";
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Wrench,
  Check,
  ArrowRight,
  CheckSquare,
  Square,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import {
  ATSFixProposal,
  applyAtsFixToResumeData,
  evaluateBuilderATSReport,
} from "../atsEvaluation";

interface FixMistakesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onUpdateResumeData: (data: ResumeData) => void;
  onNavigateToSection: (sectionKey: string) => void;
}

export function FixMistakesDrawer({
  isOpen,
  onClose,
  resumeData,
  onUpdateResumeData,
  onNavigateToSection,
}: FixMistakesDrawerProps) {
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [userInputs, setUserInputs] = useState<Record<string, string>>({});
  const [ignoredIds, setIgnoredIds] = useState<string[]>([]);

  const report = useMemo(() => evaluateBuilderATSReport(resumeData), [resumeData]);

  const activeFixes: ATSFixProposal[] = useMemo(
    () => report.fixes.filter((f) => !ignoredIds.includes(f.id)),
    [report.fixes, ignoredIds]
  );

  const selectedSafeCount = useMemo(
    () =>
      activeFixes.filter((f) => {
        if (!selectedIds[f.id]) return false;
        if (f.requires_user_input) return Boolean((userInputs[f.id] || "").trim());
        return true;
      }).length,
    [activeFixes, selectedIds, userInputs]
  );

  const handleApplyOne = (fix: ATSFixProposal) => {
    if (fix.requires_user_input) {
      const value = (userInputs[fix.id] || "").trim();
      if (!value) {
        toast.error("Please enter your verified details first — Hirevix never invents contact info.");
        return;
      }
      onUpdateResumeData(applyAtsFixToResumeData(resumeData, fix, value));
      toast.success(`Saved: ${fix.title}`);
      return;
    }

    onUpdateResumeData(applyAtsFixToResumeData(resumeData, fix));
    toast.success(`Applied fix: ${fix.title}`);
  };

  const handleApplySelected = () => {
    let next = resumeData;
    let applied = 0;
    for (const fix of activeFixes) {
      if (!selectedIds[fix.id]) continue;
      if (fix.requires_user_input) {
        const val = (userInputs[fix.id] || "").trim();
        if (!val) continue;
        next = applyAtsFixToResumeData(next, fix, val);
        applied++;
      } else {
        next = applyAtsFixToResumeData(next, fix);
        applied++;
      }
    }
    if (applied === 0) {
      toast("Select one or more fixes (and fill required fields if applicable).");
      return;
    }
    onUpdateResumeData(next);
    toast.success(`Applied ${applied} fix${applied === 1 ? "" : "es"}. Press Ctrl+Z to undo.`);
  };

  const handleApplyAllSafe = () => {
    const safeFixes = activeFixes.filter((f) => !f.requires_user_input);
    if (safeFixes.length === 0) {
      toast("Only manual input items remain — fill your verified info or jump to section.");
      return;
    }
    let next = resumeData;
    for (const fix of safeFixes) {
      next = applyAtsFixToResumeData(next, fix);
    }
    onUpdateResumeData(next);
    toast.success(`Applied ${safeFixes.length} safe phrasing/formatting fixes!`);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-[#0B090A]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Fix Resume Mistakes"
    >
      <div className="w-full max-w-xl bg-[#FFFFFF] h-full shadow-2xl border-l border-[#E6E1EC] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#FAF8FC] border-b border-[#E6E1EC] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-[#FEF8D4] flex items-center justify-center shrink-0">
              <Wrench className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-[15px] font-bold text-[#28252D] tracking-tight">
                Fix Resume Mistakes
              </h2>
              <p className="text-[11px] text-[#575163] truncate">
                Fact-safe grammar, active-verb & formatting corrections (never invents metrics)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Fix Mistakes drawer"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0]/60 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary Strip */}
        <div className="px-5 py-3 bg-[#FFFFFF] border-b border-[#EFEAF4] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs">
            <ShieldCheck className="w-4 h-4 text-[#287A55]" />
            <span className="font-semibold text-[#28252D]">
              {activeFixes.length} {activeFixes.length === 1 ? "Issue" : "Issues"} Found
            </span>
            <span className="text-[#575163]">· ATS Score {report.overall_score}/100</span>
          </div>

          {activeFixes.some((f) => !f.requires_user_input) && (
            <button
              type="button"
              onClick={handleApplyAllSafe}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5F4A8B] text-[#FFFFFF] text-[11px] font-bold hover:bg-[#49376F] cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>Fix All Safe</span>
            </button>
          )}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#FAF8FC]">
          {activeFixes.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-2xl border border-[#BBF7D0] p-8 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#287A55] mx-auto" />
              <h3 className="text-sm font-bold text-[#28252D]">
                Your Resume Looks Clean & Consistent!
              </h3>
              <p className="text-xs text-[#575163]">
                No passive phrasing clichés, inconsistent formatting, or missing essential contact fields were flagged.
              </p>
            </div>
          ) : (
            activeFixes.map((fix) => {
              const checked = Boolean(selectedIds[fix.id]);
              return (
                <div
                  key={fix.id}
                  className="bg-[#FFFFFF] rounded-xl border border-[#E6DFEE] p-4 space-y-2.5 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIds((prev) => ({
                          ...prev,
                          [fix.id]: !prev[fix.id],
                        }))
                      }
                      className="flex items-start gap-2.5 text-left cursor-pointer"
                    >
                      {checked ? (
                        <CheckSquare className="w-4 h-4 text-[#5F4A8B] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-[#8D8599] shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-[#28252D]">{fix.title}</span>
                          <span
                            className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                              fix.priority === "high"
                                ? "bg-[#FEE2E2] text-[#991B1B]"
                                : fix.priority === "medium"
                                ? "bg-[#FEF8D4] text-[#92621A]"
                                : "bg-[#F2ECF9] text-[#5F4A8B]"
                            }`}
                          >
                            {fix.priority}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#575163] mt-0.5">{fix.explanation}</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIgnoredIds((prev) => [...prev, fix.id])}
                      className="text-[10px] font-semibold text-[#716A6D] hover:text-[#28252D] cursor-pointer shrink-0"
                    >
                      Dismiss
                    </button>
                  </div>

                  {fix.requires_user_input ? (
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-1.5 text-[11px] text-[#92621A]">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>Enter your verified value below (we never invent personal data):</span>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={userInputs[fix.id] || ""}
                          onChange={(e) => {
                            setUserInputs((prev) => ({ ...prev, [fix.id]: e.target.value }));
                            setSelectedIds((prev) => ({ ...prev, [fix.id]: true }));
                          }}
                          placeholder={fix.input_placeholder || "Enter detail..."}
                          className="flex-1 px-3 py-1.5 rounded-lg border border-[#D8CFE2] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                        />
                        <button
                          type="button"
                          onClick={() => handleApplyOne(fix)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-[#FFFFFF] text-[11px] font-bold hover:bg-[#49376F] cursor-pointer shrink-0"
                        >
                          <Check className="w-3 h-3" />
                          <span>Save</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1.5 pt-1">
                      {fix.original_text && (
                        <div className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] text-[11px] text-[#7F1D1D]">
                          <strong>Current:</strong> {fix.original_text}
                        </div>
                      )}
                      {fix.proposed_text && (
                        <div className="px-2.5 py-1.5 rounded-lg bg-[#DCFCE7]/60 text-[11px] text-[#166534]">
                          <strong>Improved:</strong> {fix.proposed_text}
                        </div>
                      )}
                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateToSection(fix.target_path.section);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#575163] hover:text-[#5F4A8B] cursor-pointer"
                        >
                          <span>Edit manually</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleApplyOne(fix)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#5F4A8B] text-[#FFFFFF] text-[11px] font-bold hover:bg-[#49376F] cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          <span>Apply Fix</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E6E1EC] flex items-center justify-between gap-3">
          {ignoredIds.length > 0 ? (
            <button
              type="button"
              onClick={() => setIgnoredIds([])}
              className="text-xs font-semibold text-[#5F4A8B] hover:underline cursor-pointer"
            >
              Restore {ignoredIds.length} dismissed
            </button>
          ) : (
            <span className="text-[11px] text-[#575163]">
              Every edit supports Ctrl+Z Undo
            </span>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleApplySelected}
              disabled={selectedSafeCount === 0}
              className="px-3.5 py-2 rounded-xl bg-[#5F4A8B] text-[#FFFFFF] text-xs font-bold hover:bg-[#49376F] disabled:opacity-50 cursor-pointer"
            >
              Apply Selected ({selectedSafeCount})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
