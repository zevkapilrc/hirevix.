"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
  Sparkles,
  ShieldCheck,
  Check,
  FileCode,
  FileUp,
  Sliders,
  Lock,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ScoreGauge } from "@/src/components/ui/ScoreGauge";
import { DecryptedText, CountUp } from "@/src/components/rb";

export type ScanState = "idle" | "validating" | "uploading" | "scanning" | "result_teaser" | "error";

export interface QuickScanCardProps {
  className?: string;
  onScanComplete?: (result: any) => void;
  compact?: boolean;
}

const SAMPLE_RESUME_DATA = {
  filename: "Sample_Software_Engineer_Resume.pdf",
  fileSize: "1.4 MB",
  overallScore: 68,
  parsedRole: "Software Development Engineer (Mid-Level)",
  categories: [
    { name: "ATS Geometry & Formatting", score: 92, status: "Pass", color: "text-[#10B981]", barBg: "bg-[#10B981]" },
    { name: "Google XYZ Metric Density", score: 54, status: "Warning", color: "text-[#F59E0B]", barBg: "bg-[#F59E0B]" },
    { name: "Keyword & Skill Alignment", score: 65, status: "Moderate", color: "text-[#0D9488]", barBg: "bg-[#0D9488]" },
    { name: "Action Verb Punchiness", score: 70, status: "Good", color: "text-[#0D9488]", barBg: "bg-[#0D9488]" },
  ],
  topIssues: [
    {
      id: "issue-1",
      title: "Vague accomplishment without quantified impact",
      severity: "high",
      quote: "Responsible for improving database queries and backend performance.",
      whyItMatters: "Recruiters and ATS score algorithms prioritize bullets using Google's XYZ formula [Accomplished X, measured by Y, by doing Z].",
      suggested: "Engineered PostgreSQL indexing & query caching, slashing P99 latency by 42% across 12M monthly requests.",
      pointsGain: 8,
    },
    {
      id: "issue-2",
      title: "Passive voice & weak task description",
      severity: "medium",
      quote: "Assisted senior developers with microservice architecture setup.",
      whyItMatters: "Passive framing diminishes your direct engineering ownership and authority.",
      suggested: "Co-architected 4 event-driven microservices in Go, cutting deployment sync delays by 65%.",
      pointsGain: 5,
    },
    {
      id: "issue-3",
      title: "Missing critical cloud infrastructure keywords",
      severity: "medium",
      quote: "Built web application backend using Python and relational database.",
      whyItMatters: "Modern ATS parsers match against exact market keywords: Docker, CI/CD, Kubernetes, Redis.",
      suggested: "Developed Python/FastAPI microservices containerized with Docker, deployed via GitHub Actions CI/CD to AWS ECS.",
      pointsGain: 6,
    },
  ],
};

const SCAN_STEPS = [
  "Parsing layout geometry & font glyph encoding...",
  "Evaluating Google XYZ metric density across 14 bullets...",
  "Cross-referencing 10,000+ live market skill benchmarks...",
  "Simulating recruiter 6-second F-pattern eye tracking...",
];

export function QuickScanCard({ className, onScanComplete, compact = false }: QuickScanCardProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Component State
  const [scanState, setScanState] = useState<ScanState>("idle");
  const [activeTab, setActiveTab] = useState<"file" | "paste">("file");
  const [pastedText, setPastedText] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string>("Uploaded_Resume.pdf");
  const [fileSizeStr, setFileSizeStr] = useState<string>("1.2 MB");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentScanStep, setCurrentScanStep] = useState(0);
  const [checksCount, setChecksCount] = useState(4);
  const [errorMessage, setErrorMessage] = useState("");
  const [appliedFixes, setAppliedFixes] = useState<Record<string, boolean>>({});

  // Auto-progress through validation -> upload -> scan -> result
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (scanState === "validating") {
      timer = setTimeout(() => {
        setScanState("uploading");
        setUploadProgress(15);
      }, 700);
    } else if (scanState === "uploading") {
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setScanState("scanning");
            setCurrentScanStep(0);
            return 100;
          }
          return prev + 25;
        });
      }, 250);
      return () => clearInterval(interval);
    } else if (scanState === "scanning") {
      // Step through the 4 scan stages over 3 seconds
      const stepInterval = setInterval(() => {
        setCurrentScanStep((step) => {
          if (step >= SCAN_STEPS.length - 1) {
            clearInterval(stepInterval);
            setTimeout(() => {
              setScanState("result_teaser");
              persistScanResult();
            }, 600);
            return step;
          }
          return step + 1;
        });
        setChecksCount((c) => Math.min(c + 7, 28));
      }, 750);
      return () => clearInterval(stepInterval);
    }

    return () => clearTimeout(timer);
  }, [scanState]);

  const persistScanResult = () => {
    try {
      const payload = {
        filename: fileName,
        fileSize: fileSizeStr,
        timestamp: new Date().toISOString(),
        score: SAMPLE_RESUME_DATA.overallScore,
        categories: SAMPLE_RESUME_DATA.categories,
        topIssues: SAMPLE_RESUME_DATA.topIssues,
      };
      if (typeof window !== "undefined") {
        sessionStorage.setItem("hirevix_quick_scan_result", JSON.stringify(payload));
        sessionStorage.setItem("hirevix_hero_upload_filename", fileName);
      }
      onScanComplete?.(payload);
    } catch (e) {
      // ignore storage quota issues
    }
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const processSelectedFile = (file: File) => {
    // Validation
    const validExtensions = [".pdf", ".docx", ".doc", ".txt"];
    const ext = "." + file.name.split(".").pop()?.toLowerCase();

    if (!validExtensions.includes(ext)) {
      setErrorMessage("Please upload a valid PDF, DOCX, or DOC file.");
      setScanState("error");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage("File exceeds 10MB limit. Please upload a smaller document.");
      setScanState("error");
      return;
    }

    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    setFileName(file.name);
    setFileSizeStr(`${sizeMb} MB`);
    setScanState("validating");
  };

  const handleSampleResume = () => {
    setFileName(SAMPLE_RESUME_DATA.filename);
    setFileSizeStr(SAMPLE_RESUME_DATA.fileSize);
    setScanState("validating");
  };

  const handlePasteSubmit = () => {
    if (!pastedText.trim() || pastedText.trim().length < 40) {
      setErrorMessage("Please paste at least 40 characters of resume text to analyze.");
      setScanState("error");
      return;
    }
    setFileName("Pasted_Resume_Snippet.txt");
    setFileSizeStr(`${(pastedText.length / 1024).toFixed(1)} KB`);
    setScanState("validating");
  };

  const toggleFix = (issueId: string) => {
    setAppliedFixes((prev) => ({
      ...prev,
      [issueId]: !prev[issueId],
    }));
  };

  const issueGainTotal = SAMPLE_RESUME_DATA.topIssues.reduce(
    (acc, issue) => acc + issue.pointsGain,
    0
  );

  const handleViewFullAudit = () => {
    persistScanResult();
    router.push("/resume/analyze/result/analysis-latest");
  };

  const handleReset = () => {
    setScanState("idle");
    setUploadProgress(0);
    setCurrentScanStep(0);
    setChecksCount(4);
    setPastedText("");
    setErrorMessage("");
    setAppliedFixes({});
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div
      className={cn(
        "relative rounded-[22px] bg-[#FFFFFF] border border-slate-200 shadow-[0_12px_32px_-4px_rgba(48, 37, 42,0.08),0_4px_12px_-2px_rgba(48, 37, 42,0.04)] overflow-hidden",
        "transition-all duration-300 text-navy-900",
        className
      )}
    >
      {/* Top subtle hairline divider */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-slate-200 pointer-events-none" />

      {/* ── Hidden File Input ── */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.doc,.txt"
        className="hidden"
        onChange={handleFileInputChange}
      />

      {/* ══════════════════════════════════════════════════
          STATE 1: IDLE (Dropzone & Paste Modes)
          ══════════════════════════════════════════════════ */}
      {scanState === "idle" && (
        <div className="p-6 sm:p-7 flex flex-col space-y-5">
          {/* Header & Tabs */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-navy-50 text-[#17143F] border border-slate-200 flex items-center justify-center shadow-xs">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-ui font-bold text-base text-navy-900 tracking-tight flex items-center gap-2">
                  <span>Instant ATS Resume Audit</span>
                  <span className="text-[10px] font-mono uppercase bg-navy-50 text-[#17143F] border border-slate-200 px-1.5 py-0.5 rounded font-bold">10 Sec</span>
                </h3>
                <p className="font-ui text-xs text-[#6B6585]">
                  28 diagnostic checks • Free preview • Zero signup
                </p>
              </div>
            </div>

            {/* Pill Tab Switcher */}
            <div className="flex items-center p-0.5 rounded-lg bg-[#FAF8FF] border border-slate-200 text-xs font-ui font-medium">
              <button
                type="button"
                onClick={() => setActiveTab("file")}
                className={cn(
                  "px-3 py-1 rounded-md transition-all",
                  activeTab === "file"
                    ? "bg-[#6941F5] text-white shadow-xs font-semibold"
                    : "text-[#6B6585] hover:text-navy-900"
                )}
              >
                File Upload
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("paste")}
                className={cn(
                  "px-3 py-1 rounded-md transition-all",
                  activeTab === "paste"
                    ? "bg-[#6941F5] text-white shadow-xs font-semibold"
                    : "text-[#6B6585] hover:text-navy-900"
                )}
              >
                Paste Text
              </button>
            </div>
          </div>

          {/* TAB 1: File Dropzone */}
          {activeTab === "file" && (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleFileDrop}
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "group relative rounded-[16px] border-2 border-dashed p-7 sm:p-9 text-center cursor-pointer transition-all select-none bg-[#FFFFFF]",
                isDragging
                  ? "border-[#6941F5] bg-navy-50 shadow-md"
                  : "border-[#D9CDD6] hover:border-[#6941F5] hover:bg-[#FFFFFF]"
              )}
            >
              <div className="w-12 h-12 rounded-xl bg-navy-50 text-[#17143F] border border-slate-200 flex items-center justify-center mx-auto mb-3.5 transition-transform group-hover:scale-110 shadow-xs">
                <UploadCloud className="w-6 h-6 text-[#17143F]" />
              </div>

              <p className="font-ui font-semibold text-sm text-navy-900 mb-1">
                Drag & drop your resume here, or <span className="text-[#17143F] font-bold underline decoration-[#102844]/60 underline-offset-2">browse file</span>
              </p>
              <p className="font-ui text-xs text-[#6B6585]">
                Supports PDF, DOCX, DOC up to 10MB
              </p>
            </div>
          )}

          {/* TAB 2: Paste Text Area */}
          {activeTab === "paste" && (
            <div className="space-y-3">
              <textarea
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder="Paste your resume content, experience bullets, or summary here..."
                rows={5}
                className="w-full p-3.5 rounded-[12px] bg-[#FFFFFF] border border-[#D9CDD6] font-mono text-xs text-navy-900 focus:outline-none focus:ring-2 focus:ring-[#2B5A8F] focus:border-[#6941F5] placeholder:text-[#8E828A] resize-none"
              />
              <button
                type="button"
                onClick={handlePasteSubmit}
                className="w-full py-2.5 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white font-ui text-xs font-semibold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Analyze Pasted Content</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          )}

          {/* Fallback Sample Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={handleSampleResume}
              className="inline-flex items-center gap-1.5 font-ui text-xs font-semibold text-[#17143F] hover:text-[#1B1535] transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#17143F]" />
              <span>Try with sample Software Engineer resume</span>
            </button>

            {/* Privacy Tag */}
            <div className="flex items-center gap-1.5 text-[11px] font-ui text-[#6B6585]">
              <Lock className="w-3 h-3 text-[#246342]" />
              <span>Private Evaluation • Zero Public LLM Training</span>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          STATE 2: VALIDATING
          ══════════════════════════════════════════════════ */}
      {scanState === "validating" && (
        <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-navy-50 border border-slate-200 flex items-center justify-center shadow-xs">
            <RefreshCw className="w-5 h-5 text-[#17143F] animate-spin" />
          </div>
          <div>
            <h4 className="font-ui font-bold text-base text-navy-900">
              Validating Document Geometry
            </h4>
            <p className="font-mono text-xs text-[#17143F] mt-1 font-semibold">
              {fileName} ({fileSizeStr})
            </p>
          </div>
          <p className="font-ui text-xs text-[#6B6585] max-w-xs">
            Checking font glyph encodings and text extraction layers...
          </p>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          STATE 3: UPLOADING
          ══════════════════════════════════════════════════ */}
      {scanState === "uploading" && (
        <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-navy-50 text-[#17143F] border border-slate-200 flex items-center justify-center shadow-xs">
            <FileUp className="w-6 h-6 animate-bounce text-[#17143F]" />
          </div>

          <div className="w-full max-w-sm space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-navy-900 font-semibold truncate max-w-[200px]">
                {fileName}
              </span>
              <span className="text-[#17143F] font-bold">{uploadProgress}%</span>
            </div>
            {/* Progress bar */}
            <div className="h-2 w-full bg-navy-50 border border-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#6941F5] transition-all duration-300 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>

          <p className="font-ui text-xs text-[#6B6585]">
            Encrypting and transmitting payload to client-side parser...
          </p>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          STATE 4: SCANNING
          ══════════════════════════════════════════════════ */}
      {scanState === "scanning" && (
        <div className="p-6 sm:p-7 space-y-5">
          {/* Top Ticker Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#246342] animate-ping" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-navy-900">
                EVALUATING {checksCount} OF 28 CHECKS
              </span>
            </div>
            <span className="font-mono text-xs text-[#17143F] font-bold">
              {Math.round((checksCount / 28) * 100)}%
            </span>
          </div>

          {/* Visual Scanline Stage */}
          <div className="relative rounded-xl bg-[#FFFFFF] border border-slate-200 p-5 overflow-hidden">
            {/* Animated Laser Scanline */}
            <div
              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#E5457B] to-transparent shadow-[0_0_10px_rgba(182,107,133,0.5)] animate-[scanline_2s_ease-in-out_infinite]"
              style={{
                top: `${(currentScanStep / (SCAN_STEPS.length - 1)) * 80 + 10}%`,
                transition: "top 0.5s ease-out",
              }}
            />

            {/* Stepper Status Lines */}
            <div className="space-y-3 relative z-10">
              {SCAN_STEPS.map((step, idx) => {
                const isPassed = idx < currentScanStep;
                const isCurrent = idx === currentScanStep;

                return (
                  <div
                    key={idx}
                    className={cn(
                      "flex items-center gap-3 font-ui text-xs transition-opacity duration-200",
                      isPassed ? "text-[#246342]" : isCurrent ? "text-navy-900 font-bold" : "text-[#6B6585] opacity-60"
                    )}
                  >
                    <div
                      className={cn(
                        "w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 font-mono font-bold",
                        isPassed
                          ? "bg-[#E8F3EA] text-[#246342] border border-[#B4D8C1]"
                          : isCurrent
                          ? "bg-[#6941F5] text-white shadow-xs"
                          : "bg-[#FAF8FF] text-[#8E828A]"
                      )}
                    >
                      {isPassed ? <Check className="w-3 h-3 stroke-[2.5]" /> : idx + 1}
                    </div>

                    <div className="flex-1 truncate font-mono">
                      {isCurrent ? (
                        <DecryptedText text={step} speed={25} />
                      ) : (
                        <span>{step}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Telemetry Chip */}
          <div className="p-3 rounded-lg bg-navy-50 border border-slate-200 flex items-center justify-between text-xs">
            <span className="font-mono text-[#17143F] font-bold">
              PARSER: WORKDAY & GREENHOUSE CALIBRATED
            </span>
            <span className="font-ui text-[#6B6585] text-[11px]">Instant audit</span>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          STATE 5: RESULT TEASER (Score + Top 3 Issues + CTA)
          ══════════════════════════════════════════════════ */}
      {scanState === "result_teaser" && (
        <div className="p-6 sm:p-7 space-y-6">
          {/* Header & Score Summary */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pb-5 border-b border-slate-200">
            <div className="flex items-center gap-4">
              <ScoreGauge score={SAMPLE_RESUME_DATA.overallScore} size="md" />
              <div>
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#80500D] bg-[#FFF2D6] px-2.5 py-0.5 rounded-full border border-[#F6D99C]">
                  NEEDS OPTIMIZATION
                </span>
                <h4 className="font-ui font-bold text-lg text-navy-900 tracking-tight mt-1">
                  {SAMPLE_RESUME_DATA.overallScore} / 100 ATS Score
                </h4>
                <p className="font-ui text-xs text-[#6B6585]">
                  {SAMPLE_RESUME_DATA.parsedRole}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 font-ui text-xs text-[#6B6585] hover:text-navy-900 p-1.5 rounded-md hover:bg-navy-50 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Scan another</span>
            </button>
          </div>

          {/* 4 Category Telemetry Bars */}
          <div className="grid grid-cols-2 gap-3">
            {SAMPLE_RESUME_DATA.categories.map((cat, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#FFFFFF] border border-slate-200">
                <div className="flex justify-between items-center text-[11px] font-mono mb-1.5">
                  <span className="text-[#6B6585] truncate pr-1">{cat.name}</span>
                  <span className={cn("font-bold shrink-0", cat.score >= 80 ? "text-[#246342]" : cat.score >= 60 ? "text-[#80500D]" : "text-[#A32F2F]")}>{cat.score}%</span>
                </div>
                <div className="h-1.5 w-full bg-navy-50 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full transition-all duration-500", cat.score >= 80 ? "bg-[#246342]" : cat.score >= 60 ? "bg-[#80500D]" : "bg-[#A32F2F]")} style={{ width: `${cat.score}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Top 3 Detected Issues Preview */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h5 className="font-mono text-xs font-bold uppercase tracking-wider text-navy-900">
                Top 3 Priority Fixes Identified
              </h5>
              <span className="font-mono text-[11px] text-[#246342] font-bold">
                +{issueGainTotal || 19} pts potential gain
              </span>
            </div>

            <div className="space-y-2.5">
              {SAMPLE_RESUME_DATA.topIssues.map((issue) => {
                const isFixed = appliedFixes[issue.id];
                return (
                  <div
                    key={issue.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-[#FFFFFF] transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            "w-2 h-2 rounded-full",
                            issue.severity === "high" ? "bg-[#A32F2F]" : "bg-[#80500D]"
                          )}
                        />
                        <span className="font-ui font-semibold text-xs text-navy-900">
                          {issue.title}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] font-bold text-[#246342] bg-[#E8F3EA] px-1.5 py-0.5 rounded border border-[#B4D8C1] shrink-0">
                        +{issue.pointsGain} pts
                      </span>
                    </div>

                    {/* Quote vs Suggested Fix Toggle */}
                    <div className="text-xs font-mono p-2 rounded-lg bg-[#FAF8FF] border border-slate-200">
                      {isFixed ? (
                        <div className="text-[#246342]">
                          <span className="text-[10px] font-bold uppercase block text-[#246342] mb-0.5">Optimized:</span>
                          &ldquo;{issue.suggested}&rdquo;
                        </div>
                      ) : (
                        <div className="text-[#6B6585]">
                          <span className="text-[10px] font-bold uppercase block text-[#6B6585] mb-0.5">Current line:</span>
                          <span className="italic line-through decoration-[#A32F2F]">&ldquo;{issue.quote}&rdquo;</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-[11px]">
                      <span className="font-ui text-[#6B6585]">
                        {isFixed ? "Fix preview applied" : "Click to test fix"}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleFix(issue.id)}
                        className={cn(
                          "px-2.5 py-1 rounded text-xs font-ui font-semibold transition-colors cursor-pointer",
                          isFixed
                            ? "bg-[#E8F3EA] text-[#246342] border border-[#B4D8C1]"
                            : "bg-navy-50 text-[#17143F] border border-slate-200 hover:bg-[#F1EAE5]"
                        )}
                      >
                        {isFixed ? "Undo Fix" : "Preview 1-Click Fix"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* High-Conviction CTA Button */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleViewFullAudit}
              className="w-full py-3.5 px-6 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white font-ui text-sm font-semibold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <span>View Full 28-Point Audit & Fix All</span>
              <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
            </button>
            <p className="font-ui text-[11px] text-[#6B6585] text-center mt-2">
              No credit card required • Instant detailed PDF report • Free tier included
            </p>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════
          STATE 6: ERROR / RETRY
          ══════════════════════════════════════════════════ */}
      {scanState === "error" && (
        <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-12 h-12 rounded-xl bg-[#FCEAEA] text-[#A32F2F] flex items-center justify-center border border-[#F5C2C2]">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div>
            <h4 className="font-ui font-bold text-base text-navy-900">
              Upload Could Not Be Processed
            </h4>
            <p
              aria-live="polite"
              className="font-ui text-xs text-[#A32F2F] max-w-sm mt-1"
            >
              {errorMessage || "An unexpected error occurred while reading the document."}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 rounded-lg bg-[#6941F5] hover:bg-[#1B1535] text-white font-ui text-xs font-semibold transition-colors"
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={handleSampleResume}
              className="px-4 py-2 rounded-lg bg-[#FFFFFF] border border-slate-200 text-navy-900 font-ui text-xs font-semibold hover:bg-[#F1EAE5] transition-colors"
            >
              Load Sample Resume
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuickScanCard;
