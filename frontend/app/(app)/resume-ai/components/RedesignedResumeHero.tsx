"use client";

import React from "react";
import { FileText, RefreshCw, Download, Sparkles, ShieldCheck, User } from "lucide-react";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";

interface RedesignedResumeHeroProps {
  data: any;
  onReanalyze?: () => void;
  onExportPDF?: () => void;
}

export const RedesignedResumeHero: React.FC<RedesignedResumeHeroProps> = ({
  data,
  onReanalyze,
  onExportPDF,
}) => {
  const strict = data?.strict_analysis || {};
  const atsScore = strict?.ats_score?.overall ?? data?.scores?.ats ?? data?.scores?.overall ?? 75;
  const candidateName = data?.contact?.name || "Candidate Resume";
  const candidateSummary =
    strict?.candidate_summary ||
    data?.summary?.original ||
    data?.report?.executiveSummary?.shortSummary ||
    "Verified technical profile analyzed with multi-stage parser engine.";

  const fileInfo = data?.file_info || {};
  const filename = fileInfo.filename || data?.filename || "Uploaded_Resume.pdf";
  const fileSize = fileInfo.file_size ? `${(fileInfo.file_size / 1024 / 1024).toFixed(2)} MB` : "PDF / DOCX";
  const wordCount = data?.formatting?.word_count || data?.resumeMetadata?.extracted_words || 0;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#18181B] border border-[#51607A] p-6 sm:p-8 shadow-2xl space-y-6">
      {/* 18% Opacity Black Trellis Pattern Overlay */}
      <HeroPatternOverlay opacity={0.18} variant="dark" />

      {/* Subtle Burgundy Ambient Accent */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#6941F5]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#A63A5C]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Visual Anchor: Primary ATS Score */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-2xl bg-[#0B0B0C] border border-[#51607A] text-center space-y-2">
          <span className="text-[11px] font-bold text-[#A63A5C] uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" /> ATS Compatibility Score
          </span>
          <div className="text-6xl sm:text-7xl font-black text-white tracking-tight flex items-baseline justify-center">
            {atsScore}
            <span className="text-xl font-bold text-slate-500 ml-1">/100</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6941F5]/30 border border-[#6941F5]/60 text-rose-300 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            {atsScore >= 80 ? "ATS Ready" : atsScore >= 60 ? "Mostly ATS Compatible" : "Needs Optimization"}
          </div>
        </div>

        {/* Candidate Name, Summary & Contact */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#A63A5C]" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {candidateName}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#0B0B0C]/60 p-4 rounded-xl border border-white/5">
            {candidateSummary}
          </p>
          <div className="flex flex-wrap gap-2 text-xs text-slate-400 pt-1">
            {data?.contact?.email && (
              <span className="px-2.5 py-1 rounded-md bg-[#27272A] border border-[#51607A] font-mono text-slate-200">
                {data.contact.email}
              </span>
            )}
            {data?.contact?.phone && (
              <span className="px-2.5 py-1 rounded-md bg-[#27272A] border border-[#51607A] font-mono text-slate-200">
                {data.contact.phone}
              </span>
            )}
            {data?.contact?.linkedin && (
              <a
                href={data.contact.linkedin.startsWith("http") ? data.contact.linkedin : `https://${data.contact.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 rounded-md bg-[#6941F5]/30 border border-[#6941F5]/50 text-rose-300 font-mono hover:underline"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>

        {/* Real Resume File Preview Thumbnail */}
        <div className="lg:col-span-3 p-4 rounded-2xl bg-[#0B0B0C] border border-[#51607A] space-y-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300 font-semibold border-b border-white/10 pb-2">
            <FileText className="w-4 h-4 text-[#A63A5C]" />
            <span className="truncate">{filename}</span>
          </div>
          <div className="space-y-1 text-slate-400 font-mono text-[11px]">
            <div className="flex justify-between">
              <span>File Size:</span>
              <span className="text-slate-200">{fileSize}</span>
            </div>
            <div className="flex justify-between">
              <span>Word Count:</span>
              <span className="text-slate-200">{wordCount} words</span>
            </div>
            <div className="flex justify-between">
              <span>Status:</span>
              <span className="text-emerald-400 font-semibold">Analyzed</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            {onReanalyze && (
              <button
                onClick={onReanalyze}
                className="flex-1 py-2 rounded-xl bg-[#27272A] hover:bg-[#51607A] text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-analyze
              </button>
            )}
            {onExportPDF && (
              <button
                onClick={onExportPDF}
                className="py-2 px-3 rounded-xl bg-[#6941F5] hover:bg-[#B42318] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md transition-all"
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
