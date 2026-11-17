"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Briefcase,
  AlertCircle,
  X,
  ShieldCheck,
  Clock,
  ArrowLeft,
  RotateCcw,
} from "lucide-react";

interface FocusShellProps {
  children: React.ReactNode;
  fileName?: string;
  targetRole?: string;
  elapsedSeconds: number;
  currentStageNumber: number;
  totalStages: number;
  isComplete: boolean;
  isCancelled?: boolean;
  isFailed?: boolean;
  errorMessage?: string;
  onCancel?: () => void;
  onRetry?: () => void;
}

export function FocusShell({
  children,
  fileName = "Resume.pdf",
  targetRole = "Software Engineer",
  elapsedSeconds,
  currentStageNumber,
  totalStages,
  isComplete,
  isCancelled,
  isFailed,
  errorMessage,
  onCancel,
  onRetry,
}: FocusShellProps) {
  const router = useRouter();
  const [showCancelModal, setShowCancelModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isComplete) {
        setShowCancelModal(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isComplete]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleConfirmCancel = () => {
    setShowCancelModal(false);
    if (onCancel) {
      onCancel();
    }
    router.push("/resume/analyze");
  };

  const progressPercent = Math.min(100, Math.round((currentStageNumber / totalStages) * 100));

  return (
    <div className="min-h-[100dvh] bg-white text-[#172B45] flex flex-col relative select-none font-sans antialiased overflow-hidden">
      
      {/* Background Soft Navy Radiant Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div
          className="absolute -top-[160px] left-1/2 -translate-x-1/2 w-[720px] h-[500px] rounded-full blur-[160px] opacity-20"
          style={{
            background: "radial-gradient(circle, #FAF8FF 0%, #F4F6F9 50%, transparent 80%)",
          }}
        />
      </div>

      {/* Top Precision Progress Indicator in Deep Navy */}
      <div className="h-[3px] w-full bg-[#E5EAF1] relative z-50 overflow-visible">
        <div
          className="h-full bg-gradient-to-r from-[#6941F5] via-[#1B1535] to-[#245FA8] relative transition-all duration-300 ease-out shadow-[0_0_8px_rgba(16,40,68,0.2)]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Focus Header */}
      <header className="relative z-40 h-16 border-b border-[#E5EAF1] px-4 sm:px-8 flex items-center justify-between bg-white/95 backdrop-blur-xl">
        {/* Left: Brand & File Chip */}
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-2.5 group no-underline text-[#172B45] shrink-0">
            <div className="w-8 h-8 rounded-full bg-[#6941F5] text-white flex items-center justify-center font-bold text-sm shadow-xs group-hover:bg-[#1B1535] transition-colors">
              H
            </div>
            <span className="font-bold text-sm tracking-tight text-[#172B45] hidden sm:inline">
              Hirevix
            </span>
          </Link>

          <div className="h-4 w-[1px] bg-[#E5EAF1] hidden sm:block" />

          {/* Document name & target role */}
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F6F9] border border-[#E5EAF1] text-xs font-medium text-[#172B45] truncate max-w-[200px] sm:max-w-[320px]">
              <FileText size={13} className="text-[#17143F] shrink-0" />
              <span className="truncate">{fileName}</span>
            </div>
            <span className="text-xs text-[#536174] hidden md:inline truncate">
              &bull; Target: <strong className="text-[#172B45] font-semibold">{targetRole}</strong>
            </span>
          </div>
        </div>

        {/* Right: Elapsed Timer, Stage Indicator, Cancel Button */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#536174] bg-[#F4F6F9] px-3 py-1 rounded-full border border-[#E5EAF1]">
            <Clock size={13} className="text-[#17143F]" />
            <span className="tabular-nums">{formatTime(elapsedSeconds)}</span>
          </div>

          <div className="text-xs text-[#536174] font-medium">
            Stage <strong className="text-[#17143F] tabular-nums">{Math.min(currentStageNumber, totalStages)}</strong> of {totalStages}
          </div>

          {!isComplete && (
            <button
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="px-3.5 py-1 rounded-full text-xs font-semibold text-[#536174] hover:text-[#172B45] bg-[#F4F6F9] hover:bg-[#FAF8FF] border border-[#E5EAF1] transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </header>

      {/* Main Diagnostic Workspace */}
      <div className="flex-1 flex flex-col relative z-10 overflow-hidden bg-white">
        {children}
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#6941F5]/40 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm p-6 rounded-[24px] bg-white border border-[#E5EAF1] shadow-2xl text-center space-y-4 text-[#172B45]">
            <div className="w-12 h-12 rounded-full bg-[#FDF2F2] text-[#B42318] border border-[#FEF2F2] flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172B45] m-0">Cancel ATS Scan?</h3>
              <p className="text-xs text-[#536174] mt-1 m-0 leading-relaxed">
                Analysis in progress will be stopped and you will be returned to the upload page.
              </p>
            </div>
            <div className="flex gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="flex-1 py-2.5 rounded-full bg-[#F4F6F9] hover:bg-[#FAF8FF] text-xs font-semibold text-[#172B45] transition-colors cursor-pointer border border-[#E5EAF1]"
              >
                Continue Scan
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="flex-1 py-2.5 rounded-full bg-[#B42318] hover:bg-[#B42318] text-xs font-semibold text-white transition-colors cursor-pointer border-0"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancelled State Overlay */}
      {isCancelled && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#6941F5]/40 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-[24px] bg-white border border-[#E5EAF1] shadow-2xl text-center space-y-4 text-[#172B45]">
            <div className="w-12 h-12 rounded-full bg-[#F4F6F9] text-[#536174] flex items-center justify-center mx-auto border border-[#E5EAF1]">
              <X size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172B45] m-0">Scan Cancelled</h3>
              <p className="text-xs text-[#536174] mt-1 m-0">
                You can retry scanning this file or upload a different document.
              </p>
            </div>
            <div className="flex gap-3 pt-2 justify-center">
              <button
                type="button"
                onClick={onRetry}
                className="px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#1B1535] text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <RotateCcw size={14} />
                <span>Retry Scan</span>
              </button>
              <Link
                href="/resume/analyze"
                className="px-5 py-2.5 rounded-full bg-[#F4F6F9] hover:bg-[#FAF8FF] text-xs font-semibold text-[#172B45] no-underline border border-[#E5EAF1]"
              >
                Upload New File
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Failed State Overlay */}
      {isFailed && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#6941F5]/40 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-[24px] bg-white border border-[#FEF2F2] shadow-2xl text-center space-y-4 text-[#172B45]">
            <div className="w-12 h-12 rounded-full bg-[#FDF2F2] text-[#B42318] flex items-center justify-center mx-auto border border-[#FEF2F2]">
              <AlertCircle size={24} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#172B45] m-0">Analysis Incomplete</h3>
              <p className="text-xs text-[#536174] mt-2 leading-relaxed max-w-sm mx-auto">
                {errorMessage || "We encountered an issue reading or evaluating your resume. Please check your document and try again."}
              </p>
            </div>
            <div className="flex gap-3 pt-2 justify-center">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="px-5 py-2.5 rounded-full bg-[#6941F5] hover:bg-[#1B1535] text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <RotateCcw size={14} />
                  <span>Retry Analysis</span>
                </button>
              )}
              <Link
                href="/resume/analyze"
                className="px-5 py-2.5 rounded-full bg-[#F4F6F9] hover:bg-[#FAF8FF] text-xs font-semibold text-[#172B45] no-underline border border-[#E5EAF1]"
              >
                Upload Different File
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
