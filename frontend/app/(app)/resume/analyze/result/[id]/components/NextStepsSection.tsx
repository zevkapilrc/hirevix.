"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  ArrowRight,
  MessageSquare,
  FileDown,
  Share2,
  Copy,
  Check,
  Lock,
  Globe,
  Briefcase,
} from "lucide-react";

interface NextStepsSectionProps {
  targetRole: string;
  jdProvided: boolean;
}

export function NextStepsSection({ targetRole, jdProvided }: NextStepsSectionProps) {
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadPDF = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
      <div className="mb-6">
        <h2 className="text-xl font-serif font-bold text-navy-900 tracking-tight">
          Recommended Next Steps
        </h2>
        <p className="text-sm text-[#7E778B] mt-0.5">
          Turn these analysis insights into callbacks and interview offers
        </p>
      </div>

      {/* 3 Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 1. Fix in Resume Builder */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#FFFFFF] via-[#FFFFFF] to-[#FFFFFF] border border-[#DBEAFE] flex flex-col justify-between group hover:border-[#5F4A8B] transition-all shadow-sm">
          <div>
            <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] text-[#5F4A8B] border border-[#DBEAFE] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Wrench className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#FFFFFF] border border-[#DBEAFE] px-2.5 py-0.5 rounded-full">
              Recommended First Step
            </span>
            <h3 className="text-lg font-bold text-navy-900 mt-2">
              Fix in Resume Builder
            </h3>
            <p className="text-xs text-[#7E778B] mt-2 leading-relaxed">
              Open your resume in the Hirevix. builder with these 10 prioritized fixes and recommended bullet revisions already loaded into the side assistant.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E1EC]">
            <Link
              href="/resume/builder?importAnalysis=latest"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-[#5F4A8B] hover:bg-[#392A59] text-white transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              Open Builder with Pre-loaded Fixes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 2. Tailor for Another Job */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between group hover:border-[#DC2626]/50 transition-all shadow-sm">
          <div>
            <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] text-[#DC2626] border border-[#DC2626]/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Briefcase className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] bg-[#FFFFFF] border border-[#DC2626]/30 px-2.5 py-0.5 rounded-full">
              Targeted Optimization
            </span>
            <h3 className="text-lg font-bold text-navy-900 mt-2">
              Tailor for Another Job
            </h3>
            <p className="text-xs text-[#7E778B] mt-2 leading-relaxed">
              Applying to a different company or job post? Compare this resume against another Job Description to generate custom keywords.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E1EC]">
            <Link
              href="/resume/analyze"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#FFFFFF] text-navy-900 border border-[#E6E1EC] hover:bg-[#FFFFFF] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              Run New Job Match
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 3. Practice Role-Specific Interview */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col justify-between group hover:border-[#F59E0B]/50 transition-all shadow-sm">
          <div>
            <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] text-[#F59E0B] border border-[#F59E0B]/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <MessageSquare className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5F4A8B] bg-[#FFFFFF] border border-[#F59E0B]/30 px-2.5 py-0.5 rounded-full">
              Interview Preparation
            </span>
            <h3 className="text-lg font-bold text-navy-900 mt-2">
              Targeted Mock Interview
            </h3>
            <p className="text-xs text-[#7E778B] mt-2 leading-relaxed">
              Practice interview responses for the technical projects, frameworks, and experience items listed in this resume for the {targetRole} role.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E6E1EC]">
            <Link
              href={`/interview/practice?role=${encodeURIComponent(targetRole)}`}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#FFFFFF] text-navy-900 border border-[#E6E1EC] hover:bg-[#FFFFFF] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              Start Role Mock Interview
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Export & Share Options */}
      <div className="mt-6 p-4 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#7E778B]">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-navy-900">
              Share or Archive this Full Report
            </div>
            <div className="text-[11px] text-[#7E778B]">
              Export comprehensive PDF audit or generate a shareable link for mentors
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setIsPublic(!isPublic)}
            className="flex-1 sm:flex-none px-3 py-2 rounded-xl text-xs font-medium bg-[#FFFFFF] border border-[#E6E1EC] text-[#7E778B] hover:text-navy-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {isPublic ? (
              <>
                <Globe className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Link is Public</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Link is Private</span>
              </>
            )}
          </button>

          <button
            onClick={handleCopyLink}
            className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#FFFFFF] border border-[#E6E1EC] text-navy-900 hover:bg-[#FFFFFF] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#7E778B]" />
                <span>Copy Link</span>
              </>
            )}
          </button>

          <button
            onClick={handleDownloadPDF}
            className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#5F4A8B] hover:bg-[#392A59] text-white transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </section>
  );
}
