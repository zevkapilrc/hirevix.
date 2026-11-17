"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Sparkles,
  Target,
  Layers,
  CheckCircle2,
  Sliders,
  Check,
  Plus,
} from "lucide-react";

interface DeepDiveFeature {
  id: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  align: "left" | "right";
  visual: React.ReactNode;
}

export function FeatureDeepDivesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const FEATURES: DeepDiveFeature[] = [
    {
      id: "live-improvement",
      badge: "Real-Time Calibration",
      title: "Improve text as you type.",
      description:
        "Never submit a passive bullet again. As you write, Hirevix inspects verb momentum, sentence cadence, and quantifiable outcome density in real time.",
      bullets: [
        "Flags weak duty verbs ('worked on', 'assisted') and suggests active leadership verbs.",
        "Detects Google XYZ formula compliance: Accomplished [X], measured by [Y], by doing [Z].",
        "Enforces single-column optical flow to prevent unsearchable character wraps.",
      ],
      align: "left",
      visual: (
        <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-7 shadow-soft text-left space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--hairline)]">
            <span className="text-xs font-semibold text-[var(--text-1)]">Live Editor Diagnostics</span>
            <span className="text-[10px] font-mono font-medium text-[var(--status-success)] bg-[var(--status-success-bg)] px-2.5 py-0.5 rounded-full">
              Real-time analysis
            </span>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-mono text-[var(--text-3)] uppercase">Candidate Draft:</div>
            <div className="p-3.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--hairline)] text-xs text-[var(--text-2)] leading-relaxed">
              Assisted the engineering team with optimizing our SQL queries and database indexes.
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-mono text-[var(--wine-700)] uppercase font-semibold">
              <span>Inline Improvement:</span>
              <span className="text-[var(--status-success)]">+28 pts</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--wine-50)] border border-[var(--wine-200)] text-xs text-[var(--text-1)] font-medium leading-relaxed">
              Re-indexed high-traffic PostgreSQL tables and refactored slow joins, slashing 95th-percentile query latency by <strong className="text-[var(--wine-600)] font-semibold">44%</strong>.
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "job-tailoring",
      badge: "One-Click Alignment",
      title: "Tailor to a job in one click with visual diffs.",
      description:
        "Paste any target job requisition. Hirevix highlights exact competency differences and generates reviewable bullet diffs grounded solely in your experience.",
      bullets: [
        "Side-by-side visual diff comparison with granular accept and reject controls.",
        "Relevancy score leaps from uncalibrated 58% to 92%+ interview threshold.",
        "Zero hallucination guarantee: every proposed change references verified facts.",
      ],
      align: "right",
      visual: (
        <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-7 shadow-soft text-left space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--hairline)]">
            <span className="text-xs font-semibold text-[var(--text-1)]">Visual Diff Inspector</span>
            <span className="text-[10px] font-mono font-medium text-[var(--wine-700)] bg-[var(--wine-50)] px-2.5 py-0.5 rounded-full">
              Requisition Match: 91%
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[var(--status-danger-bg)] border border-[var(--status-danger)]/20 text-xs text-[var(--status-danger)] leading-relaxed">
            - Built REST APIs and connected the frontend to backend database servers.
          </div>

          <div className="p-3 rounded-xl bg-[var(--status-success-bg)] border border-[var(--status-success)]/20 text-xs text-[var(--status-success)] font-medium leading-relaxed">
            + Architected fault-tolerant gRPC and REST microservices in Go, supporting 12,000 requests/sec with zero packet drops.
          </div>

          <div className="pt-2 flex items-center justify-between text-xs">
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-full bg-[var(--status-success)] text-white text-[11px] font-medium">Accept diff</span>
              <span className="px-3 py-1 rounded-full bg-[var(--surface-alt)] text-[var(--text-2)] text-[11px] font-medium border border-[var(--hairline)]">Reject</span>
            </div>
            <span className="text-[11px] text-[var(--text-3)] font-mono">+18 Relevancy pts</span>
          </div>
        </div>
      ),
    },
    {
      id: "sections-picker",
      badge: "Modular Architecture",
      title: "20+ single-column resume sections.",
      description:
        "Go beyond standard experience lists. Showcase patents, open-source repositories, speaking engagements, and cloud certifications without breaking ATS parsers.",
      bullets: [
        "Single-column OCR extraction guaranteed across all 20+ specialized modules.",
        "Drag-and-drop hierarchy reordering to prioritize your strongest career assets.",
        "Semantic anchor headings calibrated to recruiter scanning heatmaps.",
      ],
      align: "left",
      visual: (
        <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-7 shadow-soft text-left space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--hairline)]">
            <span className="text-xs font-semibold text-[var(--text-1)]">Modular Section Palette</span>
            <span className="text-[10px] font-mono font-medium text-[var(--text-3)]">20+ Sections</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              "Work Experience",
              "Technical Skills",
              "Education & Honors",
              "Open Source Projects",
              "Patents & Inventions",
              "Publications & Research",
              "System Architectures",
              "Certifications & Badges",
            ].map((sec, idx) => (
              <div
                key={sec}
                className={`p-2.5 rounded-xl border flex items-center justify-between ${
                  idx < 4
                    ? "bg-[var(--wine-50)] text-[var(--wine-800)] border-[var(--wine-200)] font-medium"
                    : "bg-[var(--surface-alt)] text-[var(--text-2)] border-[var(--hairline)]"
                }`}
              >
                <span className="text-[11px] truncate">{sec}</span>
                {idx < 4 ? <Check size={12} strokeWidth={2} /> : <Plus size={12} />}
              </div>
            ))}
          </div>

          <div className="pt-2 text-center text-[11px] text-[var(--text-3)] font-mono">
            All modules guaranteed single-column OCR compliant
          </div>
        </div>
      ),
    },
    {
      id: "job-match-score",
      badge: "Keyword Precision",
      title: "ATS job match score with found & missing chips.",
      description:
        "Never guess why you didn&apos;t get a callback. Inspect the exact keyword tokens present in your document versus those missing from the target requisition.",
      bullets: [
        "Granular hard skill, soft skill, and qualification token breakdown.",
        "Deterministic frequency weighting without unnatural keyword stuffing.",
        "Direct one-click suggestion to weave missing skills into your existing experience.",
      ],
      align: "right",
      visual: (
        <div className="rounded-[24px] bg-[var(--surface)] border border-[var(--hairline)] p-6 sm:p-7 shadow-soft text-left space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--hairline)]">
            <span className="text-xs font-semibold text-[var(--text-1)]">Requisition Matching Console</span>
            <span className="text-sm font-mono font-bold text-[var(--status-success)]">92% Match</span>
          </div>

          <div>
            <div className="text-[10px] font-mono text-[var(--text-3)] uppercase mb-2">Verified Found Keywords:</div>
            <div className="flex flex-wrap gap-1.5">
              {["Distributed Systems", "PostgreSQL", "Go / Golang", "Kafka", "Docker", "Microservices", "REST APIs"].map((k) => (
                <span key={k} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--status-success-bg)] text-[var(--status-success)] border border-[var(--status-success)]/20">
                  {k} ✓
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[var(--hairline)]">
            <div className="text-[10px] font-mono text-[var(--text-3)] uppercase mb-2">Missing Target Keywords:</div>
            <div className="flex flex-wrap gap-1.5">
              {["Redis Caching", "Kubernetes Helm", "Terraform"].map((k) => (
                <span key={k} className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--wine-50)] text-[var(--wine-700)] border border-[var(--hairline)]">
                  + {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section
      id="deep-dives"
      ref={containerRef}
      className="py-20 lg:py-28 bg-[var(--bg)] border-b border-[var(--hairline)] select-none"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24">
          <span className="text-xs font-mono font-medium tracking-wide text-[var(--wine-800)] bg-[var(--wine-50)] px-3.5 py-1 rounded-full border border-[var(--hairline)] inline-block mb-3.5">
            Architectural Precision
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[var(--text-1)] tracking-[-0.03em] leading-[1.12] mb-4">
            Engineered for every stage of your application.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-2)] leading-relaxed font-normal">
            From drafting your first bullet to tailoring for a Staff role, Hirevix gives you deterministic control over how recruiters and parsers see you.
          </p>
        </div>

        {/* 4 Alternating Deep Dive Stories */}
        <div className="space-y-24 sm:space-y-32">
          {FEATURES.map((feat) => {
            const isLeft = feat.align === "left";

            return (
              <div
                key={feat.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Text Content Column */}
                <div
                  className={`lg:col-span-6 text-left space-y-5 ${
                    isLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="px-3 py-1 rounded-full font-mono text-xs font-medium text-[var(--wine-800)] bg-[var(--wine-50)] border border-[var(--hairline)] inline-block">
                    {feat.badge}
                  </span>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[var(--text-1)] tracking-tight leading-snug m-0">
                    {feat.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[var(--text-2)] leading-relaxed m-0">
                    {feat.description}
                  </p>

                  {/* Staggered Bullet Points */}
                  <ul className="space-y-3 pt-2 list-none p-0 m-0">
                    {feat.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[var(--text-1)]">
                        <div className="w-5 h-5 rounded-full bg-[var(--wine-50)] text-[var(--wine-600)] flex items-center justify-center shrink-0 mt-0.5 border border-[var(--hairline)]">
                          <Check size={11} strokeWidth={2.5} />
                        </div>
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Simulation Column with decorative soft wine backdrop pattern */}
                <div
                  className={`lg:col-span-6 relative ${
                    isLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Decorative soft wine backdrop blob */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-3xl bg-[var(--wine-100)]/30 blur-2xl pointer-events-none"
                  />
                  <div className="relative z-10">
                    {feat.visual}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FeatureDeepDivesSection;
