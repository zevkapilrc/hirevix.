"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Target,
  Briefcase,
  Video,
  AlertCircle,
  Loader2,
  ShieldCheck,
  History,
} from "lucide-react";
import { uploadAndAnalyze } from "@/src/modules/resume-ai/api/resume-api";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";

interface MobileUploadSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const UPLOAD_STEPS = [
  "Extracting document text & structure...",
  "Auditing 28 deterministic ATS parser checks...",
  "Mapping role fit, skills & quantified impact...",
];

export function MobileUploadSheet({ isOpen, onClose }: MobileUploadSheetProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState("");
  const [showRoleField, setShowRoleField] = useState(false);
  const [status, setStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [stepIdx, setStepIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [liveJobsCount, setLiveJobsCount] = useState<number | null>(null);
  const [recentScan, setRecentScan] = useState<{
    analysisId: string;
    fileName: string;
    score: number;
  } | null>(null);

  // Sync recent scan metadata from backend /api/resume/my-analyses or localStorage
  useEffect(() => {
    if (!isOpen) return;
    let active = true;

    const loadRecent = async () => {
      try {
        if (typeof window !== "undefined") {
          const cachedLatest = localStorage.getItem("hirevix_analysis_latest");
          if (cachedLatest) {
            const parsed = JSON.parse(cachedLatest);
            if (parsed?.analysisId) {
              setRecentScan({
                analysisId: parsed.analysisId,
                fileName: parsed.resumeFileName || parsed.fileName || "Uploaded Resume",
                score: Math.round(parsed.overallScore || parsed.atsScore || 0),
              });
            }
          }
        }
        const token =
          typeof window !== "undefined"
            ? localStorage.getItem("ciq-jwt") ||
              localStorage.getItem("token") ||
              localStorage.getItem("auth_token") ||
              localStorage.getItem("hv_token")
            : null;
        const headers: Record<string, string> = {};
        if (token) headers["Authorization"] = `Bearer ${token}`;

        const res = await fetch("/api/resume/my-analyses", { headers, cache: "no-store" });
        if (res.ok && active) {
          const payload = await res.json();
          const first = Array.isArray(payload?.data) ? payload.data[0] : null;
          if (first && (first.analysisId || first.id)) {
            setRecentScan({
              analysisId: first.analysisId || first.id,
              fileName: first.fileName || first.resumeFileName || "Analyzed Resume",
              score: Math.round(first.overallScore || first.atsScore || 0),
            });
          }
        }
      } catch {
        // Non-blocking history lookup
      }
    };

    loadRecent();
    return () => {
      active = false;
    };
  }, [isOpen]);

  // Step animation timer during real backend upload
  useEffect(() => {
    if (status !== "uploading") return;
    const t = setInterval(() => {
      setStepIdx((p) => (p < UPLOAD_STEPS.length - 1 ? p + 1 : p));
    }, 2400);
    return () => clearInterval(t);
  }, [status]);

  if (!isOpen) return null;

  const validateFile = (candidate: File): string | null => {
    if (candidate.size > 15 * 1024 * 1024) {
      return "File exceeds 15 MB. Please upload a smaller PDF, DOCX, or TXT file.";
    }
    const valid = [".pdf", ".docx", ".doc", ".txt"].some((ext) =>
      candidate.name.toLowerCase().endsWith(ext)
    );
    if (!valid) {
      return "Please select a PDF, DOCX, DOC, or TXT resume document.";
    }
    return null;
  };

  const runBackendUpload = async (fileToAnalyze: File) => {
    const validationErr = validateFile(fileToAnalyze);
    if (validationErr) {
      setErrorMsg(validationErr);
      setStatus("error");
      return;
    }

    setSelectedFile(fileToAnalyze);
    setStatus("uploading");
    setStepIdx(0);
    setErrorMsg(null);
    setLiveJobsCount(null);

    abortRef.current = new AbortController();

    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("ciq-jwt") ||
            localStorage.getItem("token") ||
            localStorage.getItem("auth_token") ||
            localStorage.getItem("hv_token") ||
            undefined
          : undefined;

      const jdPayload = targetRole.trim()
        ? `Target Role: ${targetRole.trim()}`
        : undefined;

      const analyzed = await uploadAndAnalyze(
        fileToAnalyze,
        jdPayload,
        (s) => setStepIdx(Math.min(UPLOAD_STEPS.length - 1, s)),
        abortRef.current.signal,
        undefined,
        undefined,
        undefined,
        undefined,
        token
      );

      if (!analyzed || !analyzed.analysisId) {
        throw new Error("Could not complete resume analysis. Please retry.");
      }

      try {
        useResumeAIStore.getState().setAnalysisResult(analyzed);
      } catch (e) {
        console.warn("[MobileUploadSheet] Store sync note:", e);
      }

      if (typeof window !== "undefined") {
        try {
          const rawId = analyzed.analysisId;
          const cleanId = rawId.replace(/^hirevix_analysis_/, "");
          localStorage.setItem(rawId, JSON.stringify(analyzed));
          localStorage.setItem(`hirevix_analysis_${cleanId}`, JSON.stringify(analyzed));
          localStorage.setItem("hirevix_analysis_latest", JSON.stringify(analyzed));
        } catch {
          // Ignore storage quota warning
        }
      }

      setResult(analyzed);
      setStatus("done");

      // Query real job matches for detected role via /api/jobs
      const queryRole =
        analyzed.detectedRole ||
        analyzed.specialization ||
        targetRole.trim() ||
        "Software Engineer";
      fetch(`/api/jobs?q=${encodeURIComponent(queryRole)}&limit=5`, {
        cache: "no-store",
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((jobData) => {
          if (jobData?.success && typeof jobData?.total === "number") {
            setLiveJobsCount(jobData.total);
          } else if (Array.isArray(jobData?.jobs)) {
            setLiveJobsCount(jobData.jobs.length);
          }
        })
        .catch(() => {});
    } catch (err: any) {
      if (err?.message?.includes("aborted")) {
        setStatus("idle");
        return;
      }
      setErrorMsg(
        err?.message || "Upload failed. Ensure your resume contains selectable text."
      );
      setStatus("error");
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      runBackendUpload(f);
    }
  };

  const handleCancel = () => {
    abortRef.current?.abort();
    setStatus("idle");
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setErrorMsg(null);
    setStatus("idle");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const overallScore = Math.round(result?.overallScore || result?.atsScore || 0);
  const detectedRole = result?.detectedRole || result?.specialization || "Target Role Verified";
  const topSkills: string[] = Array.isArray(result?.extractedSkills)
    ? result.extractedSkills.slice(0, 6)
    : Array.isArray(result?.skills?.all_detected)
    ? result.skills.all_detected.slice(0, 6)
    : [];
  const checks28: any[] = result?.checks28 || result?.checks || [];
  const passedChecks = checks28.filter((c) => c.status === "PASS").length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Resume Upload and ATS Scan"
      className="lg:hidden fixed inset-0 z-[1000] bg-[#0F172A]/55 backdrop-blur-xs flex flex-col justify-end animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-[#0F172A] rounded-t-3xl border-t border-[#E2E8F0] dark:border-white/10 p-5 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] max-h-[88vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-[#CBD5E1] rounded-full mx-auto mb-4" />

        {/* Sheet Header */}
        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-[#0F172A] text-white inline-flex items-center justify-center shrink-0">
              <UploadCloud className="w-4 h-4 text-[#38BDF8]" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-white m-0">
                Upload &amp; Analyze Resume
              </h3>
              <p className="text-[11px] text-[#64748B] m-0">
                28-point ATS check + Studio auto-sync
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume upload sheet"
            className="min-w-[44px] min-h-[44px] rounded-full hover:bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A] inline-flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          onChange={handleFileInput}
          className="hidden"
          data-testid="mobile-upload-input"
        />

        {/* IDLE STATE */}
        {status === "idle" && (
          <div className="space-y-4">
            {recentScan && (
              <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                    <History className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#0F172A] truncate">
                      {recentScan.fileName}
                    </div>
                    <div className="text-[11px] text-[#059669] font-semibold">
                      Last ATS Score: {recentScan.score}%
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    router.push(`/resume/report/${recentScan.analysisId}`);
                  }}
                  className="px-3 py-2 min-h-[38px] rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0F172A] shrink-0 cursor-pointer hover:bg-[#F1F5F9]"
                >
                  Open Report
                </button>
              </div>
            )}

            {/* Drop / Select Trigger Card */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              data-testid="mobile-upload-dropzone"
              className="w-full p-6 rounded-2xl border-2 border-dashed border-[#CBD5E1] hover:border-[#8064D8] bg-[#F8FAFC] hover:bg-white transition-all flex flex-col items-center text-center gap-2.5 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center">
                <UploadCloud className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0F172A]">
                  Tap to choose PDF, DOCX, or TXT
                </div>
                <div className="text-xs text-[#64748B] mt-0.5">
                  Max 15 MB · Runs 28 deterministic parser checks
                </div>
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#8064D8] text-white text-xs font-bold shadow-[0_6px_18px_rgba(128,100,216,0.28)]">
                <span>Select Resume File</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>

            {/* Optional Target Role / JD Match */}
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-3">
              <button
                type="button"
                onClick={() => setShowRoleField((v) => !v)}
                className="w-full flex items-center justify-between text-xs font-semibold text-[#0F172A] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#0D9488]" />
                  <span>Target a specific role? (Optional)</span>
                </span>
                <span className="text-[11px] font-bold text-[#2563EB]">
                  {showRoleField ? "Hide" : "Add Role"}
                </span>
              </button>
              {showRoleField && (
                <div className="mt-2.5">
                  <input
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="e.g., Full-Stack Engineer, Data Analyst..."
                    className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              )}
            </div>

            {/* Quick Alternative Links */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/resume/builder"
                onClick={onClose}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-center gap-1.5 no-underline"
              >
                <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Blank Studio</span>
              </Link>
              <Link
                href="/resume/analyzer"
                onClick={onClose}
                className="min-h-[44px] px-3 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-xs font-bold text-[#0F172A] flex items-center justify-center gap-1.5 no-underline"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>Full ATS Page</span>
              </Link>
            </div>
          </div>
        )}

        {/* UPLOADING / ANALYZING STATE */}
        {status === "uploading" && (
          <div className="py-6 space-y-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center mx-auto">
              <Loader2 className="w-7 h-7 animate-spin" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                {selectedFile?.name || "Analyzing document..."}
              </div>
              <p className="text-xs text-[#475569] mt-1 m-0">
                {UPLOAD_STEPS[stepIdx]}
              </p>
            </div>
            <div className="space-y-2 text-left bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-3.5">
              {UPLOAD_STEPS.map((label, i) => (
                <div key={label} className="flex items-center gap-2.5 text-xs">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      i <= stepIdx ? "text-[#059669]" : "text-[#CBD5E1]"
                    }`}
                  />
                  <span
                    className={
                      i <= stepIdx ? "font-semibold text-[#0F172A]" : "text-[#64748B]"
                    }
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2.5 min-h-[42px] rounded-xl border border-[#CBD5E1] text-xs font-bold text-[#475569] cursor-pointer hover:bg-[#F8FAFC]"
            >
              Cancel Scan
            </button>
          </div>
        )}

        {/* ERROR STATE */}
        {status === "error" && (
          <div className="py-4 space-y-4">
            <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] flex items-start gap-3 text-left">
              <AlertCircle className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#9F1239]">Upload Could Not Complete</div>
                <p className="text-xs text-[#881337] mt-1 m-0 leading-relaxed">
                  {errorMsg}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full min-h-[46px] py-3 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
            >
              Try Another File
            </button>
          </div>
        )}

        {/* COMPLETED STATE */}
        {status === "done" && result && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#0F172A] text-white flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[#34D399] text-[10px] font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  <span>ATS Audit Complete</span>
                </span>
                <div className="text-sm font-bold text-white truncate mt-1.5">
                  {result.candidateName || selectedFile?.name || "Resume Audited"}
                </div>
                <div className="text-xs text-[#CBD5E1] truncate">{detectedRole}</div>
                {checks28.length > 0 && (
                  <div className="text-[11px] text-[#38BDF8] font-semibold mt-1">
                    {passedChecks} of {checks28.length} deterministic checks passed
                  </div>
                )}
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/15 flex flex-col items-center justify-center shrink-0">
                <span className="text-xl font-display font-bold text-white tabular-nums">
                  {overallScore}%
                </span>
                <span className="text-[9px] font-mono uppercase text-[#94A3B8]">
                  Score
                </span>
              </div>
            </div>

            {topSkills.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Extracted Verified Skills
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {topSkills.map((sk) => (
                    <span
                      key={sk}
                      className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-semibold"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <Link
                href={`/resume/report/${result.analysisId}`}
                onClick={onClose}
                className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold flex items-center justify-center gap-2 no-underline shadow-[0_8px_22px_rgba(128,100,216,0.34)]"
              >
                <span>View Full 28-Point ATS Report</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="grid grid-cols-3 gap-2">
                <Link
                  href="/resume/builder"
                  onClick={onClose}
                  className="min-h-[44px] px-2 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-bold text-[#0F172A] flex flex-col items-center justify-center gap-1 no-underline text-center"
                >
                  <FileText className="w-4 h-4 text-[#2563EB]" />
                  <span>Edit Studio</span>
                </Link>
                <Link
                  href={`/jobs?q=${encodeURIComponent(detectedRole)}`}
                  onClick={onClose}
                  className="min-h-[44px] px-2 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-bold text-[#0F172A] flex flex-col items-center justify-center gap-1 no-underline text-center"
                >
                  <Briefcase className="w-4 h-4 text-[#0D9488]" />
                  <span>
                    {liveJobsCount !== null ? `${liveJobsCount} Jobs` : "Jobs"}
                  </span>
                </Link>
                <Link
                  href="/interview"
                  onClick={onClose}
                  className="min-h-[44px] px-2 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-bold text-[#0F172A] flex flex-col items-center justify-center gap-1 no-underline text-center"
                >
                  <Video className="w-4 h-4 text-[#E11D48]" />
                  <span>HR Mock</span>
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="w-full py-2 text-xs font-semibold text-[#64748B] hover:text-[#0F172A] cursor-pointer"
            >
              Upload another resume
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MobileUploadSheet;
