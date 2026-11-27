"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  ArrowRight,
  Eye,
  CheckCircle2,
  ShieldCheck,
  Maximize2,
  X,
  ChevronRight,
  Star,
  FileText,
  RotateCcw,
  Briefcase,
  Building2,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import {
  COVER_LETTER_TEMPLATES_REGISTRY,
  CoverLetterTemplateMetadata,
} from "@/src/modules/templates/registry/cover-letter-registry";
import { CoverLetterTemplateRenderer } from "@/src/modules/templates/components/CoverLetterTemplateRenderer";
import { cn } from "@/lib/utils";

type CoverLetterCategory =
  | "all"
  | "executive"
  | "corporate"
  | "tech"
  | "startup"
  | "academic"
  | "creative";

type SortOption = "popular" | "ats" | "rating" | "name";

interface CategoryDefinition {
  id: CoverLetterCategory;
  label: string;
  description: string;
}

const CATEGORIES: CategoryDefinition[] = [
  { id: "all", label: "All Templates", description: "All 8 production-tested cover letter layouts" },
  { id: "corporate", label: "Corporate & Finance", description: "Conservative, highly structured formats for Fortune 500, banking, and consulting" },
  { id: "tech", label: "Tech & Engineering", description: "Metric-driven, systems-focused formats highlighting quantifiable wins" },
  { id: "executive", label: "Executive Leadership", description: "High-contrast, authoritative formats for VPs, Directors, and C-Suite leaders" },
  { id: "startup", label: "Startup & Scale-up", description: "High-velocity, value-first formats for fast-moving tech startups" },
  { id: "academic", label: "Academic & Research", description: "Dignified serif hierarchies for research scientists, fellows, and faculty" },
  { id: "creative", label: "Design & Product", description: "Expressive personal branding formats for UX leads, product designers, and creatives" },
];

export default function CoverLetterTemplatesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get("category") || "all") as CoverLetterCategory;

  const [activeCategory, setActiveCategory] = useState<CoverLetterCategory>(
    CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [previewTemplate, setPreviewTemplate] = useState<CoverLetterTemplateMetadata | null>(null);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && previewTemplate) {
        setPreviewTemplate(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewTemplate]);

  // Route to the Cover Letter Builder with template selection
  const handleUseTemplate = useCallback(
    (templateId: string) => {
      router.push(`/cover-letter?template=${encodeURIComponent(templateId)}`);
    },
    [router]
  );

  // Filter and sort templates
  const filteredTemplates = useMemo(() => {
    const list = COVER_LETTER_TEMPLATES_REGISTRY.filter((tmpl) => {
      const inCategory = activeCategory === "all" || tmpl.category === activeCategory;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return inCategory;

      const matchesQuery =
        tmpl.name.toLowerCase().includes(query) ||
        tmpl.layoutType.toLowerCase().includes(query) ||
        tmpl.recommendedFor.toLowerCase().includes(query) ||
        tmpl.industry.toLowerCase().includes(query) ||
        tmpl.tagline.toLowerCase().includes(query) ||
        tmpl.description.toLowerCase().includes(query);

      return inCategory && matchesQuery;
    });

    return list.sort((a, b) => {
      if (sortBy === "popular") return (b.uses || 0) - (a.uses || 0);
      if (sortBy === "ats") return (b.atsScore || 0) - (a.atsScore || 0);
      if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [activeCategory, searchQuery, sortBy]);

  const activeCategoryInfo = CATEGORIES.find((c) => c.id === activeCategory) || CATEGORIES[0];

  return (
    <div className="min-h-screen bg-white text-[#17143F] font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5] flex flex-col justify-between">
      <MarketingNavbar />

      <main id="main-content" className="flex-1 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-8 sm:py-12">
        {/* ── Breadcrumb Navigation ── */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#51607A] mb-8 font-medium">
          <Link href="/" className="hover:text-[#6941F5] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#51607A]/50" />
          <Link href="/templates" className="hover:text-[#6941F5] transition-colors">Templates</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#51607A]/50" />
          <span className="text-[#6941F5] font-semibold">Cover Letter Templates</span>
        </nav>

        {/* ── SECTION 3: TEMPLATE GALLERY HEADER ── */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-white border border-[#E9E2FF] p-6 sm:p-10 shadow-xs mb-10 text-left">
          <HomeHeroBackdrop />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0ECFF] border border-[#E9E2FF] text-[#6941F5] text-xs font-semibold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6941F5]" />
              <span>8 Enterprise Cover Letter Layouts</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#17143F] tracking-tight leading-tight m-0">
                  Make your introduction count.
                </h1>
                <p className="font-sans text-sm sm:text-base text-[#51607A] mt-3 leading-relaxed m-0">
                  Choose a professional cover letter design that helps communicate your experience, motivation and strengths. Structured for linear ATS parsing and human recruiter engagement, with zero generic filler.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleUseTemplate("cl-modern-executive")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all shadow-soft-sm cursor-pointer"
                >
                  <span>Open Cover Letter Builder</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: CATEGORY NAVIGATION & CONTROLS ── */}
        <div className="space-y-4 mb-8 text-left">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border",
                  activeCategory === cat.id
                    ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                    : "bg-white text-[#51607A] border-[#E9E2FF] hover:border-[#6941F5]/40 hover:bg-[#FAF8FF]"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search, Sort & Counter Bar */}
          <div className="p-4 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#51607A]">
                Showing <strong className="text-[#17143F] font-semibold">{filteredTemplates.length}</strong> of 8 cover letter designs
              </span>
              <span className="text-xs text-[#51607A]">·</span>
              <span className="text-xs text-[#6941F5] font-medium">{activeCategoryInfo.description}</span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Input */}
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-[#51607A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by role, style, or industry..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 pl-9 pr-3 rounded-xl bg-white border border-[#E9E2FF] text-xs text-[#17143F] placeholder:text-[#51607A] focus:outline-none focus:border-[#6941F5] focus:ring-2 focus:ring-[#6941F5]/10 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#51607A] hover:text-[#17143F]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs text-[#51607A] whitespace-nowrap font-medium hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-9 px-3 rounded-xl bg-white border border-[#E9E2FF] text-xs font-semibold text-[#17143F] focus:outline-none focus:border-[#6941F5] cursor-pointer"
                >
                  <option value="popular">Most Popular</option>
                  <option value="ats">Highest ATS Score</option>
                  <option value="rating">Top Candidate Rating</option>
                  <option value="name">Alphabetical (A-Z)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION 5: COVER LETTER TEMPLATE GALLERY GRID ── */}
        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 text-left">
            {filteredTemplates.map((tmpl) => (
              <div
                key={tmpl.id}
                className="group rounded-2xl bg-white border border-[#E9E2FF] overflow-hidden shadow-2xs hover:shadow-soft-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Document Sheet Canvas Container (Standard A4 Ratio 1:1.414) */}
                <div className="relative aspect-[1/1.414] bg-[#FAF8FF] overflow-hidden border-b border-[#E9E2FF] select-none">
                  {/* Scaled Live Render of the Cover Letter */}
                  <div
                    className="absolute top-0 left-0 origin-top-left pointer-events-none"
                    style={{
                      width: "794px",
                      minHeight: "1123px",
                      transform: "scale(0.38)",
                      transformOrigin: "top left",
                    }}
                  >
                    <CoverLetterTemplateRenderer
                      templateId={tmpl.id}
                      themeId={tmpl.defaultTheme}
                      isThumbnail={true}
                    />
                  </div>

                  {/* Status Pills */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 pointer-events-none z-10">
                    <div className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E9E2FF] shadow-2xs flex items-center gap-1.5 text-[11px] font-bold text-[#17143F]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      <span>ATS {tmpl.atsScore}%</span>
                    </div>
                  </div>

                  <div className="absolute top-3 right-3 pointer-events-none z-10">
                    <span
                      className={cn(
                        "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border",
                        tmpl.isPremium
                          ? "bg-[#17143F] text-white border-[#17143F]"
                          : "bg-white/95 backdrop-blur-xs text-[#6941F5] border-[#E9E2FF]"
                      )}
                    >
                      {tmpl.isPremium ? "Pro Tier" : "Free Plan"}
                    </span>
                  </div>

                  {/* Hover Floating Actions Overlay */}
                  <div className="absolute inset-0 bg-[#17143F]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px] p-3">
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(tmpl)}
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#17143F] text-xs font-semibold shadow-soft-sm flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#6941F5]" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUseTemplate(tmpl.id)}
                      className="px-3.5 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold shadow-soft-sm flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                    >
                      <span>Use</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Card Body & Metadata */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5]">
                        {tmpl.layoutType}
                      </span>
                      <div className="flex items-center gap-1 text-[11px] text-[#51607A]">
                        <Star className="w-3 h-3 text-[#F59E0B] fill-[#F59E0B]" />
                        <span className="font-semibold text-[#17143F]">{tmpl.rating}</span>
                        <span className="text-[10px] text-[#51607A]">({(tmpl.uses / 1000).toFixed(1)}k)</span>
                      </div>
                    </div>

                    <h3 className="font-display font-bold text-base text-[#17143F] m-0 group-hover:text-[#6941F5] transition-colors">
                      {tmpl.name}
                    </h3>

                    <p className="text-xs text-[#51607A] mt-1 leading-relaxed line-clamp-2">
                      {tmpl.tagline || tmpl.description}
                    </p>

                    <div className="mt-3 p-2.5 rounded-xl bg-[#FAF8FF] border border-[#E9E2FF] text-[11px] space-y-1">
                      <div className="flex justify-between items-baseline text-[#51607A]">
                        <span className="font-mono text-[10px] uppercase">Best For:</span>
                        <span className="font-semibold text-[#17143F] truncate max-w-[140px]">{tmpl.recommendedFor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-2 pt-3 mt-3 border-t border-[#E9E2FF]">
                    <button
                      type="button"
                      onClick={() => handleUseTemplate(tmpl.id)}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold flex items-center justify-center gap-1 transition-all shadow-2xs cursor-pointer"
                    >
                      <span>Use in Builder</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(tmpl)}
                      className="py-2 px-2.5 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#17143F] border border-[#E9E2FF] hover:border-[#6941F5] text-xs font-semibold flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
                      title={`Inspect ${tmpl.name}`}
                      aria-label={`Inspect ${tmpl.name}`}
                    >
                      <Eye className="w-3.5 h-3.5 text-[#6941F5]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="p-12 text-center rounded-2xl bg-[#FAF8FF] border border-dashed border-[#E9E2FF] max-w-xl mx-auto my-12 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#E9E2FF] text-[#51607A] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-lg text-[#17143F] m-0">No matching templates found</h3>
            <p className="text-xs text-[#51607A] max-w-md mx-auto leading-relaxed">
              We couldn&apos;t find any cover letter templates matching &ldquo;{searchQuery}&rdquo; in the {activeCategoryInfo.label} category.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-semibold transition-all cursor-pointer shadow-2xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset all filters</span>
              </button>
            </div>
          </div>
        )}

        {/* ── ATS INTEGRITY ASSURANCE ── */}
        <div className="mt-16 p-8 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] text-left">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-[#10B981]" />
            <span className="text-xs font-mono uppercase text-[#6941F5] tracking-wider font-bold">
              LETTER PARSER INTEGRITY STANDARD
            </span>
          </div>
          <h3 className="font-display font-bold text-lg text-[#17143F] mb-2">
            Metric-Anchored Introduction Without Text Parser Collisions
          </h3>
          <p className="text-xs text-[#51607A] leading-relaxed max-w-4xl m-0">
            Cover letters submitted to applicant tracking portals undergo optical character reading and entity extraction alongside resumes. Many third-party templates use complex sidebars or multi-column greeting grids that cause applicant contact records to corrupt. Every Hyrevix cover letter layout uses pure semantic text streams, verified typography margins, and standard contact anchoring.
          </p>
        </div>
      </main>

      {/* ── SECTION 4: TEMPLATE DETAIL & PREVIEW MODAL ── */}
      {previewTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cover-letter-preview-title"
          className="fixed inset-0 z-50 bg-[#17143F]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="bg-white rounded-3xl border border-[#E9E2FF] max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-[#E9E2FF] flex items-center justify-between text-left">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#F0ECFF] px-2.5 py-0.5 rounded-full border border-[#E9E2FF]">
                    {previewTemplate.categoryLabel}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#10B981] bg-[#F0FAF4] px-2.5 py-0.5 rounded-full border border-[#D0F0DE]">
                    ATS {previewTemplate.atsScore}%
                  </span>
                  <span className="text-xs text-[#51607A]">
                    · {previewTemplate.isPremium ? "Pro Tier" : "Free Plan"}
                  </span>
                </div>
                <h2 id="cover-letter-preview-title" className="font-display font-bold text-xl text-[#17143F] m-0">
                  {previewTemplate.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="w-9 h-9 rounded-xl bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#51607A] hover:text-[#17143F] flex items-center justify-center transition-colors border border-[#E9E2FF] cursor-pointer"
                aria-label="Close cover letter preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body: Left 55% Preview, Right 45% Specifications */}
            <div className="flex-1 overflow-y-auto p-6 bg-[#FAF8FF] grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-left">
              {/* Left Column: Live Rendered Document Sheet */}
              <div className="md:col-span-7 bg-white rounded-2xl border border-[#E9E2FF] shadow-soft-sm overflow-hidden relative aspect-[1/1.414]">
                <div
                  className="absolute top-0 left-0 origin-top-left pointer-events-none"
                  style={{
                    width: "794px",
                    minHeight: "1123px",
                    transform: "scale(0.55)",
                    transformOrigin: "top left",
                  }}
                >
                  <CoverLetterTemplateRenderer
                    templateId={previewTemplate.id}
                    themeId={previewTemplate.defaultTheme}
                    isThumbnail={false}
                  />
                </div>
              </div>

              {/* Right Column: Specifications & Actions */}
              <div className="md:col-span-5 space-y-4">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#6941F5] font-bold mb-1">
                    Design Characteristics
                  </h4>
                  <p className="text-xs text-[#51607A] leading-relaxed m-0">
                    {previewTemplate.description}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#E9E2FF] text-xs space-y-2.5">
                  <div className="flex justify-between text-[#51607A]">
                    <span>Page Count:</span>
                    <strong className="text-[#17143F]">1 Page (Standard A4)</strong>
                  </div>
                  <div className="flex justify-between text-[#51607A]">
                    <span>Layout Type:</span>
                    <strong className="text-[#17143F]">{previewTemplate.layoutType}</strong>
                  </div>
                  <div className="flex justify-between text-[#51607A]">
                    <span>Recommended For:</span>
                    <span className="font-semibold text-[#17143F] text-right truncate max-w-[170px]">
                      {previewTemplate.recommendedFor}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#51607A]">
                    <span>Industry Scope:</span>
                    <strong className="text-[#17143F]">{previewTemplate.industry}</strong>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-[#51607A] font-bold">
                    Parser Compliance Checklist
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {["Workday", "Greenhouse", "Taleo", "Lever", "iCIMS"].map((engine) => (
                      <span
                        key={engine}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E9E2FF] text-[11px] font-mono text-[#17143F]"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                        <span>{engine}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Primary Action Button */}
                <div className="pt-4 border-t border-[#E9E2FF] space-y-2">
                  <button
                    type="button"
                    onClick={() => handleUseTemplate(previewTemplate.id)}
                    className="w-full py-3 px-4 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-soft-sm cursor-pointer"
                  >
                    <span>Use {previewTemplate.name} in Builder</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewTemplate(null)}
                    className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#51607A] text-xs font-semibold border border-[#E9E2FF] transition-colors cursor-pointer"
                  >
                    Return to Gallery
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
