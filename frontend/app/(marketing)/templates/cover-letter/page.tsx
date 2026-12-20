"use client";

import React, { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  EyeIcon,
  Search01Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import { TemplatesHubNav } from "@/app/(marketing)/templates/components/TemplatesHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import {
  COVER_LETTER_TEMPLATES_REGISTRY,
  CoverLetterTemplateMetadata,
} from "@/src/modules/templates/registry/cover-letter-registry";
import {
  CoverLetterTemplateRenderer,
  DEFAULT_COVER_LETTER_DATA,
} from "@/src/modules/templates/components/CoverLetterTemplateRenderer";

type CoverLetterCategory =
  | "all"
  | "executive"
  | "corporate"
  | "tech"
  | "startup"
  | "academic"
  | "creative";

const CATEGORIES: { id: CoverLetterCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "corporate", label: "Corporate" },
  { id: "tech", label: "Tech" },
  { id: "executive", label: "Executive" },
  { id: "startup", label: "Startup" },
  { id: "academic", label: "Academic" },
  { id: "creative", label: "Design" },
];

const THEME_SWATCHES = [
  { id: "default", label: "Original", color: "#28252D" },
  { id: "forest-green", label: "Forest", color: "#5F4A8B" },
  { id: "teal", label: "Teal", color: "#0F766E" },
  { id: "royal-blue", label: "Cobalt", color: "#1D4ED8" },
  { id: "brown", label: "Bronze", color: "#9A6B2F" },
] as const;

function CoverLetterTemplatesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") || "all") as CoverLetterCategory;
  const initialSelected = searchParams.get("selected");

  const [activeCategory, setActiveCategory] = useState<CoverLetterCategory>(
    CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [themeOverride, setThemeOverride] = useState<string>("default");
  const [previewTemplate, setPreviewTemplate] = useState<CoverLetterTemplateMetadata | null>(() => {
    if (!initialSelected) return null;
    return COVER_LETTER_TEMPLATES_REGISTRY.find((t) => t.id === initialSelected) || null;
  });

  const resolveTheme = useCallback(
    (defaultTheme?: string) => {
      if (themeOverride !== "default") return themeOverride;
      if (!defaultTheme || defaultTheme === "burgundy") return "forest-green";
      return defaultTheme;
    },
    [themeOverride]
  );

  const handleUseTemplate = useCallback(
    (templateId: string) => {
      router.push(`/cover-letter?template=${encodeURIComponent(templateId)}`);
    },
    [router]
  );

  const filteredTemplates = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COVER_LETTER_TEMPLATES_REGISTRY.filter((tmpl) => {
      if (activeCategory !== "all" && tmpl.category !== activeCategory) return false;
      if (!query) return true;
      return (
        tmpl.name.toLowerCase().includes(query) ||
        tmpl.layoutType.toLowerCase().includes(query) ||
        tmpl.recommendedFor.toLowerCase().includes(query) ||
        tmpl.industry.toLowerCase().includes(query)
      );
    }).sort((a, b) => (b.uses || 0) - (a.uses || 0));
  }, [activeCategory, searchQuery]);

  const previewIndex = useMemo(() => {
    if (!previewTemplate) return -1;
    return filteredTemplates.findIndex((t) => t.id === previewTemplate.id);
  }, [filteredTemplates, previewTemplate]);

  useEffect(() => {
    if (!previewTemplate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreviewTemplate(null);
      } else if (e.key === "ArrowRight" && previewIndex >= 0 && previewIndex < filteredTemplates.length - 1) {
        setPreviewTemplate(filteredTemplates[previewIndex + 1]);
      } else if (e.key === "ArrowLeft" && previewIndex > 0) {
        setPreviewTemplate(filteredTemplates[previewIndex - 1]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [previewTemplate, previewIndex, filteredTemplates]);

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] font-sans flex flex-col justify-between">
      <MarketingNavbar />
      <TemplatesHubNav activeTab="cover-letter" />

      <main id="main-content" className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2 max-w-xl">
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#28252D] tracking-[-0.025em] leading-[1.08] m-0">
              Cover Letter Templates
            </h1>
            <p className="text-sm sm:text-base text-[#43564B] leading-relaxed m-0">
              Clean, well-structured cover letters designed to pair smoothly with your resume.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleUseTemplate("cl-modern-executive")}
            className="h-11 px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-[#FFFFFF] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open Letter Builder</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
          </button>
        </div>

        <div className="pt-5 pb-8 border-t border-[#E6E1EC] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 h-9 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? "bg-[#5F4A8B] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#575163] border border-[#E6E1EC] hover:border-[#5F4A8B]/40 hover:text-[#28252D]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial sm:w-48">
              <HugeiconsIcon icon={Search01Icon} size={14} className="text-[#7E778B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                placeholder="Search layout..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search cover letter templates"
                className="w-full h-9 pl-9 pr-7 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] text-xs text-[#28252D] placeholder:text-[#6B7E74] focus:outline-none focus:border-[#5F4A8B]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7E778B] hover:text-[#28252D] cursor-pointer"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={12} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 bg-[#FFFFFF] px-2.5 h-9 rounded-full border border-[#E6E1EC]">
              {THEME_SWATCHES.map((sw) => {
                const active = themeOverride === sw.id;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => setThemeOverride(sw.id)}
                    title={sw.label}
                    aria-label={`Color ${sw.label}`}
                    className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                      active
                        ? "scale-125 ring-2 ring-[#5F4A8B] ring-offset-1"
                        : "hover:scale-110 opacity-85 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: sw.color }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-7 text-left">
            {filteredTemplates.map((tmpl) => {
              const activeTheme = resolveTheme(tmpl.defaultTheme);
              return (
                <article
                  key={tmpl.id}
                  className="group rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] shadow-[0_4px_20px_rgba(40, 37, 45,0.04)] hover:shadow-[0_16px_36px_rgba(49,71,58,0.12)] overflow-hidden transition-all duration-200 flex flex-col justify-between"
                >
                  <div
                    onClick={() => setPreviewTemplate(tmpl)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setPreviewTemplate(tmpl);
                      }
                    }}
                    className="relative aspect-[1/1.32] bg-[#FAF8F5] overflow-hidden border-b border-[#E5EEEC] select-none cursor-pointer"
                  >
                    <div
                      data-resume-paper="true"
                      className="w-[794px] h-[1123px] origin-top-left pointer-events-none bg-[#FFFFFF] scale-[0.218] sm:scale-[0.38] lg:scale-[0.445]"
                    >
                      <CoverLetterTemplateRenderer
                        templateId={tmpl.id}
                        themeId={activeTheme}
                        data={{
                          ...DEFAULT_COVER_LETTER_DATA,
                          ...tmpl.sampleLetter,
                        }}
                        isThumbnail={true}
                      />
                    </div>

                    <div className="hidden sm:flex absolute inset-0 bg-[#28252D]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-150 items-center justify-center">
                      <span className="px-4 py-2 rounded-full bg-[#FFFFFF] text-[#28252D] text-xs font-bold shadow-md inline-flex items-center gap-1.5">
                        <HugeiconsIcon icon={EyeIcon} size={14} className="text-[#5F4A8B]" />
                        <span>Preview</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="text-xs sm:text-sm font-bold text-[#28252D] truncate m-0">
                        {tmpl.name}
                      </h2>
                      <p className="text-[10px] sm:text-xs text-[#7E778B] truncate mt-0.5 m-0">
                        {tmpl.isPremium ? "Pro" : "Free"} · {tmpl.atsScore}% ATS
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleUseTemplate(tmpl.id)}
                      className="h-7 sm:h-8 px-2.5 sm:px-3.5 rounded-full bg-[#5F4A8B] hover:bg-[#49376F] text-[#FFFFFF] text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Use</span>
                      <HugeiconsIcon icon={ArrowRight01Icon} size={12} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] max-w-md mx-auto my-8 space-y-3">
            <p className="text-sm font-bold text-[#28252D] m-0">No matching cover letters</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
                setThemeOverride("default");
              }}
              className="px-4 h-9 rounded-full bg-[#5F4A8B] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              Show All Templates
            </button>
          </div>
        )}
      </main>

      <AnimatePresence>
        {previewTemplate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={previewTemplate.name}
            className="fixed inset-0 z-50 bg-[#28252D]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setPreviewTemplate(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="bg-[#FFFFFF] rounded-3xl border border-[#E6E1EC] max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-[#E5EEEC] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <h2 className="text-base sm:text-lg font-bold text-[#28252D] m-0 truncate">
                    {previewTemplate.name}
                  </h2>
                  <span className="text-xs font-semibold text-[#1E7A55] bg-[#E3F4EC] px-2.5 py-0.5 rounded-full shrink-0">
                    {previewTemplate.atsScore}% ATS
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewTemplate(null)}
                  className="w-8 h-8 rounded-full bg-[#FAF8F5] text-[#7E778B] hover:text-[#28252D] flex items-center justify-center border border-[#E6E1EC] cursor-pointer"
                  aria-label="Close preview"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={15} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 text-left">
                <div className="lg:col-span-7 bg-[#F7F5F2] p-4 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E5EEEC]">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1.5 bg-[#FFFFFF] px-3 py-1.5 rounded-full border border-[#E6E1EC]">
                      <span className="text-[11px] font-semibold text-[#7E778B] mr-1">Color:</span>
                      {THEME_SWATCHES.map((sw) => {
                        const active = themeOverride === sw.id;
                        return (
                          <button
                            key={sw.id}
                            type="button"
                            onClick={() => setThemeOverride(sw.id)}
                            title={sw.label}
                            aria-label={`Color ${sw.label}`}
                            className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                              active
                                ? "scale-125 ring-2 ring-[#5F4A8B] ring-offset-1"
                                : "hover:scale-110"
                            }`}
                            style={{ backgroundColor: sw.color }}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={previewIndex <= 0}
                        onClick={() => {
                          if (previewIndex > 0) setPreviewTemplate(filteredTemplates[previewIndex - 1]);
                        }}
                        aria-label="Previous cover letter"
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] disabled:opacity-40 cursor-pointer"
                      >
                        <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
                      </button>
                      <button
                        type="button"
                        disabled={previewIndex < 0 || previewIndex >= filteredTemplates.length - 1}
                        onClick={() => {
                          if (previewIndex >= 0 && previewIndex < filteredTemplates.length - 1) {
                            setPreviewTemplate(filteredTemplates[previewIndex + 1]);
                          }
                        }}
                        aria-label="Next cover letter"
                        className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center text-[#28252D] disabled:opacity-40 cursor-pointer"
                      >
                        <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 flex items-center justify-center overflow-auto">
                    <div
                      data-resume-paper="true"
                      className="relative bg-[#FFFFFF] rounded-lg border border-[#E6E1EC] shadow-lg overflow-hidden shrink-0"
                      style={{ width: 430, height: 608 }}
                    >
                      <div
                        className="w-[794px] h-[1123px] origin-top-left pointer-events-none select-none bg-[#FFFFFF]"
                        style={{ transform: `scale(${430 / 794})` }}
                      >
                        <CoverLetterTemplateRenderer
                          templateId={previewTemplate.id}
                          themeId={resolveTheme(previewTemplate.defaultTheme)}
                          data={{
                            ...DEFAULT_COVER_LETTER_DATA,
                            ...previewTemplate.sampleLetter,
                          }}
                          isThumbnail={false}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 bg-[#FFFFFF]">
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-[#7E778B]">
                        {previewTemplate.layoutType}
                      </span>
                      <h3 className="text-2xl font-bold text-[#28252D] mt-1 mb-2">
                        {previewTemplate.name}
                      </h3>
                      <p className="text-sm text-[#43564B] leading-relaxed m-0">
                        {previewTemplate.description}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#FAF8F5] border border-[#E8DFF0] p-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#1E7A55]">
                        <HugeiconsIcon icon={Shield01Icon} size={15} />
                        <span>Verified for ATS Text Parsing</span>
                      </div>
                      <p className="text-xs text-[#7E778B] m-0">
                        Best for: {previewTemplate.recommendedFor}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleUseTemplate(previewTemplate.id)}
                    className="w-full h-12 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-[#FFFFFF] text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Use This Template</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <HirevixFooter />
    </div>
  );
}

export default function CoverLetterTemplatesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7F5F2] flex items-center justify-center text-sm font-semibold text-[#5F4A8B]">
          Loading Cover Letters...
        </div>
      }
    >
      <CoverLetterTemplatesContent />
    </Suspense>
  );
}
