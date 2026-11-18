"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Compass,
  Award,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

interface AudienceItem {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  ctcBand: string;
  description: string;
  highlights: string[];
  ctaText: string;
  ctaHref: string;
  badgeColor: string;
}

const AUDIENCES: AudienceItem[] = [
  {
    icon: GraduationCap,
    title: "Students & Fresh Graduates",
    subtitle: "Campus Placement Readiness",
    ctcBand: "₹8L – ₹18L LPA Target",
    description: "Translate university coursework and academic projects into evidence-grounded accomplishments before campus recruitment drives kick off.",
    highlights: [
      "Formats raw academic projects into Google XYZ impact structure",
      "Validates ATS parsability so placement cell parsers never drop your file",
      "Surfaces entry-level skill gaps for target tier-1 tech recruiters",
    ],
    ctaText: "Check campus readiness",
    ctaHref: "/resume/analyzer",
    badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  {
    icon: Briefcase,
    title: "Early-Career Engineers",
    subtitle: "1 to 4 Years Experience",
    ctcBand: "₹18L – ₹32L LPA Target",
    description: "Break out of junior titles. Replace passive task lists with quantified business outcomes, distributed systems metrics, and production ownership.",
    highlights: [
      "Flags passive, unquantified bullets and prompts for verified metrics",
      "Matches your technical profile against live market requisition benchmarks",
      "Tailors resume for specific fast-growing product companies",
    ],
    ctaText: "Strengthen experience",
    ctaHref: "/resume/analyzer",
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
  {
    icon: Compass,
    title: "Career Switchers",
    subtitle: "Domain Transitions",
    ctcBand: "Lateral & Upgrade Moves",
    description: "Pivoting from non-tech, operations, or legacy tech stacks. Elevate transferable competencies and eliminate keyword mismatch without fabricating experience.",
    highlights: [
      "Bridges technical skill gaps between previous role and target domain",
      "Surfaces demonstrable project-based proof over traditional tenure gaps",
      "Calibrates narrative for role-specific cover notes and talking points",
    ],
    ctaText: "Map your pivot path",
    ctaHref: "/career-path",
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  {
    icon: Award,
    title: "Senior Tech Specialists",
    subtitle: "Senior, Lead & Staff L6+",
    ctcBand: "₹45L – ₹80L+ LPA Target",
    description: "Lead with distributed systems architecture, high-scale ownership, and mentorship leverage. Prepare for rigorous project defense and bar-raiser rounds.",
    highlights: [
      "Spotlights system architecture scale, QPS metrics, and org impact",
      "Simulates deep-dive architectural project defense interview drills",
      "Aligns technical accomplishments with executive bar-raiser standards",
    ],
    ctaText: "Practice system defense",
    ctaHref: "/interview",
    badgeColor: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  },
];

export function MasterWhoWeServe() {
  return (
    <section id="who-we-serve" className="py-24 sm:py-28 bg-canvas-muted dark:bg-canvas-dark border-b border-border-light dark:border-border-dark relative overflow-hidden text-left">
      {/* Background ambient radial highlight */}
      <div
        className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-violet-500/5 dark:bg-violet-500/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/60 text-violet-700 dark:text-violet-300 font-mono text-[11px] font-bold tracking-wider uppercase">
            <TrendingUp className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span>02 // Who We Empower • Candidate Archetypes</span>
          </div>

          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-ink-950 dark:text-white tracking-tight leading-[1.1] m-0 text-balance"
            style={{ fontFamily: "var(--font-satoshi), var(--font-heading), sans-serif" }}
          >
            Engineered for every inflection point in your{" "}
            <span className="italic font-serif font-normal text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-amber-500">
              career trajectory.
            </span>
          </h2>

          <p className="font-sans text-sm sm:text-base text-ink-600 dark:text-ink-300 leading-relaxed max-w-2xl mx-auto m-0 text-balance">
            Whether preparing for campus placements, aiming for a tier-1 promotion, or defending distributed system architectures, Hirevix grounds every step in mathematical proof.
          </p>
        </div>

        {/* 4 Audience Luxury Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCES.map((item, idx) => {
            const IconComp = item.icon;

            return (
              <div
                key={idx}
                className="card-luxury p-6 rounded-2xl bg-white dark:bg-ink-900 border border-border-light dark:border-border-dark flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl relative"
              >
                <div>
                  {/* Top Bar with Icon and CTC Pill */}
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-canvas-muted dark:bg-ink-800 text-violet-600 dark:text-violet-400 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-md border ${item.badgeColor}`}>
                      {item.ctcBand}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] uppercase font-bold text-ink-500 dark:text-ink-400 tracking-wider block mb-1">
                    {item.subtitle}
                  </span>

                  <h3
                    className="font-display text-lg font-extrabold text-ink-950 dark:text-white tracking-tight m-0"
                    style={{ fontFamily: "var(--font-satoshi), var(--font-heading), sans-serif" }}
                  >
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs text-ink-600 dark:text-ink-400 leading-relaxed mt-2.5 m-0">
                    {item.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="mt-4 pt-4 border-t border-border-light dark:border-border-dark space-y-2.5">
                    {item.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-ink-700 dark:text-ink-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Footer */}
                <div className="pt-4 mt-5 border-t border-border-light dark:border-border-dark">
                  <Link
                    href={item.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors group/link"
                  >
                    <span>{item.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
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