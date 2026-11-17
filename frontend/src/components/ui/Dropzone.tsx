"use client";

import React, { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DropzoneProps {
  onFileSelect: (file: File) => void;
  accept?: string;
  maxSizeMB?: number;
  title?: string;
  subtitle?: string;
  className?: string;
  disabled?: boolean;
}

export function Dropzone({
  onFileSelect,
  accept = ".pdf,.docx,.txt",
  maxSizeMB = 10,
  title = "Drop your resume here, or browse files",
  subtitle = "Supports PDF, DOCX, or TXT up to 10MB. 100% private & secure.",
  className,
  disabled = false,
}: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const validateAndProcess = (file: File) => {
    setError(null);

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError(`File size exceeds ${maxSizeMB}MB limit.`);
      return;
    }

    setSelectedFileName(file.name);
    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcess(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcess(e.target.files[0]);
    }
  };

  return (
    <div className={cn("w-full space-y-2", className)}>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={cn(
          "w-full rounded-[20px] border-2 border-dashed p-8 sm:p-12 text-center transition-all cursor-pointer select-none",
          isDragging
            ? "border-[#5B3DF5] bg-[#EFEAFF] dark:bg-[#211B44] scale-[0.99]"
            : "border-[#E6E1F6] dark:border-[#2A2254] bg-[#FAF8FF] dark:bg-[#15112B] hover:border-[#5B3DF5]/50 hover:bg-[#F1ECFF]/30",
          disabled && "opacity-50 pointer-events-none"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleInputChange}
          className="hidden"
          disabled={disabled}
        />

        <div className="flex flex-col items-center justify-center">
          <div className="w-14 h-14 rounded-2xl bg-white dark:bg-[#211B44] border border-[#E6E1F6] dark:border-[#2A2254] text-[#5B3DF5] dark:text-[#A78BFA] flex items-center justify-center mb-4 shadow-xs">
            <UploadCloud className="w-7 h-7" />
          </div>

          <h4 className="text-base font-bold text-[#1A1535] dark:text-[#F6F4FF] m-0">
            {selectedFileName ? (
              <span className="flex items-center gap-1.5 text-[#12A36B]">
                <CheckCircle2 className="w-4 h-4" /> {selectedFileName}
              </span>
            ) : (
              title
            )}
          </h4>

          <p className="text-xs text-[#625D7E] dark:text-[#9E98C2] mt-1.5 max-w-sm m-0 leading-relaxed">
            {subtitle}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!disabled) inputRef.current?.click();
            }}
            className="mt-5 px-5 py-2 rounded-full bg-white dark:bg-[#211B44] border border-[#E6E1F6] dark:border-[#2A2254] text-xs font-semibold text-[#5B3DF5] dark:text-[#A78BFA] hover:bg-[#EFEAFF] shadow-xs cursor-pointer"
          >
            Select Document
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-[#E5484D] font-medium px-2">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

export default Dropzone;

