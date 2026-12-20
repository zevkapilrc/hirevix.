"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Compass, CheckCircle2 } from "lucide-react";

interface EditorialPlate {
  id: string;
  plate: string;
  title: string;
  subtitle: string;
  caption: string;
  spec: string;
  imageSrc: string;
  imageAlt: string;
  isDark?: boolean;
}

const EDITORIAL_PLATES: EditorialPlate[] = [
  {
    id: "grid-proportions",
    plate: "Study I",
    title: "Modular Swiss A4 Proportions",
    subtitle: "210 x 297 mm Structural Ratio",
    caption:
      "Every Hirevix document anchors content inside deterministic column rhythm, keeping margins, leading, and hierarchy balanced on screen and PDF.",
    spec: "Grid: 12-Track · Margin: 14mm",
    imageSrc: "/images/editorial/editorial-document-precision.jpg",
    imageAlt: "Modular A4 document composition and precision margin inspection illustration",
  },
  {
    id: "linear-parsing",
    plate: "Study II",
    title: "Linear Reading Stream Geometry",
    subtitle: "Zero Column Collision",
    caption:
      "Concentric vector planes trace how enterprise parsers extract headers, chronological roles, and plain-text tokens sequentially.",
    spec: "Stream: Strict Top-Down · UTF-8",
    imageSrc: "/images/editorial/plate-02-linear-parsing.jpg",
    imageAlt: "Linear reading stream telemetry layers architectural study",
    isDark: true,
  },
  {
    id: "editorial-contrast",
    plate: "Study III",
    title: "Dialogue & Interview Poise",
    subtitle: "6-Second Recruiter Scan Balance",
    caption:
      "Strategic negative space, crisp italic serif accents, and strict ink hierarchy draw reviewer eyes directly to quantified outcomes.",
    spec: "Ratio: 38% Air · 14.5:1 Contrast",
    imageSrc: "/images/editorial/editorial-interview-dialogue.jpg",
    imageAlt: "Structured technical interview dialogue editorial illustration",
  },
  {
    id: "signal-lattice",
    plate: "Study IV",
    title: "Evidence & Career Horizon",
    subtitle: "Verified Career Twin Topology",
    caption:
      "Every resume claim links cleanly back to shipped projects and role competencies, forming an honest capability graph instead of noise.",
    spec: "Links: Proof-Backed · 0 Guesses",
    imageSrc: "/images/editorial/editorial-career-horizon.jpg",
    imageAlt: "Ascending architectural terraces and career horizon editorial illustration",
  },
];

/**
 * HomeEditorialBento — Bento 34 Block Adaptation:
 * Warm Champagne Editorial Gallery showcasing custom 2D illustrations and document studies.
 */
export function HomeEditorialBento() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = EDITORIAL_PLATES[activeIdx];

  const handleStep = (delta: -1 | 1) => {
    setActiveIdx((prev) => (prev + delta + EDITORIAL_PLATES.length) % EDITORIAL_PLATES.length);
  };

  return (
    <section
      id="editorial-gallery"
      className="py-16 sm:py-20 bg-[#F3EEF8] border-b border-[#CFC7DC] text-left"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#CFC7DC] bg-[#FFFFFF] text-[11px] font-mono uppercase tracking-[0.12em] text-[#5F4A8B] font-bold">
            <span>Editorial Craft Studies</span>
          </div>
          <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[40px] leading-[1.1] text-[#28252D] m-0">
            Visual restraint built into every document
          </h2>
          <p className="text-sm sm:text-base text-[#575163] max-w-xl m-0 leading-relaxed">
            Calm warm proportions and deterministic structure ensure recruiters focus on signal rather than ornamental noise.
          </p>
        </div>

        {/* Bento 34 Grid: Left Editorial Carousel Frame (8 cols) + Right Stacked Editorial Bento Tiles (4 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Monochrome Artwork Carousel Bento Cell */}
          <div
            data-testid="bento34-carousel-card"
            className="lg:col-span-8 rounded-[22px] bg-surface border border-line shadow-level-2 p-4 sm:p-6 flex flex-col justify-between gap-5"
          >
            {/* Editorial Studio Artwork Stage (all 4 plates preloaded for zero-flicker crossfade) */}
            <div className="relative rounded-[16px] overflow-hidden border border-line bg-[#FFFFFF] aspect-[16/9.5]">
              {EDITORIAL_PLATES.map((plate, idx) => {
                const isActivePlate = idx === activeIdx;
                return (
                  <img
                    key={plate.id}
                    src={plate.imageSrc}
                    alt={plate.imageAlt}
                    data-active-plate={isActivePlate ? "true" : "false"}
                    aria-hidden={!isActivePlate}
                    className={`absolute inset-0 w-full h-full object-cover object-center block transition-opacity duration-300 ${
                      isActivePlate ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  />
                );
              })}


            </div>

            {/* Carousel Footer Caption + Navigation Controls */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1">
              <div className="space-y-1 max-w-xl">
                <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#5F4A8B] font-semibold">
                  {current.subtitle}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-ink-950 m-0">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm text-ink-700 leading-relaxed m-0">
                  {current.caption}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start sm:self-end">
                {/* Progress Dots */}
                <div className="flex items-center gap-1.5 mr-1" role="tablist" aria-label="Artwork plates">
                  {EDITORIAL_PLATES.map((plate, idx) => {
                    const active = idx === activeIdx;
                    return (
                      <button
                        key={plate.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`View ${plate.plate}`}
                        onClick={() => setActiveIdx(idx)}
                        className={`h-2 rounded-full transition-all border-none cursor-pointer ${
                          active ? "w-6 bg-[#5F4A8B]" : "w-2 bg-[#D6D1CE] hover:bg-[#5F4A8B]"
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  data-testid="bento34-prev"
                  aria-label="Previous artwork plate"
                  onClick={() => handleStep(-1)}
                  className="w-10 h-10 rounded-full bg-subtle hover:bg-[#E8DFF0] border border-line flex items-center justify-center text-ink-950 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  data-testid="bento34-next"
                  aria-label="Next artwork plate"
                  onClick={() => handleStep(1)}
                  className="w-10 h-10 rounded-full bg-[#5F4A8B] hover:bg-[#392A59] border border-[#5F4A8B] flex items-center justify-center text-white cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Bento Stack */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Top Editorial Manifesto Tile */}
            <div className="flex-1 rounded-[22px] bg-surface border border-line shadow-level-1 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#E8DFF0] border border-[#E6E1EC] text-[#5F4A8B] text-xs font-semibold">
                  <Compass className="w-3.5 h-3.5" strokeWidth={1.6} />
                  <span>Editorial Principles</span>
                </div>
                <h3 className="font-display font-bold text-xl text-ink-950 m-0 leading-snug">
                  Designed like a print monograph, parsed like clean code
                </h3>
                <p className="text-sm text-ink-700 leading-relaxed m-0">
                  Recruiters scan top-down in seconds. Automated ATS parsers flatten layout layers into plain text. Hirevix designs both layers simultaneously.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-2">
                  <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E6E1EC] p-3">
                    <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#7E778B]">Page Spec</div>
                    <div className="text-xs font-bold text-[#28252D] mt-0.5 tabular-nums">210 × 297 mm A4</div>
                  </div>
                  <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E6E1EC] p-3">
                    <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#7E778B]">Extraction</div>
                    <div className="text-xs font-bold text-[#5F4A8B] mt-0.5 tabular-nums">100% Vector Text</div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-line">
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#28252D] hover:text-[#5F4A8B] no-underline"
                >
                  <span>Explore Template Library</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </Link>
              </div>
            </div>

            {/* Bottom Velvet Aubergine Specification Tile */}
            <div className="rounded-[20px] border border-[#7966A0] bg-gradient-to-br from-[#17241D] via-[#5F4A8B] to-[#462432] p-6 text-white shadow-md flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#CFC7DC] font-semibold">
                  Document Craft Spec
                </div>
                <ul className="space-y-2 m-0 p-0 list-none text-xs sm:text-[13px] text-[#E6E1EC]">
                  {[
                    "ISO A4 vector PDF export with embedded fonts",
                    "Zero decorative rating stars or hidden text boxes",
                    "Consistent spacing scale across single & dual columns",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#7966A0] shrink-0 mt-0.5" strokeWidth={1.6} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/resume/builder"
                className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-[10px] bg-[#FFFFFF] hover:bg-[#F7F5F2] text-[#17241D] text-xs font-semibold no-underline transition-colors w-full shadow-xs"
              >
                <span>Open A4 Studio</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeEditorialBento;
