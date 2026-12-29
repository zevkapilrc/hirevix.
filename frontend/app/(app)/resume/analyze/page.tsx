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
  Cpu,
  Layers,
  Activity,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { ResumeHubNav } from "@/src/components/resume/ResumeHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { StarBorder } from "@/src/components/ui/StarBorder";
import { ShinyText } from "@/src/components/effects";
import { motion } from "motion/react";
import {
  Button,
  Textarea,
  ErrorState,
} from "@/components/ui";
import {
  uploadAndAnalyze,
  classifyResumeError,
  defaultTitleForCode,
  type BackendStageItem,
  type AnalysisProgressEvent,
} from "@/src/modules/resume-ai/api/resume-api";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useModalScrollLock } from "@/src/modules/builder/hooks/useModalScrollLock";
import { cn } from "@/lib/utils";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { ProgressiveProfileBanner } from "@/src/components/profile/ProgressiveProfileBanner";

const SCAN_STEPS: Array<{ id: string; keys: string[]; label: string; detail: string }> = [
  {
    id: "parsing",
    keys: ["uploading", "validating", "extracting_text", "detecting_sections"],
    label: "Parsing",
    detail: "Validating PDF/DOCX, extracting text layer & detecting sections",
  },
  {
    id: "experience",
    keys: ["extracting_skills_experience"],
    label: "Experience",
    detail: "Parsing work history, dates, bullets & measurable outcomes",
  },
  {
    id: "skills",
    keys: ["running_ats"],
    label: "Skills",
    detail: "Mapping skill taxonomy & running deterministic ATS checks",
  },
  {
    id: "recommendations",
    keys: ["generating_ai", "saving_report"],
    label: "Recommendations",
    detail: "Compiling evidence-quoted fixes & saving your report",
  },
];

const AUDIT_PILLARS = [
  {
    num: "01",
    title: "Dual-Engine Parser Check",
    desc: "Verifies selectable text layer, column reading order & ATS heading recognition.",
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

const RUBRIC_CATEGORIES = [
  {
    id: "geometry",
    code: "CAT 01",
    title: "Layout & Parser Geometry",
    checksCount: "7 Checks",
    summary: "Ensures Workday, Greenhouse, Taleo, and Lever parsers extract clean sequential text without column scrambling or text loss.",
    rules: [
      { id: "R-01", label: "Selectable UTF-8 text layer verification (non-raster PDF)", tag: "Binary / Layout" },
      { id: "R-02", label: "Single-column or deterministic two-region reading sequence", tag: "Geometry" },
      { id: "R-03", label: "Standardized top-level headings (Experience, Education, Skills)", tag: "Taxonomy" },
      { id: "R-04", label: "No floating tables, overlapping text frames, or header/footer traps", tag: "Parser Safety" },
    ],
  },
  {
    id: "evidence",
    code: "CAT 02",
    title: "Evidence & Contact Anchors",
    checksCount: "7 Checks",
    summary: "Validates essential recruiter reachability signals, chronological continuity, and academic credentials directly from the uploaded file.",
    rules: [
      { id: "R-08", label: "Valid email, phone anchor, and clean LinkedIn/GitHub URI parsing", tag: "Reachability" },
      { id: "R-10", label: "Chronological date normalization and unexplained gap detection", tag: "Timeline" },
      { id: "R-12", label: "Degree, institution, and graduation year entity extraction", tag: "Credentials" },
      { id: "R-14", label: "Zero synthetic dates, employers, or inferred degrees added", tag: "Integrity" },
    ],
  },
  {
    id: "impact",
    code: "CAT 03",
    title: "Experience & XYZ Impact Density",
    checksCount: "8 Checks",
    summary: "Audits bullet structure using measurable achievement heuristics, separating verifiable numbers from vague responsibility prose.",
    rules: [
      { id: "R-15", label: "Quantified outcome detection (%, $, ms, scale, throughput)", tag: "Metrics" },
      { id: "R-18", label: "Strong action-verb lead rate vs passive 'Responsible for...' phrasing", tag: "Clarity" },
      { id: "R-20", label: "Bullet scannability (optimal 1–2 line density without walls of text)", tag: "6s Skim" },
      { id: "R-22", label: "Direct attribution of metrics back to original bullet context", tag: "Grounding" },
    ],
  },
  {
    id: "alignment",
    code: "CAT 04",
    title: "Role Keyword & Section Coverage",
    checksCount: "6 Checks",
    summary: "Measures exact keyword coverage and context placement against optional Target Job Descriptions without inflating deterministic scores.",
    rules: [
      { id: "R-23", label: "Verbatim target skill overlap vs adjacent/missing competencies", tag: "Matching" },
      { id: "R-25", label: "Competency grouping (Languages, Frameworks, Tools separation)", tag: "Taxonomy" },
      { id: "R-27", label: "Abstention & honest gap flagging when JD signals are missing", tag: "Verification" },
      { id: "R-28", label: "Deterministic score separation independent of LLM commentary", tag: "Governance" },
    ],
  },
];

const VERIFICATION_PIPELINE = [
  {
    step: "01",
    title: "Upload Document",
    subtitle: "Dual-Engine Parsing",
    desc: "Extracts complete document text preserving structure without truncation.",
    icon: FileText,
  },
  {
    step: "02",
    title: "28-Point Audit",
    subtitle: "Deterministic Rules",
    desc: "Scores parser readability, passive verbs, section integrity, and metric density.",
    icon: ScanLine,
  },
  {
    step: "03",
    title: "Review Findings",
    subtitle: "Recruiter Skim Check",
    desc: "Inspects 6-second hierarchy and line-level evidence without inflated scores.",
    icon: CheckCircle2,
  },
  {
    step: "04",
    title: "Repair & Export",
    subtitle: "Verifiable Studio Sync",
    desc: "Apply structured improvements directly inside A4 Resume Studio.",
    icon: Sliders,
  },
];

const SUPPORTED_PARSERS = [
  { name: "Workday ATS", spec: "Linear Table & Section Hierarchy" },
  { name: "Greenhouse", spec: "Token & Skill Entity Normalization" },
  { name: "Lever", spec: "Chronology & Timeline Attribution" },
  { name: "Oracle Taleo", spec: "Clean ASCII/UTF-8 Stream Safety" },
  { name: "Ashby", spec: "Structured Bullet Impact Extraction" },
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
  const [backendStages, setBackendStages] = useState<BackendStageItem[] | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<{
    title: string;
    message: string;
    remedy: string;
    retryable: boolean;
  } | null>(null);
  const [previousAnalyses, setPreviousAnalyses] = useState<any[]>([]);
  const [activeRubricId, setActiveRubricId] = useState<string>(RUBRIC_CATEGORIES[0].id);
  const masterBundle = useCareerProfileStore((s) => s.masterBundle);

  useEffect(() => {
    if (!targetRole && masterBundle?.personal?.primary_career_goal) {
      setTargetRole(masterBundle.personal.primary_career_goal);
    }
  }, [masterBundle, targetRole]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isSubmittingRef = useRef<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const previewOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort("COMPONENT_UNMOUNT");
      }
      isSubmittingRef.current = false;
    };
  }, []);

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
    if (candidate.size === 0) {
      return "The selected file is empty (0 bytes). Please choose a valid resume file.";
    }
    if (candidate.size > 15 * 1024 * 1024) {
      return "File exceeds the 15 MB maximum size limit. Please compress your file and try again.";
    }
    const validExtensions = [
      ".pdf",
      ".docx",
      ".doc",
      ".txt",
      ".rtf",
      ".odt",
      ".png",
      ".jpg",
      ".jpeg",
      ".webp",
    ];
    const hasValidExt = validExtensions.some((ext) => candidate.name.toLowerCase().endsWith(ext));
    if (!hasValidExt) {
      return "Unsupported file format. Please upload PDF, DOCX, DOC, TXT, RTF, ODT, or a clear image (PNG/JPG/WEBP).";
    }
    return null;
  };

  const handleSelectedFile = (picked: File) => {
    if (isSubmittingRef.current || scanState === "scanning") return;
    const err = validateFile(picked);
    if (err) {
      const classified = classifyResumeError(new Error(err));
      setErrorMessage(classified.message);
      setErrorDetails({
        title: defaultTitleForCode(classified.code),
        message: classified.message,
        remedy: classified.remedy,
        retryable: false,
      });
      setScanState("error");
      return;
    }
    setErrorMessage(null);
    setErrorDetails(null);
    setFile(picked);
    if (analysisMode === "general" && !showJdInput) {
      handleStartScan(picked);
    }
  };

  const handleStartScan = async (selectedFile?: File) => {
    if (isSubmittingRef.current) return;
    const fileToUpload = selectedFile || file;
    if (!fileToUpload) return;

    const validationErr = validateFile(fileToUpload);
    if (validationErr) {
      const classified = classifyResumeError(new Error(validationErr));
      setErrorMessage(classified.message);
      setErrorDetails({
        title: defaultTitleForCode(classified.code),
        message: classified.message,
        remedy: classified.remedy,
        retryable: false,
      });
      setScanState("error");
      return;
    }

    isSubmittingRef.current = true;
    setScanState("scanning");
    setActiveStepIndex(0);
    setBackendStages(null);
    setErrorMessage(null);
    setErrorDetails(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;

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
        controller.signal,
        undefined,
        undefined,
        undefined,
        undefined,
        undefined,
        (telemetry: AnalysisProgressEvent) => {
          setBackendStages(telemetry.stages);
          setActiveStepIndex(telemetry.currentStageIndex);
        }
      );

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
            localStorage.removeItem("hirevix_analysis_latest");
          } catch (e) {
            console.warn("Storage save error:", e);
          }
        }

        router.push(`/resume/report/${result.analysisId}`);
      } else {
        throw new Error("Analysis response did not include an analysis ID. Please try again.");
      }
    } catch (err: any) {
      if (controller.signal.reason === "COMPONENT_UNMOUNT") {
        return;
      }
      const classified = classifyResumeError(err);
      if (classified.cancelled) {
        setScanState("upload");
        return;
      }
      setErrorMessage(classified.message);
      setErrorDetails({
        title: defaultTitleForCode(classified.code),
        message: classified.message,
        remedy: classified.remedy,
        retryable: classified.retryable,
      });
      setScanState("error");
    } finally {
      isSubmittingRef.current = false;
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
    isSubmittingRef.current = false;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort("USER_CANCELLED");
    }
    setScanState("upload");
  };

  const activeRubric =
    RUBRIC_CATEGORIES.find((cat) => cat.id === activeRubricId) ?? RUBRIC_CATEGORIES[0];

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] font-sans flex flex-col justify-between selection:bg-[#E6E1EC] selection:text-[#5F4A8B]">
      <MarketingNavbar />
      <ResumeHubNav activeTab="analyze" />

      <main id="main-content" className="flex-1 w-full">
        {/* ── STATE A: Enterprise Upload & Deterministic Verification Studio ── */}
        {scanState === "upload" && (
          <div>
            {masterBundle && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
                <ProgressiveProfileBanner
                  featureName="ATS Resume Analyzer"
                  reason="Setting your target role and skills helps compare your resume against role expectations cleanly (deterministic 28-point scoring remains unchanged)."
                  requiredFields={["primary_career_goal", "skills"]}
                />
              </div>
            )}

            {/* ── 01. HERO STUDIO UPLOAD STAGE ── */}
            <section
              id="hero"
              className="relative isolate overflow-hidden bg-[#F7F5F2] border-b border-[#E6E1EC]"
            >
              <HomeHeroBackdrop mode="checker" />

              <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 lg:py-16 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-12 lg:gap-y-6 items-start">
                  {/* Hero Intro (Mobile 1st · Desktop Left Top) */}
                  <div className="order-1 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-1 space-y-4 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 backdrop-blur-sm text-[#6D44B8] border border-[#CFC7DC] text-[11px] type-tech-label uppercase tracking-[0.12em]">
                      <ScanLine className="w-3.5 h-3.5 text-[#6D44B8]" strokeWidth={1.75} />
                      <ShinyText>28-Point Resume Review</ShinyText>
                    </div>

                    <div className="space-y-3">
                      <h1 className="type-hero font-heading text-[30px] sm:text-[42px] lg:text-[46px] text-[#28252D] tracking-[-0.02em] leading-[1.06] m-0">
                        Audit your resume with{" "}
                        <span className="text-[#6D44B8] inline-block">
                          28-Point ATS precision.
                        </span>
                      </h1>
                      <p className="type-body text-sm sm:text-[15.5px] text-[#575163] leading-[1.6] m-0 max-w-lg">
                        Dual-engine text extraction, deterministic parser verification, and a 6-second recruiter skim audit with zero hallucinated claims or fabricated skills.
                      </p>
                    </div>
                  </div>

                  {/* Steps / Verification Pillars (Mobile 3rd — below upload bar · Desktop Left Bottom) */}
                  <div className="order-3 lg:order-none lg:col-span-5 lg:col-start-1 lg:row-start-2 space-y-5 text-left">
                    {/* Crisp 2x2 Frosted Verification Pillar Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {AUDIT_PILLARS.map((item) => (
                        <div
                          key={item.num}
                          className="p-3.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E6E1EC] shadow-[0_6px_20px_-12px_rgba(40,37,45,0.1)] space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="type-tech-label text-[10.5px] px-2 py-0.5 rounded-md bg-[#EEE8FA] border border-[#D9CEE6] text-[#6D44B8]">
                              {item.num}
                            </span>
                            <span className="h-[1px] flex-1 bg-[#E6E1EC]" aria-hidden="true" />
                          </div>
                          <div className="type-section-heading text-[13px] text-[#28252D]">
                            {item.title}
                          </div>
                          <p className="type-body text-[12px] text-[#575163] leading-[1.45] m-0">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
                      <Link
                        href="/resume/report/sample"
                        data-typography-role="button"
                        className="type-button inline-flex items-center gap-1.5 text-[#6D44B8] hover:text-[#5B34A3] no-underline"
                      >
                        <Eye className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>View sample report</span>
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </Link>
                      <span className="text-[#AEA7BA]" aria-hidden="true">|</span>
                      <Link
                        href="/resume/builder"
                        data-typography-role="button"
                        className="type-button inline-flex items-center gap-1.5 text-[#28252D] hover:text-[#6D44B8] no-underline"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#6D44B8]" strokeWidth={1.75} />
                        <span>Build from scratch in Studio</span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Upload & Verification Console (Mobile 2nd — right under hero · Desktop Right Span) */}
                  <div className="order-2 lg:order-none lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
                    <div className="bg-white rounded-[22px] border border-[#D9CEE6] shadow-[0_24px_60px_-20px_rgba(40, 37, 45,0.18)] overflow-hidden">
                      {/* Console Top Status Header */}
                      <div className="px-5 sm:px-7 py-3.5 bg-[#FAF8F5] border-b border-[#E6E1EC] flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                          <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#5F4A8B]">
                            Deterministic Engine v14 · Ready
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {[".pdf", ".docx"].map((ext) => (
                            <span
                              key={ext}
                              className="type-tech-label px-2 py-0.5 rounded-md bg-white border border-[#E6E1EC] text-[10.5px] text-[#575163]"
                            >
                              {ext}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="p-5 sm:p-7 space-y-5">
                        {/* Mode Switcher */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div
                            role="tablist"
                            aria-label="Analysis mode"
                            className="inline-flex items-center p-1 bg-[#F2F6F4] rounded-full border border-[#E6E1EC] self-start sm:self-auto"
                          >
                            <button
                              type="button"
                              role="tab"
                              aria-selected={analysisMode === "general"}
                              data-testid="upload-mode-general"
                              onClick={() => setAnalysisMode("general")}
                              className={cn(
                                "type-button relative px-4 py-1.5 min-h-[36px] rounded-full text-xs transition-colors cursor-pointer border-none bg-transparent z-10",
                                analysisMode === "general"
                                  ? "text-white"
                                  : "text-[#575163] hover:text-[#28252D]"
                              )}
                            >
                              {analysisMode === "general" && (
                                <motion.span
                                  layoutId="analyze-mode-tab"
                                  className="absolute inset-0 rounded-full bg-[#28252D] -z-10"
                                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                />
                              )}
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
                                "type-button relative inline-flex items-center gap-1.5 px-4 py-1.5 min-h-[36px] rounded-full text-xs transition-colors cursor-pointer border-none bg-transparent z-10",
                                analysisMode === "job_specific"
                                  ? "text-white"
                                  : "text-[#575163] hover:text-[#28252D]"
                              )}
                            >
                              {analysisMode === "job_specific" && (
                                <motion.span
                                  layoutId="analyze-mode-tab"
                                  className="absolute inset-0 rounded-full bg-[#5F4A8B] -z-10"
                                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                                />
                              )}
                              <Target className="w-3.5 h-3.5" strokeWidth={1.75} />
                              <span>Target Job Match</span>
                            </button>
                          </div>

                          <span className="type-tech-label text-[11px] text-[#7E778B]">
                            PDF or DOCX · Max 2 MB
                          </span>
                        </div>

                        {/* Hidden Native File Input */}
                        <input
                          ref={fileInputRef}
                          type="file"
                          data-testid="resume-upload-file-input"
                          accept=".pdf,.docx"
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

                        {/* Tactile Dropzone / Validated File Ready View */}
                        {file ? (
                          <div
                            data-testid="upload-file-ready-card"
                            className="rounded-[18px] bg-[#F3EEF8] border-2 border-[#5F4A8B]/40 p-6 sm:p-7 flex flex-col items-center text-center gap-4"
                          >
                            <div className="w-14 h-14 rounded-2xl bg-white border border-[#D9CEE6] text-[#5F4A8B] flex items-center justify-center shadow-sm">
                              <FileText className="w-7 h-7" strokeWidth={1.6} />
                            </div>

                            <div className="min-w-0 max-w-full">
                              <p className="type-section-heading text-sm text-[#28252D] truncate m-0">
                                {file.name}
                              </p>
                              <p className="type-tech-label text-xs text-[#575163] mt-1 m-0">
                                {(file.size / 1024).toFixed(1)} KB · Validated document stream
                              </p>
                              <span className="inline-flex items-center gap-1.5 text-[11px] type-button text-[#5F4A8B] mt-2.5 bg-white px-3 py-1 rounded-full border border-[#D9CEE6]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={1.75} />
                                Ready for 28-point verification
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() => setShowPreviewModal(true)}
                                className="type-button px-3.5 min-h-[38px] rounded-[10px] text-xs bg-white border border-[#D9CEE6] text-[#28252D] hover:border-[#5F4A8B] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.6} />
                                <span>Preview Details</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="type-button px-3.5 min-h-[38px] rounded-[10px] text-xs bg-white border border-[#D9CEE6] text-[#575163] hover:text-[#28252D] transition-colors cursor-pointer"
                              >
                                Replace File
                              </button>
                              <button
                                type="button"
                                onClick={() => setFile(null)}
                                className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-[10px] text-[#575163] hover:text-[#B74747] bg-white border border-[#D9CEE6] transition-colors cursor-pointer"
                                aria-label="Remove file"
                              >
                                <X className="w-4 h-4" strokeWidth={1.6} />
                              </button>
                            </div>

                            <button
                              type="button"
                              data-testid="upload-start-scan-btn"
                              onClick={() => handleStartScan()}
                              className="type-button w-full h-12 px-6 rounded-[12px] bg-[#5F4A8B] hover:bg-[#113A2E] text-white text-sm shadow-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer border-none"
                            >
                              <span>Analyze Resume Now</span>
                              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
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
                              "group relative rounded-[18px] border-2 border-dashed transition-all px-6 py-10 sm:py-12 flex flex-col items-center justify-center text-center cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] overflow-hidden",
                              isDragOver
                                ? "border-[#5F4A8B] bg-[#F3EEF8]"
                                : "border-[#CFC7DC] bg-[#FAF8F5] hover:border-[#5F4A8B]/70 hover:bg-[#F3EEF8]"
                            )}
                          >
                            <div className="w-12 h-12 rounded-2xl bg-white border border-[#E6E1EC] text-[#5F4A8B] flex items-center justify-center mb-4 shadow-sm transition-transform group-hover:-translate-y-0.5">
                              <UploadCloud className="w-6 h-6" strokeWidth={1.6} />
                            </div>

                            <h2 className="type-section-heading text-lg sm:text-xl text-[#28252D] m-0">
                              Drop your resume here, or{" "}
                              <span className="text-[#5F4A8B] underline decoration-[#98B9AE] underline-offset-4">
                                browse files
                              </span>
                            </h2>

                            <p className="type-body text-xs sm:text-sm text-[#575163] mt-2 mb-5 max-w-sm leading-relaxed">
                              Full-document extraction on PDF, DOCX, DOC, TXT, or scanned resume images (with OCR).
                            </p>

                            <StarBorder
                              as="span"
                              data-typography-role="button"
                              theme="dark"
                              backgroundColor="#5F4A8B"
                              textColor="#FFFFFF"
                              borderColor="rgba(255, 255, 255, 0.22)"
                              color="#FEF8D4"
                              trailColor="#E8DFF0"
                              radius={12}
                              thickness={1.25}
                              glow={0.6}
                              duration={4.2}
                              className="type-button inline-flex items-center gap-2 px-5 h-11 rounded-[12px] group-hover:bg-[#49376F] text-white text-xs sm:text-sm shadow-md transition-colors"
                            >
                              <span>Choose Resume File</span>
                              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                            </StarBorder>
                          </div>
                        )}

                        {/* Target Job / Context Drawer */}
                        {analysisMode === "job_specific" || showJdInput ? (
                          <div
                            data-testid="upload-jd-panel"
                            className="rounded-2xl bg-[#FAF8F5] border border-[#E6E1EC] p-4 sm:p-5 text-left space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Briefcase className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
                                <span className="type-tech-label text-[11px] text-[#5F4A8B] uppercase tracking-wider">
                                  {analysisMode === "job_specific"
                                    ? "Target Job Matching Context"
                                    : "Optional Role Context"}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setShowJdInput(false);
                                  if (analysisMode === "job_specific") setAnalysisMode("general");
                                }}
                                className="type-button text-[11px] text-[#575163] hover:text-[#28252D] bg-transparent border-none cursor-pointer"
                              >
                                Hide
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="type-tech-label block text-[10.5px] text-[#575163] uppercase tracking-wider mb-1">
                                  Target Role / Title
                                </label>
                                <input
                                  type="text"
                                  placeholder="e.g. Senior Full Stack Engineer"
                                  value={targetRole}
                                  onChange={(e) => setTargetRole(e.target.value)}
                                  className="w-full h-10 px-3 text-xs rounded-[10px] border border-[#E6E1EC] bg-white text-[#28252D] placeholder:text-[#7A8F84] focus:outline-none focus:border-[#5F4A8B]"
                                />
                              </div>
                              <div>
                                <label className="type-tech-label block text-[10.5px] text-[#575163] uppercase tracking-wider mb-1">
                                  Discipline / Domain
                                </label>
                                <select
                                  value={targetIndustry}
                                  onChange={(e) => setTargetIndustry(e.target.value)}
                                  className="w-full h-10 px-3 text-xs rounded-[10px] border border-[#E6E1EC] bg-white text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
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
                                <label className="type-tech-label block text-[10.5px] text-[#575163] uppercase tracking-wider">
                                  Target Job Description (Optional)
                                </label>
                                <span className="type-tech-label text-[10px] text-[#7E778B]">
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
                            className="type-button w-full min-h-[44px] py-2.5 px-4 rounded-[12px] border border-dashed border-[#D9CEE6] hover:border-[#5F4A8B]/60 bg-[#FAF8F5] hover:bg-[#F3EEF8] text-xs text-[#28252D] flex items-center justify-between cursor-pointer transition-colors"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Plus className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
                              <span>Add target role &amp; job description for keyword matching</span>
                            </span>
                            <span className="type-tech-label text-[10px] text-[#7E778B]">Optional</span>
                          </button>
                        )}

                        {/* Trust Strip */}
                        <div className="pt-3 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#575163]">
                          <span className="inline-flex items-center gap-1.5">
                            <Lock className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
                            <span>Encrypted &amp; private · Delete anytime</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#5F4A8B]" strokeWidth={1.75} />
                            <span>Zero AI fabrication · Evidence-grounded</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── 02. EDITORIAL RESUME REVIEW STANDARDS (LIGHT PORCELAIN + ROYAL PURPLE) ── */}
            <section className="bg-white text-[#28252D] py-16 sm:py-20 border-b border-[#E6E1EC] text-left">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                  <div className="lg:col-span-7 space-y-2.5">
                    <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#5F4A8B] block">
                      Review Standards
                    </span>
                    <h2 className="type-section-heading text-[28px] sm:text-[38px] leading-[1.1] tracking-[-0.025em] text-[#28252D] m-0">
                      28 clear checks.{" "}
                      <span className="text-[#5F4A8B]">Nothing hidden.</span>
                    </h2>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="type-body text-sm text-[#575163] leading-[1.65] m-0">
                      Explore every category we review on your resume. Scores come directly from consistent, repeatable rules — never random guesses or fabricated claims.
                    </p>
                  </div>
                </div>

                {/* Clean Interactive Category Tabs + Rule Matrix */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Category Selector (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col gap-2.5">
                    {RUBRIC_CATEGORIES.map((cat) => {
                      const active = cat.id === activeRubricId;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setActiveRubricId(cat.id)}
                          className={cn(
                            "text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-4",
                            active
                              ? "bg-[#F3EEF8] border-[#5F4A8B] shadow-xs"
                              : "bg-[#FAF9F7] border-[#E6E1EC] hover:bg-white hover:border-[#CFC7DC]"
                          )}
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "type-tech-label text-[10px] px-2 py-0.5 rounded border",
                                  active
                                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                                    : "bg-white border-[#E6E1EC] text-[#575163]"
                                )}
                              >
                                {cat.code}
                              </span>
                              <span className="type-tech-label text-[11px] text-[#575163]">
                                {cat.checksCount}
                              </span>
                            </div>
                            <div className="text-sm sm:text-[15px] font-semibold text-[#28252D]">
                              {cat.title}
                            </div>
                          </div>
                          <ArrowRight
                            className={cn(
                              "w-4 h-4 shrink-0 mt-1 transition-transform",
                              active ? "text-[#5F4A8B] translate-x-0.5" : "text-[#9E95AF]"
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Rule Matrix Detail Card (7 Cols) */}
                  <div className="lg:col-span-7 rounded-2xl bg-[#FAF9F7] border border-[#E6E1EC] p-6 sm:p-7 flex flex-col justify-between gap-6">
                    <div className="space-y-2.5 border-b border-[#E6E1EC] pb-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#5F4A8B]">
                          {activeRubric.code} · {activeRubric.checksCount}
                        </span>
                        <span className="type-tech-label px-2.5 py-0.5 rounded-full bg-white border border-[#E6E1EC] text-[10.5px] text-[#575163]">
                          Repeatable review
                        </span>
                      </div>
                      <h3 className="type-section-heading text-xl sm:text-2xl text-[#28252D] m-0">
                        {activeRubric.title}
                      </h3>
                      <p className="type-body text-xs sm:text-sm text-[#575163] leading-[1.6] m-0">
                        {activeRubric.summary}
                      </p>
                    </div>

                    <div className="space-y-2">
                      {activeRubric.rules.map((rule) => (
                        <div
                          key={rule.id}
                          className="p-3.5 rounded-xl bg-white border border-[#E6E1EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="flex items-start gap-3">
                            <span className="type-tech-label text-[10.5px] px-2 py-0.5 rounded bg-[#E8DFF0] border border-[#D9CEE6] text-[#49376F] shrink-0">
                              {rule.id}
                            </span>
                            <span className="type-body text-xs sm:text-[13px] text-[#28252D] leading-snug">
                              {rule.label}
                            </span>
                          </div>
                          <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#575163] shrink-0 self-start sm:self-center">
                            {rule.tag}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E6E1EC] flex flex-wrap items-center justify-between gap-3 text-xs text-[#575163]">
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#287A55]" />
                        <span>Separate from optional writing suggestions</span>
                      </span>
                      <Link
                        href="/resume/report/sample"
                        data-typography-role="button"
                        className="type-button inline-flex items-center gap-1.5 text-[#5F4A8B] hover:text-[#49376F] no-underline"
                      >
                        <span>View Sample Report</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── 03. PIPELINE, PARSER COMPATIBILITY & RECENT SCANS ── */}
            <section className="relative overflow-hidden bg-[#F7F5F2] border-b border-[#E6E1EC] py-14 sm:py-20 text-left">

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                {/* Recent Scans History (if any exist) */}
                {previousAnalyses.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="type-tech-label text-xs text-[#5F4A8B] uppercase tracking-wider">
                        Recent Verification Scans
                      </span>
                      <Link
                        href="/dashboard"
                        className="type-button text-xs text-[#5F4A8B] hover:underline no-underline"
                      >
                        View all in workspace &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                            className="p-4 rounded-2xl border border-[#E6E1EC] bg-white hover:border-[#5F4A8B]/45 transition-colors flex items-center justify-between shadow-sm"
                          >
                            <div className="min-w-0 pr-2">
                              <p className="type-section-heading text-xs text-[#28252D] truncate m-0">
                                {prev.fileName || "Candidate Resume.pdf"}
                              </p>
                              <p className="type-tech-label text-[11px] text-[#7E778B] mt-0.5 m-0">
                                ATS <span className="text-[#5F4A8B] font-semibold">{pScore}%</span> · {pDate}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <Link
                                href={`/resume/report/${pId}`}
                                className="type-button text-xs text-[#5F4A8B] hover:bg-[#DCEBE5] whitespace-nowrap px-3 py-1.5 rounded-lg border border-[#D9CEE6] bg-[#F3EEF8] no-underline transition-colors"
                              >
                                Report
                              </Link>
                              <button
                                type="button"
                                onClick={() => handleDeletePreviousAnalysis(pId)}
                                className="p-2 text-[#7E778B] hover:text-[#B74747] rounded-lg transition-colors cursor-pointer border-none bg-transparent"
                                title="Remove from history"
                                aria-label="Remove from history"
                              >
                                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 4-Stage Pipeline */}
                <div className="space-y-6">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="space-y-1.5">
                      <span className="type-tech-label text-[11px] uppercase tracking-[0.14em] text-[#5F4A8B]">
                        Execution Pipeline
                      </span>
                      <h2 className="type-section-heading font-heading text-2xl sm:text-3xl text-[#28252D] m-0">
                        How your resume review works
                      </h2>
                    </div>
                    <p className="type-body text-xs sm:text-sm text-[#575163] m-0 max-w-md">
                      Every document completes four transparent stages from complete text extraction to verifiable line-by-line editing.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {VERIFICATION_PIPELINE.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.step}
                          className="p-5 rounded-2xl bg-white border border-[#E6E1EC] shadow-[0_8px_24px_-12px_rgba(40, 37, 45,0.08)] flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="type-tech-label text-[11px] px-2.5 py-0.5 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B]">
                                STEP {item.step}
                              </span>
                              <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] border border-[#E6E1EC] flex items-center justify-center text-[#5F4A8B]">
                                <Icon className="w-4 h-4" strokeWidth={1.75} />
                              </div>
                            </div>
                            <div>
                              <h3 className="type-section-heading text-base text-[#28252D] m-0">
                                {item.title}
                              </h3>
                              <p className="type-tech-label text-[11px] text-[#5F4A8B] mt-0.5 m-0">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <p className="type-body text-xs text-[#575163] leading-relaxed m-0">
                            {item.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* ATS Engine Compatibility Calibration Bar */}
                <div className="rounded-2xl bg-white border border-[#E6E1EC] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="space-y-1 max-w-sm">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#5F4A8B]" />
                      <span className="type-tech-label text-[11px] uppercase tracking-wider text-[#5F4A8B]">
                        Parser Benchmark Models
                      </span>
                    </div>
                    <p className="type-body text-xs text-[#575163] m-0">
                      Checks structural compatibility heuristics modeled across major enterprise hiring parsers.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 flex-1">
                    {SUPPORTED_PARSERS.map((parser) => (
                      <div
                        key={parser.name}
                        className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC]"
                      >
                        <div className="type-section-heading text-xs text-[#28252D]">
                          {parser.name}
                        </div>
                        <div className="type-body text-[11px] text-[#7E778B] mt-0.5 leading-snug">
                          {parser.spec}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ── STATE B: Obsidian-Emerald Live Verification Telemetry Console ── */}
        {scanState === "scanning" && (
          <section className="relative overflow-hidden bg-[#0B120E] text-white py-12 sm:py-16 min-h-[700px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(167, 243, 208, 0.16) 1px, transparent 1px), radial-gradient(circle at 25% 20%, rgba(95, 74, 139, 0.45) 0%, transparent 55%)",
                backgroundSize: "24px 24px, 100% 100%",
              }}
            />

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left: Crisp Dark Glass Document Telemetry Scanner */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="relative w-full max-w-sm rounded-[22px] bg-[#101C16] border border-white/15 shadow-[0_28px_68px_-18px_rgba(0,0,0,0.65)] p-5 overflow-hidden flex flex-col justify-between gap-4 select-none text-left">
                  {/* Top Live Telemetry Strip */}
                  <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="inline-flex items-center gap-2 type-tech-label text-[10.5px] uppercase tracking-wider text-[#E8DFF0]">
                      <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
                      Live Forensic Stream
                    </span>
                    <span className="type-dashboard-number text-xs text-[#FEF8D4]">
                      {elapsedSeconds}s elapsed
                    </span>
                  </div>

                  {/* 4 Live Scanner Modules */}
                  <div className="space-y-2.5 relative z-10">
                    <div
                      className={cn(
                        "p-3 rounded-xl transition-colors border",
                        activeStepIndex >= 0
                          ? "bg-[#152B21] border-[#34D399]/50 text-white"
                          : "bg-white/[0.03] border-white/10 opacity-50"
                      )}
                    >
                      <div className="type-tech-label text-[10px] uppercase text-[#E8DFF0] flex items-center justify-between">
                        <span>01 · Ingestion &amp; Text Layer</span>
                        <Activity className="w-3.5 h-3.5 text-[#34D399]" />
                      </div>
                      <div className="type-section-heading text-xs mt-1 truncate text-white">
                        {file?.name || "Candidate_Resume.pdf"}
                      </div>
                      <div className="type-tech-label text-[10.5px] text-[#AEA7BA] mt-0.5">
                        {file?.size ? `${(file.size / 1024).toFixed(1)} KB` : "Document Stream"} · Full UTF-8 extraction
                      </div>
                    </div>

                    <div
                      className={cn(
                        "p-3 rounded-xl transition-colors border",
                        activeStepIndex >= 1
                          ? "bg-[#152B21] border-[#34D399]/50 text-white"
                          : "bg-white/[0.03] border-white/10 opacity-50"
                      )}
                    >
                      <div className="type-tech-label text-[10px] uppercase text-[#FEF8D4]">
                        02 · Deterministic 28-Point Audit
                      </div>
                      <div className="type-body text-[11.5px] text-[#B6C5BD] mt-0.5 leading-snug">
                        Auditing single-column flow, contact anchors &amp; headings
                      </div>
                    </div>

                    <div
                      className={cn(
                        "p-3 rounded-xl transition-colors border",
                        activeStepIndex >= 2
                          ? "bg-[#152B21] border-[#34D399]/50 text-white"
                          : "bg-white/[0.03] border-white/10 opacity-50"
                      )}
                    >
                      <div className="type-tech-label text-[10px] uppercase text-[#FEF8D4]">
                        03 · Experience &amp; XYZ Quantification
                      </div>
                      <div className="type-body text-[11.5px] text-[#B6C5BD] leading-snug mt-0.5">
                        Measuring action-verb and outcome metric density across bullets
                      </div>
                    </div>

                    <div
                      className={cn(
                        "p-3 rounded-xl transition-colors border",
                        activeStepIndex >= 3
                          ? "bg-[#152B21] border-[#34D399]/50 text-white"
                          : "bg-white/[0.03] border-white/10 opacity-50"
                      )}
                    >
                      <div className="type-tech-label text-[10px] uppercase text-[#E8DFF0]">
                        04 · Keyword &amp; Role Fit Verification
                      </div>
                      <div className="type-body text-[11.5px] text-[#B6C5BD] leading-snug mt-0.5">
                        Checking evidence attribution with zero synthetic skills
                      </div>
                    </div>
                  </div>

                  {/* Animated Emerald Scan Sweep */}
                  <div
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#34D399] to-transparent shadow-[0_0_22px_rgba(52,211,153,0.9)] pointer-events-none z-20"
                    style={{ animation: "scanLineAnim 2.1s ease-in-out infinite alternate" }}
                  />

                  <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#AEA7BA]">
                    <span className="type-tech-label truncate max-w-[180px]">
                      {file?.name || "resume.pdf"}
                    </span>
                    <span className="type-tech-label text-[#E8DFF0]">
                      28-Rule Pipeline
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: High-Contrast Verification Step Console */}
              <div className="lg:col-span-7 text-left space-y-6">
                <div className="space-y-2.5">
                  {(() => {
                    const mappedStepIndex =
                      activeStepIndex <= 3
                        ? 0
                        : activeStepIndex === 4
                          ? 1
                          : activeStepIndex === 5
                            ? 2
                            : 3;
                    const progressPct = Math.round(((mappedStepIndex + 1) / SCAN_STEPS.length) * 100);
                    return (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="type-tech-label inline-flex items-center gap-2 rounded-full border border-[#7966A0]/45 bg-[#5F4A8B]/65 px-3.5 py-1 text-[11px] uppercase tracking-wider text-[#FEF8D4]">
                            Reviewing Resume · Step {mappedStepIndex + 1} / {SCAN_STEPS.length}
                          </span>
                          <span className="type-dashboard-number text-sm text-[#E8DFF0]">
                            {progressPct}% Complete
                          </span>
                        </div>

                        <h2 className="type-page-heading font-heading text-2xl sm:text-4xl text-white m-0 leading-tight">
                          Reviewing your resume <span className="text-[#E8DFF0]">step by step.</span>
                        </h2>
                        <p className="type-body text-sm text-[#CFC7DC] m-0 leading-relaxed max-w-xl">
                          Checking parsing, experience, skills, and generating evidence-grounded recommendations.
                        </p>

                        {/* Crisp Progress Track */}
                        <div className="mt-4 h-2 w-full rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#5F4A8B] via-[#10B981] to-[#E8DFF0] transition-all duration-500"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </>
                    );
                  })()}
                </div>

                <div className="space-y-3">
                  {SCAN_STEPS.map((step, idx) => {
                    const matchedStages = backendStages?.filter((s) => step.keys.includes(s.key)) || [];
                    const hasAllCompleted =
                      matchedStages.length > 0 && matchedStages.every((s) => s.status === "completed");
                    const hasRunning = matchedStages.some((s) => s.status === "running");
                    const mappedStepIndex =
                      activeStepIndex <= 3
                        ? 0
                        : activeStepIndex === 4
                          ? 1
                          : activeStepIndex === 5
                            ? 2
                            : 3;
                    const isDone = matchedStages.length > 0 ? hasAllCompleted : idx < mappedStepIndex;
                    const isCurrent =
                      matchedStages.length > 0 ? hasRunning && !hasAllCompleted : idx === mappedStepIndex;
                    const liveDetail =
                      matchedStages.find((s) => s.status === "running")?.detail ||
                      matchedStages[matchedStages.length - 1]?.detail ||
                      step.detail;

                    return (
                      <div
                        key={step.id}
                        className={cn(
                          "p-3.5 rounded-2xl border transition-all flex items-start gap-3.5",
                          isCurrent
                            ? "bg-[#13261E] border-[#34D399]/65 shadow-lg"
                            : isDone
                            ? "bg-[#10B981]/10 border-[#34D399]/30"
                            : "bg-white/[0.03] border-white/10"
                        )}
                      >
                        <div className="mt-0.5 shrink-0">
                          {isDone ? (
                            <div className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center">
                              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                            </div>
                          ) : isCurrent ? (
                            <div className="w-5 h-5 rounded-full border-2 border-[#E8DFF0] border-t-transparent animate-spin" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border border-white/25 bg-transparent" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <p
                            className={cn(
                              "text-sm leading-snug m-0",
                              isCurrent
                                ? "text-white font-semibold"
                                : isDone
                                ? "text-[#FEF8D4] font-medium"
                                : "text-[#AEA7BA]"
                            )}
                          >
                            {step.label}
                          </p>
                          <p
                            className={cn(
                              "type-body text-xs mt-0.5 m-0",
                              isCurrent || isDone ? "text-[#B6C5BD]" : "text-[#7A9488]"
                            )}
                          >
                            {liveDetail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCancelScan}
                    className="type-button inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs text-white cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Cancel scan</span>
                  </button>
                  <span className="type-tech-label text-xs text-[#AEA7BA]">
                    Results cached automatically upon completion
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── STATE C: Categorized Error State (with Retry + File Reset) ── */}
        {scanState === "error" && (
          <div className="max-w-md mx-auto py-16 px-4">
            <ErrorState
              title={errorDetails?.title || "Analysis could not be completed"}
              message={errorDetails?.message || errorMessage || "An unexpected issue interrupted analysis."}
              remedy={
                errorDetails?.remedy ||
                "Click Try again to retry with the current file, or upload another document."
              }
              onRetry={file && (errorDetails?.retryable ?? true) ? () => handleStartScan() : undefined}
            />
            <div className="mt-4 flex items-center justify-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setFile(null);
                  setErrorMessage(null);
                  setErrorDetails(null);
                  setScanState("upload");
                }}
              >
                Upload another file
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
          className="fixed inset-0 z-[70] bg-[#0B120E]/55 backdrop-blur-sm flex items-center justify-center p-4 overscroll-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl border border-[#E6E1EC] shadow-2xl p-6 text-left animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E6E1EC]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="type-section-heading text-sm text-[#28252D] m-0">Document Verification</h3>
                  <p className="type-body text-[11px] text-[#7E778B] m-0">Pre-flight readiness audit</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1.5 rounded-lg text-[#575163] hover:bg-[#FAF8F5] cursor-pointer border-none bg-transparent"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-4 space-y-3">
              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="type-body text-[#575163]">File Name:</span>
                  <span className="type-section-heading text-[#28252D] truncate max-w-[220px]">{file.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="type-body text-[#575163]">File Size:</span>
                  <span className="type-tech-label text-[#28252D]">{(file.size / 1024).toFixed(1)} KB</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="type-body text-[#575163]">Format:</span>
                  <span className="type-tech-label uppercase font-semibold text-[#5F4A8B]">
                    {file.name.split(".").pop()}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-[#5F4A8B]">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>Document within 15 MB size threshold</span>
                </div>
                <div className="flex items-center gap-2 text-[#5F4A8B]">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>Valid document stream &amp; text parsability ready</span>
                </div>
                <div className="flex items-center gap-2 text-[#5F4A8B]">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span>28-point deterministic audit configured</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6E1EC] flex items-center justify-end gap-2">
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
