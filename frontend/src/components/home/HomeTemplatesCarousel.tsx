"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Check, ArrowRight, Sparkles } from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";

/**
 * HomeTemplatesCarousel — Panoramic Template Shelf right beneath Hero
 * Renders authentic clickable A4 previews from our verified template registry.
 */
export function HomeTemplatesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const featuredTemplates = RESUME_TEMPLATES_REGISTRY.slice(0, 8);

  const scrollByCard = (dir: -1 | 1) => {
    const nextIdx = Math.max(0, Math.min(featuredTemplates.length - 1, activeIdx + dir));
    setActiveIdx(nextIdx);
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir * 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="templates-showcase"
      className="relative bg-white py-14 sm:py-20 border-t border-[#EDF1F5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[38px] leading-[1.15] text-[#161B1D] mb-2.5">
            Pick a template and build your resume in minutes!
          </h2>
          <p className="text-[15px] text-[#47545B] m-0">
            Recruiter-tested A4 layouts crafted for clean ATS parsing and visual hierarchy.
          </p>
        </div>
      </div>

      {/* Panoramic Horizontal Carousel Shelf */}
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous templates"
          className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-[#E2E8F0] shadow-[0_10px_28px_rgba(22,27,29,0.12)] items-center justify-center text-[#161B1D] hover:text-[#0D855C] cursor-pointer transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next templates"
          className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-[#E2E8F0] shadow-[0_10px_28px_rgba(22,27,29,0.12)] items-center justify-center text-[#161B1D] hover:text-[#0D855C] cursor-pointer transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory py-4 px-2"
        >
          {featuredTemplates.map((tpl, idx) => (
            <div
              key={tpl.id}
              className="group snap-center shrink-0 w-[235px] sm:w-[275px] rounded-[14px] bg-white border border-[#E2E8F0] hover:border-[#0D855C]/65 shadow-[0_8px_28px_-10px_rgba(22,27,29,0.10)] hover:shadow-[0_22px_50px_-14px_rgba(13,133,92,0.22)] transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              {/* Miniature Real A4 Sheet Preview */}
              <div className="relative aspect-[1/1.28] bg-[#FAFBFD] overflow-hidden border-b border-[#EDF1F5] flex justify-center">
                <div
                  className="origin-top pointer-events-none transition-transform duration-300 group-hover:scale-[0.36]"
                  style={{
                    width: "794px",
                    minHeight: "1123px",
                    transform: "scale(0.34)",
                    transformOrigin: "top center",
                  }}
                >
                  <ResumeTemplateRenderer
                    data={DEFAULT_RESUME_DATA}
                    templateId={tpl.id}
                    themeId={tpl.defaultTheme || "navy"}
                    isThumbnail={true}
                  />
                </div>

                {/* Hover Action Pill */}
                <div className="absolute inset-0 bg-[#161B1D]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                  <Link
                    href={`/resume/builder?template=${tpl.id}`}
                    className="px-4 py-2 rounded-[8px] bg-[#0D855C] hover:bg-[#0A6E4B] text-white text-xs font-bold shadow-lg inline-flex items-center gap-1.5 no-underline"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Use This Template</span>
                  </Link>
                </div>
              </div>

              {/* Clean Footer Strip */}
              <div className="px-4 py-3 flex items-center justify-between gap-2 bg-white">
                <div className="min-w-0 text-left">
                  <div className="text-[13.5px] font-bold text-[#161B1D] truncate">
                    {tpl.name}
                  </div>
                  <div className="text-[11px] text-[#68767E] capitalize">
                    {tpl.category || "Executive"} Format
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#ECFDF7] text-[#0A6E4B] text-[10.5px] font-bold shrink-0">
                  ATS {tpl.atsScore || 98}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination Indicator Dots & Highlight Checklist */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        <div className="flex items-center justify-center gap-1.5">
          {featuredTemplates.map((tpl, idx) => (
            <button
              key={tpl.id}
              type="button"
              aria-label={`Jump to template ${idx + 1}`}
              onClick={() => {
                setActiveIdx(idx);
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({ left: idx * 290, behavior: "smooth" });
                }
              }}
              className={`h-2 rounded-full transition-all border-none cursor-pointer ${
                activeIdx === idx ? "w-6 bg-[#0D855C]" : "w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-left sm:text-center">
          {[
            "ATS-friendly, professionally designed templates",
            "Customizable sections, color swatches, and typography",
            "Single-column and dual-column A4 PDF exports",
          ].map((point) => (
            <div
              key={point}
              className="flex items-center sm:justify-center gap-2 text-[13.5px] text-[#47545B] font-medium"
            >
              <span className="w-5 h-5 rounded-full bg-[#ECFDF7] text-[#0D855C] inline-flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
              <span>{point}</span>
            </div>
          ))}
        </div>

        <div className="text-center pt-1">
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#6554C0] hover:text-[#5241AD] no-underline transition-colors"
          >
            <span>Browse All Resume Templates</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeTemplatesCarousel;
