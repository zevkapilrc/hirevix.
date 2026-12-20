"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";
import { usePipelineStream } from "./hooks/usePipelineStream";
import type { PipelineStageId } from "./types";

const FRIENDLY_STAGE_COPY: Record<
  PipelineStageId,
  { title: string; pending: string; running: string; done: string }
> = {
  extract: {
    title: "Extracting content",
    pending: "Read text and document structure from your resume.",
    running: "Reading resume content...",
    done: "Document content extracted.",
  },
  validate: {
    title: "Identifying resume sections",
    pending: "Locate experience, education, skills, and projects.",
    running: "Checking document structure and sections...",
    done: "Resume sections identified.",
  },
  engine: {
    title: "Analyzing ATS compatibility",
    pending: "Review formatting, keywords, and structure.",
    running: "Checking ATS compatibility...",
    done: "ATS compatibility checks completed.",
  },
  recruiter: {
    title: "Reviewing experience and skills",
    pending: "Evaluate clarity, relevance, and skill coverage.",
    running: "Reviewing your experience and skills...",
    done: "Experience and skills reviewed.",
  },
  insights: {
    title: "Preparing your report",
    pending: "Organize verified findings and recommendations.",
    running: "Preparing your analysis report...",
    done: "Your analysis report is ready.",
  },
};

export default function ResumeAnalyzePipelinePage() {
  const { state, handleCancel, handleRetry } = usePipelineStream();
  const [fileName, setFileName] = useState<string>("");
  const [targetRole, setTargetRole] = useState<string>("");

  useEffect(() => {
    try {
      const storedFile = sessionStorage.getItem("hirevix_last_analyzed_resume");
      const storedRole = sessionStorage.getItem("hirevix_target_role");
      if (storedFile) setFileName(storedFile);
      if (storedRole) setTargetRole(storedRole);
    } catch {}
  }, []);

  const isComplete = state.status === "done";
  const isCancelled = state.status === "cancelled";
  const isFailed = state.status === "failed";
  const isRunning = state.status === "running";

  const displayName = fileName || "Uploaded resume";
  const fileFormat = useMemo(() => {
    const lower = displayName.toLowerCase();
    if (lower.endsWith(".docx")) return "DOCX";
    if (lower.endsWith(".doc")) return "DOC";
    if (lower.endsWith(".pdf")) return "PDF";
    return "Document";
  }, [displayName]);

  // Honest progress derived strictly from confirmed completed pipeline stages
  const totalStages = Math.max(1, state.stages.length);
  const completedStagesCount = state.stages.filter((s) => s.status === "done").length;
  const progressPct = isComplete
    ? 100
    : Math.min(99, Math.round((completedStagesCount / totalStages) * 100));

  const activeStage = state.stages.find((s) => s.status === "running") || null;
  const statusCopy = isComplete
    ? "Your resume analysis is ready to review."
    : isFailed
    ? state.errorMessage || "We couldn't finish analyzing this document."
    : isCancelled
    ? "Analysis was cancelled before completion."
    : activeStage
    ? FRIENDLY_STAGE_COPY[activeStage.id]?.running || "Reviewing your resume..."
    : "Preparing your document for review...";

  const resultHref = state.analysisId
    ? `/resume/analyze/result/${state.analysisId}`
    : "/resume/analyze";

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F2] text-[#28252D] font-sans">
      <MarketingNavbar />

      <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12">
        {/* Compact Top Navigation / Back Action */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            href="/resume/analyze"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575163] hover:text-[#5F4A8B] transition no-underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Resume Analyzer</span>
          </Link>

          {isRunning && (
            <button
              type="button"
              onClick={handleCancel}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-white hover:bg-[#F3EEF8] text-xs font-semibold text-[#575163] hover:text-[#28252D] transition cursor-pointer"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Cancel analysis</span>
            </button>
          )}
        </div>

        {/* Balanced 2-Column Porcelain Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Document Information Card */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl bg-white border border-[#E6E1EC] p-6 shadow-level-1 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E8DFF0] border border-[#D9CEE6] text-[#5F4A8B] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="type-tech-label text-[10px] uppercase tracking-wider text-[#575163]">
                    Resume Document
                  </div>
                  <h2
                    className="text-sm font-semibold text-[#28252D] m-0 break-words leading-snug"
                    title={displayName}
                  >
                    {displayName}
                  </h2>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E6E1EC] m-0 text-xs">
                <div>
                  <dt className="type-tech-label text-[10px] uppercase text-[#7E778B]">
                    Format
                  </dt>
                  <dd className="font-semibold text-[#28252D] mt-0.5 m-0">
                    {fileFormat}
                  </dd>
                </div>
                <div>
                  <dt className="type-tech-label text-[10px] uppercase text-[#7E778B]">
                    Status
                  </dt>
                  <dd className="mt-0.5 m-0">
                    {isComplete ? (
                      <span className="inline-flex items-center gap-1 text-[#287A55] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Ready
                      </span>
                    ) : isFailed ? (
                      <span className="inline-flex items-center gap-1 text-[#B74747] font-semibold">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Failed
                      </span>
                    ) : isCancelled ? (
                      <span className="text-[#575163] font-semibold">Cancelled</span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#5F4A8B] font-semibold">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        In progress
                      </span>
                    )}
                  </dd>
                </div>
                {targetRole && (
                  <div className="col-span-2 pt-2 border-t border-[#F3EEF8]">
                    <dt className="type-tech-label text-[10px] uppercase text-[#7E778B]">
                      Target Role
                    </dt>
                    <dd className="font-semibold text-[#28252D] mt-0.5 m-0">
                      {targetRole}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="pt-4 border-t border-[#E6E1EC] flex items-start gap-2 text-xs text-[#575163] leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#287A55] shrink-0 mt-0.5" />
                <span>
                  Your document is processed securely inside your Hirevix. workspace and is never shared with third parties.
                </span>
              </div>
            </div>
          </aside>

          {/* RIGHT: Clean Progress & Stages Panel */}
          <section className="lg:col-span-8 rounded-2xl bg-white border border-[#E6E1EC] p-6 sm:p-8 shadow-level-1 space-y-6">
            {/* Header */}
            <div className="space-y-2 pb-5 border-b border-[#E6E1EC]">
              <h1 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] tracking-tight leading-tight m-0">
                {isComplete
                  ? "Your resume analysis is ready."
                  : isFailed
                  ? "We couldn't complete the analysis"
                  : isCancelled
                  ? "Analysis cancelled"
                  : "Analyzing your resume"}
              </h1>
              <p className="type-body text-sm text-[#575163] leading-relaxed m-0 max-w-2xl">
                {isComplete
                  ? "We reviewed your resume's structure, content, experience, skills, and ATS compatibility. Open your report to see verified findings and suggestions."
                  : isFailed
                  ? state.errorMessage ||
                    "Something interrupted processing. You can retry with the same document or upload a different file."
                  : isCancelled
                  ? "You cancelled this review. Retry anytime to generate your report."
                  : "We're reviewing your resume to help you understand its strengths and identify opportunities to improve it."}
              </p>
            </div>

            {/* Honest Progress Bar */}
            <div className="space-y-2.5" aria-live="polite">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#28252D]">{statusCopy}</span>
                <span className="type-dashboard-number font-semibold text-[#5F4A8B] tabular-nums">
                  {progressPct}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#F3EEF8] overflow-hidden border border-[#E6E1EC]">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    isFailed
                      ? "bg-[#B74747]"
                      : isComplete
                      ? "bg-[#287A55]"
                      : "bg-[#5F4A8B]"
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="text-[11px] text-[#7E778B]">
                {completedStagesCount} of {totalStages} stages completed
              </div>
            </div>

            {/* User-Friendly Processing Stages */}
            <ol className="space-y-2.5 m-0 p-0 list-none">
              {state.stages.map((stage) => {
                const copy = FRIENDLY_STAGE_COPY[stage.id] || {
                  title: stage.title,
                  pending: stage.shortDesc,
                  running: stage.shortDesc,
                  done: "Completed.",
                };
                const done = stage.status === "done";
                const running = stage.status === "running";
                const failed = stage.status === "failed";

                return (
                  <li
                    key={stage.id}
                    className={`flex items-start gap-3.5 p-4 rounded-xl border transition-colors ${
                      running
                        ? "bg-[#F3EEF8] border-[#D9CEE6]"
                        : done
                        ? "bg-[#ECF5F0]/55 border-[#CBE3D6]"
                        : failed
                        ? "bg-[#FDF0F0] border-[#F0CECE]"
                        : "bg-[#FAF9F7] border-[#E6E1EC]"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-[#287A55]" />
                      ) : running ? (
                        <Loader2 className="w-5 h-5 text-[#5F4A8B] animate-spin" />
                      ) : failed ? (
                        <AlertCircle className="w-5 h-5 text-[#B74747]" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-[#D9CEE6] bg-white" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            done
                              ? "text-[#1E5E41]"
                              : running
                              ? "text-[#5F4A8B]"
                              : failed
                              ? "text-[#9A3232]"
                              : "text-[#575163]"
                          }`}
                        >
                          {copy.title}
                        </span>
                        <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] shrink-0">
                          {done
                            ? "Completed"
                            : running
                            ? "In progress"
                            : failed
                            ? "Failed"
                            : "Pending"}
                        </span>
                      </div>
                      <p className="type-body text-xs text-[#575163] m-0 leading-relaxed">
                        {done
                          ? copy.done
                          : running
                          ? copy.running
                          : failed
                          ? "This step could not complete."
                          : copy.pending}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Completion / Retry / Upload Actions */}
            {(isComplete || isFailed || isCancelled) && (
              <div className="pt-4 border-t border-[#E6E1EC] flex flex-wrap items-center gap-3">
                {isComplete && (
                  <Link
                    href={resultHref}
                    className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm font-semibold transition no-underline shadow-sm"
                  >
                    <span>View Analysis</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}

                {(isFailed || isCancelled) && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-sm font-semibold transition cursor-pointer shadow-sm"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retry Analysis</span>
                  </button>
                )}

                <Link
                  href="/resume/analyze"
                  className="type-button inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E6E1EC] hover:border-[#5F4A8B]/40 text-sm font-semibold text-[#28252D] transition no-underline"
                >
                  <span>Upload Another Resume</span>
                </Link>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
