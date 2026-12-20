"use client";

import React from "react";
import Link from "next/link";
import { Target, MessageSquare, Briefcase, ArrowRight } from "lucide-react";

export function NextStepsEditorial() {
  const steps = [
    {
      title: "Tailor for a Job",
      desc: "Optimize this resume against a specific target job description to maximize semantic ATS keyword density.",
      cta: "Tailor resume",
      href: "#job-match",
      iconBg: "bg-[#FFFFFF] border-[#DC2626]/20",
      icon: <Target className="w-4 h-4 text-[#DC2626]" />,
    },
    {
      title: "Practice Interview",
      desc: "Generate targeted technical and behavioral screen questions derived directly from your validated machine learning projects.",
      cta: "Start practice",
      href: "/interview",
      iconBg: "bg-[#FFFFFF] border-[#F59E0B]/20",
      icon: <MessageSquare className="w-4 h-4 text-[#F59E0B]" />,
    },
    {
      title: "Find Matching Jobs",
      desc: "Discover vetted AI and Data Science engineering roles currently hiring in Bengaluru and remote with verified tech stacks.",
      cta: "View opportunities",
      href: "/jobs",
      iconBg: "bg-[#FFFFFF] border-[#10B981]/20",
      icon: <Briefcase className="w-4 h-4 text-[#10B981]" />,
    },
  ];

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 py-10 space-y-4 select-none">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2 border-b border-[#F7F5F2]">
        <h3 className="font-serif text-base font-bold text-[#28252D]">
          Your resume is ready for the next step.
        </h3>
        <span className="text-xs text-[#7E778B]">
          Continue your job search workflow
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((st, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-[#F7F5F2] bg-[#FFFFFF] p-5 flex flex-col justify-between hover:border-[#5F4A8B]/30 hover:shadow-md transition-all shadow-2xs group"
          >
            <div className="space-y-2.5">
              <div className={`w-8 h-8 rounded-lg ${st.iconBg} border flex items-center justify-center`}>
                {st.icon}
              </div>
              <h4 className="text-xs font-bold text-[#28252D]">{st.title}</h4>
              <p className="text-xs text-[#7E778B] leading-relaxed">{st.desc}</p>
            </div>

            <div className="pt-4 mt-3 border-t border-[#F7F5F2]">
              <Link
                href={st.href}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28252D] group-hover:text-[#5F4A8B] transition-colors"
              >
                <span>{st.cta}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
