"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  CheckCircle2,
  FileText,
  FileCode,
  Briefcase,
  Share2,
  SlidersHorizontal,
  Maximize2,
  X,
  Sparkles,
  Layers,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { COVER_LETTER_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/cover-letter-registry";
import {
  CoverLetterTemplateRenderer,
  DEFAULT_COVER_LETTER_DATA,
} from "@/src/modules/templates/components/CoverLetterTemplateRenderer";
import { JOB_DESCRIPTIONS_REGISTRY } from "@/src/modules/templates/registry/job-descriptions-registry";
import { PERSONAL_BRANDING_REGISTRY } from "@/src/modules/templates/registry/personal-branding-registry";
import { cn } from "@/lib/utils";

export type DocumentClass = "all" | "resume" | "cover-letter" | "job-description" | "branding";
export type StyleCategory = "all" | "minimal" | "executive" | "technical" | "modern" | "academic";
export type SortOption = "recommended" | "name" | "ats";

export interface UnifiedTemplateItem {
  id: string;
  type: "resume" | "cover-letter" | "job-description" | "branding";
  typeLabel: string;
  name: string;
  category: string;
  categoryLabel: string;
  style: string;
  atsScore?: number;
  description: string;
  tagline?: string;
  recommendedFor?: string;
  industry?: string;
  defaultTheme?: string;
  salary?: string;
  wordCount?: string;
  targetRoute: string;
  rawItem: any;
}

const THEME_SWATCHES = [
  { id: "default", label: "Original", color: "#5B3FD9" },
  { id: "royal", label: "Violet", color: "#6941F5" },
  { id: "burgundy", label: "Burgundy", color: "#881337" },
  { id: "navy", label: "Obsidian", color: "#17143F" },
  { id: "emerald", label: "Emerald", color: "#059669" },
] as const;

export default function TemplatesHubPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<DocumentClass>("all");
  const [selectedStyle, setSelectedStyle] = useState<StyleCategory>("all");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [themeOverride, setThemeOverride] = useState<string>("default");
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [previewItem, setPreviewItem] = useState<UnifiedTemplateItem | null>(null);

  const unifiedCatalog = useMemo<UnifiedTemplateItem[]>(() => {
    const list: UnifiedTemplateItem[] = [];

    RESUME_TEMPLATES_REGISTRY.forEach((t) => {
      let style: string = "modern";
      if (t.categories?.includes("minimal") || t.id.includes("classic")) style = "minimal";
      else if (t.categories?.includes("executive") || t.category === "executive") style = "executive";
      else if (t.categories?.includes("technical") || t.category === "technical") style = "technical";
      else if (t.categories?.includes("academic") || t.category === "academic") style = "academic";

      list.push({
        id: t.id,
        type: "resume",
        typeLabel: "Resume",
        name: t.name,
        category: t.category,
        categoryLabel: t.categoryLabel || t.category,
        style,
        atsScore: t.atsScore,
        description: t.tagline || t.recommendedFor || t.aiMatchReason || t.name,
        tagline: t.tagline,
        recommendedFor: t.recommendedFor,
        industry: t.industry,
        defaultTheme: t.defaultTheme || "burgundy",
        targetRoute: `/resume/builder?template=${t.id}`,
        rawItem: t,
      });
    });

    COVER_LETTER_TEMPLATES_REGISTRY.forEach((cl) => {
      let style: string = "modern";
      if (cl.category === "corporate") style = "minimal";
      else if (cl.category === "executive") style = "executive";
      else if (cl.category === "tech") style = "technical";
      else if (cl.category === "academic") style = "academic";

      list.push({
        id: cl.id,
        type: "cover-letter",
        typeLabel: "Cover Letter",
        name: cl.name,
        category: cl.category,
        categoryLabel: cl.categoryLabel,
        style,
        atsScore: cl.atsScore,
        description: cl.tagline || cl.description,
        tagline: cl.tagline,
        recommendedFor: cl.recommendedFor,
        industry: cl.industry,
        defaultTheme: cl.defaultTheme || "burgundy",
        targetRoute: `/cover-letter?template=${cl.id}`,
        rawItem: cl,
      });
    });

    JOB_DESCRIPTIONS_REGISTRY.forEach((jd) => {
      let style: string = "technical";
      if (jd.category === "business" || jd.category === "finance") style = "executive";
      else if (jd.category === "operations") style = "minimal";

      list.push({
        id: jd.id,
        type: "job-description",
        typeLabel: "JD Spec",
        name: jd.title,
        category: jd.category,
        categoryLabel: jd.categoryLabel,
        style,
        description: jd.summary,
        recommendedFor: `${jd.level} · ${jd.department}`,
        industry: jd.department,
        salary: jd.salaryBenchmark?.inr,
        targetRoute: `/resume/tailor`,
        rawItem: jd,
      });
    });

    PERSONAL_BRANDING_REGISTRY.forEach((pb) => {
      list.push({
        id: pb.id,
        type: "branding",
        typeLabel: "Branding",
        name: pb.name,
        category: pb.subcategory,
        categoryLabel: pb.subcategoryLabel,
        style: "modern",
        description: pb.tagline || pb.description,
        recommendedFor: pb.recommendedFor,
        wordCount: pb.wordCountEstimate,
        targetRoute: `/templates/professional-branding`,
        rawItem: pb,
      });
    });

    return list;
  }, []);

  const filteredCatalog = useMemo(() => {
    let result = [...unifiedCatalog];

    if (selectedType !== "all") {
      result = result.filter((item) => item.type === selectedType);
    }

    if (selectedStyle !== "all") {
      result = result.filter((item) => item.style === selectedStyle);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.recommendedFor?.toLowerCase().includes(q) ||
          item.industry?.toLowerCase().includes(q)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "ats") {
      result.sort((a, b) => (b.atsScore || 0) - (a.atsScore || 0));
    }

    return result;
  }, [unifiedCatalog, selectedType, selectedStyle, searchQuery, sortBy]);

  // Reset pagination whenever filters change
  useEffect(() => {
    setVisibleCount(8);
  }, [selectedType, selectedStyle, searchQuery, sortBy]);

  const visibleItems = useMemo(
    () => filteredCatalog.slice(0, visibleCount),
    [filteredCatalog, visibleCount]
  );

  const activeModalIndex = useMemo(() => {
    if (!previewItem) return -1;
    return filteredCatalog.findIndex((i) => i.id === previewItem.id);
  }, [previewItem, filteredCatalog]);

  const handleNextPreview = () => {
    if (activeModalIndex >= 0 && activeModalIndex < filteredCatalog.length - 1) {
      setPreviewItem(filteredCatalog[activeModalIndex + 1]);
    }
  };

  const handlePrevPreview = () => {
    if (activeModalIndex > 0) {
      setPreviewItem(filteredCatalog[activeModalIndex - 1]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!previewItem) return;
      if (e.key === "Escape") setPreviewItem(null);
      if (e.key === "ArrowRight") handleNextPreview();
      if (e.key === "ArrowLeft") handlePrevPreview();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewItem, activeModalIndex, filteredCatalog]);

  const resolveTheme = (defaultTheme?: string) =>
    themeOverride === "default" ? defaultTheme || "burgundy" : themeOverride;

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5] overflow-x-clip">
      <MarketingNavbar />

      <main className="flex-1">
        {/* ── 01. ARCHITECTURAL LUXURY GALLERY HERO ── */}
        <section className="relative isolate py-10 sm:py-14 overflow-hidden bg-white border-b border-[#E6E1F5]">
          <HomeHeroBackdrop mode="mesh" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4 text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#CBD5E1] text-[#0F172A] font-mono text-[11px] font-bold uppercase tracking-wider">
                  <span>Recruiter-Approved Formats</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight text-[#0F172A] leading-[1.12] m-0 font-display flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span>RESUME</span>
                  <span className="relative inline-block px-3 py-0.5 border-[1.5px] border-[#2563EB] bg-white/90 backdrop-blur-2xs">
                    {/* Designer Corner Selection Handles */}
                    <span className="w-2 h-2 bg-white border-[1.5px] border-[#2563EB] absolute -top-1 -left-1" />
                    <span className="w-2 h-2 bg-white border-[1.5px] border-[#2563EB] absolute -top-1 -right-1" />
                    <span className="w-2 h-2 bg-white border-[1.5px] border-[#2563EB] absolute -bottom-1 -left-1" />
                    <span className="w-2 h-2 bg-white border-[1.5px] border-[#2563EB] absolute -bottom-1 -right-1" />
                    <span className="bg-gradient-to-r from-[#0F172A] via-[#2563EB] to-[#0D9488] bg-clip-text text-transparent">
                      TEMPLATES
                    </span>
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-[#47545B] leading-relaxed max-w-2xl m-0">
                  Start with an ATS-verified layout and customize fonts, section hierarchy, and accents inside the live A4 studio across {unifiedCatalog.length} recruiter-ready formats.
                </p>

                {/* Mobile-Safe Search Input */}
                <div className="max-w-xl relative flex items-center">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search templates by name or role..."
                    className="w-full h-11 pl-10 pr-10 rounded-[10px] bg-white border border-[#E4E4EA] focus:border-[#5B3FD9] focus:outline-none text-xs sm:text-sm text-[#09090B] placeholder:text-[#71717A] shadow-2xs"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 text-[#71717A] hover:text-[#09090B] p-1 cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Single-Row Scrollable Category Switcher */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                  {[
                    { id: "all", label: "All Formats", count: unifiedCatalog.length, icon: Layers },
                    { id: "resume", label: "Resumes", count: RESUME_TEMPLATES_REGISTRY.length, icon: FileText },
                    { id: "cover-letter", label: "Cover Letters", count: COVER_LETTER_TEMPLATES_REGISTRY.length, icon: FileCode },
                    { id: "job-description", label: "JD Specs", count: JOB_DESCRIPTIONS_REGISTRY.length, icon: Briefcase },
                    { id: "branding", label: "Branding", count: PERSONAL_BRANDING_REGISTRY.length, icon: Share2 },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = selectedType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedType(tab.id as DocumentClass)}
                        className={cn(
                          "px-3.5 py-2 min-h-[40px] rounded-[9px] text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer transition-all border",
                          active
                            ? "bg-[#0F172A] text-white border-[#0F172A] shadow-xs"
                            : "bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:bg-[#F8FAFC]"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                        <span
                          className={cn(
                            "text-[10px] font-mono px-1.5 py-0.2 rounded-md",
                            active ? "bg-white/20 text-white" : "bg-[#F4F4F7] text-[#3F3F46]"
                          )}
                        >
                          {tab.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Primary Action Shortcut */}
                <div className="pt-1 lg:hidden">
                  <Link
                    href="/resume/builder"
                    className="w-full min-h-[46px] py-3 px-4 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold flex items-center justify-center gap-1.5 no-underline transition-colors shadow-[0_6px_18px_rgba(128,100,216,0.28)]"
                  >
                    <span>Open Blank Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Quick Feature Strip */}
              <div className="lg:col-span-4 hidden lg:block">
                <div className="p-5 rounded-2xl bg-white border border-[#E4E4EA] shadow-[0_1px_2px_rgba(9,9,11,0.04)] space-y-3 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-semibold uppercase text-[#71717A]">
                      Parser Quality Guarantee
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-mono text-[10px] font-semibold border border-emerald-200">
                      98% ATS Safe
                    </span>
                  </div>
                  <div className="space-y-2 text-xs text-[#3F3F46]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Exact A4 vector coordinates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Workday, Greenhouse &amp; Taleo verified</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>Instant sync into Resume Builder</span>
                    </div>
                  </div>
                  <Link
                    href="/resume/builder"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold flex items-center justify-center gap-1.5 no-underline transition-colors shadow-[0_6px_18px_rgba(128,100,216,0.28)]"
                  >
                    <span>Open Blank Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02. IMMEDIATE FILTERABLE & PAGINATED TEMPLATE GALLERY ── */}
        <section id="template-explorer" className="py-7 sm:py-10 bg-hirevix-dotted border-t border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Compact Toolbar: Style Pills, Theme Swatches & Sort */}
            <div className="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Style Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#64748B] shrink-0 mr-1" />
                {[
                  { id: "all", label: "All Styles" },
                  { id: "minimal", label: "Minimal" },
                  { id: "executive", label: "Executive" },
                  { id: "technical", label: "Technical" },
                  { id: "modern", label: "Modern" },
                  { id: "academic", label: "Academic" },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedStyle(s.id as StyleCategory)}
                    className={cn(
                      "px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all",
                      selectedStyle === s.id
                        ? "bg-[#0F172A] text-white shadow-2xs"
                        : "bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A]"
                    )}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Theme Swatch + Sort + Count */}
              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold text-[#475569]">Accent:</span>
                  {THEME_SWATCHES.map((sw) => (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setThemeOverride(sw.id)}
                      title={sw.label}
                      aria-label={`Preview ${sw.label} accent`}
                      className={cn(
                        "w-7 h-7 sm:w-5 sm:h-5 rounded-full cursor-pointer transition-transform border-2",
                        themeOverride === sw.id
                          ? "border-[#0F172A] scale-110"
                          : "border-white shadow-2xs"
                      )}
                      style={{ backgroundColor: sw.color }}
                    />
                  ))}
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-bold text-[#17143F] focus:outline-none cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="name">Name (A–Z)</option>
                  <option value="ats">Highest ATS Score</option>
                </select>

                <span className="text-xs font-mono font-bold text-[#51607A]">
                  {visibleItems.length}/{filteredCatalog.length}
                </span>
              </div>
            </div>

            {/* Template Grid */}
            {visibleItems.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 text-left">
                  {visibleItems.map((item) => (
                    <div
                      key={item.id}
                      className="group rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#94A3B8] transition-all flex flex-col justify-between"
                    >
                      {/* Clean Metadata Top Strip (no floating badges covering resume typography) */}
                      <div className="px-3.5 py-2 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono font-bold text-[#059669]">
                          {item.atsScore ? `ATS ${item.atsScore}%` : "VERIFIED"}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E2E8F0] text-[9px] font-bold uppercase text-[#2563EB]">
                          {item.typeLabel}
                        </span>
                      </div>

                      <div className="relative aspect-[1/1.28] bg-white overflow-hidden border-b border-[#E2E8F0] select-none flex justify-center">
                        {item.type === "resume" && (
                          <div
                            className="origin-top pointer-events-none transition-transform duration-300 group-hover:scale-[0.38]"
                            style={{
                              width: "794px",
                              minHeight: "1123px",
                              transform: "scale(0.36)",
                              transformOrigin: "top center",
                            }}
                          >
                            <ResumeTemplateRenderer
                              data={DEFAULT_RESUME_DATA}
                              templateId={item.id}
                              themeId={resolveTheme(item.defaultTheme)}
                              isThumbnail={true}
                            />
                          </div>
                        )}

                        {item.type === "cover-letter" && (
                          <div
                            className="origin-top pointer-events-none transition-transform duration-300 group-hover:scale-[0.38]"
                            style={{
                              width: "794px",
                              minHeight: "1123px",
                              transform: "scale(0.36)",
                              transformOrigin: "top center",
                            }}
                          >
                            <CoverLetterTemplateRenderer
                              data={DEFAULT_COVER_LETTER_DATA}
                              templateId={item.id}
                              themeId={resolveTheme(item.defaultTheme)}
                              isThumbnail={true}
                            />
                          </div>
                        )}

                        {item.type === "job-description" && (
                          <div className="p-4 text-xs space-y-2 w-full h-full flex flex-col justify-between bg-white">
                            <div>
                              <div className="text-[10px] font-bold text-[#6941F5] uppercase tracking-wider">
                                {item.rawItem.department}
                              </div>
                              <h4 className="font-bold text-sm text-[#17143F] mt-1 m-0">{item.name}</h4>
                              <div className="text-[11px] text-emerald-700 font-semibold mt-1">{item.salary}</div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-[#FAF8FF] border border-[#E9E2FF] text-[10px] text-[#3B3558] line-clamp-4 leading-relaxed">
                              {item.description}
                            </div>
                          </div>
                        )}

                        {item.type === "branding" && (
                          <div className="p-4 text-xs space-y-2 w-full h-full flex flex-col justify-between bg-white">
                            <div>
                              <div className="text-[10px] font-bold text-[#6941F5] uppercase tracking-wider">
                                {item.categoryLabel}
                              </div>
                              <h4 className="font-bold text-sm text-[#17143F] mt-1 m-0">{item.name}</h4>
                              <div className="text-[11px] text-[#51607A] mt-1">{item.wordCount}</div>
                            </div>
                            <div className="p-2.5 rounded-lg bg-[#FAF8FF] border border-[#E9E2FF] text-[10.5px] text-[#3B3558] font-mono line-clamp-4 leading-relaxed">
                              {item.rawItem.contentTemplate || item.description}
                            </div>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-[#17143F]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px]">
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            className="px-3.5 py-2 rounded-xl bg-white text-[#17143F] text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
                          >
                            <Maximize2 className="w-3.5 h-3.5 text-[#6941F5]" />
                            <span>Preview</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-sm font-bold text-[#17143F] m-0 truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#51607A] mt-1 m-0 line-clamp-2 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="mt-3 pt-3 border-t border-[#E9E2FF] flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setPreviewItem(item)}
                            className="text-xs font-bold text-[#51607A] hover:text-[#6941F5] cursor-pointer"
                          >
                            Details
                          </button>
                          <Link
                            href={item.targetRoute}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold no-underline transition-colors"
                          >
                            <span>Use</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination Controls */}
                {visibleCount < filteredCatalog.length && (
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + 8)}
                      className="px-5 py-2.5 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold shadow-xs cursor-pointer transition-all"
                    >
                      Load More ({filteredCatalog.length - visibleCount} remaining)
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredCatalog.length)}
                      className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-bold text-[#17143F] cursor-pointer transition-all"
                    >
                      Show All ({filteredCatalog.length})
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="p-10 text-center rounded-2xl bg-white border border-[#E9E2FF] max-w-md mx-auto space-y-3">
                <Search className="w-7 h-7 text-[#6941F5] mx-auto" />
                <h3 className="text-base font-bold text-[#17143F] m-0">No matching templates</h3>
                <p className="text-xs text-[#51607A] m-0">
                  Reset filters to browse all {unifiedCatalog.length} templates.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedType("all");
                    setSelectedStyle("all");
                  }}
                  className="px-4 py-2 rounded-xl bg-[#6941F5] text-white text-xs font-bold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Template Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#17143F]/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#E9E2FF] shadow-2xl p-4 sm:p-7 relative text-left">
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FAF8FF] text-[#51607A] hover:text-[#17143F] flex items-center justify-center cursor-pointer z-10"
              aria-label="Close Preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-6 bg-[#FAF8FF] rounded-2xl p-4 border border-[#E9E2FF] flex flex-col items-center relative">
                <div className="w-full flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrevPreview}
                      disabled={activeModalIndex <= 0}
                      className="p-1.5 rounded-lg bg-white border border-[#E9E2FF] text-[#17143F] disabled:opacity-30 cursor-pointer"
                      aria-label="Previous template"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPreview}
                      disabled={activeModalIndex >= filteredCatalog.length - 1}
                      className="p-1.5 rounded-lg bg-white border border-[#E9E2FF] text-[#17143F] disabled:opacity-30 cursor-pointer"
                      aria-label="Next template"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#51607A]">
                    {activeModalIndex + 1} / {filteredCatalog.length}
                  </span>
                </div>

                <div className="relative aspect-[1/1.414] bg-white rounded shadow-sm overflow-hidden w-[280px] sm:w-[310px]">
                  {previewItem.type === "resume" && (
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.39)",
                        transformOrigin: "top left",
                      }}
                    >
                      <ResumeTemplateRenderer
                        data={DEFAULT_RESUME_DATA}
                        templateId={previewItem.id}
                        themeId={resolveTheme(previewItem.defaultTheme)}
                        isThumbnail={false}
                      />
                    </div>
                  )}

                  {previewItem.type === "cover-letter" && (
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.39)",
                        transformOrigin: "top left",
                      }}
                    >
                      <CoverLetterTemplateRenderer
                        data={DEFAULT_COVER_LETTER_DATA}
                        templateId={previewItem.id}
                        themeId={resolveTheme(previewItem.defaultTheme)}
                        isThumbnail={false}
                      />
                    </div>
                  )}

                  {previewItem.type === "job-description" && (
                    <div className="p-5 text-xs space-y-3 h-full overflow-y-auto">
                      <div className="text-[10px] font-bold text-[#6941F5] uppercase">
                        {previewItem.rawItem.department}
                      </div>
                      <h3 className="font-bold text-base text-[#17143F] m-0">{previewItem.name}</h3>
                      <div className="text-xs text-emerald-700 font-bold">{previewItem.salary}</div>
                      <p className="text-xs text-[#3B3558] leading-relaxed">{previewItem.description}</p>
                    </div>
                  )}

                  {previewItem.type === "branding" && (
                    <div className="p-5 text-xs space-y-3 h-full overflow-y-auto">
                      <div className="text-[10px] font-bold text-[#6941F5] uppercase">
                        {previewItem.categoryLabel}
                      </div>
                      <h3 className="font-bold text-base text-[#17143F] m-0">{previewItem.name}</h3>
                      <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-mono text-[#3B3558] leading-relaxed">
                        {previewItem.rawItem.contentTemplate || previewItem.description}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E9E2FF] text-xs font-bold text-[#6941F5]">
                    {previewItem.typeLabel}
                  </span>
                  {previewItem.atsScore && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-mono font-bold">
                      ATS {previewItem.atsScore}%
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-extrabold text-[#17143F] m-0">
                  {previewItem.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#51607A] leading-relaxed m-0">
                  {previewItem.description}
                </p>

                <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-1.5 text-xs text-[#3B3558]">
                  <div><strong>Category:</strong> {previewItem.categoryLabel}</div>
                  <div><strong>Style:</strong> {previewItem.style}</div>
                  {previewItem.recommendedFor && (
                    <div><strong>Best For:</strong> {previewItem.recommendedFor}</div>
                  )}
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <Link
                    href={previewItem.targetRoute}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-[#8064D8] hover:bg-[#6C4EC7] text-white text-xs font-bold text-center no-underline"
                  >
                    Use This Template →
                  </Link>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="py-2.5 px-4 rounded-xl border border-[#E9E2FF] text-xs font-bold text-[#51607A] cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <HirevixFooter />
    </div>
  );
}
