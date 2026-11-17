"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Briefcase, Compass, Award, ArrowRight, CheckCircle2 } from "lucide-react";

const AUDIENCES = [
  {
    icon: GraduationCap,
    title: "Students & Fresh Graduates",
    subtitle: "Campus Placement Readiness",
    description: "Translate coursework and academic projects into evidence-grounded bullet points. Fix formatting mistakes before college campus drives begin.",
    highlights: [
      "Translates academic projects into Google XYZ impact format",
      "Validates ATS parsability so placement cell parsers don't drop you",
      "Identifies entry-level skill gaps for target campus recruiters",
    ],
    ctaText: "Check campus readiness",
    ctaHref: "/resume/analyze",
  },
  {
    icon: Briefcase,
    title: "Early-Career Engineers",
    subtitle: "1 to 4 Years Experience",
    description: "Break out of junior titles. Replace passive task lists with quantified business metrics, production deployments, and architecture contributions.",
    highlights: [
      "Detects unquantified bullets and prompts for real metrics",
      "Matches resume against live market CTC benchmarks",
      "Tailors resume for specific tier-1 and growth-stage tech requisitions",
    ],
    ctaText: "Strengthen experience",
    ctaHref: "/resume/analyze",
  },
  {
    icon: Compass,
    title: "Career Switchers",
    subtitle: "Domain Transitions",
    description: "Switching from non-tech, support, or adjacent fields. Highlight transferable skills and eliminate keyword mismatch without fabricating experience.",
    highlights: [
      "Bridges skill gaps between previous domain and target role",
      "Surfaces relevant project-based proof over tenure gaps",
      "Generates role-specific cover letter and portfolio talking points",
    ],
    ctaText: "Map your pivot",
    ctaHref: "/career-path",
  },
  {
    icon: Award,
    title: "Senior Tech Specialists",
    subtitle: "Mid-to-Senior & Staff Engineers",
    description: "Lead with technical architecture, systems design ownership, and mentorship impact. Prepare for rigorous senior project defense rounds.",
    highlights: [
      "Highlights distributed systems, scaling, and team impact",
      "Simulates deep-dive architectural interview grilling",
      "Aligns technical accomplishments with executive expectations",
    ],
    ctaText: "Practice defense",
    ctaHref: "/interview",
  },
];

export function MasterWhoWeServe() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#E9E2FF] select-none text-left">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto mb-14 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8EEFF] border border-[#2F5BFF]/20 text-[#2F5BFF] font-mono text-[11px] font-bold tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2F5BFF]" />
            <span>Who Hirevix Serves</span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#0B1535] tracking-tight leading-[1.1] m-0 text-balance"
            style={{ fontWeight: 900, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
          >
            Built for every stage of your <span className="text-[#2F5BFF] underline decoration-[#2F5BFF]/30 underline-offset-8">career climb.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#4A5578] leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            Whether preparing for campus placements, aiming for a mid-level promotion, or defending distributed system architectures, Hirevix grounds every step in real proof.
          </p>
        </div>

        {/* 4 Audience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCES.map((item, idx) => {
            const IconComp = item.icon;

            return (
              <div
                key={idx}
                className="p-6 rounded-[20px] bg-white border border-[#E9E2FF] hover:border-[#2F5BFF] shadow-soft-sm hover:shadow-soft-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#E8EEFF] text-[#2F5BFF] flex items-center justify-center shrink-0 mb-4 shadow-2xs">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <span className="font-mono text-[10px] uppercase font-bold text-[#4A5578] tracking-wider block mb-1">
                    {item.subtitle}
                  </span>

                  <h3
                    className="font-display text-lg font-black text-[#0B1535] tracking-tight m-0"
                    style={{ fontWeight: 800, fontFamily: 'var(--font-heading), var(--font-display), "Sora", sans-serif' }}
                  >
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs text-[#4A5578] leading-relaxed mt-2.5">
                    {item.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#E9E2FF] space-y-2">
                    {item.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#4A5578]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                        <span className="leading-snug">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#E9E2FF]">
                  <Link
                    href={item.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F5BFF] hover:text-[#0A1F5C] no-underline"
                  >
                    <span>{item.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default MasterWhoWeServe;
