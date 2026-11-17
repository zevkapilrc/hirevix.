"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, Briefcase, RefreshCw, Award, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const PERSONAS = [
  {
    id: "students",
    title: "Final-year students",
    tag: "Campus placements",
    icon: GraduationCap,
    headline: "Prepare for campus placement drives with verified single-column formats.",
    description: "Transforms coursework, academic repositories, and hackathon projects into clean, ATS-compliant resumes that campus recruitment portals can parse cleanly.",
    features: [
      "Single-column hierarchy favored by campus recruiting portals",
      "Academic project translation into measurable engineering achievements",
      "Pre-calibrated format compliance for campus drives",
    ],
    ctaText: "Build campus resume",
    ctaHref: "/resume/builder?role=student",
  },
  {
    id: "freshers",
    title: "Fresh graduates",
    tag: "Off-campus drives",
    icon: Briefcase,
    headline: "Stand out in crowded applicant pools with verified proof of skills.",
    description: "Off-campus openings receive high application volumes. Hirevix highlights exact hard skills, repository links, and production deployments that technical recruiters screen for.",
    features: [
      "28-point Workday and Greenhouse parser compliance check",
      "Keyword enrichment aligned to target fresher job descriptions",
      "STAR framework mock interview coaching for technical rounds",
    ],
    ctaText: "Scan fresher resume",
    ctaHref: "/resume-ai",
  },
  {
    id: "switchers",
    title: "Career switchers",
    tag: "Domain pivot",
    icon: RefreshCw,
    headline: "Translate your existing background into your new target discipline.",
    description: "Pivoting from QA to Backend, Operations to Product, or Non-tech to Analytics? Hirevix reframes your transferable accomplishments using your new target field's vocabulary.",
    features: [
      "Cross-domain keyword translation and taxonomy alignment",
      "Targeted competency gap analysis to identify missing prerequisites",
      "Adaptive interview simulations probing pivot motivations",
    ],
    ctaText: "Plan career pivot",
    ctaHref: "/resume-ai",
  },
  {
    id: "professionals",
    title: "Working professionals",
    tag: "Senior & Staff IC",
    icon: Award,
    headline: "Quantify high-scale impact for Senior and Staff positions.",
    description: "Senior roles demand executive clarity. Transform scattered bullet points into high-conviction metrics covering latency reduction, architecture tradeoffs, and scale.",
    features: [
      "Google XYZ metric formula enforcement across all bullet points",
      "Distributed systems and architectural tradeoff defense",
      "Discrete, privacy-first career tracking with zero public data sharing",
    ],
    ctaText: "Optimize executive draft",
    ctaHref: "/resume-ai",
  },
];

export default function PersonaSection() {
  const [activePersonaId, setActivePersonaId] = useState("students");
  const activePersona = PERSONAS.find((p) => p.id === activePersonaId) || PERSONAS[0];
  const Icon = activePersona.icon;

  return (
    <section className="py-20 lg:py-24 bg-[var(--bg)] border-b border-[var(--hairline)] select-none">
      <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3">
            Built for your trajectory
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[var(--text-1)] tracking-tight leading-[1.12] mb-4">
            Engineered for every career transition.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed">
            Whether preparing for your first campus placement or aiming for Staff Engineering, Hirevix calibrates to your level.
          </p>

          {/* Persona Switcher Tabs */}
          <div className="mt-8 flex items-center justify-center gap-2 flex-wrap">
            {PERSONAS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActivePersonaId(p.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border flex items-center gap-1.5 min-h-[38px]",
                  activePersonaId === p.id
                    ? "bg-[var(--wine-600)] text-white border-[var(--wine-600)] shadow-soft font-semibold"
                    : "bg-[var(--surface)] text-[var(--text-2)] border-[var(--hairline)] hover:text-[var(--text-1)] hover:bg-[var(--surface-alt)]"
                )}
              >
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Highlighted Persona Feature Showcase Card */}
        <div className="max-w-4xl mx-auto rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-10 shadow-soft transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-left">
            
            {/* Left Column: Icon + Headline + Description (7 Cols) */}
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full flex items-center justify-center border bg-[var(--wine-50)] text-[var(--wine-700)] border-[var(--hairline)]">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-3)]">
                  {activePersona.tag}
                </span>
              </div>

              <h3 className="font-semibold text-xl sm:text-2xl text-[var(--text-1)] tracking-tight leading-snug m-0">
                {activePersona.headline}
              </h3>

              <p className="text-sm text-[var(--text-2)] leading-relaxed m-0">
                {activePersona.description}
              </p>

              <div className="pt-2">
                <Link
                  href={activePersona.ctaHref}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--wine-600)] hover:bg-[var(--wine-700)] text-white text-xs font-medium shadow-soft transition-colors no-underline cursor-pointer min-h-[44px]"
                >
                  <span>{activePersona.ctaText}</span>
                  <ArrowRight size={13} strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            {/* Right Column: Key Calibrated Advantages */}
            <div className="md:col-span-5 p-6 rounded-[20px] bg-[var(--surface-alt)] border border-[var(--hairline)] space-y-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--wine-800)] block mb-1 border-b border-[var(--hairline)] pb-2">
                Calibrated advantages
              </span>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {activePersona.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-2)]">
                    <div className="w-4 h-4 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] border border-[var(--status-success)]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} strokeWidth={2} />
                    </div>
                    <span className="leading-relaxed">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
