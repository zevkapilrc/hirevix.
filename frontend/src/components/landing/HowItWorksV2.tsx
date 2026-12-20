"use client";

import React from "react";
import { Upload, Search, CheckCircle2, Send } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Upload",
    description:
      "Drop any PDF or DOCX file. Dual PyMuPDF and layout parsers extract your raw content in 3 seconds with zero table corruption.",
    icon: Upload,
  },
  {
    step: "02",
    title: "Audit",
    description:
      "The deterministic engine runs 28 distinct ATS checks across layout, single-column margins, and STAR metric density.",
    icon: Search,
  },
  {
    step: "03",
    title: "Optimize",
    description:
      "Upgrade passive phrasing to quantified STAR bullet points strictly grounded in your actual work experience. Never hallucinated.",
    icon: CheckCircle2,
  },
  {
    step: "04",
    title: "Apply & Rehearse",
    description:
      "Download an ATS-guaranteed PDF and practice realistic interview loops with adaptive AI hiring managers before your call.",
    icon: Send,
  },
];

export default function HowItWorksV2() {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-y border-[#E6E1EC]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold">
            <span>The Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#28252D]">
            How Hirevix. works.
          </h2>
          <p className="text-base text-[#7E778B] leading-relaxed">
            Four clear steps from initial document upload to recruiter interview readiness.
          </p>
        </div>

        {/* 4 Horizontal Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 shadow-xs relative flex flex-col justify-between text-left space-y-6"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-[#F3F4F6]">
                    <span className="text-xs font-mono font-bold text-[#28252D] tracking-wider">
                      STEP {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-md bg-[#F4F7FC] text-[#28252D] flex items-center justify-center border border-[#E6ECF7]">
                      <Icon size={16} />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-[#28252D] mt-4">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#7E778B] leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>

                <div className="text-[11px] font-mono text-[#9CA3AF]">
                  ● Automated Pipeline
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
