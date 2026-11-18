"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FileText,
  ScanLine,
  CheckCircle2,
  AlertCircle,
  Clock,
  RotateCcw,
  ShieldCheck,
  Lock,
  Trash2,
  ChevronDown,
  ArrowRight,
  Eye,
  Check,
  FileCode,
  Sliders,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { WorkflowDiagram } from "@/src/components/storytelling/WorkflowDiagram";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import {
  Button,
  Card,
  FileDropzone,
  Textarea,
  ReadinessRing,
  Tag,
  ErrorState,
} from "@/components/ui";
import { uploadAndAnalyze, getAnalysisById } from "@/src/modules/resume-ai/api/resume-api";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { cn } from "@/lib/utils";

const SCAN_STEPS = [
  { id: "extract", label: "Extracting document structure & text", detail: "Parsing PDF/DOCX layout with dual engine" },
  { id: "validate", label: "Validating candidate evidence", detail: "Checking contact info, dates, and institutions" },
  { id: "ats", label: "Deterministic 28-point ATS scoring", detail: "Auditing active verbs, metrics, and standard sections" },
  { id: "recruiter", label: "Simulating 6-second recruiter visual scan", detail: "Visual hierarchy and duty statement detection" },
  { id: "suggestions", label: "Generating verifiable improvements", detail: "Evidence-backed bullet suggestions with zero hallucination" },
];

export default function ResumeAnalyzePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlAnalysisId = searchParams?.get("id");

  // State Machine: "upload" | "scanning" | "error"
  const [scanState, setScanState] = useState<"upload" | "scanning" | "error">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [showJdInput, setShowJdInput] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [previousAnalyses, setPreviousAnalyses] = useState<any[]>([]);

  const abortControllerRef = useRef<AbortController | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load previous analyses for quick continuation
  useEffect(() => {
    let isMounted = true;
    import("@/src/lib/services/authenticatedHomeService").then(({ getCandidateAnalyses }) => {
      getCandidateAnalyses().then((records) => {
        if (isMounted && records && records.length > 0) {
          setPreviousAnalyses(records);
        }
      }).catch(() => {});
    });
    return () => { isMounted = false; };
  }, []);

  // If URL has existing analysis ID, verify and route to report
  useEffect(() => {
    if (urlAnalysisId) {
      router.push(`/resume/report/${urlAnalysisId}`);
    }
  }, [urlAnalysisId, router]);

  // Elapsed timer during scanning
  useEffect(() => {
    if (scanState === "scanning") {
      setElapsedSeconds(0);
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [scanState]);

  const handleStartScan = async (selectedFile?: File) => {
    const fileToUpload = selectedFile || file;
    if (!fileToUpload) return;

    // Strict Client Validation: File Size (max 10MB)
    if (fileToUpload.size > 10 * 1024 * 1024) {
      setErrorMessage("The uploaded file exceeds the 10 MB maximum size limit. Please upload a smaller PDF, DOCX, or TXT file.");
      setScanState("error");
      return;
    }

    // Strict Client Validation: File Extension
    const validExtensions = [".pdf", ".docx", ".doc", ".txt"];
    const hasValidExt = validExtensions.some((ext) => fileToUpload.name.toLowerCase().endsWith(ext));
    if (!hasValidExt) {
      setErrorMessage("Unsupported file format. Please upload an editable PDF, Word (DOCX), or plain text (.txt) document.");
      setScanState("error");
      return;
    }

    setScanState("scanning");
    setActiveStepIndex(0);
    setErrorMessage(null);

    abortControllerRef.current = new AbortController();

    // Step progress interval simulation for visual smoothness
    const stepInterval = setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev < SCAN_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 2800);

    try {
      const result = await uploadAndAnalyze(
        fileToUpload,
        jobDescription,
        (step) => setActiveStepIndex(step),
        abortControllerRef.current.signal
      );

      clearInterval(stepInterval);

      if (result && result.analysisId) {
        // Sync into Zustand store
        try {
          useResumeAIStore.getState().setAnalysisResult(result);
        } catch (storeErr) {
          console.warn("Store sync note:", storeErr);
        }

        // Cache result in localStorage keyed by analysisId for instant refresh resilience
        if (typeof window !== "undefined") {
          try {
            const rawId = result.analysisId;
            const cleanId = rawId.replace(/^hirevix_analysis_/, "");
            localStorage.setItem(rawId, JSON.stringify(result));
            localStorage.setItem(`hirevix_analysis_${cleanId}`, JSON.stringify(result));
            localStorage.setItem("hirevix_analysis_latest", JSON.stringify(result));
          } catch (e) {
            console.warn("Storage save error:", e);
          }
        }

        // Navigate to dedicated Report route
        router.push(`/resume/report/${result.analysisId}`);
      } else {
        throw new Error("Unable to complete analysis. Please try again.");
      }
    } catch (err: any) {
      clearInterval(stepInterval);
      if (err.message === "Analysis aborted by user.") {
        setScanState("upload");
        return;
      }
      setErrorMessage(
        err.message || "An unexpected error occurred during document parsing. Please upload a clear text PDF."
      );
      setScanState("error");
    }
  };

  const handleDeletePreviousAnalysis = (idToDelete: string) => {
    if (typeof window !== "undefined") {
      const cleanId = idToDelete.replace(/^hirevix_analysis_/, "");
      localStorage.removeItem(idToDelete);
      localStorage.removeItem(cleanId);
      localStorage.removeItem(`hirevix_analysis_${cleanId}`);
      localStorage.removeItem(`hirevix_analysis_${idToDelete}`);
    }
    setPreviousAnalyses((prev) =>
      prev.filter((p) => {
        const itemKey = p.analysisId || p.id || p.resumeId;
        return itemKey !== idToDelete && itemKey !== idToDelete.replace(/^hirevix_analysis_/, "");
      })
    );
  };

  const handleCancelScan = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setScanState("upload");
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] bg-grid-dot text-[#17143F] font-sans flex flex-col justify-between selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main id="main-content" className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16">
        {/* ── STATE A: Upload View ── */}
        {scanState === "upload" && (
          <div className="max-w-2xl mx-auto flex flex-col items-center text-center animate-fade-in relative overflow-hidden p-6 sm:p-8 rounded-3xl bg-white border border-[#E9E2FF] shadow-xs">
            {/* 18% Opacity Black Trellis Pattern Overlay */}
            <HeroPatternOverlay opacity={0.18} />

            <div className="relative z-10 flex flex-col items-center text-center w-full">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F0ECFF] text-[#6941F5] border border-[#6941F5]/20 text-xs font-mono font-bold mb-4">
                <ScanLine className="w-3.5 h-3.5 text-[#6941F5]" />
                <span>Evidence-Grounded Resume Diagnostic</span>
              </div>

              <h1
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#17143F] tracking-tight m-0"
                style={{ fontWeight: 900, fontFamily: 'var(--font-satoshi), var(--font-heading), sans-serif' }}
              >
                Analyze your resume
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#51607A] mt-3 mb-6 max-w-xl leading-relaxed">
                Audits layout geometry, verb agency, metric quantification, and applicant tracking system compatibility across Workday, Greenhouse, Taleo, and Lever schemas.
              </p>

              {/* Supported Format Chips */}
              <div className="flex items-center gap-2 mb-4">
                {["PDF", "DOCX", "TXT"].map((ext) => (
                  <span
                    key={ext}
                    className="px-2.5 py-1 rounded-md bg-white border border-[#E9E2FF] text-[11px] font-mono font-semibold text-[#51607A] shadow-2xs"
                  >
                    .{ext.toLowerCase()}
                  </span>
                ))}
                <span className="text-xs text-[#51607A] ml-2">Max 10 MB · Text-based</span>
              </div>
            </div>

            {/* Paper Sheet Dropzone Container with radius 28 */}
            <div className="w-full bg-white p-5 sm:p-8 rounded-[28px] border border-[#E9E2FF] shadow-soft-sm hover:shadow-soft-md transition-all">
              <FileDropzone
                onFileSelect={(f) => {
                  setFile(f);
                  handleStartScan(f);
                }}
                selectedFile={file}
                onClearFile={() => setFile(null)}
                className="w-full border-dashed border-2 border-[#E9E2FF] hover:border-[#6941F5] bg-[#FAF8FF] rounded-[20px] transition-colors py-12"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between text-xs text-[#51607A] border-t border-[#E9E2FF] pt-3 px-1">
                <span>Supported formats: <strong>PDF, DOCX, TXT</strong></span>
                <span>Maximum file size: <strong>10 MB</strong></span>
              </div>
            </div>

            {/* Optional Job Description Collapsible */}
            <div className="w-full mt-5 text-left">
              <button
                type="button"
                onClick={() => setShowJdInput((p) => !p)}
                className="flex items-center gap-2 text-xs font-medium text-[#6941F5] hover:text-[#5427D9] focus:outline-hidden cursor-pointer py-1"
              >
                <span>{showJdInput ? "− Hide target job description" : "+ Add target job description (Optional for role-specific keyword matching)"}</span>
              </button>

              {showJdInput && (
                <div className="mt-3 animate-fade-in">
                  <Textarea
                    placeholder="Paste the target job description or requisition requirements here to evaluate role-specific skill alignment and keyword coverage..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    rows={4}
                    className="w-full text-xs"
                  />
                </div>
              )}
            </div>

            {/* Existing Resumes Section (If user has previous analyses) */}
            {previousAnalyses.length > 0 && (
              <div className="w-full mt-8 pt-6 border-t border-[#E9E2FF] text-left">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-[#17143F] uppercase tracking-wider font-mono">
                    Recent Resumes
                  </span>
                  <Link href="/dashboard" className="text-xs text-[#6941F5] hover:underline font-medium">
                    View in workspace →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {previousAnalyses.slice(0, 4).map((prev) => {
                    const pId = prev.analysisId || prev.id || prev.resumeId;
                    const pScore = prev.atsScore ?? prev.overallScore ?? 75;
                    const pDate = prev.createdAt
                      ? new Date(prev.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                      : (prev.date || "Recently");

                    return (
                      <div
                        key={pId}
                        className="p-3.5 rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] hover:bg-[#F0ECFF] hover:border-[#6941F5]/30 transition-colors flex items-center justify-between"
                      >
                        <div className="min-w-0 pr-2">
                          <p className="text-xs font-semibold text-[#17143F] truncate">{prev.fileName || "Candidate Resume.pdf"}</p>
                          <p className="text-[11px] text-[#51607A] font-mono mt-0.5">
                            ATS Score: <span className="font-semibold text-[#10B981]">{pScore}%</span> · {pDate}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Link
                            href={`/resume/report/${pId}`}
                            className="text-xs font-semibold text-[#6941F5] hover:text-[#5427D9] whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#E9E2FF] bg-white hover:bg-[#FAF8FF] shadow-2xs"
                          >
                            View Report
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeletePreviousAnalysis(pId)}
                            className="p-1.5 text-[#51607A] hover:text-[#B42318] hover:bg-white rounded-lg transition-colors cursor-pointer"
                            title="Remove from history"
                            aria-label="Remove from history"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Trust and Integrity Notes */}
            <div className="mt-8 pt-6 border-t border-[#E9E2FF] w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#51607A]">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Deterministic scoring</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Lock className="w-4 h-4 text-[#6941F5] shrink-0" />
                <span>Private &amp; strictly encrypted</span>
              </div>
              <div className="flex items-center justify-center sm:justify-end gap-2">
                <Trash2 className="w-4 h-4 text-[#51607A] shrink-0" />
                <span>Delete records anytime</span>
              </div>
            </div>

            {/* Sample Report link */}
            <div className="mt-6 text-xs text-[#51607A]">
              Want to see a preview first?{" "}
              <Link href="/resume/report/sample" className="text-[#6941F5] font-semibold underline underline-offset-4">
                View a sample verified report
              </Link>
            </div>

            {/* Real Analysis Workflow Explanation with Connectors */}
            <div className="w-full mt-12 pt-8 border-t border-[#E9E2FF]">
              <WorkflowDiagram
                title="How the Hirevix Analysis Engine Works"
                subtitle="From text extraction to verifiable improvements in seconds without generic AI hallucinations."
                steps={[
                  {
                    id: "upload",
                    stepNumber: "01",
                    title: "Upload Document",
                    subtitle: "Dual-Engine Parsing",
                    description: "Standard PDF/DOCX text extraction preserving section geometry.",
                    icon: FileText,
                    active: true,
                  },
                  {
                    id: "audit",
                    stepNumber: "02",
                    title: "28-Point Audit",
                    subtitle: "Deterministic Rules",
                    description: "Scans for passive verbs, unquantified bullets, and formatting blockers.",
                    icon: ScanLine,
                  },
                  {
                    id: "findings",
                    stepNumber: "03",
                    title: "Review Findings",
                    subtitle: "Recruiter Skim Check",
                    description: "6-second visual skim simulation with actionable line-by-line recommendations.",
                    icon: CheckCircle2,
                  },
                  {
                    id: "tailor",
                    stepNumber: "04",
                    title: "Improve & Tailor",
                    subtitle: "Verifiable Edits",
                    description: "Apply evidence-grounded STAR metric improvements directly into the builder.",
                    icon: Sliders,
                  },
                ]}
              />
            </div>
          </div>
        )}

        {/* ── STATE B: Scanning Pipeline View ── */}
        {scanState === "scanning" && (
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center animate-fade-in">
            {/* Left 5 Cols: Resume preview with animated laser scan line */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[1/1.414] bg-white rounded-[20px] border border-[#E9E2FF] shadow-soft-md p-5 overflow-hidden flex flex-col justify-between select-none text-left">
                {/* Real Extracted Resume Stream Lighting Up */}
                <div className="space-y-2.5 font-sans text-xs">
                  {/* Section 1: Candidate Header Stream */}
                  <div
                    className={cn(
                      "p-2.5 rounded-xl transition-colors border",
                      activeStepIndex >= 0
                        ? "bg-[#FAF8FF] border-[#6941F5]/30 text-[#17143F]"
                        : "opacity-40 border-transparent text-[#51607A]"
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase font-bold text-[#6941F5] flex items-center justify-between">
                      <span>Stream: Ingestion &amp; Text Layer</span>
                      <span className="text-[9px] text-[#10B981] font-normal">Active</span>
                    </div>
                    <div className="font-semibold text-xs mt-1 truncate">{file?.name || "Candidate_Resume.pdf"}</div>
                    <div className="font-mono text-[10px] text-[#51607A]">
                      {file?.size ? `${(file.size / 1024).toFixed(1)} KB` : "Document Stream"} · Text extraction in progress
                    </div>
                  </div>

                  {/* Section 2: Technical Skills & ATS Checks */}
                  <div
                    className={cn(
                      "p-2.5 rounded-xl transition-colors border",
                      activeStepIndex >= 1
                        ? "bg-[#FAF8FF] border-[#6941F5]/30 text-[#17143F]"
                        : "opacity-40 border-transparent text-[#51607A]"
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase font-bold text-[#6941F5]">
                      Deterministic 28-Point Parser Audit
                    </div>
                    <div className="font-mono text-[10px] text-[#51607A] mt-0.5">
                      Auditing single-column flow, contact anchors, and section headers
                    </div>
                  </div>

                  {/* Section 3: Experience & Action Verbs */}
                  <div
                    className={cn(
                      "p-2.5 rounded-xl transition-colors border",
                      activeStepIndex >= 2
                        ? "bg-[#FAF8FF] border-[#6941F5]/30 text-[#17143F]"
                        : "opacity-40 border-transparent text-[#51607A]"
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase font-bold text-[#6941F5]">
                      Experience &amp; Impact Quantification
                    </div>
                    <div className="text-[11px] text-[#17143F] leading-snug mt-0.5">
                      Measuring Google XYZ formula density across candidate bullet points
                    </div>
                  </div>

                  {/* Section 4: Academic & Domain Readiness */}
                  <div
                    className={cn(
                      "p-2.5 rounded-xl transition-colors border",
                      activeStepIndex >= 3
                        ? "bg-[#FAF8FF] border-[#6941F5]/30 text-[#17143F]"
                        : "opacity-40 border-transparent text-[#51607A]"
                    )}
                  >
                    <div className="font-mono text-[10px] uppercase font-bold text-[#6941F5]">
                      Role Fit &amp; Keyword Requisition Index
                    </div>
                    <div className="text-[10px] font-mono text-[#10B981] mt-0.5">
                      Evaluating keyword density and placement criteria
                    </div>
                  </div>
                </div>

                {/* Animated Hairline Scan Line */}
                <div
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#6941F5] to-transparent pointer-events-none"
                  style={{
                    animation: "scanLineAnim 2.4s ease-in-out infinite alternate",
                  }}
                />

                <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs text-[#51607A]">
                  <span className="font-mono truncate max-w-[160px] text-[11px]">{file?.name || "resume.pdf"}</span>
                  <span className="font-mono text-[#6941F5] font-semibold text-[11px]">{elapsedSeconds}s elapsed</span>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Vertical checklist of pipeline steps */}
            <div className="md:col-span-7 text-left space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6941F5] font-semibold">
                  Deterministic Verification
                </span>
                <h2
                  className="font-display font-black text-2xl sm:text-3xl text-[#17143F] mt-1 m-0"
                  style={{ fontWeight: 800, fontFamily: 'var(--font-satoshi), var(--font-heading), sans-serif' }}
                >
                  Extracting and auditing <span className="text-[#6941F5]">in real time.</span>
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#51607A] mt-1 m-0 leading-relaxed">
                  Executing 28 parser heuristics. Reading layout geometry, contact strings, and quantified metrics.
                </p>
              </div>

              {/* Steps Checklist */}
              <div className="space-y-3.5">
                {SCAN_STEPS.map((step, idx) => {
                  const isDone = idx < activeStepIndex;
                  const isCurrent = idx === activeStepIndex;

                  return (
                    <div
                      key={step.id}
                      className={cn(
                        "p-3.5 rounded-[12px] border transition-all flex items-start gap-3",
                        isCurrent
                          ? "bg-white border-[#6941F5] shadow-soft-sm"
                          : isDone
                          ? "bg-[#10B981]/10 border-[#10B981]/20"
                          : "bg-[#FAF8FF]/60 border-[#E9E2FF] opacity-60"
                      )}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isDone ? (
                          <div className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        ) : isCurrent ? (
                          <div className="w-5 h-5 rounded-full border-2 border-[#6941F5] border-t-transparent animate-spin" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border border-[#E9E2FF] bg-white" />
                        )}
                      </div>

                      <div>
                        <p
                          className={cn(
                            "text-sm font-medium leading-snug m-0",
                            isCurrent ? "text-[#6941F5] font-semibold" : isDone ? "text-[#10B981]" : "text-[#51607A]"
                          )}
                        >
                          {step.label}
                        </p>
                        <p className="text-xs text-[#51607A] mt-0.5 m-0">{step.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Actions: Cancel */}
              <div className="pt-4 flex items-center gap-3">
                <Button variant="secondary" size="md" onClick={handleCancelScan}>
                  Cancel scan
                </Button>
                <span className="text-xs text-[#51607A]">
                  Survives refresh · Results cached automatically
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ── STATE: Error Fallback ── */}
        {scanState === "error" && (
          <div className="max-w-md mx-auto animate-fade-in">
            <ErrorState
              title="Analysis could not be completed"
              message={errorMessage || "We encountered an issue reading or validating this document."}
              remedy="Please make sure your resume is an editable, text-based PDF or DOCX file (not an image scan) and try again."
              onRetry={() => handleStartScan()}
            />
            <div className="mt-4 text-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFile(null);
                  setScanState("upload");
                }}
              >
                Upload a different file
              </Button>
            </div>
          </div>
        )}
      </main>

      <HirevixFooter />

      {/* Embedded keyframe for laser scan line */}
      <style jsx global>{`
        @keyframes scanLineAnim {
          0% {
            top: 5%;
          }
          100% {
            top: 92%;
          }
        }
      `}</style>
    </div>
  );
}
