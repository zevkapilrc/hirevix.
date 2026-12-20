"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

interface TemplatesFinalCTAProps {
  onExploreClick: () => void;
  onCreateResumeClick: () => void;
}

export const TemplatesFinalCTA: React.FC<TemplatesFinalCTAProps> = ({
  onExploreClick,
  onCreateResumeClick,
}) => {
  return (
    <section className="w-full py-16 sm:py-20 bg-[#FFFFFF] border-t border-[#E6E1EC] relative overflow-hidden text-center">
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
        <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
          <Sparkles size={14} className="text-[#28252D]" />
          <span className="text-[12px] font-bold tracking-wider uppercase text-[#28252D]">
            Take The Next Step
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight leading-tight">
          Your next opportunity starts with a better resume.
        </h2>

        <p className="mt-3.5 text-base sm:text-lg text-[#7E778B] max-w-xl mx-auto leading-relaxed">
          Choose a template, personalize it, and build a resume you&apos;re confident sending. Free to start, ATS-validated, and recruiter approved.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
          <button
            onClick={onCreateResumeClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Create My Resume</span>
            <ArrowRight size={16} />
          </button>

          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F1EAE5] text-navy-900 border border-[#E6E1EC] hover:border-[#5F4A8B]/40 text-sm font-semibold transition-all cursor-pointer shadow-xs"
          >
            Explore Templates
          </button>
        </div>

        {/* Reassurance points */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#7E778B]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-[#246342]" />
            No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-[#246342]" />
            Instant PDF & TXT export
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-[#246342]" />
            Real-time ATS score preview
          </span>
        </div>
      </div>
    </section>
  );
};
