"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Sparkles, Briefcase, TrendingUp, ArrowRight } from "lucide-react";
import { TiltedCard } from "@/src/components/effects";

const AUDIENCE_SEGMENTS = [
  {
    id: "students",
    title: "Students",
    badge: "Internships & Campus",
    icon: GraduationCap,
    description:
      "Turn coursework, club leadership, and academic projects into clean single-page A4 resumes that campus recruiters scan cleanly.",
    href: "/resume/builder",
    cta: "Start student draft",
  },
  {
    id: "graduates",
    title: "Fresh Graduates",
    badge: "Entry-Level Roles",
    icon: Sparkles,
    description:
      "Translate capstone projects and early internships into ATS-readable bullets and map missing technical skills before applying.",
    href: "/resume/analyzer",
    cta: "Run first ATS audit",
  },
  {
    id: "seekers",
    title: "Active Job Seekers",
    badge: "Search & Applications",
    icon: Briefcase,
    description:
      "Tailor resumes cleanly against real job descriptions, rehearse role-specific interview loops, and track every stage in one pipeline.",
    href: "/jobs",
    cta: "Track search pipeline",
  },
  {
    id: "professionals",
    title: "Early-Career Professionals",
    badge: "Role Transitions",
    icon: TrendingUp,
    description:
      "Benchmark seniority gaps with Career Twin, refine STAR storytelling, and maintain targeted versions without duplicating files.",
    href: "/career",
    cta: "Explore career growth",
  },
];

/**
 * HomeAudienceBand — Four crisp audience cards on Porcelain canvas without fabricated claims.
 */
export function HomeAudienceBand() {
  return (
    <section
      id="audience"
      aria-label="Who Hirevix is built for"
      className="py-14 sm:py-18 bg-[#E8DFF0] border-b border-[#E6E1EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 text-left">
          <h2 className="font-display font-bold tracking-[-0.02em] text-[28px] sm:text-[38px] leading-[1.12] text-[#28252D] mb-3 m-0">
            Structured workflows from first internship to mid-career moves
          </h2>
          <p className="text-base text-[#575163] leading-[1.55] m-0">
            Built around distinct hiring realities, whether you are structuring an academic CV or preparing Senior systems rounds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-left">
          {AUDIENCE_SEGMENTS.map((seg, idx) => {
            const Icon = seg.icon;
            const iconTones = [
              "bg-[#E8DFF0] border-[#E6E1EC] text-[#5F4A8B]",
              "bg-[#ECF4EF] border-[#C9DFD2] text-[#287A55]",
              "bg-[#F3EEF8] border-[#CFC7DC] text-[#5F4A8B]",
              "bg-[#F7F5F2] border-[#E6E1EC] text-[#28252D]",
            ];
            const badgeTones = [
              "bg-[#E8DFF0] border-[#E6E1EC] text-[#5F4A8B]",
              "bg-[#ECF4EF] border-[#C9DFD2] text-[#287A55]",
              "bg-[#F3EEF8] border-[#CFC7DC] text-[#5F4A8B]",
              "bg-[#F7F5F2] border-[#E6E1EC] text-[#575163]",
            ];
            const linkTones = [
              "text-[#5F4A8B] hover:text-[#49376F]",
              "text-[#287A55] hover:text-[#1D5C3F]",
              "text-[#5F4A8B] hover:text-[#5E431E]",
              "text-[#28252D] hover:text-[#5F4A8B]",
            ];
            return (
              <TiltedCard key={seg.id} maxTilt={4} className="h-full">
                <div className="h-full rounded-[16px] bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#7966A0] shadow-xs transition-colors p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className={`w-10 h-10 rounded-[10px] border inline-flex items-center justify-center shrink-0 ${iconTones[idx % iconTones.length]}`}>
                        <Icon className="w-5 h-5" strokeWidth={1.5} />
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${badgeTones[idx % badgeTones.length]}`}>
                        {seg.badge}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#28252D] mb-2 m-0">
                      {seg.title}
                    </h3>
                    <p className="text-sm text-[#575163] leading-relaxed m-0">
                      {seg.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#E6E1EC]">
                    <Link
                      href={seg.href}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold no-underline group ${linkTones[idx % linkTones.length]}`}
                    >
                      <span>{seg.cta}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        strokeWidth={1.5}
                      />
                    </Link>
                  </div>
                </div>
              </TiltedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HomeAudienceBand;
