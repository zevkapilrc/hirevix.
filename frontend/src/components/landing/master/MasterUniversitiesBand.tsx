"use client";

import React from "react";
import Link from "next/link";
import { School, CheckCircle2, ArrowRight, BarChart3, Users, ShieldCheck } from "lucide-react";

/**
 * Section 9: For Universities & Placement Cells
 * Clean light canvas with Deep Navy (#0B1535) typography, subtle neutral cards (#F5F7FC),
 * 3 institutional benefits, and "Talk to us" CTA.
 */
export function MasterUniversitiesBand() {
  return (
    <section className="py-20 sm:py-28 bg-white text-[#0B1535] border-t border-[#E9E2FF] select-none text-center">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-14 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8EEFF] border border-[#2F5BFF]/20 text-[#2F5BFF] font-mono text-[11px] font-bold tracking-wider uppercase">
            <School className="w-3.5 h-3.5 text-[#2F5BFF]" />
            <span>Campus &amp; Placement Cells</span>
          </div>

          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0B1535] tracking-tight leading-[1.1] m-0 text-balance"
            style={{ fontWeight: 900, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
          >
            Higher placement rates. <span className="text-[#2F5BFF] underline decoration-[#2F5BFF]/30 underline-offset-8">Zero guess work.</span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#4A5578] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            Empower training and placement officers with real-time cohort diagnostic intelligence. Audit 500+ student resumes before recruiters arrive on campus.
          </p>
        </div>

        {/* 3 Institutional Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left max-w-5xl mx-auto">
          {[
            {
              icon: Users,
              title: "Batch Readiness Audits",
              desc: "Run 28-point ATS diagnostic checks across entire student batches. Detect unparsable formatting before campus drives.",
            },
            {
              icon: BarChart3,
              title: "Placement Workflow",
              desc: "Track student mock interview readiness and technical skill acquisition in a centralized institutional dashboard.",
            },
            {
              icon: ShieldCheck,
              title: "Curriculum Skill Gap Heatmap",
              desc: "Actionable department analytics benchmarked against 1,200+ industry job descriptions across tech ecosystems.",
            },
          ].map((card, i) => {
            const IconComp = card.icon;

            return (
              <div
                key={i}
                className="p-6 rounded-[20px] bg-[#F5F7FC] border border-[#E9E2FF] hover:border-[#2F5BFF]/40 transition-colors flex flex-col justify-between shadow-soft-sm"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E9E2FF] flex items-center justify-center text-[#2F5BFF] mb-4 shadow-2xs">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <h3
                    className="font-display text-lg font-black text-[#0B1535] tracking-tight m-0"
                    style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
                  >
                    {card.title}
                  </h3>

                  <p className="font-sans text-xs text-[#4A5578] leading-relaxed mt-2.5 m-0">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Institutional CTA Link */}
        <div className="mt-12">
          <Link
            href="/organizations"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#120D2B] hover:bg-[#0A1F5C] active:bg-[#120D2B] text-white font-sans text-sm font-semibold transition-all shadow-soft-sm hover:shadow-soft-md no-underline"
          >
            <span>Explore Campus Placement Edition</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default MasterUniversitiesBand;
