"use client";

import React from "react";
import Link from "next/link";
import { Compass, Briefcase, Brain, ArrowRight, Sparkles } from "lucide-react";

interface NextStepCTAsProps {
  analysisId?: string;
}

export const NextStepCTAs: React.FC<NextStepCTAsProps> = ({ analysisId }) => {
  const queryParam = analysisId ? `?analysisId=${analysisId}` : "";

  return (
    <div className="rounded-2xl bg-[#18181B] border border-[#51607A] p-6 space-y-4 shadow-xl">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2 m-0">
          <Sparkles className="w-5 h-5 text-[#A63A5C]" /> Recommended next steps
        </h2>
        <p className="text-xs text-slate-400 m-0 mt-1">
          Your resume insights are connected to your career path, job matches, and interview practice.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Career Path CTA */}
        <Link
          href={`/career-path${queryParam}`}
          className="p-5 rounded-xl bg-[#0B0B0C] border border-[#51607A] hover:border-[#6941F5] space-y-3 transition-all group block no-underline"
        >
          <div className="w-10 h-10 rounded-xl bg-[#6941F5]/30 border border-[#6941F5]/50 flex items-center justify-center text-rose-300">
            <Compass className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-white group-hover:text-rose-300 flex items-center justify-between m-0">
              Career path <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-rose-400 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed m-0">
              Explore your personalized roadmap and target skills.
            </p>
          </div>
        </Link>

        {/* Job Matches CTA */}
        <Link
          href={`/jobs${queryParam}`}
          className="p-5 rounded-xl bg-[#0B0B0C] border border-[#51607A] hover:border-[#6941F5] space-y-3 transition-all group block no-underline"
        >
          <div className="w-10 h-10 rounded-xl bg-[#6941F5]/10 border border-[#6941F5]/30 flex items-center justify-center text-[#245FA8]">
            <Briefcase className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-white group-hover:text-rose-300 flex items-center justify-between m-0">
              Job matches <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-rose-400 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed m-0">
              Explore roles matched to your verified skills and experience.
            </p>
          </div>
        </Link>

        {/* Interview Practice CTA */}
        <Link
          href={`/interview${queryParam}`}
          className="p-5 rounded-xl bg-[#0B0B0C] border border-[#51607A] hover:border-[#6941F5] space-y-3 transition-all group block no-underline"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Brain className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-white group-hover:text-rose-300 flex items-center justify-between m-0">
              Interview practice <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-rose-400 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed m-0">
              Practice mock interviews with questions focused on your background.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};
