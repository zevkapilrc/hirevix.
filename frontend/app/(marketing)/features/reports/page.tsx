"use client";
import React, { useState } from "react";
import { useResume } from "@/src/context/ResumeContext";
import {
  FileText,
  Download,
  Share2,
  Check,
  ShieldCheck,
  History,
  Zap,
  Clock,
  ScanLine,
} from "lucide-react";
import Link from "next/link";

const mockReports = [
  { id: "ats-comprehensive", name: "28-Point Deterministic ATS Audit Dossier", date: "Oct 24, 2026", size: "1.4 MB", type: "Diagnostic PDF" },
  { id: "career-trajectory", name: "10-Year Career Roadmap & Milestone Projection", date: "Oct 20, 2026", size: "2.1 MB", type: "Career Plan" },
  { id: "interview-rubric", name: "Technical Interview Vocal Defense Evaluation", date: "Oct 17, 2026", size: "850 KB", type: "Interview Rubric" },
  { id: "salary-benchmark", name: "Tier-1 Tech Compensation & Market Benchmark", date: "Oct 12, 2026", size: "620 KB", type: "Salary Intel" },
];

const mockVersions = [
  { ver: "V3.2", date: "Oct 24, 2026", change: "Quantified backend latency metrics in XYZ format." },
  { ver: "V2.8", date: "Oct 18, 2026", change: "Resolved Workday single-column layout parsing warnings." },
  { ver: "V1.0", date: "Oct 14, 2026", change: "Initial document ingestion and baseline score." },
];

export default function ReportsPage() {
  const { isAnalyzed } = useResume();
  const [downloading, setDownloading] = useState<string | null>(null);
  const [shared, setShared] = useState<string | null>(null);

  if (!isAnalyzed) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center max-w-lg mx-auto animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center mb-6 text-[#28252D] shadow-xs">
          <FileText className="w-8 h-8 text-[#28252D]" />
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F5F2] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <span>COMPILATION REPORTS & DOSSIERS</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#28252D] tracking-tight m-0 mb-3">
          Upload your resume first
        </h2>
        <p className="font-sans text-sm text-[#536174] leading-relaxed mb-6 m-0">
          Career intelligence dossiers and verifiable PDF audits are automatically generated from your parsed document profiles.
        </p>
        <Link
          href="/resume/analyze"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white no-underline shadow-xs transition-colors"
        >
          <ScanLine className="w-4 h-4" />
          <span>Start Free Resume Analysis</span>
        </Link>
      </div>
    );
  }

  const handleDownload = (id: string) => {
    setDownloading(id);
    setTimeout(() => {
      setDownloading(null);
    }, 1200);
  };

  const handleShare = (id: string) => {
    setShared(id);
    setTimeout(() => {
      setShared(null);
    }, 1800);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto text-left">
      {/* Title */}
      <div className="pb-6 border-b border-[#E6E1EC]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs font-mono font-medium text-[#28252D] mb-3">
          <FileText className="w-3.5 h-3.5 text-[#28252D]" />
          <span>WORKSPACE COMPILATION REPORTS</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#28252D] tracking-tight leading-tight m-0 mb-2">
          Workspace <span className="text-[#28252D] italic font-serif">Compilation Reports</span>
        </h1>
        <p className="font-sans text-sm text-[#536174] leading-relaxed m-0">
          Fully prepared dossier packages covering your qualifications, gaps, trajectories, and interview summaries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Reports List */}
        <div className="lg:col-span-2 space-y-3.5">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D] pb-2 border-b border-[#E6E1EC]">
            Generated Career Dossiers
          </div>

          {mockReports.map((report) => (
            <div
              key={report.id}
              className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs hover:shadow-xs transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-3.5 min-w-0 pr-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center shrink-0">
                  <FileText size={18} className="text-[#28252D]" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#758196]">
                    {report.type}
                  </div>
                  <div className="text-sm font-bold text-[#28252D] mt-0.5 truncate">{report.name}</div>
                  <div className="text-xs text-[#758196] font-mono mt-0.5">
                    {report.date} · {report.size}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDownload(report.id)}
                  className="p-2.5 rounded-xl transition-colors border border-[#E6E1EC] bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] cursor-pointer"
                  title="Download PDF"
                >
                  {downloading === report.id ? (
                    <Check size={14} className="text-[#18794E]" />
                  ) : (
                    <Download size={14} className="text-[#28252D]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => handleShare(report.id)}
                  className="p-2.5 rounded-xl transition-colors border border-[#E6E1EC] bg-[#F7F5F2] hover:bg-[#FFFFFF] text-[#28252D] cursor-pointer"
                  title="Share link"
                >
                  {shared === report.id ? (
                    <span className="text-[10px] font-mono font-bold text-[#18794E]">Copied</span>
                  ) : (
                    <Share2 size={14} className="text-[#536174]" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Panel: Verification & History */}
        <div className="space-y-6">
          {/* Certificate Verification Box */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-[#18794E]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                Dossier Audit &amp; Verification
              </span>
            </div>
            <p className="text-xs text-[#536174] leading-relaxed m-0">
              Dossiers are stamped with structured version histories and verification IDs for placement cells and academic departments.
            </p>
            <div className="p-2.5 rounded-lg bg-[#F7F5F2] border border-[#E6E1EC] text-[10px] font-mono text-[#536174] break-all">
              Verification ID: HVX-REP-2026-08849
            </div>
          </div>

          {/* Version History Container */}
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-2xs space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-[#E6E1EC]">
              <History size={15} className="text-[#28252D]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#28252D]">
                Version History
              </span>
            </div>
            <div className="space-y-3.5">
              {mockVersions.map((v, i) => (
                <div key={i} className="text-xs space-y-0.5">
                  <div className="flex justify-between font-bold">
                    <span className="text-[#28252D] font-mono">{v.ver}</span>
                    <span className="text-[10px] text-[#758196] font-mono">{v.date}</span>
                  </div>
                  <p className="text-[#536174] m-0 text-[11px] leading-snug">{v.change}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
