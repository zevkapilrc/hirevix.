"use client";

import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Shield01Icon } from "@hugeicons/core-free-icons";
import { LogoLoop } from "@/src/components/effects";

const ATS_SYSTEMS = [
  { name: "Workday", monogram: "WD", tone: "bg-[#E8DFF0] border-[#CFC7DC] text-[#5F4A8B]" },
  { name: "Greenhouse", monogram: "GH", tone: "bg-[#E3F4EC] border-[#D9CEE6] text-[#1E7A55]" },
  { name: "Lever", monogram: "LV", tone: "bg-[#FEF8D4] border-[#E5D2B0] text-[#9A6B2F]" },
  { name: "Ashby", monogram: "AB", tone: "bg-[#EAF1F8] border-[#BED4EB] text-[#2B5B84]" },
  { name: "Taleo", monogram: "TL", tone: "bg-[#FBEFEA] border-[#EAC5B8] text-[#B8563A]" },
  { name: "iCIMS", monogram: "IC", tone: "bg-[#E5F4F2] border-[#B5DFDA] text-[#0F766E]" },
  { name: "SmartRecruiters", monogram: "SR", tone: "bg-[#E3F4EC] border-[#D9CEE6] text-[#1E7A55]" },
  { name: "BambooHR", monogram: "BH", tone: "bg-[#E8DFF0] border-[#CFC7DC] text-[#5F4A8B]" },
  { name: "SuccessFactors", monogram: "SF", tone: "bg-[#EAF1F8] border-[#BED4EB] text-[#2B5B84]" },
  { name: "Jobvite", monogram: "JV", tone: "bg-[#FEF8D4] border-[#E5D2B0] text-[#9A6B2F]" },
];

/**
 * HomeTrustMarquee - Logo-only ATS parser compatibility strip directly below the Hero.
 */
export function HomeTrustMarquee() {
  const logoNodes = ATS_SYSTEMS.map((sys) => (
    <div
      key={sys.name}
      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-[10px] bg-[#F7F5F2] border border-[#E6E1EC] select-none shadow-2xs"
    >
      <span
        aria-hidden="true"
        className={`w-6 h-6 rounded-[6px] border font-mono font-bold text-[10px] inline-flex items-center justify-center ${sys.tone}`}
      >
        {sys.monogram}
      </span>
      <span className="text-sm font-semibold text-[#28252D] tracking-[-0.01em]">
        {sys.name}
      </span>
    </div>
  ));

  return (
    <section
      aria-label="ATS parser compatibility"
      className="py-5 bg-[#FFFFFF] border-b border-[#E6E1EC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3.5 text-center">
        <p className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[#575163] m-0 max-w-2xl mx-auto">
          <HugeiconsIcon icon={Shield01Icon} size={15} strokeWidth={1.8} className="text-[#0F766E] shrink-0" />
          <span>Verified linear reading order across major enterprise ATS tokenizers</span>
        </p>
      </div>

      <LogoLoop items={logoNodes} speedSeconds={38} />
    </section>
  );
}

export default HomeTrustMarquee;
