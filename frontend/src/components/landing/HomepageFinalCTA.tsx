"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UploadCloud, ArrowRight, ShieldCheck } from "lucide-react";
import { HeroMesh } from "@/src/components/backgrounds/HeroMesh";

export default function HomepageFinalCTA() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingName, setUploadingName] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file) return;
    setUploadingName(file.name);
    try {
      sessionStorage.setItem("hirevix_hero_upload_filename", file.name);
    } catch (e) {
      // ignore
    }
    setTimeout(() => {
      router.push("/resume-ai");
    }, 600);
  };

  return (
    <HeroMesh variant="strip" gradientAngle="225deg" showBottomTransition={false} className="py-24 sm:py-28 text-navy-900 text-center border-t border-slate-200">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-2xl mx-auto">
          
          {/* Eyebrow: Soft Plum Tint Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-50 border border-slate-200 text-[#17143F] text-xs font-mono font-semibold uppercase tracking-wider mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#E5457B]" />
            <span>Instant 10-Second Audit</span>
          </div>

          {/* Display Headline: Deep Ink + Plum Serif Accent */}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.12] mb-4 text-navy-900">
            Stop guessing why you get rejected.{" "}
            <span className="italic font-serif font-medium text-[#17143F]">Get calibrated today.</span>
          </h2>

          {/* Subtext */}
          <p className="font-ui text-base text-[#6B6585] leading-relaxed mb-8 max-w-lg mx-auto">
            Upload your resume now for an instant 28-point Workday &amp; Taleo audit, Google XYZ metric fixes, and real recruiter advantages.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Link href="/resume-ai" className="no-underline w-full sm:w-auto">
              <button
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#6941F5] hover:bg-[#1B1535] active:bg-[#0B1D33] text-white font-ui text-sm font-semibold tracking-tight transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer border border-[#0B1D33]/25"
              >
                <UploadCloud className="w-4 h-4 text-white stroke-[2.2]" />
                <span>Analyze my resume free</span>
              </button>
            </Link>

            <Link href="/resume/builder" className="no-underline w-full sm:w-auto">
              <button
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-200 bg-[#FFFFFF] hover:bg-[#F1EAE5] text-navy-900 font-ui text-sm font-semibold tracking-tight transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-xs"
              >
                <span>Build with AI</span>
                <ArrowRight className="w-4 h-4 text-navy-900" />
              </button>
            </Link>
          </div>

          {/* Dropzone Container in Milk Card Surface */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFile(e.dataTransfer.files[0]);
              }
            }}
            onClick={() => fileInputRef.current?.click()}
            className={`w-full max-w-[480px] mx-auto p-4 rounded-[16px] bg-[#FFFFFF] border-2 border-dashed transition-all cursor-pointer flex items-center justify-center gap-3 select-none shadow-xs ${
              isDragging
                ? "border-[#6941F5] bg-navy-50 shadow-md"
                : "border-[#D9CDD6] hover:border-[#6941F5] hover:bg-[#FFFFFF]"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.doc"
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFile(e.target.files[0]);
                }
              }}
            />
            <UploadCloud className="w-4 h-4 text-[#17143F] shrink-0" />
            <span className="font-ui text-xs font-semibold text-navy-900 truncate">
              {uploadingName ? `Uploading ${uploadingName}...` : "Or drop your PDF/DOCX directly here"}
            </span>
          </div>

          {/* Trust points */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs font-ui text-[#6B6585]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#246342]" />
              AES-256 Encrypted
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
              No Credit Card Required
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6941F5]" />
              Free 3 Audits Every Month
            </span>
          </div>

        </div>
      </div>
    </HeroMesh>
  );
}
