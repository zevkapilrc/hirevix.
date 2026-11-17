"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Briefcase, School, ArrowRight } from "lucide-react";

interface AudienceCardData {
  id: string;
  badge: string;
  title: string;
  headline: string;
  description: string;
  chips: string[];
  ctaLabel: string;
  ctaHref: string;
  icon: React.ElementType;
}

const AUDIENCE_CARDS: AudienceCardData[] = [
  {
    id: "students-freshers",
    badge: "Campus Placements",
    title: "Students & Freshers",
    headline: "Stand out in crowded applicant pools with verified project metrics.",
    description:
      "Transform coursework, hackathon repositories, and academic projects into clean single-column resumes that campus recruiting portals extract with 100% fidelity.",
    chips: ["Campus Drives", "Junior SDE", "Full Stack", "Internships", "B.Tech / MCA"],
    ctaLabel: "Build campus resume",
    ctaHref: "/resume/builder?role=student",
    icon: GraduationCap,
  },
  {
    id: "professionals-switchers",
    badge: "Domain Pivot & Growth",
    title: "Early Pros & Switchers",
    headline: "Translate your existing background into your new target discipline.",
    description:
      "Pivoting disciplines or stepping into mid-level engineering? Hirevix translates transferable accomplishments and fills prerequisite keyword blindspots without hallucinations.",
    chips: ["Career Switcher", "QA to Dev", "Mid SDE", "Data Engineer", "Cloud Associate"],
    ctaLabel: "Audit your trajectory",
    ctaHref: "/resume-ai",
    icon: Briefcase,
  },
  {
    id: "institutions",
    badge: "Colleges & Bootcamps",
    title: "Institutions & Placement Cells",
    headline: "Cohort-wide ATS readiness analytics for placement directors.",
    description:
      "Empower training and placement officers to track batch-level compliance, automate bulk PDF exports for visiting companies, and close gaps before recruitment season.",
    chips: ["University Portal", "Batch Analytics", "Bulk PDF Export", "TPO Alerts"],
    ctaLabel: "Explore university portal",
    ctaHref: "/organizations",
    icon: School,
  },
];

export function AudienceStagesSection() {
  return (
    <section className="py-20 lg:py-28 bg-[var(--bg)] border-b border-[var(--hairline)] relative overflow-hidden select-none">
      
      {/* Subtle Constellation/Dotted Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(var(--text-3) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 lg:mb-16">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3.5">
            Trajectory Alignment
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
            Built for every stage.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] max-w-2xl mx-auto leading-relaxed">
            Whether preparing for your first campus drive, engineering a domain switch, or managing institutional batch readiness.
          </p>
        </div>

        {/* 3 Audience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {AUDIENCE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className="group p-7 rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover hover:border-[var(--wine-300)] transition-all duration-300 flex flex-col justify-between text-left"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--wine-50)] text-[var(--wine-700)] flex items-center justify-center border border-[var(--hairline)] group-hover:scale-105 transition-transform">
                      <Icon size={22} strokeWidth={1.5} className="text-[var(--wine-600)]" />
                    </div>
                    <span className="text-[11px] font-mono font-medium text-[var(--wine-800)] bg-[var(--wine-50)] px-2.5 py-1 rounded-full border border-[var(--hairline)]">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[var(--text-1)] tracking-tight mb-2 m-0">
                    {card.title}
                  </h3>

                  <div className="text-xs font-medium text-[var(--wine-700)] mb-3 leading-snug">
                    {card.headline}
                  </div>

                  <p className="text-xs text-[var(--text-2)] leading-relaxed m-0 mb-6">
                    {card.description}
                  </p>

                  {/* Staggered Role Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--hairline)]">
                    {card.chips.map((chip) => (
                      <span
                        key={chip}
                        className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[var(--surface-alt)] text-[var(--text-2)] group-hover:text-[var(--text-1)] group-hover:bg-[var(--wine-50)] transition-colors border border-[var(--hairline)]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6 mt-4">
                  <Link
                    href={card.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wine-600)] group-hover:text-[var(--wine-700)] no-underline group-hover:translate-x-1 transition-transform"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight size={13} strokeWidth={1.5} />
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

export default AudienceStagesSection;
