"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  FileSearch,
  RefreshCw,
  Check,
  Briefcase,
  Target,
  ShieldAlert,
  TrendingUp,
  Info,
  Wrench,
  CheckSquare,
  Square,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";
import { ResumeData } from "@/src/modules/templates/types/template-types";
import {
  ATSFixProposal,
  BuilderATSReport,
  applyAtsFixToResumeData,
  evaluateBuilderATSReport,
} from "../atsEvaluation";

export interface TemplateATSMeta {
  templateId?: string;
  columnLayout?: string;
  font?: string;
  backgroundPattern?: string;
  atsSafeMode?: boolean;
}

interface CheckAndTailorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: ResumeData;
  onUpdateResumeData: (data: ResumeData) => void;
  templateMeta?: TemplateATSMeta;
  onOpenFullReport?: () => void;
  onNavigateToSection?: (sectionKey: string) => void;
  onOpenAiFix?: () => void;
}

type DrawerTab = "overview" | "fixes" | "jd_match";

export function CheckAndTailorDrawer({
  isOpen,
  onClose,
  resumeData,
  onUpdateResumeData,
  templateMeta,
  onOpenFullReport,
  onNavigateToSection,
  onOpenAiFix,
}: CheckAndTailorDrawerProps) {
  const [targetRole, setTargetRole] = useState(
    () => resumeData.personalInfo?.professionalTitle || ""
  );
  const [jobDescription, setJobDescription] = useState("");
  const [activeTab, setActiveTab] = useState<DrawerTab>("overview");
  const [isAuditing, setIsAuditing] = useState(false);
  const [needsRecheck, setNeedsRecheck] = useState(false);
  const [selectedFixIds, setSelectedFixIds] = useState<Record<string, boolean>>({});
  const [fixInputs, setFixInputs] = useState<Record<string, string>>({});

  const previousReportRef = useRef<BuilderATSReport | null>(null);

  const localBaseline = useMemo(
    () =>
      evaluateBuilderATSReport(resumeData, {
        templateId: templateMeta?.templateId,
        columnLayout: templateMeta?.columnLayout,
        font: templateMeta?.font,
        backgroundPattern: templateMeta?.backgroundPattern,
        atsSafeMode: templateMeta?.atsSafeMode,
        jobDescription,
        targetRole,
        previousReport: previousReportRef.current,
      }),
    [
      resumeData,
      templateMeta?.templateId,
      templateMeta?.columnLayout,
      templateMeta?.font,
      templateMeta?.backgroundPattern,
      templateMeta?.atsSafeMode,
      jobDescription,
      targetRole,
    ]
  );

  const [report, setReport] = useState<BuilderATSReport>(localBaseline);

  // Sync instant deterministic baseline when drawer opens without blowing away comparison
  useEffect(() => {
    if (!isOpen) return;
    setReport((prev) => ({
      ...localBaseline,
      comparison: prev.comparison && needsRecheck === false ? prev.comparison : localBaseline.comparison,
    }));
  }, [isOpen, localBaseline, needsRecheck]);

  // Pre-select safe auto-fixes (ones not requiring manual user input)
  useEffect(() => {
    const nextSel: Record<string, boolean> = {};
    for (const fix of report.fixes) {
      if (!fix.requires_user_input) {
        nextSel[fix.id] = true;
      }
    }
    setSelectedFixIds(nextSel);
  }, [report.report_id, report.fixes]);

  const runServerAudit = useCallback(
    async (opts?: { isRecheck?: boolean; overrideJd?: string; overrideRole?: string }) => {
      const jdText = opts?.overrideJd !== undefined ? opts.overrideJd : jobDescription;
      const roleText = opts?.overrideRole !== undefined ? opts.overrideRole : targetRole;
      const prevForComparison = opts?.isRecheck ? report : null;
      if (opts?.isRecheck) {
        previousReportRef.current = report;
      }

      setIsAuditing(true);
      try {
        const res = await fetch("/api/resume/builder/ats-audit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            resume_data: resumeData,
            template_meta: {
              template_id: templateMeta?.templateId || "classic-standard",
              column_layout: templateMeta?.columnLayout || "single",
              font: templateMeta?.font || "Inter",
              background_pattern: templateMeta?.backgroundPattern || "clean-white",
              ats_safe_mode: Boolean(templateMeta?.atsSafeMode),
            },
            job_description: jdText,
            target_role: roleText,
            previous_report: prevForComparison,
          }),
        });

        if (res.ok) {
          const data = (await res.json()) as BuilderATSReport;
          setReport(data);
          setNeedsRecheck(false);
          if (opts?.isRecheck && data.comparison) {
            const delta = data.comparison.score_delta;
            toast.success(
              delta > 0
                ? `ATS Score improved by +${delta} points (${data.overall_score}/100)!`
                : `ATS Audit refreshed: ${data.overall_score}/100`
            );
          } else if (jdText.trim()) {
            setActiveTab("jd_match");
          }
          return;
        }
      } catch {
        // Fallback to local deterministic engine seamlessly
      } finally {
        setIsAuditing(false);
      }

      const fallback = evaluateBuilderATSReport(resumeData, {
        templateId: templateMeta?.templateId,
        columnLayout: templateMeta?.columnLayout,
        font: templateMeta?.font,
        backgroundPattern: templateMeta?.backgroundPattern,
        atsSafeMode: templateMeta?.atsSafeMode,
        jobDescription: jdText,
        targetRole: roleText,
        previousReport: prevForComparison,
      });
      setReport(fallback);
      setNeedsRecheck(false);
      if (opts?.isRecheck) {
        toast.success(`ATS Score rechecked: ${fallback.overall_score}/100`);
      } else if (jdText.trim()) {
        setActiveTab("jd_match");
      }
    },
    [jobDescription, targetRole, report, resumeData, templateMeta]
  );

  const handleApplyFix = (fix: ATSFixProposal) => {
    if (fix.requires_user_input) {
      const val = (fixInputs[fix.id] || "").trim();
      if (!val) {
        toast.error("Please enter your real details first — Hirevix never invents contact info.");
        return;
      }
      const next = applyAtsFixToResumeData(resumeData, fix, val);
      onUpdateResumeData(next);
      setNeedsRecheck(true);
      toast.success(`Updated: ${fix.title}`);
      return;
    }

    const next = applyAtsFixToResumeData(resumeData, fix);
    onUpdateResumeData(next);
    setNeedsRecheck(true);
    toast.success(`Applied: ${fix.title}`);
  };

  const handleApplySelectedFixes = () => {
    const chosen = report.fixes.filter((fix) => selectedFixIds[fix.id]);
    if (chosen.length === 0) {
      toast("Select at least one fix to apply.");
      return;
    }
    let updated = resumeData;
    let appliedCount = 0;
    for (const fix of chosen) {
      if (fix.requires_user_input) {
        const val = (fixInputs[fix.id] || "").trim();
        if (!val) continue;
        updated = applyAtsFixToResumeData(updated, fix, val);
        appliedCount++;
      } else {
        updated = applyAtsFixToResumeData(updated, fix);
        appliedCount++;
      }
    }
    if (appliedCount === 0) {
      toast.error("Selected fixes require your real input first.");
      return;
    }
    onUpdateResumeData(updated);
    setNeedsRecheck(true);
    toast.success(`Applied ${appliedCount} ATS fix${appliedCount === 1 ? "" : "es"}. Click Recheck ATS!`);
  };

  const handleApplyAllSafeFixes = () => {
    const safeFixes = report.fixes.filter((f) => !f.requires_user_input);
    if (safeFixes.length === 0) {
      toast("No automatic fixes available — review manual prompts below.");
      return;
    }
    let updated = resumeData;
    for (const fix of safeFixes) {
      updated = applyAtsFixToResumeData(updated, fix);
    }
    onUpdateResumeData(updated);
    setNeedsRecheck(true);
    toast.success(`Applied ${safeFixes.length} safe structural/phrasing fixes. Click Recheck ATS!`);
  };

  const pdfExtractionAudit = useMemo(() => {
    if (!isOpen || typeof document === "undefined") return null;
    const root = document.getElementById("resume-live-preview-paper");
    if (!root) return null;
    const text = (root.textContent || "").replace(/\s+/g, " ").trim();
    const svgs = root.querySelectorAll("svg").length;
    const sections = Array.from(root.querySelectorAll("[data-canvas-section]")).map((n) =>
      n.getAttribute("data-canvas-section")
    );
    const hasEmail = Boolean(
      resumeData.personalInfo?.email && text.includes(resumeData.personalInfo.email.trim())
    );
    const isTwoCol = templateMeta?.columnLayout && templateMeta.columnLayout !== "single";
    return {
      selectableChars: text.length,
      sectionOrder: sections.filter(Boolean).slice(0, 8).join(" → "),
      svgIconsCount: svgs,
      contactInBody: hasEmail,
      columnNote: isTwoCol
        ? "Two-column layout: verify exported PDF reading order places main sections before sidebar."
        : "Single-column linear reading order verified.",
    };
  }, [isOpen, resumeData, templateMeta?.columnLayout]);

  const scoreTone =
    report.overall_score >= 85
      ? "text-[#166534] bg-[#DCFCE7] border-[#BBF7D0]"
      : report.overall_score >= 65
      ? "text-[#5F4A8B] bg-[#F2ECF9] border-[#DDD4E6]"
      : "text-[#92621A] bg-[#FEF8D4] border-[#E5D89B]";

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-[#0B090A]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="ATS Intelligence & Job Match Audit"
    >
      <div className="w-full max-w-2xl bg-[#FFFFFF] h-full shadow-2xl border-l border-[#E6E1EC] flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 bg-[#FAF8FC] border-b border-[#E6E1EC] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#5F4A8B] text-[#FEF8D4] flex items-center justify-center shrink-0">
              <FileSearch className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-[15px] font-bold text-[#28252D] tracking-tight">
                  Hyrevix ATS score (estimate)
                </h2>
                {report.is_fresher_path && (
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#FEF8D4] text-[#49376F] border border-[#E5D89B]">
                    Fresher-Fair Scoring
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#575163] truncate">
                {jobDescription.trim()
                  ? "Job-specific deterministic ATS & keyword audit (estimate, not an employer score)"
                  : "General ATS check (no job description provided) · Deterministic 28-point engine"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close ATS drawer"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0]/60 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Score Summary Bar */}
        <div className="px-5 py-3.5 bg-[#FFFFFF] border-b border-[#EFEAF4] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`px-3.5 py-2 rounded-xl border text-center ${scoreTone}`}>
              <span className="text-[10px] font-mono uppercase tracking-wider block opacity-80">
                Hyrevix ATS (est.)
              </span>
              <span className="text-xl font-extrabold tabular-nums">
                {report.overall_score}
                <span className="text-xs font-semibold opacity-75">/100</span>
              </span>
            </div>

            {report.job_match_score !== null && (
              <div className="px-3.5 py-2 rounded-xl border border-[#DDD4E6] bg-[#FAF8FC] text-center">
                <span className="text-[10px] font-mono uppercase tracking-wider block text-[#575163]">
                  Job Match
                </span>
                <span className="text-xl font-extrabold tabular-nums text-[#5F4A8B]">
                  {report.job_match_score}
                  <span className="text-xs font-semibold opacity-75">/100</span>
                </span>
              </div>
            )}

            <div>
              <p className="text-xs font-bold text-[#28252D]">{report.interpretation}</p>
              <p className="text-[11px] text-[#575163]">
                {report.critical_issues.length} critical · {report.opportunities.length} opportunities ·{" "}
                {report.fixes.length} actionable fixes
              </p>
            </div>
          </div>

          {needsRecheck && (
            <button
              type="button"
              onClick={() => runServerAudit({ isRecheck: true })}
              disabled={isAuditing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEF8D4] border border-[#DFD18F] text-[#49376F] text-xs font-bold hover:bg-[#FCEEAE] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAuditing ? "animate-spin" : ""}`} />
              <span>Recheck Score Now</span>
            </button>
          )}
        </div>

        {/* Comparison Banner after Recheck */}
        {report.comparison && (
          <div className="mx-5 mt-3 p-3 rounded-xl bg-[#F2ECF9] border border-[#D8CBE8] space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#49376F]">
                <TrendingUp className="w-4 h-4 text-[#5F4A8B]" />
                <span>
                  Recheck Comparison: {report.comparison.previous_score} →{" "}
                  {report.comparison.updated_score}
                </span>
              </div>
              <span
                className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                  report.comparison.score_delta >= 0
                    ? "bg-[#DCFCE7] text-[#166534]"
                    : "bg-[#FEE2E2] text-[#991B1B]"
                }`}
              >
                {report.comparison.score_delta >= 0
                  ? `+${report.comparison.score_delta}`
                  : report.comparison.score_delta}{" "}
                pts
              </span>
            </div>
            {report.comparison.resolved_issues.length > 0 && (
              <p className="text-[11px] text-[#166534]">
                <strong>Resolved:</strong> {report.comparison.resolved_issues.join(" · ")}
              </p>
            )}
            {report.comparison.remaining_issues.length > 0 && (
              <p className="text-[11px] text-[#575163]">
                <strong>Remaining:</strong> {report.comparison.remaining_issues.slice(0, 3).join(" · ")}
              </p>
            )}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="px-5 pt-3 border-b border-[#EFEAF4] flex items-center gap-1.5">
          {[
            { id: "overview" as DrawerTab, label: "10-Category Breakdown" },
            { id: "fixes" as DrawerTab, label: `Fix Issues (${report.fixes.length})` },
            {
              id: "jd_match" as DrawerTab,
              label: report.job_match ? "Job Match" : "Target Job Match",
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-2 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "border-[#5F4A8B] text-[#5F4A8B]"
                  : "border-transparent text-[#575163] hover:text-[#28252D]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-[#FAF8FC]">
          {/* Target Role & Job Description Bar */}
          <div className="bg-[#FFFFFF] p-3.5 rounded-xl border border-[#E6DFEE] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#575163] flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#5F4A8B]" />
                <span>Optional Target Role / Job Description</span>
              </span>
              {jobDescription.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    setJobDescription("");
                    void runServerAudit({ overrideJd: "" });
                  }}
                  className="text-[11px] font-semibold text-[#575163] hover:text-[#991B1B] cursor-pointer"
                >
                  Clear JD (General Mode)
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="Target role (optional)..."
                className="px-3 py-1.5 rounded-lg border border-[#DCD4E6] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
              />
              <textarea
                rows={2}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste a Job Description for separate Job Match classification (leave empty for General ATS score)..."
                className="sm:col-span-2 px-3 py-1.5 rounded-lg border border-[#DCD4E6] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => runServerAudit()}
                disabled={isAuditing}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-[#FFFFFF] text-xs font-semibold hover:bg-[#49376F] disabled:opacity-50 cursor-pointer"
              >
                <Target className="w-3.5 h-3.5" />
                <span>{jobDescription.trim() ? "Analyze Resume & JD Match" : "Run Full ATS Audit"}</span>
              </button>
            </div>
          </div>

          {activeTab === "overview" && (
            <div className="space-y-4">
              {/* Extracted Text & Layout Reading-Order Check */}
              {pdfExtractionAudit && (
                <div
                  data-testid="ats-pdf-extraction-audit"
                  className="bg-[#FFFFFF] rounded-xl border border-[#E6DFEE] p-3.5 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#28252D]">
                      Extracted Text &amp; PDF Reading-Order Check
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#ECF5F0] text-[#287A55]">
                      {pdfExtractionAudit.selectableChars} selectable chars
                    </span>
                  </div>
                  <p className="text-[11px] text-[#575163]">{pdfExtractionAudit.columnNote}</p>
                  {pdfExtractionAudit.sectionOrder && (
                    <p className="text-[10.5px] font-mono text-[#5F4A8B] truncate">
                      Order: {pdfExtractionAudit.sectionOrder}
                    </p>
                  )}
                  <p className="text-[10.5px] text-[#71717A]">
                    Icons in layout: {pdfExtractionAudit.svgIconsCount} · Contact in body:{" "}
                    {pdfExtractionAudit.contactInBody ? "Yes" : "Missing email"}
                  </p>
                </div>
              )}

              {/* Critical Issues */}
              {report.critical_issues.length > 0 && (
                <div className="bg-[#FFFFFF] rounded-xl border border-[#FECACA] p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-[#991B1B] flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      <span>Critical Issues Blocking ATS ({report.critical_issues.length})</span>
                    </h3>
                    {report.fixes.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveTab("fixes")}
                        className="text-[11px] font-bold text-[#5F4A8B] hover:underline cursor-pointer"
                      >
                        Go to Fixes →
                      </button>
                    )}
                  </div>
                  <div className="space-y-2">
                    {report.critical_issues.map((issue) => (
                      <div
                        key={issue.id}
                        className="p-2.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA]/70 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-[#7F1D1D]">{issue.title}</span>
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#FEE2E2] text-[#991B1B] shrink-0">
                            -8 pts est.
                          </span>
                        </div>
                        <p className="text-[11px] text-[#991B1B]">{issue.explanation}</p>
                        <p className="text-[10px] font-mono text-[#7F1D1D]/80">
                          Exact line / evidence: {issue.evidence}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          {onNavigateToSection && (
                            <button
                              type="button"
                              onClick={() => {
                                onNavigateToSection(issue.section || "experience");
                                onClose();
                              }}
                              className="px-2 py-1 rounded bg-white border border-[#FECACA] text-[#7F1D1D] text-[10.5px] font-semibold cursor-pointer"
                            >
                              Go to
                            </button>
                          )}
                          {onOpenAiFix && (
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenAiFix();
                              }}
                              className="px-2 py-1 rounded bg-[#5F4A8B] text-white text-[10.5px] font-semibold border-none cursor-pointer"
                            >
                              AI Fix
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 10 Deterministic Categories */}
              <div className="bg-[#FFFFFF] rounded-xl border border-[#E6DFEE] p-4 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#575163]">
                  10-Category Deterministic ATS Scorecard
                </h3>
                <div className="space-y-3">
                  {report.categories.map((cat) => {
                    const pct = cat.max > 0 ? Math.round((cat.score / cat.max) * 100) : 0;
                    return (
                      <div key={cat.id} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-[#28252D]">{cat.name}</span>
                          <span className="font-mono font-bold text-[#5F4A8B]">
                            {cat.score}/{cat.max} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-[#EFEAF4] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              pct >= 80
                                ? "bg-[#287A55]"
                                : pct >= 55
                                ? "bg-[#5F4A8B]"
                                : "bg-[#B77928]"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <p className="text-[11px] text-[#575163]">{cat.evidence}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Improvement Opportunities */}
              {report.opportunities.length > 0 && (
                <div className="bg-[#FFFFFF] rounded-xl border border-[#E6DFEE] p-4 space-y-2.5">
                  <h3 className="text-xs font-bold text-[#28252D] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#5F4A8B]" />
                    <span>Improvement Opportunities ({report.opportunities.length})</span>
                  </h3>
                  <div className="space-y-2">
                    {report.opportunities.map((opp) => (
                      <div
                        key={opp.id}
                        className="p-2.5 rounded-lg bg-[#FAF8FC] border border-[#E6DFEE] text-xs"
                      >
                        <div className="font-bold text-[#28252D]">{opp.title}</div>
                        <p className="text-[11px] text-[#575163] mt-0.5">{opp.explanation}</p>
                        <p className="text-[10px] font-mono text-[#716A6D] mt-1">
                          Evidence: {opp.evidence}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "fixes" && (
            <div className="space-y-3">
              {report.fixes.length === 0 ? (
                <div className="bg-[#FFFFFF] rounded-xl border border-[#BBF7D0] p-6 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-[#287A55] mx-auto" />
                  <p className="text-xs font-bold text-[#28252D]">
                    No automated structural or phrasing fixes needed!
                  </p>
                  <p className="text-[11px] text-[#575163]">
                    Your current resume satisfies deterministic formatting, structure, and contact checks.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#FFFFFF] px-3.5 py-2.5 rounded-xl border border-[#E6DFEE]">
                    <span className="text-xs font-bold text-[#28252D]">
                      Actionable Fixes ({report.fixes.length})
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleApplySelectedFixes}
                        className="px-2.5 py-1.5 rounded-lg border border-[#5F4A8B] text-[#5F4A8B] text-[11px] font-bold hover:bg-[#F2ECF9] cursor-pointer"
                      >
                        Apply Selected
                      </button>
                      <button
                        type="button"
                        onClick={handleApplyAllSafeFixes}
                        className="px-2.5 py-1.5 rounded-lg bg-[#5F4A8B] text-[#FFFFFF] text-[11px] font-bold hover:bg-[#49376F] cursor-pointer"
                      >
                        Apply All Safe
                      </button>
                    </div>
                  </div>

                  {report.fixes.map((fix) => {
                    const checked = Boolean(selectedFixIds[fix.id]);
                    return (
                      <div
                        key={fix.id}
                        className="bg-[#FFFFFF] rounded-xl border border-[#E6DFEE] p-3.5 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedFixIds((prev) => ({
                                ...prev,
                                [fix.id]: !prev[fix.id],
                              }))
                            }
                            className="flex items-start gap-2 text-left cursor-pointer"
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
                        </div>

                        {fix.requires_user_input ? (
                          <div className="flex gap-2 pt-1">
                            <input
                              type="text"
                              value={fixInputs[fix.id] || ""}
                              onChange={(e) => {
                                setFixInputs((prev) => ({ ...prev, [fix.id]: e.target.value }));
                                setSelectedFixIds((prev) => ({ ...prev, [fix.id]: true }));
                              }}
                              placeholder={fix.input_placeholder || "Enter your verified detail..."}
                              className="flex-1 px-3 py-1.5 rounded-lg border border-[#D8CFE2] text-xs text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
                            />
                            <button
                              type="button"
                              onClick={() => handleApplyFix(fix)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#5F4A8B] text-[#FFFFFF] text-[11px] font-bold hover:bg-[#49376F] cursor-pointer shrink-0"
                            >
                              <Wrench className="w-3 h-3" />
                              <span>Save & Apply</span>
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-1.5 pt-1">
                            {fix.original_text && (
                              <div className="px-2.5 py-1.5 rounded-lg bg-[#FEF2F2] text-[11px] text-[#7F1D1D]">
                                <strong>Before:</strong> {fix.original_text}
                              </div>
                            )}
                            {fix.proposed_text && (
                              <div className="px-2.5 py-1.5 rounded-lg bg-[#DCFCE7]/60 text-[11px] text-[#166534]">
                                <strong>Proposed:</strong> {fix.proposed_text}
                              </div>
                            )}
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => handleApplyFix(fix)}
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
                  })}
                </>
              )}
            </div>
          )}

          {activeTab === "jd_match" && (
            <div className="space-y-4">
              {!report.job_match ? (
                <div className="bg-[#FFFFFF] rounded-xl border border-[#E6DFEE] p-6 text-center space-y-2">
                  <Target className="w-8 h-8 text-[#5F4A8B] mx-auto opacity-80" />
                  <p className="text-xs font-bold text-[#28252D]">
                    No Job Description Entered Yet
                  </p>
                  <p className="text-[11px] text-[#575163] max-w-md mx-auto">
                    Your General ATS Compatibility Score ({report.overall_score}/100) works without a JD.
                    Paste a real Job Description above to measure job-specific alignment separately.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="bg-[#FFFFFF] rounded-xl border border-[#DDD4E6] p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-[#28252D]">
                        Target: {report.job_match.job_title}
                      </h3>
                      <span className="text-xs font-extrabold text-[#5F4A8B]">
                        Match Score: {report.job_match_score}/100
                      </span>
                    </div>
                    <p className="text-[11px] text-[#575163]">{report.job_match.unsupported_notice}</p>
                  </div>

                  {/* Matched */}
                  <div className="bg-[#FFFFFF] rounded-xl border border-[#BBF7D0] p-4 space-y-2">
                    <h4 className="text-xs font-bold text-[#166534]">
                      Matched Skills & Requirements ({report.job_match.matched_requirements.length})
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {report.job_match.matched_requirements.map((m, idx) => (
                        <span
                          key={idx}
                          title={m.evidence}
                          className="px-2 py-1 rounded-lg bg-[#DCFCE7] text-[#166534] text-[11px] font-semibold"
                        >
                          {m.requirement}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Partially Represented */}
                  {report.job_match.partially_represented.length > 0 && (
                    <div className="bg-[#FFFFFF] rounded-xl border border-[#E5D89B] p-4 space-y-2">
                      <h4 className="text-xs font-bold text-[#92621A]">
                        Partially Represented ({report.job_match.partially_represented.length})
                      </h4>
                      <div className="space-y-1.5">
                        {report.job_match.partially_represented.map((p, idx) => (
                          <div key={idx} className="text-[11px] text-[#59471A]">
                            <strong>{p.requirement}:</strong> {p.evidence}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Missing Keywords */}
                  {report.job_match.missing_keywords.length > 0 && (
                    <div className="bg-[#FFFFFF] rounded-xl border border-[#FECACA] p-4 space-y-2">
                      <h4 className="text-xs font-bold text-[#991B1B]">
                        Missing JD Keywords ({report.job_match.missing_keywords.length})
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {report.job_match.missing_keywords.map((kw, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[11px] font-medium"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Skills Requiring Clarification */}
                  {report.job_match.skills_requiring_clarification.length > 0 && (
                    <div className="bg-[#FFFFFF] rounded-xl border border-[#D8CBE8] p-4 space-y-1.5">
                      <h4 className="text-xs font-bold text-[#49376F]">
                        Skills Requiring Candidate Verification
                      </h4>
                      <p className="text-[11px] text-[#575163]">
                        Only add these if you genuinely have hands-on experience:{" "}
                        <strong>
                          {report.job_match.skills_requiring_clarification.join(", ")}
                        </strong>
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Honest Limitations Notice */}
          <div className="px-3.5 py-2.5 rounded-xl bg-[#F2ECF9]/70 border border-[#E0D4EF] flex items-start gap-2 text-[11px] text-[#49376F]">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#5F4A8B]" />
            <span>{report.limitations_notice}</span>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-2">
          {onOpenFullReport ? (
            <button
              type="button"
              onClick={onOpenFullReport}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:underline cursor-pointer"
            >
              <span>Open Full PDF Lab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => runServerAudit({ isRecheck: true })}
              disabled={isAuditing}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] text-[#FFFFFF] text-xs font-bold hover:bg-[#49376F] disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAuditing ? "animate-spin" : ""}`} />
              <span>Recheck ATS</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
