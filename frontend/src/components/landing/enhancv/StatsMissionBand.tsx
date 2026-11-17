"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import CountUp from "./effects/CountUp";

const STATS = [
  {
    id: "audit-points",
    value: 28,
    suffix: "",
    label: "Audit points",
    description: "Mathematical checks covering glyph encoding, single-column geometry, and section headers.",
  },
  {
    id: "pipeline-stages",
    value: 8,
    suffix: "",
    label: "Pipeline stages",
    description: "From intake parsing to optical OCR validation and vector PDF export.",
  },
  {
    id: "templates",
    value: 15,
    suffix: "+",
    label: "ATS templates",
    description: "Recruiter-calibrated for Workday, Greenhouse, Taleo, and Lever.",
  },
  {
    id: "grounding",
    value: 100,
    suffix: "%",
    label: "Evidence grounded",
    description: "Zero invented credentials or hallucinated metrics. Every suggestion maps to real source facts.",
  },
];

export function StatsMissionBand() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // SVG stroke drawing on scroll
  const strokeDashoffset = useTransform(scrollYProgress, [0, 1], [1000, 0]);

  return (
    <section
      ref={containerRef}
      className="py-20 lg:py-28 bg-[var(--bg-alt)] border-b border-[var(--hairline)] relative overflow-hidden select-none"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Mission Statement Paragraph */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3.5">
            The Hirevix Architecture
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[var(--text-1)] tracking-tight leading-snug mb-5">
            Engineered for applicants who value factual rigor over AI hype.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed font-normal">
            Career advancement should never depend on whether an uncalibrated optical parser scrambles your layout. Hirevix replaces guesswork with transparent mathematical auditing, verified single-column geometry, and evidence-grounded AI tools.
          </p>
        </div>

        {/* Thin Hand-Drawn-Style Connecting Line SVG (desktop) */}
        <div className="hidden lg:block relative w-full h-8 mb-6 pointer-events-none">
          <svg
            className="w-full h-full overflow-visible"
            viewBox="0 0 1000 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.path
              d="M 50 15 Q 250 -5, 500 15 T 950 15"
              stroke="var(--wine-300)"
              strokeWidth="1.5"
              strokeDasharray="1000"
              style={{ strokeDashoffset }}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Animated Real Numbers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="p-6 rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl sm:text-5xl font-mono font-bold text-[var(--wine-600)] tracking-tight">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[var(--text-1)] m-0 mb-1.5">
                  {stat.label}
                </h3>
                <p className="text-xs text-[var(--text-2)] leading-relaxed m-0">
                  {stat.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[var(--hairline)] flex items-center justify-between text-[11px] text-[var(--text-3)] font-mono">
                <span>Metric 0{idx + 1}</span>
                <span className="text-[var(--wine-600)]">&bull; Verified</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default StatsMissionBand;
