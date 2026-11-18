"use client";

import React from "react";
import { MonogramTile } from "@/src/components/ui/MonogramTile";
import { ShieldCheck } from "lucide-react";

interface AtsEntity {
  name: string;
  type: string;
  status: string;
  variant: "violet" | "indigo" | "rose" | "teal" | "amber" | "sky" | "neutral";
}

const ATS_SPECIFICATIONS: AtsEntity[] = [
  { name: "Greenhouse", type: "ATS Parser", status: "Verified Vector", variant: "teal" },
  { name: "Lever", type: "ATS Parser", status: "Clean Tokens", variant: "indigo" },
  { name: "Workday", type: "Enterprise HCM", status: "Zero Table Traps", variant: "violet" },
  { name: "Taleo", type: "Oracle ATS", status: "0.75\" Margins", variant: "amber" },
  { name: "iCIMS", type: "Talent Cloud", status: "Verified 28/28", variant: "sky" },
  { name: "Ashby", type: "Modern ATS", status: "Fast Stream", variant: "rose" },
  { name: "SmartRecruiters", type: "ATS Parser", status: "Verified Headers", variant: "teal" },
  { name: "BambooHR", type: "HRIS Parser", status: "Encoding OK", variant: "amber" },
  { name: "SuccessFactors", type: "SAP ATS", status: "Single-Column", variant: "indigo" },
  { name: "Jobvite", type: "ATS Parser", status: "Compliant", variant: "violet" },
];

export function HomeTrustMarquee() {
  return (
    <section className="py-9 bg-lavender-50/70 dark:bg-ink-950/70 border-y border-violet-200/50 dark:border-violet-900/40 overflow-hidden select-none relative">
      {/* Ambient Grid overlay */}
      <div className="absolute inset-0 bg-cyber-grid opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 mb-4 text-center relative z-10">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-ink-600 dark:text-ink-400 font-bold">
          <ShieldCheck className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
          <span>Standard ATS Format Compatibility · Parse-Tested Against Common Enterprise Tokenizers</span>
        </div>
      </div>

      {/* Marquee Track with Edge Fade Masks */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] z-10">
        <div className="flex w-max items-center gap-5 animate-marquee hover:[animation-play-state:paused] py-1">
          {[...ATS_SPECIFICATIONS, ...ATS_SPECIFICATIONS].map((item, index) => (
            <div
              key={`${item.name}-${index}`}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/90 dark:bg-ink-900/90 backdrop-blur-md border border-border-light dark:border-border-dark shadow-2xs hover:shadow-md hover:border-violet-400 dark:hover:border-violet-600 hover:scale-[1.02] transition-all duration-200 group cursor-default"
            >
              <MonogramTile name={item.name} size="sm" variant={item.variant} />
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-ink-950 dark:text-white leading-tight">
                    {item.name}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                </div>
                <div className="text-[10px] text-ink-500 dark:text-ink-400 font-mono leading-tight flex items-center gap-1">
                  <span>{item.type}</span>
                  <span className="text-ink-300 dark:text-ink-600">·</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{item.status}</span>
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
