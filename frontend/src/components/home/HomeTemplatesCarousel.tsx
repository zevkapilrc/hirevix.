"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Check, ArrowRight, Sparkles } from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";

/**
 * HomeTemplatesCarousel — Studio-Crafted A4 Templates Shelf in Royal Lavender
 */
const PREVIEW_SWATCHES = [
  { id: "", label: "Signature", swatch: "linear-gradient(135deg, #0F172A 0%, #2563EB 55%, #0D9488 100%)" },
  { id: "navy", label: "Midnight", swatch: "#0F172A" },
  { id: "cobalt", label: "Cobalt", swatch: "#2563EB" },
  { id: "teal", label: "Teal", swatch: "#0D9488" },
  { id: "emerald", label: "Emerald", swatch: "#059669" },
  { id: "crimson", label: "Crimson", swatch: "#DC2626" },
  { id: "charcoal", label: "Charcoal", swatch: "#262626" },
];

export function HomeTemplatesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState("");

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
      className="relative bg-hirevix-dotted py-14 sm:py-20 border-t border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-display font-bold tracking-[-0.025em] text-[28px] sm:text-[38px] leading-[1.15] text-[#0F172A] mb-2.5">
            Studio-crafted A4 templates built for speed
          </h2>
          <p className="text-[15px] text-[#475569] m-0">
            Recruiter-tested layouts engineered for clean ATS reading order and executive typography.
          </p>

          <div className="mt-5 flex sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl sm:rounded-full bg-white border border-[#E2E8F0] shadow-xs overflow-x-auto no-scrollbar max-w-full">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] px-1.5 shrink-0">
              Palette
            </span>
            {PREVIEW_SWATCHES.map((sw) => {
              const active = selectedTheme === sw.id;
              return (
                <button
                  key={sw.id || "signature"}
                  type="button"
                  onClick={() => setSelectedTheme(sw.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] shrink-0 whitespace-nowrap rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#0F172A] text-white border-[#0F172A] shadow-xs"
                      : "bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#94A3B8]"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                    style={{ background: sw.swatch }}
                  />
                  <span>{sw.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous templates"
          className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-[#E2E8F0] shadow-[0_10px_28px_rgba(15,23,42,0.12)] items-center justify-center text-[#0F172A] hover:text-[#2563EB] cursor-pointer transition-all"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next templates"
          className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 hover:bg-white border border-[#E2E8F0] shadow-[0_10px_28px_rgba(15,23,42,0.12)] items-center justify-center text-[#0F172A] hover:text-[#2563EB] cursor-pointer transition-all"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={scrollRef}
          className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory py-4 px-2"
        >
          {featuredTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="group snap-center shrink-0 w-[235px] sm:w-[275px] rounded-[16px] bg-white border border-[#E2E8F0] hover:border-[#94A3B8] shadow-[0_8px_28px_-10px_rgba(15,23,42,0.10)] hover:shadow-[0_22px_50px_-14px_rgba(15,23,42,0.16)] transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[1/1.28] bg-[#F8FAFC] overflow-hidden border-b border-[#E2E8F0] flex justify-center">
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
                    themeId={selectedTheme || tpl.defaultTheme || "navy"}
                    isThumbnail={true}
                  />
                </div>

                <div className="absolute inset-0 bg-[#0F172A]/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                  <Link
                    href={selectedTheme ? `/resume/builder?template=${tpl.id}&theme=${selectedTheme}` : `/resume/builder?template=${tpl.id}`}
                    className="px-4 py-2 rounded-[9px] bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold shadow-lg inline-flex items-center gap-1.5 no-underline"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Use in Studio</span>
                  </Link>
                </div>
              </div>

              <div className="px-4 py-3 flex items-center justify-between gap-2 bg-white">
                <div className="min-w-0 text-left">
                  <div className="text-[13.5px] font-bold text-[#0F172A] truncate">
                    {tpl.name}
                  </div>
                  <div className="text-[11px] text-[#64748B] capitalize">
                    {tpl.category || "Executive"} Format
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10.5px] font-bold shrink-0">
                  ATS {tpl.atsScore || 98}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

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
                activeIdx === idx ? "w-6 bg-[#0F172A]" : "w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]"
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-left sm:text-center">
          {[
            { text: "Recruiter-verified A4 layouts with zero table traps", pill: "bg-[#ECFDF5] text-[#059669]" },
            { text: "Live typography, accent swatches, and margin sliders", pill: "bg-[#EFF6FF] text-[#2563EB]" },
            { text: "One-click export to clean selectable vector PDF", pill: "bg-[#FFFBEB] text-[#D97706]" },
          ].map((point) => (
            <div
              key={point.text}
              className="flex items-center sm:justify-center gap-2 text-[13.5px] text-[#475569] font-medium"
            >
              <span className={`w-5 h-5 rounded-full ${point.pill} inline-flex items-center justify-center shrink-0`}>
                <Check className="w-3.5 h-3.5" />
              </span>
              <span>{point.text}</span>
            </div>
          ))}
        </div>

        <div className="text-center pt-1">
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#2563EB] hover:text-[#1D4ED8] no-underline transition-colors"
          >
            <span>Explore Full Template Library</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomeTemplatesCarousel;
