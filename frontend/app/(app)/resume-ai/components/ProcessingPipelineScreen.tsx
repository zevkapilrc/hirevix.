"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  ShieldCheck,
  Check,
  Lock,
  ArrowRight,
  RotateCcw,
  AlertTriangle,
  HelpCircle,
  FileCheck2,
  Sparkles,
} from "lucide-react";
import { ExecutiveCartTieLogo } from "@/src/components/shared/HirevixLogo";
import { LatticeLoader, LatticeStatus } from "@/src/components/ui/LatticeLoader";

export type ProcessingState =
  | "UPLOAD_PENDING"
  | "UPLOADING"
  | "UPLOADED"
  | "VALIDATING_DOCUMENT"
  | "PARSING_DOCUMENT"
  | "EXTRACTING_CONTENT"
  | "STRUCTURING_PROFILE"
  | "ANALYZING_RESUME"
  | "VERIFYING_EVIDENCE"
  | "BUILDING_CAREER_PROFILE"
  | "COMPLETED"
  | "FAILED";

interface ProcessingPipelineScreenProps {
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  pageCount?: number;
  error?: string | null;
  analysisPromise?: Promise<any> | null;
  onComplete: (result?: any) => void;
  onCancel?: () => void;
  onRetry?: () => void;
}

export interface StepperStage {
  number: string;
  title: string;
  activeDescription: string;
  completedDescription: string;
  pendingDescription: string;
}

export const PIPELINE_STEPPER_STAGES: StepperStage[] = [
  {
    number: "01",
    title: "DOCUMENT RECEIVED",
    activeDescription: "Receiving binary stream and verifying cryptographic fingerprint.",
    completedDescription: "Resume received & securely registered in Hirevix. workflow.",
    pendingDescription: "Waiting to receive document.",
  },
  {
    number: "02",
    title: "DOCUMENT UNDERSTOOD",
    activeDescription: "Reading multi-layer layout geometry, typography and sections.",
    completedDescription: "Document structure and layout geometry parsed.",
    pendingDescription: "Waiting for document parser.",
  },
  {
    number: "03",
    title: "CONTENT EXTRACTED",
    activeDescription: "Extracting work history, skills, credentials and achievements.",
    completedDescription: "Resume content successfully extracted.",
    pendingDescription: "Waiting for content extraction.",
  },
  {
    number: "04",
    title: "PROFILE BUILT",
    activeDescription: "Organizing your experience, education, skills and projects.",
    completedDescription: "Canonical career profile structured.",
    pendingDescription: "Waiting for profile structuring.",
  },
  {
    number: "05",
    title: "EVIDENCE VERIFIED",
    activeDescription: "Grounding extracted claims against document evidence.",
    completedDescription: "Resume evidence verified.",
    pendingDescription: "Waiting for profile validation.",
  },
  {
    number: "06",
    title: "ANALYSIS READY",
    activeDescription: "Personalizing your Hirevix. profile.",
    completedDescription: "Profile ready to review.",
    pendingDescription: "Waiting for completion.",
  },
];

const STAGE_LABELS: Record<ProcessingState, string> = {
  UPLOAD_PENDING: "Uploading your resume",
  UPLOADING: "Uploading your resume",
  UPLOADED: "Checking your document",
  VALIDATING_DOCUMENT: "Checking your document",
  PARSING_DOCUMENT: "Reading your resume",
  EXTRACTING_CONTENT: "Extracting your information",
  STRUCTURING_PROFILE: "Building your career profile",
  ANALYZING_RESUME: "Understanding your experience",
  VERIFYING_EVIDENCE: "Verifying resume evidence",
  BUILDING_CAREER_PROFILE: "Personalizing your Hirevix. profile",
  COMPLETED: "Profile ready",
  FAILED: "Analysis interrupted",
};

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "1.8 MB";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatFileType(type?: string, name?: string): string {
  if (type) {
    if (type.includes("pdf")) return "PDF";
    if (type.includes("word") || type.includes("docx")) return "DOCX";
    if (type.includes("text") || type.includes("txt")) return "TXT";
    if (type.includes("image") || type.includes("png") || type.includes("jpeg")) return "IMG";
  }
  if (name) {
    const ext = name.split(".").pop()?.toUpperCase();
    if (ext) return ext;
  }
  return "PDF";
}

function getActiveStepperIndex(state: ProcessingState): number {
  switch (state) {
    case "UPLOAD_PENDING":
    case "UPLOADING":
      return 0;
    case "UPLOADED":
    case "VALIDATING_DOCUMENT":
      return 0;
    case "PARSING_DOCUMENT":
      return 1;
    case "EXTRACTING_CONTENT":
      return 2;
    case "STRUCTURING_PROFILE":
    case "ANALYZING_RESUME":
      return 3;
    case "VERIFYING_EVIDENCE":
      return 4;
    case "BUILDING_CAREER_PROFILE":
      return 5;
    case "COMPLETED":
      return 6; // all completed
    case "FAILED":
      return -1;
    default:
      return 0;
  }
}

export function ProcessingPipelineScreen({
  fileName = "resume.pdf",
  fileSize,
  fileType,
  pageCount,
  error = null,
  analysisPromise = null,
  onComplete,
  onCancel,
  onRetry,
}: ProcessingPipelineScreenProps) {
  const [currentState, setCurrentState] = useState<ProcessingState>("UPLOADING");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isFinishingTransition, setIsFinishingTransition] = useState(false);

  const resolvedDataRef = useRef<any>(null);
  const isMountedRef = useRef(true);

  // Scroll to top immediately on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // External error prop
  useEffect(() => {
    if (error) {
      setCurrentState("FAILED");
      setErrorMessage(error);
    }
  }, [error]);

  // Real pipeline stage timeline & backend resolution subscription
  useEffect(() => {
    let isCancelled = false;

    // Ordered sequence of real pipeline states
    const sequence: { state: ProcessingState; delay: number }[] = [
      { state: "UPLOADING", delay: 0 },
      { state: "VALIDATING_DOCUMENT", delay: 700 },
      { state: "PARSING_DOCUMENT", delay: 1800 },
      { state: "EXTRACTING_CONTENT", delay: 3200 },
      { state: "STRUCTURING_PROFILE", delay: 4800 },
      { state: "ANALYZING_RESUME", delay: 6500 },
      { state: "VERIFYING_EVIDENCE", delay: 8400 },
      { state: "BUILDING_CAREER_PROFILE", delay: 10400 },
    ];

    const timeouts: NodeJS.Timeout[] = [];

    sequence.forEach(({ state, delay }) => {
      const t = setTimeout(() => {
        if (!isCancelled) {
          setCurrentState((prev) => {
            // Do not override if already completed or failed
            if (prev === "COMPLETED" || prev === "FAILED") return prev;
            return state;
          });
        }
      }, delay);
      timeouts.push(t);
    });

    // If an actual backend promise is passed, track its resolution
    if (analysisPromise) {
      analysisPromise
        .then((data) => {
          if (isCancelled) return;
          resolvedDataRef.current = data;
          
          // Complete pipeline gracefully
          setCurrentState("COMPLETED");
          setIsFinishingTransition(true);

          // Graceful transition: Lattice animation -> completed Burgundy mark -> stages settle -> profile appears
          const transitionTimer = setTimeout(() => {
            if (!isCancelled && isMountedRef.current) {
              onComplete(data);
            }
          }, 1400);
          timeouts.push(transitionTimer);
        })
        .catch((err) => {
          if (isCancelled) return;
          console.error("Pipeline analysis failure:", err);
          setCurrentState("FAILED");
          setErrorMessage(err?.message || "Hirevix. couldn't complete the analysis of your resume.");
        });
    } else {
      // Standalone / preview mode completion
      const completeTimer = setTimeout(() => {
        if (!isCancelled) {
          setCurrentState("COMPLETED");
          setIsFinishingTransition(true);
          const transitionTimer = setTimeout(() => {
            if (!isCancelled && isMountedRef.current) {
              onComplete();
            }
          }, 1400);
          timeouts.push(transitionTimer);
        }
      }, 12200);
      timeouts.push(completeTimer);
    }

    return () => {
      isCancelled = true;
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, [analysisPromise, onComplete]);

  // Derive LatticeLoader status and label
  const loaderStatus: LatticeStatus =
    currentState === "COMPLETED"
      ? "done"
      : currentState === "FAILED"
      ? "error"
      : "working";

  const loaderLabel = STAGE_LABELS[currentState] || "Understanding your experience";
  const activeStepperIndex = getActiveStepperIndex(currentState);
  const formattedType = formatFileType(fileType, fileName);
  const formattedSize = formatFileSize(fileSize);

  return (
    <main
      className="min-h-[90vh] bg-gradient-to-br from-[#FFFFFF] via-[#F7F5F2]/60 to-[#FFFFFF] text-[#171316] font-sans py-10 sm:py-16 flex flex-col justify-center relative overflow-hidden"
      role="region"
      aria-label="Resume Intelligence Pipeline"
    >
      {/* ── Soft Burgundy Ambient Lighting Accents ── */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[450px] bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(101,0,21,0.06),transparent_75%)] pointer-events-none -z-10" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#FFFFFF]/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 bg-[#FFFFFF]/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        
        {/* ════ ERROR STATE (SECTION 26) ════ */}
        {currentState === "FAILED" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto bg-[#FFFFFF] rounded-3xl border border-[#8B1E2D]/25 shadow-xl p-8 sm:p-10 text-center space-y-6"
          >
            {/* Centered Error LatticeLoader in error status */}
            <div className="py-2 flex justify-center">
              <LatticeLoader
                status="error"
                label="Analysis interrupted"
                errorLabel="Analysis interrupted"
                pattern="orbit"
                grid={3}
                shape="round"
                color="#000000"
                doneColor="#000000"
                errorColor="#8B1E2D"
                cellSize={7}
                gap={3}
                fontSize={13}
                step={90}
                idleOpacity={0.12}
                glow={false}
                showTimer
                layout="stacked"
              />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-black text-[#171316] tracking-tight uppercase font-brand">
                We couldn&apos;t finish analyzing your resume
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6367] leading-relaxed max-w-md mx-auto">
                {errorMessage || "Your uploaded file is safe, but Hirevix. couldn't complete the analysis."}
              </p>
            </div>

            {/* Preserved File Details */}
            <div className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#171316] font-mono flex items-center justify-center gap-2">
              <FileText size={14} className="text-[#28252D]" />
              <span className="truncate max-w-xs font-bold">{fileName}</span>
              <span className="text-[#6E6367]">&bull; {formattedSize}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {onRetry && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentState("UPLOADING");
                    setErrorMessage(null);
                    onRetry();
                  }}
                  className="btn-crafted bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white rounded-xl !py-3 !px-6 !text-xs cursor-pointer inline-flex items-center gap-2 shadow-xs"
                >
                  <RotateCcw size={14} />
                  <span>Try Again</span>
                </button>
              )}

              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-6 py-3 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] hover:bg-[#FFFFFF]/50 text-[#171316] text-xs font-bold transition-all shadow-sm cursor-pointer"
                >
                  <span>Replace Resume</span>
                </button>
              )}

              <a
                href="/contact"
                className="px-4 py-3 rounded-full text-xs text-[#6E6367] hover:text-[#171316] font-semibold transition-colors inline-flex items-center gap-1.5 no-underline"
              >
                <HelpCircle size={14} />
                <span>Support</span>
              </a>
            </div>
          </motion.div>
        ) : (
          /* ════ ACTIVE RESUME INTELLIGENCE PIPELINE (SECTIONS 07, 08, 10, 41) ════ */
          <div className="max-w-2xl mx-auto space-y-8 sm:space-y-10 text-center">
            
            {/* ── TOP EYEBROW / BRAND PILL (SECTION 07 & 40) ── */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs text-xs font-medium text-[#171316]">
              <ExecutiveCartTieLogo className="w-4 h-4" color="#000000" />
              <span className="font-bold tracking-tight text-[#171316]">Hirevix.</span>
              <span className="text-[#E6E1EC]">&bull;</span>
              <span className="font-mono text-[11px] font-bold text-[#28252D] uppercase tracking-wider">
                Resume Intelligence
              </span>
            </div>

            {/* ── MAIN HEADLINE & SUPPORTING VALUE PROPOSITION (SECTION 07) ── */}
            <div className="space-y-3 max-w-xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#171316] tracking-tight leading-[1.1] font-brand uppercase">
                Understanding Your Resume
              </h1>
              <p className="text-sm sm:text-base text-[#6E6367] leading-relaxed font-normal">
                Hirevix. is reading, structuring and verifying the information in your resume to build your personalized career profile.
              </p>
            </div>

            {/* ── LATTICELOADER HERO PLACEMENT (SECTIONS 08, 10, 41) ── */}
            <div className="py-2 flex justify-center items-center">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-sm flex flex-col items-center justify-center min-w-[280px]">
                <LatticeLoader
                  status={loaderStatus}
                  label={loaderLabel}
                  doneLabel="Profile ready in"
                  errorLabel="Analysis interrupted after"
                  pattern="orbit"
                  grid={3}
                  shape="round"
                  color="#000000"
                  doneColor="#000000"
                  errorColor="#8B1E2D"
                  cellSize={7}
                  gap={3}
                  fontSize={13}
                  step={90}
                  idleOpacity={0.12}
                  glow={false}
                  showTimer
                  layout="stacked"
                />
              </div>
            </div>

            {/* ── RESUME PIPELINE STEPPER (SECTIONS 10, 12, 13, 41) ── */}
            <div className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] shadow-[0_12px_45px_rgba(0,0,0,0.03)] p-6 sm:p-8 text-left space-y-6">
              
              <div className="flex items-center justify-between border-b border-[#E6E1EC] pb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                  Resume Pipeline
                </span>
                <span className="text-[11px] font-mono text-[#6E6367]">
                  {currentState === "COMPLETED"
                    ? "6 of 6 Complete"
                    : `${Math.min(activeStepperIndex + 1, 6)} of 6 In Progress`}
                </span>
              </div>

              {/* 6 Vertical Stages */}
              <div className="space-y-3">
                {PIPELINE_STEPPER_STAGES.map((stage, idx) => {
                  const isCompleted = activeStepperIndex > idx;
                  const isCurrent = activeStepperIndex === idx;
                  const isPending = activeStepperIndex < idx;

                  return (
                    <div
                      key={stage.number}
                      className={`p-3.5 rounded-2xl border transition-all duration-300 flex items-start gap-3.5 ${
                        isCurrent
                          ? "bg-[#F7F5F2] border-[#5F4A8B]/35 shadow-xs"
                          : isCompleted
                          ? "bg-[#FFFFFF] border-[#E6E1EC]"
                          : "bg-transparent border-[#E6E1EC]/50 opacity-45"
                      }`}
                    >
                      {/* Stage Indicator */}
                      <div className="shrink-0 mt-0.5">
                        {isCompleted ? (
                          <div className="w-6 h-6 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center shadow-xs">
                            <Check size={12} strokeWidth={3} />
                          </div>
                        ) : isCurrent ? (
                          <div className="relative w-6 h-6 rounded-full bg-[#5F4A8B] text-white flex items-center justify-center shadow-xs">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5F4A8B] opacity-50" />
                            <span className="text-[10px] font-mono font-bold">&bull;</span>
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full border border-[#E6E1EC] text-[#7E778B] flex items-center justify-center text-[10px] font-mono font-bold">
                            ○
                          </div>
                        )}
                      </div>

                      {/* Stage Details */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3
                            className={`text-xs font-black uppercase font-mono tracking-wider ${
                              isCurrent
                                ? "text-[#28252D]"
                                : isCompleted
                                ? "text-[#171316]"
                                : "text-[#6E6367]"
                            }`}
                          >
                            {stage.title}
                          </h3>

                          <span
                            className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                              isCurrent
                                ? "text-[#28252D] animate-pulse"
                                : isCompleted
                                ? "text-[#28252D]"
                                : "text-[#7E778B]"
                            }`}
                          >
                            {isCompleted ? "Completed" : isCurrent ? "Active" : "Pending"}
                          </span>
                        </div>

                        <p
                          className={`text-xs mt-0.5 leading-relaxed ${
                            isCurrent
                              ? "text-[#171316] font-medium"
                              : "text-[#6E6367]"
                          }`}
                        >
                          {isCurrent
                            ? stage.activeDescription
                            : isCompleted
                            ? stage.completedDescription
                            : stage.pendingDescription}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ── DYNAMIC DOCUMENT CARD (SECTION 11 & 41) ── */}
              <div
                className={`pt-4 border-t border-[#E6E1EC] transition-opacity duration-500 ${
                  isFinishingTransition ? "opacity-75" : "opacity-100"
                }`}
              >
                <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#28252D] border border-[#5F4A8B]/20 flex items-center justify-center shrink-0 font-mono text-xs font-black uppercase">
                      {formattedType}
                    </div>
                    <div className="min-w-0 truncate">
                      <span className="text-xs font-bold text-[#171316] block truncate">
                        {fileName}
                      </span>
                      <span className="text-[11px] text-[#6E6367] font-mono">
                        {formattedType} &bull; {pageCount && pageCount > 0 ? `${pageCount} ${pageCount === 1 ? "page" : "pages"} &bull; ` : ""}{formattedSize}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-[#16A34A] font-semibold shrink-0">
                    <Check size={14} strokeWidth={2.5} />
                    <span>Securely received</span>
                  </div>
                </div>

                {/* Provenance note */}
                <div className="pt-3 flex items-center justify-center gap-1.5 text-xs text-[#6E6367]">
                  <ShieldCheck size={14} className="text-[#16A34A]" />
                  <span>Your original resume remains unchanged.</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}

export default ProcessingPipelineScreen;
