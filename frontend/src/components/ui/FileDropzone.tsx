"use client";

import React, { useRef, useState } from "react";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X, Lock, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export interface FileDropzoneProps {
  onFileSelect: (file: File) => void;
  selectedFile?: File | { name: string; size: string | number; rawSize?: number } | null;
  onRemoveFile?: () => void;
  onClearFile?: () => void;
  maxSizeBytes?: number;
  acceptedFormats?: string[];
  uploading?: boolean;
  uploadProgress?: number;
  error?: { title: string; description: string; howToFix?: string } | null;
  jobDescription?: string;
  onJobDescriptionChange?: (jd: string) => void;
  className?: string;
  sampleAction?: () => void;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * FILE DROPZONE PRIMITIVE — Section 10.2 Resume Analyzer
 * Radius 28, animated dashed stroke on drag-over, file chips (PDF/DOCX/TXT),
 * collapsible "Paste job description", privacy line with lock icon.
 * ═══════════════════════════════════════════════════════════════
 */
export function FileDropzone({
  onFileSelect,
  selectedFile,
  onRemoveFile,
  onClearFile,
  maxSizeBytes = 5 * 1024 * 1024,
  acceptedFormats = [".pdf", ".docx", ".doc", ".txt"],
  uploading = false,
  uploadProgress = 0,
  error,
  jobDescription = "",
  onJobDescriptionChange,
  className = "",
  sampleAction,
}: FileDropzoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isJdOpen, setIsJdOpen] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className={cn("w-full max-w-2xl mx-auto space-y-4", className)}>
      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedFormats.join(",")}
        onChange={handleInputChange}
        className="sr-only"
        aria-label="Upload resume file"
        disabled={uploading}
      />

      {/* Large Dashed Dropzone (Radius 28) */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !selectedFile && !uploading && fileInputRef.current?.click()}
        className={cn(
          "relative p-8 sm:p-12 rounded-[28px] border-2 border-dashed transition-all text-center select-none",
          selectedFile
            ? "border-[#E7E3F5] bg-white shadow-xs"
            : isDragOver
            ? "border-[#5B3FD9] bg-[#F3EFFF] shadow-md scale-[1.01]"
            : "border-[#E7E3F5] bg-[#FAF8FF] hover:bg-[#F3EFFF]/50 hover:border-[#5B3FD9] cursor-pointer"
        )}
      >
        {selectedFile ? (
          /* Selected File View */
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F3EFFF] border border-[#E9E2FF] flex items-center justify-center text-[#5B3FD9] mb-4 shadow-xs">
              <FileText className="w-8 h-8" />
            </div>

            <h3 className="font-display font-bold text-[#1B1535] text-base sm:text-lg truncate max-w-md">
              {selectedFile instanceof File ? selectedFile.name : selectedFile.name}
            </h3>

            <p className="font-mono text-xs text-[#6B6585] mt-1">
              {selectedFile instanceof File
                ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`
                : selectedFile.size}{" "}
              · Ready for 28-point scan
            </p>

            {uploading ? (
              <div className="w-full max-w-sm mt-6">
                <div className="flex items-center justify-between text-xs font-mono text-[#6B6585] mb-1.5">
                  <span>Extracting & Parsing...</span>
                  <span className="font-bold text-[#5B3FD9]">{uploadProgress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#E9E2FF] overflow-hidden">
                  <div
                    className="h-full bg-[#5B3FD9] transition-all duration-150 rounded-full"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="mt-5 flex items-center gap-3">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                >
                  Change file
                </Button>
                {onRemoveFile && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFile();
                    }}
                    className="p-2 rounded-xl text-[#6B6585] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors border-none bg-transparent cursor-pointer"
                    aria-label="Remove selected resume"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Empty / Upload Prompt View */
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-[#F3EFFF] border border-[#E9E2FF] flex items-center justify-center text-[#5B3FD9] mb-4 transition-transform group-hover:scale-105 shadow-2xs">
              <UploadCloud className="w-8 h-8 stroke-[1.75]" />
            </div>

            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#1B1535]">
              Drop your resume here, or{" "}
              <span className="text-[#5B3FD9] underline decoration-[#D9CEFF] underline-offset-4">
                browse
              </span>
            </h3>

            <p className="font-sans text-xs sm:text-sm text-[#6B6585] mt-2 max-w-sm leading-relaxed">
              Accepts PDF, DOCX, or TXT (up to 5 MB). Zero PII shared with third parties.
            </p>

            {/* Supported Format Chips */}
            <div className="flex items-center gap-2 mt-4">
              {["PDF", "DOCX", "TXT"].map((fmt) => (
                <span
                  key={fmt}
                  className="px-2.5 py-0.5 rounded-full bg-white border border-[#E7E3F5] text-[10px] font-mono font-bold text-[#6B6585]"
                >
                  {fmt}
                </span>
              ))}
            </div>

            {sampleAction && (
              <div className="mt-5">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    sampleAction();
                  }}
                >
                  Or try with an example resume →
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Collapsible "Paste Job Description" for Tailored Matching */}
      {onJobDescriptionChange && (
        <div className="card-crafted p-4 sm:p-5 text-left">
          <button
            type="button"
            onClick={() => setIsJdOpen(!isJdOpen)}
            className="w-full flex items-center justify-between text-xs sm:text-sm font-bold text-[#1B1535] hover:text-[#5B3FD9] transition-colors border-none bg-transparent cursor-pointer"
          >
            <span>Target Job Description (Optional for Tailored Match)</span>
            <span className="text-[#6B6585]">
              {isJdOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {isJdOpen && (
            <div className="mt-3 pt-3 border-t border-[#E7E3F5]">
              <textarea
                value={jobDescription}
                onChange={(e) => onJobDescriptionChange(e.target.value)}
                placeholder="Paste the job requirements, responsibilities, or target tech stack here for instant keyword gap analysis..."
                rows={4}
                className="w-full p-3 rounded-xl border border-[#E7E3F5] text-xs text-[#1B1535] placeholder:text-[#B7B2CC] focus:outline-none focus:ring-2 focus:ring-[#5B3FD9] focus:border-transparent bg-white resize-y"
              />
            </div>
          )}
        </div>
      )}

      {/* Error View */}
      {error && (
        <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FEE2E2] flex items-start gap-3 text-left">
          <AlertCircle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
          <div className="text-xs">
            <h4 className="font-bold text-[#DC2626]">{error.title}</h4>
            <p className="text-[#991B1B] mt-0.5">{error.description}</p>
            {error.howToFix && (
              <p className="text-[#B91C1C] mt-1 font-mono text-[11px]">{error.howToFix}</p>
            )}
          </div>
        </div>
      )}

      {/* Privacy Guarantee Line */}
      <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#6B6585] pt-1">
        <Lock className="w-3.5 h-3.5 text-[#16A34A]" />
        <span>256-bit encrypted · Never used to train public LLMs · Instant deletion</span>
      </div>
    </div>
  );
}

export default FileDropzone;
