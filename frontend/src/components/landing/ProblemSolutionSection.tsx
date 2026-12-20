"use client";

import React from "react";
import { XCircle, CheckCircle2, ArrowRight } from "lucide-react";

const COMPARISONS = [
  {
    problemTitle: "Opaque ATS Black Boxes",
    problemText:
      "Most tools assign a random percentage without showing which specific rules triggered, leaving you guessing why recruiters aren't responding.",
    solutionTitle: "Deterministic 28-Point Audit",
    solutionText:
      "Inspect every pass/fail test across formatting, single-column margins, and STAR metric density with exact remediation instructions.",
  },
  {
    problemTitle: "Hallucinated AI Rewrites",
    problemText:
      "Generic chatbots fabricate company revenues, certifications, and responsibilities you never held - causing disaster during recruiter screens.",
    solutionTitle: "Evidence-First Grounding",
    solutionText:
      "Every bullet optimization is strictly bounded by facts in your document. Hirevix. highlights gaps instead of inventing imaginary credentials.",
  },
  {
    problemTitle: "Fragmented Point Solutions",
    problemText:
      "Juggling one site for resume writing, another for job matching, and a third for interview prep fragments your data and wastes weeks.",
    solutionTitle: "One Career Operating System",
    solutionText:
      "Your audited resume automatically informs your interview arena rehearsals, skill gap radar, and tailored role applications in one platform.",
  },
];

export default function ProblemSolutionSection() {
  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-b border-[#E6E1EC]">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-[#28252D] text-xs font-semibold">
            <span>The Reality of Career Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#28252D]">
            Built to fix what generic career platforms broke.
          </h2>
          <p className="text-base text-[#7E778B] leading-relaxed">
            Most resume tools are superficial wrappers around generative chatbots. Hirevix. was engineered for transparency, technical accuracy, and verifiable candidate outcomes.
          </p>
        </div>

        {/* 3 Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {COMPARISONS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] p-6 sm:p-7 shadow-xs flex flex-col justify-between space-y-6"
            >
              {/* Problem Block */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#991B1B]">
                  <XCircle size={15} />
                  <span>The Problem</span>
                </div>
                <h3 className="text-base font-bold text-[#28252D]">
                  {item.problemTitle}
                </h3>
                <p className="text-xs text-[#7E778B] leading-relaxed">
                  {item.problemText}
                </p>
              </div>

              {/* Subtle Divider */}
              <div className="border-t border-[#F3F4F6] pt-5">
                {/* Solution Block */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#166534]">
                    <CheckCircle2 size={15} />
                    <span>The Hirevix. Answer</span>
                  </div>
                  <h4 className="text-base font-bold text-[#28252D]">
                    {item.solutionTitle}
                  </h4>
                  <p className="text-xs text-[#374151] leading-relaxed font-medium">
                    {item.solutionText}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
