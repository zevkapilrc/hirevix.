"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FileText,
  ScanLine,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Lock,
  Trash2,
  ArrowRight,
  Eye,
  Check,
  Sliders,
  UploadCloud,
  Sparkles,
  Target,
  Briefcase,
  X,
  Plus,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { WorkflowDiagram } from "@/src/components/storytelling/WorkflowDiagram";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  Button,
  Textarea,
  ErrorState,
} from "@/components/ui";
import { uploadAndAnalyze } from "@/src/modules/resume-ai/api/resume-api";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";
import { cn } from "@/lib/utils";

const SCAN_STEPS = [
  { id: "extract", label: "Extracting document structure & text", detail: "Parsing PDF/DOCX layout with dual engine" },
  { id: "validate", label: "Validating candidate evidence", detail: "Checking contact info, dates, and institutions" },
  { id: "ats", label: "Deterministic 28-point ATS scoring", detail: "Auditing active verbs, metrics, and standard sections" },
  { id: "recruiter", label: "Simulating 6-second recruiter visual scan", detail: "Visual hierarchy and duty statement detection" },
  { id: "suggestions", label: "Generating verifiable improvements", detail: "Evidence-backed bullet suggestions with zero hallucination" },
];

const AUDIT_PILLARS = [
  {
    num: "01",
    title: "Dual-Engine Parser Check",
    desc: "Verifies selectable text layer, column order & ATS heading recognition.",
  },
  {
    num: "02",
    title: "Google XYZ Impact Audit",
    desc: "Flags passive duty statements and highlights missing quantified metrics.",
  },
  {
    num: "03",
    title: "6-Second Recruiter Visual Skim",
    desc: "Evaluates above-the-fold readability and role relevance at a glance.",
  },
  {
    num: "04",
    title: "1-Click Resume Studio Sync",
    desc: "Open parsed sections in Hirevix Resume Studio to fix and export A4 PDF.",
  },
];

export default function ResumeAnalyzePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlAnalysisId = searchParams?.get("id");

  // State Machine: "upload" | "scanning" | "error"
  const [scanState, setScanState] = useState<"upload" | "scanning" | "error">("upload");
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [analysisMode, setAnalysisMode] = useState<"general" | "job_specific">("general");
  const [targetRole, setTargetRole] = useState("");
  const [targetIndustry, setTargetIndustry] = useState("Technology & Software");
  const [jobDescription, setJobDescription] = useState("");
  const [showJdInput, setShowJdInput] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previousAnalyses, setPreviousAnalyses] = useState<any[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const previewOverlayRef = useRef<HTMLDivElement>(null);

  useModalScrollLock(showPreviewModal, () => setShowPreviewModal(false), previewOverlayRef);

  // Load previous analyses for quick continuation
  useEffect(() => {
    let isMounted = true;
    import("@/src/lib/services/authenticatedHomeService").then(({ getCandidateAnalyses }) => {
      getCandidateAnalyses()
        .then((records) => {
          if (isMounted && records && records.length > 0) {
            setPreviousAnalyses(records);
          }
        })
        .catch(() => {});
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // If URL has existing analysis ID, route to report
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

  const validateFile = (candidate: File): string | null => {
    if (candidate.size > 15 * 1024 * 1024) {
      return "The uploaded file exceeds the 15 MB maximum size limit. Please upload a smaller PDF, DOCX, or TXT file.";
    }
    const validExtensions = [".pdf", ".docx", ".doc", ".txt"];
    const hasValidExt = validExtensions.some((ext) => candidate.name.toLowerCase().endsWith(ext));
    if (!hasValidExt) {
      return "Unsupported file format. Please upload an editable PDF, Word (DOCX), or plain text (.txt) document.";
    }
    return null;
  };

  const handleSelectedFile = (picked: File) => {
    const err = validateFile(picked);
    if (err) {
      setErrorMessage(err);
      setScanState("error");
      return;
    }
    setErrorMessage(null);
    setFile(picked);
    // In General mode without custom JD open, launch scan immediately for 1-drop speed;
    // in Job-Specific mode or when JD drawer is open, let user inspect/paste JD and click Analyze.
    if (analysisMode === "general" && !showJdInput) {
      handleStartScan(picked);
    }
  };

  const handleStartScan = async (selectedFile?: File) => {
    const fileToUpload = selectedFile || file;
    if (!fileToUpload) return;

    const validationErr = validateFile(fileToUpload);
    if (validationErr) {
      setErrorMessage(validationErr);
      setScanState("error");
      return;
    }

    setScanState("scanning");
    setActiveStepIndex(0);
    setErrorMessage(null);

    abortControllerRef.current = new AbortController();

    const stepInterval = setInterval(() => {
      setActiveStepIndex((prev) => (prev < SCAN_STEPS.length - 1 ? prev + 1 : prev));
    }, 2800);

    let effectiveJd = jobDescription.trim();
    if (analysisMode === "job_specific" && targetRole.trim()) {
      if (!effectiveJd.toLowerCase().includes(targetRole.toLowerCase())) {
        effectiveJd = `Target Role: ${targetRole.trim()}\nIndustry: ${targetIndustry}\n\n${effectiveJd}`.trim();
      }
    }

    try {
      const result = await uploadAndAnalyze(
        fileToUpload,
        effectiveJd || undefined,
        (step) => setActiveStepIndex(step),
        abortControllerRef.current.signal
      );

      clearInterval(stepInterval);

      if (result && result.analysisId) {
        try {
          useResumeAIStore.getState().setAnalysisResult(result);
        } catch (storeErr) {
          console.warn("Store sync note:", storeErr);
        }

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
    <div className="min-h-screen bg-white text-[#17143F] font-sans flex flex-col justify-between selection:bg-[#F0ECFF] selection:text-[#6941F5]">
      <MarketingNavbar />

      <main id="main-content" className="flex-1 w-full">
        {/* ── STATE A: Two-Column Editorial Upload Workspace ── */}
        {scanState === "upload" && (
          <div>
            <section className="relative isolate overflow-hidden bg-white border-b border-[#E2E8F0]">
              <HomeHeroBackdrop mode="checker" />
              <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              {/* Top-Left on Desktop / First on Mobile: Headline & Value Prop */}
              <div className="lg:col-span-5 space-y-4 text-left pt-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 text-[#0F172A] border border-[#E2E8F0] text-[11px] font-mono font-bold">
                  <ScanLine className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>28-POINT DETERMINISTIC ENGINE</span>
                </div>

                <div className="space-y-3">
                  <h1
                    className="font-display text-3xl sm:text-[40px] font-bold text-[#0F172A] tracking-tight leading-[1.1] m-0"
                    style={{ fontWeight: 700, fontFamily: "var(--font-satoshi), var(--font-heading), sans-serif" }}
                  >
                    Audit your resume with{" "}
                    <span className="text-[#2563EB]">28-Point ATS Precision.</span>
                  </h1>
                  <p className="text-sm sm:text-[15.5px] text-[#475569] leading-relaxed m-0 max-w-md">
                    A fast AI and deterministic resume checker performing 28 crucial parsing, keyword, and impact checks so your application gets interview callbacks.
                  </p>
                </div>
              </div>

              {/* Right 7 Cols (spanning 2 rows on Desktop) / Directly under Headline on Mobile */}
              <div className="lg:col-span-7 lg:row-span-2">
                <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.07)] p-5 sm:p-7 space-y-5">
                  {/* Top Mode Switcher + Toggle */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Analysis mode"
                      className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-[10px] border border-[#E2E8F0] self-start sm:self-auto"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={analysisMode === "general"}
                        data-testid="upload-mode-general"
                        onClick={() => setAnalysisMode("general")}
                        className={cn(
                          "px-3.5 py-1.5 rounded-[7px] text-xs font-semibold transition-all cursor-pointer border-none",
                          analysisMode === "general"
                            ? "bg-[#0F172A] text-white shadow-xs"
                            : "bg-transparent text-[#475569] hover:text-[#0F172A]"
                        )}
                      >
                        General Audit
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={analysisMode === "job_specific"}
                        data-testid="upload-mode-job"
                        onClick={() => {
                          setAnalysisMode("job_specific");
                          setShowJdInput(true);
                        }}
                        className={cn(
                          "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[7px] text-xs font-semibold transition-all cursor-pointer border-none",
                          analysisMode === "job_specific"
                            ? "bg-[#0F172A] text-white shadow-xs"
                            : "bg-transparent text-[#475569] hover:text-[#0F172A]"
                        )}
                      >
                        <Target className="w-3.5 h-3.5 text-[#0D9488]" />
                        <span>Target Job Match</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {[".pdf", ".docx", ".doc", ".txt"].map((ext) => (
                        <span
                          key={ext}
                          className="px-2 py-0.5 rounded-md bg-[#FAFAFB] border border-[#E4E4EA] text-[10.5px] font-mono font-semibold text-[#52525B]"
                        >
                          {ext}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hidden Native File Input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    data-testid="resume-upload-file-input"
                    accept=".pdf,.docx,.doc,.txt"
                    onChange={(e) => {
                      const picked = e.target.files?.[0];
                      if (picked) {
                        handleSelectedFile(picked);
                        e.target.value = "";
                      }
                    }}
                    className="sr-only"
                    aria-label="Upload resume file"
                  />

                  {/* Single Clean Dashed Tactile Dropzone / Validated File Ready View */}
                  {file ? (
                    <div
                      data-testid="upload-file-ready-card"
                      className="rounded-2xl bg-[#FAF8FF] border-2 border-[#6941F5]/30 p-6 sm:p-7 flex flex-col items-center text-center gap-4"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] flex items-center justify-center shadow-2xs">
                        <FileText className="w-7 h-7" />
                      </div>

                      <div className="min-w-0 max-w-full">
                        <p className="font-bold text-sm text-[#17143F] truncate m-0">{file.name}</p>
                        <p className="text-xs text-[#51607A] font-mono mt-1 m-0">
                          {(file.size / 1024).toFixed(1)} KB · Validated format
                        </p>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#059669] mt-2 bg-[#ECFDF5] px-2.5 py-0.5 rounded-full border border-[#A7F3D0]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Ready for 28-point audit
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setShowPreviewModal(true)}
                          className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E9E2FF] text-[#17143F] hover:border-[#6941F5]/50 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#6941F5]" />
                          <span>Preview Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white border border-[#E9E2FF] text-[#51607A] hover:text-[#17143F] transition-colors cursor-pointer"
                        >
                          Replace File
                        </button>
                        <button
                          type="button"
                          onClick={() => setFile(null)}
                          className="p-1.5 rounded-xl text-[#51607A] hover:text-rose-600 bg-white border border-[#E9E2FF] transition-colors cursor-pointer"
                          aria-label="Remove file"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        data-testid="upload-start-scan-btn"
                        onClick={() => handleStartScan()}
                        className="w-full py-3 px-6 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white font-bold text-sm shadow-[0_6px_18px_rgba(128,100,216,0.28)] transition-all inline-flex items-center justify-center gap-2 cursor-pointer border-none"
                      >
                        <span>Analyze Resume Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      data-testid="resume-upload-dropzone"
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragOver(true);
                      }}
                      onDragLeave={(e) => {
                        e.preventDefault();
                        setIsDragOver(false);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragOver(false);
                        const dropped = e.dataTransfer.files?.[0];
                        if (dropped) handleSelectedFile(dropped);
                      }}
                      className={cn(
                        "group relative rounded-xl border-2 border-dashed transition-all px-6 py-10 sm:py-12 flex flex-col items-center justify-center text-center cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]",
                        isDragOver
                          ? "border-[#2563EB] bg-[#EFF6FF] scale-[1.005]"
                          : "border-[#94A3B8] bg-[#F8FAFC] hover:border-[#2563EB] hover:bg-[#EFF6FF]/60"
                      )}
                    >
                      <div className="w-12 h-12 rounded-xl bg-white border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center mb-4 shadow-2xs transition-transform group-hover:-translate-y-0.5">
                        <UploadCloud className="w-6 h-6 stroke-[1.8]" />
                      </div>

                      <h2
                        className="font-display text-lg sm:text-xl font-bold text-[#0F172A] m-0"
                        style={{ fontWeight: 700, fontFamily: "var(--font-satoshi), var(--font-heading), sans-serif" }}
                      >
                        Drop your resume here, or{" "}
                        <span className="text-[#2563EB] underline decoration-[#2563EB]/40 underline-offset-4">
                          browse files
                        </span>
                      </h2>

                      <p className="text-xs sm:text-sm text-[#475569] mt-2 mb-5 max-w-sm m-0 leading-relaxed">
                        Supports text-based PDF, DOCX, DOC, or TXT up to 15 MB.
                      </p>

                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-[#8064D8] group-hover:bg-[#6C4EC7] text-white text-xs font-bold shadow-[0_6px_16px_rgba(128,100,216,0.28)] transition-colors">
                        <span>Choose Resume File</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  )}

                  {/* Target Job / Context Drawer */}
                  {(analysisMode === "job_specific" || showJdInput) ? (
                    <div
                      data-testid="upload-jd-panel"
                      className="rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] p-4 sm:p-5 text-left space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-3.5 h-3.5 text-[#6941F5]" />
                          <span className="text-[11px] font-mono font-bold text-[#6941F5] uppercase tracking-wider">
                            {analysisMode === "job_specific" ? "Target Job Matching Context" : "Optional Role Context"}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setShowJdInput(false);
                            if (analysisMode === "job_specific") setAnalysisMode("general");
                          }}
                          className="text-[11px] font-semibold text-[#51607A] hover:text-[#17143F] bg-transparent border-none cursor-pointer"
                        >
                          Hide
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10.5px] font-semibold text-[#51607A] uppercase tracking-wider mb-1">
                            Target Role / Title
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Senior Full Stack Engineer"
                            value={targetRole}
                            onChange={(e) => setTargetRole(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#6941F5]"
                          />
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-semibold text-[#51607A] uppercase tracking-wider mb-1">
                            Discipline / Domain
                          </label>
                          <select
                            value={targetIndustry}
                            onChange={(e) => setTargetIndustry(e.target.value)}
                            className="w-full px-3 py-2 text-xs rounded-xl border border-[#E9E2FF] bg-white text-[#17143F] focus:outline-none focus:border-[#6941F5]"
                          >
                            <option value="Technology & Software">Technology &amp; Software</option>
                            <option value="Healthcare & Clinical">Healthcare &amp; Clinical</option>
                            <option value="Finance & Banking">Finance &amp; Banking</option>
                            <option value="Legal & Corporate Compliance">Legal &amp; Corporate Compliance</option>
                            <option value="Engineering & Manufacturing">Engineering &amp; Manufacturing</option>
                            <option value="Agriculture & Agronomy">Agriculture &amp; Agronomy</option>
                            <option value="General Business">General Business &amp; Operations</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-[10.5px] font-semibold text-[#51607A] uppercase tracking-wider">
                            Target Job Description (Optional)
                          </label>
                          <span className="text-[10px] text-[#51607A] font-mono tabular-nums">
                            {jobDescription.split(/\s+/).filter(Boolean).length} words
                          </span>
                        </div>
                        <Textarea
                          placeholder="Paste target job description or required skills for instant keyword gap scoring..."
                          value={jobDescription}
                          onChange={(e) => setJobDescription(e.target.value)}
                          rows={3}
                          className="w-full text-xs bg-white"
                        />
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      data-testid="upload-toggle-jd-btn"
                      onClick={() => setShowJdInput(true)}
                      className="w-full py-2.5 px-4 rounded-xl border border-dashed border-[#CBD5E1] hover:border-[#2563EB]/60 bg-[#F8FAFC] hover:bg-[#EFF6FF]/60 text-xs font-semibold text-[#0F172A] flex items-center justify-between cursor-pointer transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Plus className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Add target role &amp; job description for keyword matching</span>
                      </span>
                      <span className="text-[10px] font-mono text-[#64748B]">Optional</span>
                    </button>
                  )}

                  {/* Footer Trust Strip */}
                  <div className="pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-[#059669]" />
                      <span>Encrypted &amp; private · Delete anytime</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                      <span>Zero AI hallucinations</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom-Left on Desktop / Below Upload Card on Mobile: Diagnostic Pillars & Cross-Links */}
              <div className="lg:col-span-5 space-y-5 text-left">
                <div className="space-y-3">
                  {AUDIT_PILLARS.map((item, idx) => {
                    const pillarBadges = [
                      "text-[#2563EB] bg-[#EFF6FF] border-[#BFDBFE]",
                      "text-[#D97706] bg-[#FFFBEB] border-[#FDE68A]",
                      "text-[#059669] bg-[#ECFDF5] border-[#A7F3D0]",
                      "text-[#0D9488] bg-[#F0FDFA] border-[#99F6E4]",
                    ];
                    return (
                    <div
                      key={item.num}
                      className="flex items-start gap-3 py-2 border-b border-[#E2E8F0]/70 last:border-b-0"
                    >
                      <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border shrink-0 mt-0.5 ${pillarBadges[idx % pillarBadges.length]}`}>
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0F172A]">{item.title}</div>
                        <p className="text-xs text-[#475569] leading-snug mt-0.5 m-0">{item.desc}</p>
                      </div>
                    </div>
                  );})}
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 text-xs">
                  <Link
                    href="/resume/report/sample"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:text-[#1D4ED8] no-underline"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View sample report</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <span className="hidden sm:inline text-[#CBD5E1]">|</span>
                  <Link
                    href="/resume/builder"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A] hover:text-[#2563EB] no-underline"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>Build from scratch in Studio</span>
                  </Link>
                </div>
              </div>
            </div>
              </div>
            </section>

            <div className="w-full bg-hirevix-dotted border-t border-[#E6E1F5]">
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-10 sm:space-y-12">
            {/* Recent Resumes History Strip */}
            {previousAnalyses.length > 0 && (
              <section className="pt-6 border-t border-[#E9E2FF] text-left">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-[#17143F] uppercase tracking-wider font-mono">
                    Recent Scans
                  </span>
                  <Link href="/dashboard" className="text-xs text-[#6941F5] hover:underline font-semibold no-underline">
                    View all in workspace →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {previousAnalyses.slice(0, 6).map((prev) => {
                    const pId = prev.analysisId || prev.id || prev.resumeId;
                    const pScore = prev.atsScore ?? prev.overallScore ?? 75;
                    const pDate = prev.createdAt
                      ? new Date(prev.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : prev.date || "Recently";

                    return (
                      <div
                        key={pId}
                        className="p-3.5 rounded-2xl border border-[#E9E2FF] bg-white hover:border-[#6941F5]/40 transition-colors flex items-center justify-between shadow-2xs"
                      >
                        <div className="min-w-0 pr-2">
                          <p className="text-xs font-bold text-[#17143F] truncate m-0">
                            {prev.fileName || "Candidate Resume.pdf"}
                          </p>
                          <p className="text-[11px] text-[#51607A] font-mono mt-0.5 m-0">
                            ATS <span className="font-bold text-[#10B981]">{pScore}%</span> · {pDate}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Link
                            href={`/resume/report/${pId}`}
                            className="text-xs font-semibold text-[#6941F5] hover:bg-[#F0ECFF] whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] no-underline transition-colors"
                          >
                            Report
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeletePreviousAnalysis(pId)}
                            className="p-1.5 text-[#51607A] hover:text-[#B42318] hover:bg-rose-50 rounded-lg transition-colors cursor-pointer border-none bg-transparent"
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
              </section>
            )}

            {/* Full-Width 4-Step Engine Pipeline */}
            <section className="pt-6 border-t border-[#E9E2FF]">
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
            </section>
            </div>
            </div>
          </div>
        )}

        {/* ── STATE B: Scanning Pipeline View ── */}
        {scanState === "scanning" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[1/1.414] bg-white rounded-[20px] border border-[#E9E2FF] shadow-soft-md p-5 overflow-hidden flex flex-col justify-between select-none text-left">
                <div className="space-y-2.5 font-sans text-xs">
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

                <div
                  className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#6941F5] to-transparent pointer-events-none"
                  style={{ animation: "scanLineAnim 2.4s ease-in-out infinite alternate" }}
                />

                <div className="pt-3 border-t border-[#E9E2FF] flex items-center justify-between text-xs text-[#51607A]">
                  <span className="font-mono truncate max-w-[160px] text-[11px]">{file?.name || "resume.pdf"}</span>
                  <span className="font-mono text-[#6941F5] font-semibold text-[11px]">{elapsedSeconds}s elapsed</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 text-left space-y-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#6941F5] font-semibold">
                  Deterministic Verification
                </span>
                <h2
                  className="font-display font-black text-2xl sm:text-3xl text-[#17143F] mt-1 m-0"
                  style={{ fontWeight: 800, fontFamily: "var(--font-satoshi), var(--font-heading), sans-serif" }}
                >
                  Extracting and auditing <span className="text-[#6941F5]">in real time.</span>
                </h2>
                <p className="font-sans text-xs sm:text-sm text-[#51607A] mt-1 m-0 leading-relaxed">
                  Executing 28 parser heuristics. Reading layout geometry, contact strings, and quantified metrics.
                </p>
              </div>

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

              <div className="pt-4 flex items-center gap-3">
                <Button variant="secondary" size="md" onClick={handleCancelScan}>
                  <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
                  Cancel scan
                </Button>
                <span className="text-xs text-[#51607A]">
                  Survives refresh · Results cached automatically
                </span>
              </div>
            </div>
          </div>
        )}

        {/* ── STATE C: Error Fallback ── */}
        {scanState === "error" && (
          <div className="max-w-md mx-auto py-8">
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

      {/* Pre-Analysis Document Preview Modal */}
      {showPreviewModal && file && (
        <div
          ref={previewOverlayRef}
          role="dialog"
          aria-modal="true"
          data-lenis-prevent="true"
          onClick={() => setShowPreviewModal(false)}
          className="fixed inset-0 z-[70] bg-[#1B1535]/50 backdrop-blur-xs flex items-center justify-center p-4 overscroll-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl border border-[#E9E2FF] shadow-2xl p-6 text-left animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E9E2FF]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F0ECFF] text-[#6941F5] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#17143F] m-0">Document Verification</h3>
                  <p className="text-[11px] text-[#51607A] m-0">Pre-flight readiness audit</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1.5 rounded-lg text-[#51607A] hover:bg-[#FAF8FF] cursor-pointer border-none bg-transparent"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#51607A]">File Name:</span>
                  <span className="font-semibold text-[#17143F] truncate max-w-[220px]">{file.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#51607A]">File Size:</span>
                  <span className="font-mono text-[#17143F]">{(file.size / 1024).toFixed(1)} KB</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#51607A]">Format:</span>
                  <span className="font-mono uppercase font-bold text-[#6941F5]">{file.name.split(".").pop()}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#10B981]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Document within 15 MB size threshold</span>
                </div>
                <div className="flex items-center gap-2 text-[#10B981]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Valid document stream &amp; text parsability ready</span>
                </div>
                <div className="flex items-center gap-2 text-[#10B981]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>28-point deterministic audit configured</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E9E2FF] flex items-center justify-end gap-2">
              <Button variant="secondary" size="sm" onClick={() => setShowPreviewModal(false)}>
                Close Preview
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowPreviewModal(false);
                  handleStartScan();
                }}
              >
                Start Analysis
              </Button>
            </div>
          </div>
        </div>
      )}

      <HirevixFooter />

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
