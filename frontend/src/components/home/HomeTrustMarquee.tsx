"use client";

import React from "react";
import { MonogramTile } from "@/src/components/ui/MonogramTile";

interface AtsEntity {
  name: string;
  type: string;
  variant: "violet" | "indigo" | "rose" | "teal" | "amber" | "sky" | "neutral";
}

const ATS_SPECIFICATIONS: AtsEntity[] = [
  { name: "Greenhouse", type: "ATS Parser", variant: "teal" },
  { name: "Lever", type: "ATS Parser", variant: "indigo" },
  { name: "Workday", type: "Enterprise HCM", variant: "violet" },
  { name: "Taleo", type: "Oracle ATS", variant: "amber" },
  { name: "iCIMS", type: "Talent Cloud", variant: "sky" },
  { name: "Ashby", type: "Modern ATS", variant: "rose" },
  { name: "SmartRecruiters", type: "ATS Parser", variant: "teal" },
  { name: "BambooHR", type: "HRIS Parser", variant: "amber" },
  { name: "SuccessFactors", type: "SAP ATS", variant: "indigo" },
  { name: "Jobvite", type: "ATS Parser", variant: "violet" },
];

export function HomeTrustMarquee() {
  return (
    <section className="py-8 bg-lavender-50/50 dark:bg-ink-950/50 border-y border-border-light dark:border-border-dark overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-500 font-bold">
          Standard ATS Format Compatibility · Parse-Tested Against Common Enterprise Tokenizers
        </p>
      </div>

      {/* Marquee Track with Edge Fade Masks */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max items-center gap-6 animate-marquee hover:[animation-play-state:paused]">
          {[...ATS_SPECIFICATIONS, ...ATS_SPECIFICATIONS].map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark shadow-2xs grayscale hover:grayscale-0 transition-all duration-200 group cursor-default"
            >
              <MonogramTile name={item.name} size="sm" variant={item.variant} />
              <div className="text-left">
                <div className="text-xs font-bold text-ink-950 dark:text-white leading-tight">
                  {item.name}
                </div>
                <div className="text-[10px] text-ink-400 font-mono leading-tight">
                  {item.type}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeTrustMarquee;
