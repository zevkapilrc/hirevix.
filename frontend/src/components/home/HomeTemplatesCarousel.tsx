"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Maximize2,
  X,
} from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { DEFAULT_RESUME_DATA, TemplateMetadata } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";

const SHOWCASE_TRACKS = [
  { id: "all", label: "All Layouts" },
  { id: "technical", label: "Engineering & AI" },
  { id: "executive", label: "Executive" },
  { id: "creative", label: "Product & Design" },
  { id: "ats", label: "ATS Standard" },
];

const PREVIEW_SWATCHES = [
  { id: "", label: "Signature", swatch: "#5F4A8B" },
  { id: "black", label: "Obsidian", swatch: "#28252D" },
  { id: "navy", label: "Slate", swatch: "#526C96" },
  { id: "cobalt", label: "Ocean", swatch: "#1D4ED8" },
];

/**
 * ScaledA4Sheet — Measures container width via ResizeObserver so the 794x1123px A4 sheet
 * renders sharp and unobstructed at full clarity.
 */
function ScaledA4Sheet({
  templateId,
  themeId,
  fallbackWidth = 296,
}: {
  templateId: string;
  themeId: string;
  fallbackWidth?: number;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(() => fallbackWidth / 794);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 794);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      data-resume-paper="true"
      className="hirevix-paper-preserve relative w-full aspect-[210/297] rounded-[10px] bg-white border border-[#E6E1EC] shadow-[0_2px_10px_rgba(40, 37, 45,0.04)] overflow-hidden select-none"
    >
      <div
        className="origin-top-left pointer-events-none"
        style={{
          width: "794px",
          height: "1123px",
          transform: `scale(${scale})`,
        }}
      >
        <ResumeTemplateRenderer
          data={DEFAULT_RESUME_DATA}
          templateId={templateId}
          themeId={themeId}
          ignoreTransientPreview={true}
        />
      </div>
    </div>
  );
}

/**
 * HomeTemplatesCarousel — Clean, ultra-clear simple A4 resume cards with tactile centered
 * carousel detents, dot navigation, gentle auto-advance, and full-size inspection modal.
 */
export function HomeTemplatesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const skipScrollSyncUntilRef = useRef(0);
  const [activeTrack, setActiveTrack] = useState("all");
  const [selectedTheme, setSelectedTheme] = useState("");
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [inspectTemplate, setInspectTemplate] = useState<TemplateMetadata | null>(null);

  const visibleTemplates = useMemo(() => {
    if (activeTrack === "all") return RESUME_TEMPLATES_REGISTRY.slice(0, 8);
    return RESUME_TEMPLATES_REGISTRY.filter(
      (t) => t.category === activeTrack || t.categories?.includes(activeTrack)
    ).slice(0, 8);
  }, [activeTrack]);

  const scrollToIndex = useCallback(
    (idx: number) => {
      const track = scrollRef.current;
      if (!track || !visibleTemplates.length) return;
      const safeIdx = ((idx % visibleTemplates.length) + visibleTemplates.length) % visibleTemplates.length;
      skipScrollSyncUntilRef.current = Date.now() + 650;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const isMobileViewport = track.clientWidth < 768;
      const child = track.children[safeIdx] as HTMLElement | undefined;
      const targetLeft =
        isMobileViewport && child
          ? Math.max(0, Math.min(maxScroll, child.offsetLeft - (track.clientWidth - child.clientWidth) / 2))
          : visibleTemplates.length > 1
            ? (safeIdx / (visibleTemplates.length - 1)) * maxScroll
            : 0;
      track.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
      setActiveCardIdx(safeIdx);
    },
    [visibleTemplates.length]
  );

  // Sync active dot while user drags / swipes horizontally
  useEffect(() => {
    const track = scrollRef.current;
    if (!track || visibleTemplates.length <= 1) return;
    let frame = 0;
    const onScroll = () => {
      if (Date.now() < skipScrollSyncUntilRef.current) return;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (track.clientWidth < 768) {
          const center = track.scrollLeft + track.clientWidth / 2;
          let closest = 0;
          let minDist = Infinity;
          Array.from(track.children).forEach((el, i) => {
            const node = el as HTMLElement;
            const dist = Math.abs(center - (node.offsetLeft + node.clientWidth / 2));
            if (dist < minDist) {
              minDist = dist;
              closest = i;
            }
          });
          setActiveCardIdx(closest);
        } else {
          const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
          const progress = Math.min(1, Math.max(0, track.scrollLeft / maxScroll));
          const closest = Math.round(progress * (visibleTemplates.length - 1));
          setActiveCardIdx(closest);
        }
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, [visibleTemplates.length]);

  // Fast 1-second carousel auto-advance when unpaused and reduced-motion is off
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
    if (reduce || isPaused || inspectTemplate || visibleTemplates.length <= 1) {
      return undefined;
    }
    const timer = setInterval(() => {
      setActiveCardIdx((prev) => {
        const next = (prev + 1) % visibleTemplates.length;
        const track = scrollRef.current;
        if (track) {
          skipScrollSyncUntilRef.current = Date.now() + 650;
          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
          const isMobileViewport = track.clientWidth < 768;
          const child = track.children[next] as HTMLElement | undefined;
          const left =
            isMobileViewport && child
              ? Math.max(0, Math.min(maxScroll, child.offsetLeft - (track.clientWidth - child.clientWidth) / 2))
              : (next / (visibleTemplates.length - 1)) * maxScroll;
          track.scrollTo({ left, behavior: "smooth" });
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, inspectTemplate, visibleTemplates.length]);

  return (
    <section
      id="templates-showcase"
      data-testid="templates-showcase-section"
      className="relative bg-white py-16 sm:py-24 border-b border-[#E6E1EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Vertical Header + Compact Ink Swatches */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7 text-left">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="type-section-heading font-heading font-semibold tracking-[-0.025em] text-[28px] sm:text-[42px] leading-[1.09] text-[#28252D] m-0">
              Clean A4 templates{" "}
              <span className="text-[#5F4A8B]">built to read sharply.</span>
            </h2>

            <p className="type-body text-sm sm:text-[15.5px] text-[#575163] leading-[1.58] m-0">
              Browse Free and Pro layouts at crisp full scale, switch accent inks live, and open any resume directly in Studio for vector PDF export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#FAF8F5] border border-[#E6E1EC] self-start lg:self-end">
            <span className="type-tech-label text-[10px] uppercase tracking-wider text-[#7E778B] px-2">
              Ink
            </span>
            {PREVIEW_SWATCHES.map((sw) => {
              const active = selectedTheme === sw.id;
              return (
                <button
                  key={sw.id || "signature"}
                  type="button"
                  onClick={() => setSelectedTheme(sw.id)}
                  className={`type-button inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs cursor-pointer border transition-colors ${
                    active
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-white text-[#575163] border-[#E6E1EC] hover:border-[#5F4A8B]/40"
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-black/15"
                    style={{ background: sw.swatch }}
                  />
                  <span>{sw.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Pills + Count */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="Template category tabs"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FAF8F5] border border-[#E6E1EC] overflow-x-auto max-w-full no-scrollbar"
          >
            {SHOWCASE_TRACKS.map((track) => {
              const isSelected = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTrack(track.id);
                    setActiveCardIdx(0);
                    scrollRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`type-button px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap cursor-pointer border-none transition-colors ${
                    isSelected
                      ? "bg-[#5F4A8B] text-white"
                      : "bg-transparent text-[#575163] hover:text-[#28252D]"
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>

          <span className="type-tech-label text-xs text-[#7E778B]">
            {String(activeCardIdx + 1).padStart(2, "0")} / {String(visibleTemplates.length).padStart(2, "0")} &middot; ISO A4 Vector
          </span>
        </div>
      </div>

      {/* Crisp Simple-Card Carousel Stage */}
      <div
        className="relative max-w-[1440px] mx-auto px-0 md:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Subtle Edge Gallery Fades on Desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 left-8 w-12 z-10 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 right-8 w-12 z-10 bg-gradient-to-l from-white to-transparent"
        />

        {/* Prev / Next Carousel Buttons (Desktop Edges) */}
        <button
          type="button"
          onClick={() => scrollToIndex(activeCardIdx - 1)}
          aria-label="Previous template"
          className="hidden md:flex absolute left-3 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#F7F5F2] border border-[#D9CEE6] hover:border-[#5F4A8B] shadow-md items-center justify-center text-[#28252D] hover:text-[#5F4A8B] cursor-pointer transition-colors"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={() => scrollToIndex(activeCardIdx + 1)}
          aria-label="Next template"
          className="hidden md:flex absolute right-3 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white hover:bg-[#F7F5F2] border border-[#D9CEE6] hover:border-[#5F4A8B] shadow-md items-center justify-center text-[#28252D] hover:text-[#5F4A8B] cursor-pointer transition-colors"
        >
          <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
        </button>

        {/* Horizontal Carousel Strip — dead-center snap on mobile, gallery strip on desktop */}
        <div
          ref={scrollRef}
          className="flex items-stretch gap-5 md:gap-7 overflow-x-auto no-scrollbar snap-x snap-mandatory py-5 px-[calc(50%-140px)] sm:px-[calc(50%-152px)] md:px-8"
        >
          {visibleTemplates.map((tpl, idx) => {
            const effectiveTheme = selectedTheme || tpl.defaultTheme || "burgundy";
            const builderHref = `/resume/builder?template=${tpl.id}${
              selectedTheme ? `&theme=${selectedTheme}` : ""
            }`;
            const isCentered = idx === activeCardIdx;

            return (
              <article
                key={tpl.id}
                data-testid={`template-card-${tpl.id}`}
                onClick={() => scrollToIndex(idx)}
                className={`group snap-center shrink-0 w-[280px] sm:w-[304px] lg:w-[320px] rounded-[18px] bg-white border p-3 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isCentered
                    ? "border-[#5F4A8B]/45 shadow-[0_22px_52px_-16px_rgba(40, 37, 45,0.16)] opacity-100 scale-100 md:-translate-y-1"
                    : "border-[#E6E1EC] shadow-[0_6px_20px_-10px_rgba(40, 37, 45,0.06)] opacity-65 scale-[0.95] md:opacity-95 md:scale-100 hover:border-[#5F4A8B]/35 md:hover:-translate-y-1"
                }`}
              >
                {/* Unobstructed Crisp A4 Resume Paper */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setInspectTemplate(tpl);
                  }}
                  aria-label={`Inspect ${tpl.name} full preview`}
                  className="block w-full p-0 bg-transparent border-none cursor-pointer text-left"
                >
                  <ScaledA4Sheet
                    templateId={tpl.id}
                    themeId={effectiveTheme}
                    fallbackWidth={294}
                  />
                </button>

                {/* Minimal Simple-Premium Caption Footer */}
                <div className="pt-3 px-0.5 space-y-2.5 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="type-section-heading text-[15px] text-[#28252D] truncate m-0">
                      {tpl.name}
                    </h3>
                    <span
                      className={`type-tech-label px-2 py-0.5 rounded-full text-[10px] shrink-0 border ${
                        tpl.isPremium
                          ? "bg-[#F4F6F5] border-[#D7E0DC] text-[#575163]"
                          : "bg-[#F3EEF8] border-[#CCE2D9] text-[#5F4A8B]"
                      }`}
                    >
                      {tpl.isPremium ? "Pro" : "Free"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0F4F2]">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setInspectTemplate(tpl);
                      }}
                      className="type-button inline-flex items-center gap-1 text-xs text-[#575163] hover:text-[#28252D] bg-transparent border-none p-0 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#7E778B]" strokeWidth={1.75} />
                      <span>Preview</span>
                    </button>

                    <Link
                      href={builderHref}
                      onClick={(e) => e.stopPropagation()}
                      data-typography-role="button"
                      className="type-button inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs no-underline transition-colors"
                    >
                      <span>Use Template</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Carousel Dots (with mobile Prev/Next controls) & Gallery CTA */}
        <div className="mt-5 px-4 sm:px-0 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToIndex(activeCardIdx - 1)}
              aria-label="Previous template mobile"
              className="md:hidden w-8 h-8 rounded-full bg-white border border-[#E6E1EC] flex items-center justify-center text-[#28252D] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <div
              data-testid="carousel-dots"
              aria-label="Template carousel pagination"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E6E1EC]"
            >
              {visibleTemplates.map((tpl, i) => {
                const active = i === activeCardIdx;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    aria-label={`Jump to ${tpl.name}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => scrollToIndex(i)}
                    className={`h-2 rounded-full border-none cursor-pointer transition-all duration-300 ${
                      active ? "w-6 bg-[#5F4A8B]" : "w-2 bg-[#C6D8D1] hover:bg-[#7A9489]"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollToIndex(activeCardIdx + 1)}
              aria-label="Next template mobile"
              className="md:hidden w-8 h-8 rounded-full bg-white border border-[#E6E1EC] flex items-center justify-center text-[#28252D] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>

          <Link
            href="/templates/resume"
            data-typography-role="button"
            className="type-button inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#F7F5F2] border border-[#E6E1EC] hover:border-[#5F4A8B] text-xs sm:text-sm text-[#28252D] hover:text-[#5F4A8B] no-underline transition-colors"
          >
            <span>Explore Full Template Gallery</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      {/* Full A4 Inspection Lightbox Modal */}
      {inspectTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${inspectTemplate.name} template preview`}
          onClick={() => setInspectTemplate(null)}
          className="fixed inset-0 z-[120] bg-[#0B120E]/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#FAF8F5] rounded-2xl border border-[#D9CEE6] shadow-[0_28px_70px_-16px_rgba(11,18,14,0.45)] flex flex-col overflow-hidden"
          >
            <div className="px-5 sm:px-6 py-4 bg-white border-b border-[#E6E1EC] flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="type-tech-label text-[10.5px] uppercase tracking-wider text-[#5F4A8B]">
                    {inspectTemplate.layoutType || inspectTemplate.categoryLabel}
                  </span>
                  <span className="type-tech-label px-2 py-0.5 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] text-[10px]">
                    ATS {inspectTemplate.atsScore}% Verified
                  </span>
                </div>
                <h3 className="type-section-heading text-lg sm:text-xl text-[#28252D] m-0 mt-0.5">
                  {inspectTemplate.name}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close template inspection"
                onClick={() => setInspectTemplate(null)}
                className="w-9 h-9 rounded-lg bg-[#FAF8F5] hover:bg-[#F7F5F2] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" strokeWidth={1.8} />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-[minmax(0,360px)_1fr] gap-6 items-start">
              <div className="w-full max-w-[360px] mx-auto">
                <ScaledA4Sheet
                  templateId={inspectTemplate.id}
                  themeId={selectedTheme || inspectTemplate.defaultTheme || "burgundy"}
                  fallbackWidth={360}
                />
              </div>

              <div className="space-y-4 text-left bg-white rounded-xl border border-[#E6E1EC] p-5">
                <div>
                  <div className="type-tech-label text-[11px] uppercase tracking-wider text-[#7E778B]">
                    Layout Highlights
                  </div>
                  <p className="type-body text-sm text-[#575163] leading-relaxed mt-1.5 mb-0">
                    {inspectTemplate.aiMatchReason || inspectTemplate.tagline}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E6E1EC] text-xs">
                  <div>
                    <span className="text-[#7E778B] block text-[11px]">Recommended Roles</span>
                    <span className="font-semibold text-[#28252D] mt-0.5 block">
                      {inspectTemplate.recommendedFor}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#7E778B] block text-[11px]">Industry Fit</span>
                    <span className="font-semibold text-[#28252D] mt-0.5 block">
                      {inspectTemplate.industry}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E6E1EC]">
                  <div className="type-tech-label text-[11px] uppercase tracking-wider text-[#7E778B] mb-2">
                    Accent Palette
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PREVIEW_SWATCHES.map((sw) => {
                      const active = selectedTheme === sw.id;
                      return (
                        <button
                          key={sw.id || "orig-modal"}
                          type="button"
                          onClick={() => setSelectedTheme(sw.id)}
                          className={`type-button inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs border cursor-pointer transition ${
                            active
                              ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                              : "bg-[#FAF8F5] text-[#575163] border-[#E6E1EC]"
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/15"
                            style={{ background: sw.swatch }}
                          />
                          <span>{sw.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6E1EC]">
                  <Link
                    href={`/resume/builder?template=${inspectTemplate.id}${
                      selectedTheme ? `&theme=${selectedTheme}` : ""
                    }`}
                    data-typography-role="button"
                    className="type-button w-full h-11 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs flex items-center justify-center gap-2 no-underline transition-colors"
                  >
                    <span>Start with {inspectTemplate.name}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default HomeTemplatesCarousel;
