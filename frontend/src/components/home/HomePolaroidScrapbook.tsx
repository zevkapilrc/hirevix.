"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Sparkles } from "lucide-react";

interface PolaroidItem {
  id: string;
  index: string;
  tag: string;
  caption: string;
  detail: string;
  image: string;
  alt: string;
  href: string;
  ctaLabel: string;
  tiltDeg: number;
  offsetClass: string;
}

const POLAROID_ITEMS: readonly PolaroidItem[] = [
  {
    id: "studio",
    index: "01",
    tag: "Resume Studio",
    caption: "Clean A4 hierarchy first.",
    detail:
      "Draft structured single-column resumes with live typography rules and linear DOM export.",
    image: "/images/editorial/editorial-document-precision.jpg",
    alt: "Modular A4 document pages and brass precision inspection illustration",
    href: "/resume/builder",
    ctaLabel: "Open Resume Studio",
    tiltDeg: -3.5,
    offsetClass: "lg:mt-2",
  },
  {
    id: "blueprint",
    index: "02",
    tag: "28-Point Audit",
    caption: "Deterministic parser clarity.",
    detail:
      "Audit contact extraction, reading order, metric density, and role keyword coverage before sending.",
    image: "/images/hero-prints/print-06-ats-verified-blueprint.png",
    alt: "Hirevix 28-point ATS verified resume blueprint layout",
    href: "/resume/analyze",
    ctaLabel: "Run ATS Audit",
    tiltDeg: 2.6,
    offsetClass: "lg:-mt-2",
  },
  {
    id: "desk",
    index: "03",
    tag: "Interview Arena",
    caption: "Practice before panel day.",
    detail:
      "Rehearse role-calibrated behavioral and technical rounds anchored strictly to your own resume.",
    image: "/images/editorial/editorial-interview-dialogue.jpg",
    alt: "Two calm silhouettes engaged in structured technical dialogue",
    href: "/interview",
    ctaLabel: "Enter Interview Arena",
    tiltDeg: -2.2,
    offsetClass: "lg:mt-4",
  },
  {
    id: "impact-diff",
    index: "04",
    tag: "Impact Diffs",
    caption: "Sharper STAR quantification.",
    detail:
      "Turn raw project summaries into crisp, side-by-side approved impact bullets with zero fabrication.",
    image: "/images/editorial/editorial-hero-craft.jpg",
    alt: "Architectural career blueprints and structured cards in warm ivory and burgundy",
    href: "/jobs",
    ctaLabel: "Tailor for a Role",
    tiltDeg: 3.4,
    offsetClass: "lg:mt-1",
  },
  {
    id: "coach",
    index: "05",
    tag: "Career Twin",
    caption: "Inspect the real skill gaps.",
    detail:
      "Compare your verified evidence against target role benchmarks with honest next missions.",
    image: "/images/editorial/editorial-career-horizon.jpg",
    alt: "Ascending burgundy and soft rose terraces toward a champagne horizon",
    href: "/career",
    ctaLabel: "Explore Career Twin",
    tiltDeg: -3.1,
    offsetClass: "lg:-mt-1",
  },
  {
    id: "export",
    index: "06",
    tag: "Template Gallery",
    caption: "Print-grade PDF output.",
    detail:
      "Browse clean single-column templates built for human reviewers and recruiting parsers alike.",
    image: "/images/hero-prints/print-01-full-executive.png",
    alt: "Full executive A4 print-grade resume specimen",
    href: "/templates",
    ctaLabel: "Browse Templates",
    tiltDeg: 2.4,
    offsetClass: "lg:mt-3",
  },
] as const;

/**
 * HomePolaroidScrapbook — Showcase 6 Block
 * Interactive scrapbook of editorial workflow snapshots in Warm Ivory & Soft Rose.
 */
export function HomePolaroidScrapbook() {
  const [selectedId, setSelectedId] = useState<string>(POLAROID_ITEMS[0].id);

  const activeItem =
    POLAROID_ITEMS.find((item) => item.id === selectedId) ?? POLAROID_ITEMS[0];

  return (
    <section
      id="scrapbook"
      data-testid="showcase6-section"
      aria-labelledby="showcase6-heading"
      className="relative overflow-hidden border-b border-[#E6E1EC] bg-[#E8DFF0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Masthead */}
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="showcase6-heading"
            className="mb-0 font-display text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-[#28252D] sm:text-[40px]"
          >
            Six quiet moments from draft to offer loop
          </h2>

          <p className="mt-3 mb-0 text-sm leading-relaxed text-[#575163] sm:text-base">
            Every surface in Hirevix connects back to verifiable output. Click any study below to bring it upright and inspect the workspace behind it.
          </p>
        </div>

        {/* Tilted Polaroid Scrapbook Grid (Clean borderless art without overlaid tag pills) */}
        <div
          data-testid="showcase6-scrapbook"
          className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {POLAROID_ITEMS.map((item) => {
            const isSelected = item.id === selectedId;

            return (
              <div key={item.id} className="flex justify-center h-full">
                <motion.button
                  type="button"
                  data-testid={`showcase6-polaroid-${item.id}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  initial={false}
                  animate={{
                    rotate: isSelected ? 0 : item.tiltDeg,
                    y: isSelected ? -6 : 0,
                    scale: isSelected ? 1.02 : 1,
                  }}
                  whileHover={{
                    rotate: 0,
                    y: -6,
                    scale: 1.015,
                  }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                  className={`group relative flex h-full w-full max-w-[350px] flex-col justify-between cursor-pointer rounded-xl border bg-[#FFFFFF] p-3.5 pb-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5F4A8B] ${
                    isSelected
                      ? "z-20 border-[#5F4A8B] shadow-[0_26px_55px_-24px_rgba(49, 71, 58,0.34)] ring-1 ring-[#7966A0]/45"
                      : "z-10 border-[#E6E1EC] shadow-[0_16px_38px_-24px_rgba(49, 71, 58,0.16)] hover:border-[#7966A0]"
                  }`}
                >
                  {/* Archival Ivory Tape Strip */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rounded-[2px] border transition-colors ${
                      isSelected
                        ? "border-[#7966A0] bg-[#F3EEF8]"
                        : "border-[#E6E1EC] bg-[#F7F5F2]/95"
                    }`}
                    style={{ transform: "translateX(-50%) rotate(-1.5deg)" }}
                  />

                  {/* Photograph Well (Clean Image Alone - Zero Overlaid Pills) */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E6E1EC] bg-[#F7F5F2]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Polaroid Chin Caption + Label Below Image */}
                  <div className="mt-4 space-y-1 px-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#5F4A8B]">
                        {item.tag}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          isSelected ? "text-[#5F4A8B]" : "text-[#7E778B]"
                        }`}
                      >
                        {isSelected ? "Selected" : "Inspect"}
                      </span>
                    </div>
                    <div className="truncate font-heading font-semibold text-[17px] leading-snug text-[#5F4A8B]">
                      {item.caption}
                    </div>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* Selected Print Readout Tray */}
        <div
          data-testid="showcase6-active-note"
          className="mx-auto mt-10 flex max-w-4xl flex-col items-start justify-between gap-4 rounded-2xl border border-[#CFC7DC] bg-[#FFFFFF] p-5 shadow-[0_14px_34px_-26px_rgba(49, 71, 58,0.2)] sm:flex-row sm:items-center sm:p-6"
        >
          <div className="space-y-1 text-left">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5F4A8B]">
              <Sparkles className="h-3.5 w-3.5 text-[#7966A0]" strokeWidth={1.75} />
              <span>{activeItem.tag}</span>
            </div>
            <p className="m-0 text-sm leading-relaxed text-[#575163]">{activeItem.detail}</p>
          </div>

          <Link
            href={activeItem.href}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#5F4A8B] px-5 text-xs font-semibold text-white no-underline transition-colors hover:bg-[#49376F] sm:text-sm"
          >
            <span>{activeItem.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePolaroidScrapbook;
