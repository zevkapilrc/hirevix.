"use client";

import React from "react";
import Link from "next/link";
import {
  FileText,
  Bookmark,
  Send,
  Mic,
  Trophy,
  ArrowRight,
  ShieldCheck,
  Award,
  Sparkles,
} from "lucide-react";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";

interface ResumeHealthAndPipelineProps {
  atsScore: number;
  contentScore?: number;
  recruiterScore?: number;
  visualScore?: number;
  lastAnalyzedText?: string;
}

export function ResumeHealthAndPipeline({
  atsScore = 88,
  contentScore = 82,
  recruiterScore = 86,
  visualScore = 90,
  lastAnalyzedText = "Recently",
}: ResumeHealthAndPipelineProps) {
  const { savedJobs } = useSavedJobsStore();
  const jobsList = Object.values(savedJobs);

  const savedCount = jobsList.filter((j) => j.status === "Saved" || !j.status).length;
  const appliedCount = jobsList.filter((j) => j.status === "Applied").length;
  const interviewCount = jobsList.filter((j) => j.status === "Interviewing").length;
  const offeredCount = jobsList.filter((j) => j.status === "Offered").length;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* Left: Compact Resume Health Widget */}
      <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#FFFFFF] border border-[#5F4A8B]/20 text-[#28252D]">
              <FileText size={16} />
            </div>
            <div>
              <h3 className="text-base font-black text-[#28252D] m-0">
                Resume Intelligence Health
              </h3>
              <p className="text-xs text-[#7E778B] m-0">
                Analyzed {lastAnalyzedText} • ATS 99% Engine
              </p>
            </div>
          </div>

          <span className="text-2xl font-black text-[#28252D]">
            {atsScore}/100
          </span>
        </div>

        {/* 4 Health Dimension Bars */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">ATS Score</div>
            <div className="text-lg font-black text-[#28252D]">{atsScore}%</div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">Content</div>
            <div className="text-lg font-black text-forest-700">{contentScore}%</div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">Recruiter</div>
            <div className="text-lg font-black text-[#28252D]">{recruiterScore}%</div>
          </div>

          <div className="p-3 rounded-2xl bg-[#F7F5F2] border border-[#E6E1EC] space-y-1">
            <div className="text-[10px] font-bold text-[#7E778B] uppercase">Visual</div>
            <div className="text-lg font-black text-[#287A55]">{visualScore}%</div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#E6E1EC]">
          <span className="text-xs text-[#7E778B] font-medium">
            Keep your resume updated to unlock higher radar accuracy
          </span>

          <Link
            href="/resume-ai"
            className="px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold transition flex items-center gap-1.5 shadow-2xs no-underline"
          >
            <span>Improve Resume</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* Right: Application Pipeline Tracker */}
      <div className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#E6E1EC]">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#E8DFF0] border border-sage-200 text-forest-700">
              <Bookmark size={16} />
            </div>
            <div>
              <h3 className="text-base font-black text-[#28252D] m-0">
                Application Pipeline
              </h3>
              <p className="text-xs text-[#7E778B] m-0">
                {jobsList.length} total opportunities in your active workflow
              </p>
            </div>
          </div>

          <Link
            href="/saved-jobs"
            className="text-xs font-bold text-forest-700 hover:underline no-underline"
          >
            View Full Pipeline →
          </Link>
        </div>

        {/* 4 Pipeline Stages */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <Link
            href="/saved-jobs"
            className="p-3 rounded-2xl bg-[#F7F5F2] hover:bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 no-underline transition"
          >
            <div className="text-[10px] font-bold text-[#7E778B] uppercase flex items-center justify-center gap-1">
              <Bookmark size={11} className="text-[#7E778B]" />
              <span>Saved</span>
            </div>
            <div className="text-lg font-black text-[#575163]">{savedCount}</div>
          </Link>

          <Link
            href="/saved-jobs"
            className="p-3 rounded-2xl bg-[#FFFFFF]/50 hover:bg-[#FFFFFF] border border-[#E6E1EC] space-y-1 no-underline transition"
          >
            <div className="text-[10px] font-bold text-[#28252D] uppercase flex items-center justify-center gap-1">
              <Send size={11} className="text-[#28252D]" />
              <span>Applied</span>
            </div>
            <div className="text-lg font-black text-[#28252D]">{appliedCount}</div>
          </Link>

          <Link
            href="/saved-jobs"
            className="p-3 rounded-2xl bg-sage-50/50 hover:bg-[#E8DFF0] border border-sage-200 space-y-1 no-underline transition"
          >
            <div className="text-[10px] font-bold text-forest-700 uppercase flex items-center justify-center gap-1">
              <Mic size={11} className="text-forest-600" />
              <span>Interview</span>
            </div>
            <div className="text-lg font-black text-[#5F4A8B]">{interviewCount}</div>
          </Link>

          <Link
            href="/saved-jobs"
            className="p-3 rounded-2xl bg-emerald-50/50 hover:bg-[#ECF5F0] border border-[#CBE3D6] space-y-1 no-underline transition"
          >
            <div className="text-[10px] font-bold text-[#287A55] uppercase flex items-center justify-center gap-1">
              <Trophy size={11} className="text-emerald-600" />
              <span>Offers</span>
            </div>
            <div className="text-lg font-black text-[#287A55]">{offeredCount}</div>
          </Link>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#E6E1EC] text-xs text-[#7E778B]">
          <span>Click any stage to manage pipeline notes and interview dates</span>
        </div>
      </div>

    </section>
  );
}
