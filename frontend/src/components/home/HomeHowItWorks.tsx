"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface StepItem {
  number: string;
  title: string;
  description: string;
  outcome: string;
  href: string;
  actionLabel: string;
  emphasized?: boolean;
}

const STEPS: StepItem[] = [
  {
    number: "01",
    title: "Build your foundation",
    description:
      "Import an existing PDF or draft inside a calm two-pane A4 studio verified against 28 ATS checks.",
    outcome: "Deterministic layout score and clean PDF export.",
    href: "/resume/builder",
    actionLabel: "Open Resume Studio",
    emphasized: true,
  },
  {
    number: "02",
    title: "Calibrate your direction",
    description:
      "Compare target engineering tracks, simulate closing missing skills, and publish verifiable project credentials.",
    outcome: "Weighted 6D readiness index and compensation benchmarks.",
    href: "/career",
    actionLabel: "Explore Career Studio",
  },
  {
    number: "03",
    title: "Practice and ship",
    description:
      "Run realistic 1-on-1 voice and video HR sessions while tracking applications from screening to offer.",
    outcome: "Rubric-backed interview drills and structured job pipeline.",
    href: "/interview",
    actionLabel: "Launch Interview Studio",
  },
];

export function HomeHowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-14 sm:py-20 bg-white dark:bg-[#09090B] border-b border-[#E4E4EA] dark:border-white/10 select-none text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#09090B] dark:text-white tracking-tight m-0">
            One workflow from draft to offer.
          </h2>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] m-0">
            Structured execution across document quality, role calibration, and interview readiness.
          </p>
        </div>

        {/* Open 3-Column Editorial Index (No boxed card clutter) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className={`pt-6 flex flex-col justify-between gap-6 ${
                step.emphasized
                  ? "border-t-2 border-[#09090B] dark:border-[#5B3FD9]"
                  : "border-t border-[#D4D4DD] dark:border-white/15"
              }`}
            >
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold text-[#5B3FD9] dark:text-[#A78BFA] block">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-bold text-[#09090B] dark:text-white m-0">
                  {step.title}
                </h3>
                <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed m-0">
                  {step.description}
                </p>
              </div>

              <div className="space-y-4">
                <p className="text-xs font-medium text-[#3F3F46] dark:text-[#D4D4D8] m-0 pt-3 border-t border-[#E4E4EA] dark:border-white/10">
                  {step.outcome}
                </p>
                <Link
                  href={step.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090B] dark:text-white hover:text-[#5B3FD9] dark:hover:text-[#A78BFA] no-underline group"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeHowItWorks;
