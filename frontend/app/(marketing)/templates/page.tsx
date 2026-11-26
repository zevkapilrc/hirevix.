"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  FileCode,
  Briefcase,
  Share2,
  SlidersHorizontal,
  Maximize2,
  X,
  Check,
  Copy,
  ChevronLeft,
  DollarSign,
  MapPin,
  Clock,
  Sparkles,
  Layers,
  Compass,
  Award,
  Zap,
  Tag,
  ExternalLink,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HeroPatternOverlay } from "@/src/components/ui/HeroPatternOverlay";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { TemplateMetadata, DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import {
  COVER_LETTER_TEMPLATES_REGISTRY,
  CoverLetterTemplateMetadata,
} from "@/src/modules/templates/registry/cover-letter-registry";
import {
  CoverLetterTemplateRenderer,
  DEFAULT_COVER_LETTER_DATA,
} from "@/src/modules/templates/components/CoverLetterTemplateRenderer";
import {
  JOB_DESCRIPTIONS_REGISTRY,
  JobDescriptionTemplate,
} from "@/src/modules/templates/registry/job-descriptions-registry";
import {
  PERSONAL_BRANDING_REGISTRY,
  PersonalBrandingTemplate,
} from "@/src/modules/templates/registry/personal-branding-registry";
import { cn } from "@/lib/utils";

// ── UNIFIED TEMPLATE ITEM DEFINITION ──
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

export default function TemplatesHubPage() {
  const router = useRouter();

  // ── FILTER & SEARCH STATES ──
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<DocumentClass>("all");
  const [selectedStyle, setSelectedStyle] = useState<StyleCategory>("all");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  // ── MODAL PREVIEW STATE ──
  const [previewItem, setPreviewItem] = useState<UnifiedTemplateItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // ── 1. ASSEMBLE UNIFIED TEMPLATES CATALOG ──
  const unifiedCatalog = useMemo<UnifiedTemplateItem[]>(() => {
    const list: UnifiedTemplateItem[] = [];

    // 1. Resumes (15 templates)
    RESUME_TEMPLATES_REGISTRY.forEach((t) => {
      let style: string = "modern";
      if (t.categories?.includes("minimal") || t.id.includes("classic")) style = "minimal";
      else if (t.categories?.includes("executive") || t.category === "executive") style = "executive";
      else if (t.categories?.includes("technical") || t.category === "technical") style = "technical";
      else if (t.categories?.includes("academic") || t.category === "academic") style = "academic";

      list.push({
        id: t.id,
        type: "resume",
        typeLabel: "Resume Template",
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

    // 2. Cover Letters (8 templates)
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

    // 3. Job Descriptions (8+ templates)
    JOB_DESCRIPTIONS_REGISTRY.forEach((jd) => {
      let style: string = "technical";
      if (jd.category === "business" || jd.category === "finance") style = "executive";
      else if (jd.category === "operations") style = "minimal";

      list.push({
        id: jd.id,
        type: "job-description",
        typeLabel: "Job Description",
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

    // 4. Professional Branding (Personal branding & bio templates)
    PERSONAL_BRANDING_REGISTRY.forEach((pb) => {
      list.push({
        id: pb.id,
        type: "branding",
        typeLabel: "Professional Branding",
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

  // ── 2. FILTER & SORT LOGIC ──
  const filteredCatalog = useMemo(() => {
    let result = [...unifiedCatalog];

    // Filter by Document Type
    if (selectedType !== "all") {
      result = result.filter((item) => item.type === selectedType);
    }

    // Filter by Style Category
    if (selectedStyle !== "all") {
      result = result.filter((item) => item.style === selectedStyle);
    }

    // Filter by Search Query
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

    // Sort
    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "ats") {
      result.sort((a, b) => (b.atsScore || 0) - (a.atsScore || 0));
    }

    return result;
  }, [unifiedCatalog, selectedType, selectedStyle, searchQuery, sortBy]);

  // ── MODAL NEXT / PREVIOUS NAVIGATION ──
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

  // Keyboard navigation for preview modal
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

  // Copy helper
  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-[#1B1535] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#5B3FD9] overflow-x-clip">
      {/* ── PROTECTED MARKETING NAVBAR (PRESERVED UNTOUCHED) ── */}
      <MarketingNavbar />

      <main className="flex-1">
        {/* ═══════════════════════════════════════════════════════════════
            SECTION 01 — HERO SECTION
            - Headline: "The Right Template Changes Everything."
            - Supporting: "Discover thoughtfully designed career documents that
              help you present your experience, communicate your value and build
              a stronger professional identity."
            - Functional Search Input: "Search resumes, cover letters, job descriptions..."
            - 4 Category Shortcuts: Resume, Cover Letter, Job Description, Branding
            - Authentic Overlapping Document Showcase Visual in Code
            - HeroPatternOverlay calibrated background
        ═══════════════════════════════════════════════════════════════ */}
        <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#FFFFFF] to-[#FAF8FF] border-b border-[#E7E3F5]">
          <HeroPatternOverlay opacity={0.16} />

          {/* Ambient Lighting */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-gradient-to-b from-[#5B3FD9]/10 via-[#FAF8FF]/40 to-transparent blur-3xl pointer-events-none -z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs text-[#6B6585] mb-8 font-medium">
              <Link href="/" className="hover:text-[#5B3FD9] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#6B6585]" />
              <span className="text-[#5B3FD9] font-bold">Document Template Marketplace</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Headline, Search & Category Shortcuts */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Eyebrow Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-[#5B3FD9]" />
                  <span>Hyrevix Career Document Marketplace</span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1B1535] leading-[1.12] m-0">
                  The Right Template Changes Everything.
                </h1>

                {/* Supporting Description */}
                <p className="text-lg sm:text-xl text-[#3B3558] leading-relaxed max-w-2xl m-0 font-normal">
                  Discover thoughtfully designed career documents that help you present your experience, communicate your value and build a stronger professional identity.
                </p>

                {/* Functional Template Search Input */}
                <div className="pt-2 max-w-xl">
                  <div className="relative flex items-center">
                    <Search className="w-5 h-5 text-[#5B3FD9] absolute left-4 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search resumes, cover letters, job descriptions..."
                      className="w-full h-13 pl-12 pr-12 rounded-2xl bg-white border-2 border-[#E7E3F5] focus:border-[#5B3FD9] focus:outline-none text-sm text-[#1B1535] placeholder:text-[#6B6585] shadow-sm transition-all"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-4 text-[#6B6585] hover:text-[#1B1535] p-1 cursor-pointer"
                        aria-label="Clear Search"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Primary Category Shortcuts */}
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("resume");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] hover:border-[#5B3FD9] text-xs font-bold text-[#1B1535] hover:text-[#5B3FD9] transition-all flex items-center gap-2 shadow-2xs cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#5B3FD9]" />
                    <span>Resume Templates</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#FAF8FF] text-[#5B3FD9] border border-[#E7E3F5]">15</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("cover-letter");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] hover:border-[#5B3FD9] text-xs font-bold text-[#1B1535] hover:text-[#5B3FD9] transition-all flex items-center gap-2 shadow-2xs cursor-pointer"
                  >
                    <FileCode className="w-3.5 h-3.5 text-[#5B3FD9]" />
                    <span>Cover Letter Templates</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#FAF8FF] text-[#5B3FD9] border border-[#E7E3F5]">8</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("job-description");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] hover:border-[#5B3FD9] text-xs font-bold text-[#1B1535] hover:text-[#5B3FD9] transition-all flex items-center gap-2 shadow-2xs cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#5B3FD9]" />
                    <span>Job Description Templates</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#FAF8FF] text-[#5B3FD9] border border-[#E7E3F5]">8</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("branding");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] hover:border-[#5B3FD9] text-xs font-bold text-[#1B1535] hover:text-[#5B3FD9] transition-all flex items-center gap-2 shadow-2xs cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#5B3FD9]" />
                    <span>Professional Branding</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[#FAF8FF] text-[#5B3FD9] border border-[#E7E3F5]">4</span>
                  </button>
                </div>

                {/* Trust Verification Bar */}
                <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-[#6B6585]">
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Exact A4 vector coordinates</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Zero multi-column text clipping</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>Instant editor synchronization</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual Overlapping Document Showcase */}
              <div className="lg:col-span-5 relative flex items-center justify-center overflow-hidden py-4 max-w-full">
                <div className="relative w-full max-w-[340px] sm:max-w-[460px] h-[380px] sm:h-[480px]">
                  {/* Decorative Ambient Aura */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-[#5B3FD9]/15 via-transparent to-[#FAF8FF] rounded-3xl blur-2xl pointer-events-none" />

                  {/* Document 1: Ivy League (Back Left, tilt -5deg) */}
                  <div
                    className="absolute top-4 left-0 w-[240px] sm:w-[260px] aspect-[1/1.414] bg-white rounded-xl shadow-lg border border-[#E7E3F5] overflow-hidden transform -rotate-6 transition-transform hover:rotate-0 duration-300 pointer-events-none select-none z-10"
                  >
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.32)",
                        transformOrigin: "top left",
                      }}
                    >
                      <ResumeTemplateRenderer
                        data={DEFAULT_RESUME_DATA}
                        templateId="ivy-league"
                        themeId="black"
                        isThumbnail={true}
                      />
                    </div>
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 border border-[#E7E3F5] text-[9px] font-bold text-[#1B1535]">
                      Ivy League
                    </div>
                  </div>

                  {/* Document 2: Cover Letter (Back Right, tilt 6deg) */}
                  <div
                    className="absolute top-6 right-0 w-[230px] sm:w-[250px] aspect-[1/1.414] bg-white rounded-xl shadow-lg border border-[#E7E3F5] overflow-hidden transform rotate-6 transition-transform hover:rotate-0 duration-300 pointer-events-none select-none z-20"
                  >
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.31)",
                        transformOrigin: "top left",
                      }}
                    >
                      <CoverLetterTemplateRenderer
                        data={DEFAULT_COVER_LETTER_DATA}
                        templateId="cl-modern-executive"
                        themeId="burgundy"
                        isThumbnail={true}
                      />
                    </div>
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-white/95 border border-[#E7E3F5] text-[9px] font-bold text-[#5B3FD9]">
                      Cover Letter
                    </div>
                  </div>

                  {/* Document 3: Double Column (Front Center, tilt -1deg) */}
                  <div
                    className="absolute top-16 left-10 sm:left-14 w-[250px] sm:w-[270px] aspect-[1/1.414] bg-white rounded-xl shadow-2xl border-2 border-[#5B3FD9]/30 overflow-hidden transform -rotate-1 transition-transform hover:scale-105 duration-300 pointer-events-none select-none z-30"
                  >
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.33)",
                        transformOrigin: "top left",
                      }}
                    >
                      <ResumeTemplateRenderer
                        data={DEFAULT_RESUME_DATA}
                        templateId="double-column"
                        themeId="burgundy"
                        isThumbnail={true}
                      />
                    </div>

                    {/* Floating Status Pill */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E7E3F5] text-[10px] font-bold text-[#1B1535] flex items-center gap-1.5 shadow-2xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      <span>ATS 98%</span>
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#5B3FD9] text-white text-[9px] font-bold">
                      Double Column
                    </div>
                  </div>

                  {/* Floating Metric Callout Pill */}
                  <div className="absolute bottom-2 left-6 sm:left-10 bg-[#1B1535] text-white px-3.5 py-2 rounded-2xl shadow-xl border border-white/20 flex items-center gap-2.5 z-40">
                    <div className="w-7 h-7 rounded-xl bg-[#10B981] flex items-center justify-center font-bold text-xs text-white">
                      100
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-white/70">Verified Layouts</div>
                      <div className="text-xs font-bold text-white">Workday & Taleo Compliant</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 02 — CATEGORY DISCOVERY
            - Heading: "Explore Career Documents."
            - 4 distinct category cards:
              A. Resume Templates
              B. Cover Letter Templates
              C. Job Description Templates
              D. Professional Branding
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3">
                <Compass className="w-3.5 h-3.5" />
                <span>Structured Document Ecosystem</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                Explore Career Documents.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                Select a document class to browse specialized formats crafted for maximum algorithmic readability and executive polish.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {/* Category A: Resume Templates */}
              <div className="group rounded-3xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-8 transition-all duration-300 hover:shadow-lg flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-6 shadow-2xs group-hover:scale-105 transition-transform">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                      Resume Templates
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9]">
                      15 Layouts
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-6">
                    Build a professional resume with layouts designed for clarity, readability and impact across corporate, tech, academic, and creative disciplines.
                  </p>

                  <div className="space-y-2 pt-4 border-t border-[#E7E3F5]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1B1535] mb-2">Available Styles:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Professional",
                        "Modern",
                        "Minimal",
                        "Executive",
                        "Student / Fresher",
                        "Technical",
                        "Creative",
                        "Academic",
                      ].map((style, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E3F5] text-xs text-[#3B3558] font-medium"
                        >
                          {style}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#E7E3F5]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("resume");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors cursor-pointer"
                  >
                    <span>Explore Resume Templates</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Category B: Cover Letter Templates */}
              <div className="group rounded-3xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-8 transition-all duration-300 hover:shadow-lg flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-6 shadow-2xs group-hover:scale-105 transition-transform">
                    <FileCode className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                      Cover Letter Templates
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9]">
                      8 Styles
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-6">
                    Create compelling cover letters that communicate your strengths and professional intent with metric-anchored paragraphs and matched typography.
                  </p>

                  <div className="space-y-2 pt-4 border-t border-[#E7E3F5]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1B1535] mb-2">Available Styles:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Professional",
                        "Minimal",
                        "Modern",
                        "Executive",
                        "Entry-level",
                        "Creative",
                      ].map((style, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E3F5] text-xs text-[#3B3558] font-medium"
                        >
                          {style}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#E7E3F5]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("cover-letter");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors cursor-pointer"
                  >
                    <span>Explore Cover Letter Templates</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Category C: Job Description Templates */}
              <div className="group rounded-3xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-8 transition-all duration-300 hover:shadow-lg flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-6 shadow-2xs group-hover:scale-105 transition-transform">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                      Job Description Templates
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9]">
                      8 Benchmark Roles
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-6">
                    Structure job requirements, responsibilities and qualifications with clarity. Calibrated salary benchmarks, rubrics, and ATS screening keywords.
                  </p>

                  <div className="space-y-2 pt-4 border-t border-[#E7E3F5]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1B1535] mb-2">Available Categories:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Software / Engineering",
                        "Data / AI",
                        "Marketing",
                        "Sales",
                        "Operations",
                        "Business",
                        "General",
                      ].map((cat, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E3F5] text-xs text-[#3B3558] font-medium"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#E7E3F5]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("job-description");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors cursor-pointer"
                  >
                    <span>Explore JD Templates</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Category D: Professional Branding */}
              <div className="group rounded-3xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] hover:border-[#5B3FD9]/40 p-8 transition-all duration-300 hover:shadow-lg flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mb-6 shadow-2xs group-hover:scale-105 transition-transform">
                    <Share2 className="w-6 h-6" />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-2xl font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors">
                      Professional Branding
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-white border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9]">
                      4 Assets
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6585] leading-relaxed m-0 mb-6">
                    Build a consistent professional identity across your career presence with tailored LinkedIn headlines, concise biographies, and portfolio structures.
                  </p>

                  <div className="space-y-2 pt-4 border-t border-[#E7E3F5]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#1B1535] mb-2">Available Assets:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "LinkedIn Banner Layouts",
                        "Professional Bio Layouts",
                        "Portfolio Layouts",
                        "Personal Branding Assets",
                        "Professional Profile Documents",
                      ].map((asset, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E3F5] text-xs text-[#3B3558] font-medium"
                        >
                          {asset}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-[#E7E3F5]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType("branding");
                      const el = document.getElementById("template-explorer");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8] transition-colors cursor-pointer"
                  >
                    <span>Explore Professional Branding</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 03 — FEATURED TEMPLATES
            - Heading: "Selected for a Stronger First Impression."
            - Curated selection of 4 actual templates across types
            - No fake ratings or fake popularity metrics
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#FAF8FF] border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
                <Award className="w-3.5 h-3.5" />
                <span>Curated Industry Selections</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                Selected for a Stronger First Impression.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                Hand-picked documents combining verified ATS compliance with executive visual poise.
              </p>
            </div>

            {/* 4 Curated Featured Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {unifiedCatalog.slice(0, 4).map((item) => (
                <div
                  key={`featured-${item.id}`}
                  className="group rounded-2xl bg-white border border-[#E7E3F5] overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#5B3FD9]/50 transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Document Thumbnail Preview (Standard A4 Ratio) */}
                  <div className="relative aspect-[1/1.35] bg-[#FAF8FF] overflow-hidden border-b border-[#E7E3F5] select-none">
                    {item.type === "resume" && (
                      <div
                        className="absolute top-0 left-0 origin-top-left pointer-events-none transition-transform duration-300 group-hover:scale-[0.34]"
                        style={{
                          width: "794px",
                          minHeight: "1123px",
                          transform: "scale(0.32)",
                          transformOrigin: "top left",
                        }}
                      >
                        <ResumeTemplateRenderer
                          data={DEFAULT_RESUME_DATA}
                          templateId={item.id}
                          themeId={item.defaultTheme || "burgundy"}
                          isThumbnail={true}
                        />
                      </div>
                    )}

                    {item.type === "cover-letter" && (
                      <div
                        className="absolute top-0 left-0 origin-top-left pointer-events-none transition-transform duration-300 group-hover:scale-[0.34]"
                        style={{
                          width: "794px",
                          minHeight: "1123px",
                          transform: "scale(0.32)",
                          transformOrigin: "top left",
                        }}
                      >
                        <CoverLetterTemplateRenderer
                          data={DEFAULT_COVER_LETTER_DATA}
                          templateId={item.id}
                          themeId={item.defaultTheme || "burgundy"}
                          isThumbnail={true}
                        />
                      </div>
                    )}

                    {item.type === "job-description" && (
                      <div className="p-4 text-xs space-y-2 h-full flex flex-col justify-between bg-white">
                        <div>
                          <div className="text-[10px] font-bold text-[#5B3FD9] uppercase">{item.rawItem.department}</div>
                          <h4 className="font-bold text-sm text-[#1B1535] mt-1 m-0">{item.name}</h4>
                          <div className="text-[11px] text-[#6B6585] mt-1">{item.salary}</div>
                        </div>
                        <div className="p-2 rounded-lg bg-[#FAF8FF] border border-[#E7E3F5] text-[10px] text-[#3B3558] line-clamp-3">
                          {item.description}
                        </div>
                      </div>
                    )}

                    {/* Floating Pills */}
                    <div className="absolute top-3 left-3 pointer-events-none z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E7E3F5] shadow-2xs text-[10px] font-bold text-[#1B1535]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      <span>{item.atsScore ? `ATS ${item.atsScore}%` : "Verified"}</span>
                    </div>

                    <div className="absolute top-3 right-3 pointer-events-none z-10">
                      <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/95 backdrop-blur-xs text-[#5B3FD9] border border-[#E7E3F5]">
                        {item.typeLabel}
                      </span>
                    </div>

                    {/* Hover Preview Overlay */}
                    <div className="absolute inset-0 bg-[#1B1535]/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px] p-4">
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        className="px-3 py-1.5 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#1B1535] text-xs font-bold shadow-md flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-[#5B3FD9]" />
                        <span>Preview</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#6B6585] mt-1 m-0 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E7E3F5] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        className="text-xs font-bold text-[#3B3558] hover:text-[#5B3FD9] transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <Link
                        href={item.targetRoute}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold shadow-2xs transition-all hover:shadow-sm"
                      >
                        <span>Use</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 04 — COMPLETE TEMPLATE EXPLORER (MAIN FUNCTIONAL BROWSER)
            - Heading: "Find Your Perfect Template."
            - Search by name, category, style, industry
            - Filters supported by real template metadata
            - Sorting: Recommended, Alphabetical, ATS Score
            - Responsive 3-4 column grid
            - Empty state with reset
        ═══════════════════════════════════════════════════════════════ */}
        <section id="template-explorer" className="py-20 md:py-28 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-2">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Marketplace Browser</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1535] tracking-tight m-0">
                  Find Your Perfect Template.
                </h2>
                <p className="text-sm sm:text-base text-[#6B6585] mt-1 m-0">
                  Search and filter across {unifiedCatalog.length} production career documents.
                </p>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs font-medium text-[#6B6585]">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#E7E3F5] text-xs font-bold text-[#1B1535] focus:outline-none focus:border-[#5B3FD9] cursor-pointer shadow-2xs"
                >
                  <option value="recommended">Recommended</option>
                  <option value="name">Alphabetical (A–Z)</option>
                  <option value="ats">Highest ATS Score</option>
                </select>
              </div>
            </div>

            {/* Filter Bar: Document Types + Style Filters */}
            <div className="space-y-4 mb-10">
              {/* Row 1: Document Type Tabs */}
              <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#E7E3F5]">
                {[
                  { id: "all", label: "All Documents", count: unifiedCatalog.length },
                  { id: "resume", label: "Resumes", count: 15 },
                  { id: "cover-letter", label: "Cover Letters", count: 8 },
                  { id: "job-description", label: "Job Descriptions", count: 8 },
                  { id: "branding", label: "Branding", count: 4 },
                ].map((typeTab) => (
                  <button
                    key={typeTab.id}
                    type="button"
                    onClick={() => setSelectedType(typeTab.id as DocumentClass)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer",
                      selectedType === typeTab.id
                        ? "bg-[#5B3FD9] text-white shadow-sm shadow-[#5B3FD9]/20"
                        : "bg-[#FAF8FF] text-[#3B3558] hover:bg-[#F0ECFF] hover:text-[#5B3FD9] border border-[#E7E3F5]"
                    )}
                  >
                    <span>{typeTab.label}</span>
                    <span
                      className={cn(
                        "text-[10px] px-1.5 py-0.2 rounded-full",
                        selectedType === typeTab.id
                          ? "bg-white/20 text-white"
                          : "bg-white text-[#6B6585] border border-[#E7E3F5]"
                      )}
                    >
                      {typeTab.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Row 2: Secondary Style Filter & Search Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-[#6B6585] mr-1">Style:</span>
                  {[
                    { id: "all", label: "All Styles" },
                    { id: "minimal", label: "Minimal" },
                    { id: "executive", label: "Executive" },
                    { id: "technical", label: "Technical" },
                    { id: "modern", label: "Modern" },
                    { id: "academic", label: "Academic" },
                  ].map((styleTab) => (
                    <button
                      key={styleTab.id}
                      type="button"
                      onClick={() => setSelectedStyle(styleTab.id as StyleCategory)}
                      className={cn(
                        "px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer",
                        selectedStyle === styleTab.id
                          ? "bg-[#1B1535] text-white font-bold"
                          : "bg-white text-[#6B6585] hover:text-[#1B1535] border border-[#E7E3F5]"
                      )}
                    >
                      {styleTab.label}
                    </button>
                  ))}
                </div>

                {/* Active results counter */}
                <div className="text-xs text-[#6B6585] font-medium">
                  Showing <strong>{filteredCatalog.length}</strong> of {unifiedCatalog.length} templates
                </div>
              </div>
            </div>

            {/* Template Gallery Grid */}
            {filteredCatalog.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-left">
                {filteredCatalog.map((item) => (
                  <div
                    key={item.id}
                    className="group rounded-2xl bg-[#FAF8FF] hover:bg-white border border-[#E7E3F5] overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#5B3FD9]/40 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Document Preview Box */}
                    <div className="relative aspect-[1/1.35] bg-white overflow-hidden border-b border-[#E7E3F5] select-none">
                      {item.type === "resume" && (
                        <div
                          className="absolute top-0 left-0 origin-top-left pointer-events-none transition-transform duration-300 group-hover:scale-[0.35]"
                          style={{
                            width: "794px",
                            minHeight: "1123px",
                            transform: "scale(0.33)",
                            transformOrigin: "top left",
                          }}
                        >
                          <ResumeTemplateRenderer
                            data={DEFAULT_RESUME_DATA}
                            templateId={item.id}
                            themeId={item.defaultTheme || "burgundy"}
                            isThumbnail={true}
                          />
                        </div>
                      )}

                      {item.type === "cover-letter" && (
                        <div
                          className="absolute top-0 left-0 origin-top-left pointer-events-none transition-transform duration-300 group-hover:scale-[0.35]"
                          style={{
                            width: "794px",
                            minHeight: "1123px",
                            transform: "scale(0.33)",
                            transformOrigin: "top left",
                          }}
                        >
                          <CoverLetterTemplateRenderer
                            data={DEFAULT_COVER_LETTER_DATA}
                            templateId={item.id}
                            themeId={item.defaultTheme || "burgundy"}
                            isThumbnail={true}
                          />
                        </div>
                      )}

                      {item.type === "job-description" && (
                        <div className="p-4 text-xs space-y-2 h-full flex flex-col justify-between bg-white">
                          <div>
                            <div className="text-[10px] font-bold text-[#5B3FD9] uppercase tracking-wider">{item.rawItem.department}</div>
                            <h4 className="font-bold text-sm text-[#1B1535] mt-1 m-0">{item.name}</h4>
                            <div className="text-[11px] text-[#10B981] font-semibold mt-1">{item.salary}</div>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[#FAF8FF] border border-[#E7E3F5] text-[10px] text-[#3B3558] line-clamp-3 leading-relaxed">
                            {item.description}
                          </div>
                        </div>
                      )}

                      {item.type === "branding" && (
                        <div className="p-4 text-xs space-y-2 h-full flex flex-col justify-between bg-white">
                          <div>
                            <div className="text-[10px] font-bold text-[#5B3FD9] uppercase tracking-wider">{item.categoryLabel}</div>
                            <h4 className="font-bold text-sm text-[#1B1535] mt-1 m-0">{item.name}</h4>
                            <div className="text-[11px] text-[#6B6585] mt-1">{item.wordCount}</div>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[#FAF8FF] border border-[#E7E3F5] text-[10.5px] text-[#3B3558] font-mono line-clamp-4 leading-relaxed">
                            {item.rawItem.contentTemplate || item.description}
                          </div>
                        </div>
                      )}

                      {/* Floating Category Badges */}
                      <div className="absolute top-3 left-3 pointer-events-none z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#E7E3F5] shadow-2xs text-[10px] font-bold text-[#1B1535]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        <span>{item.atsScore ? `ATS ${item.atsScore}%` : "Verified"}</span>
                      </div>

                      <div className="absolute top-3 right-3 pointer-events-none z-10">
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-white/95 backdrop-blur-xs text-[#5B3FD9] border border-[#E7E3F5]">
                          {item.typeLabel}
                        </span>
                      </div>

                      {/* Hover Overlay with Preview Trigger */}
                      <div className="absolute inset-0 bg-[#1B1535]/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px] p-4">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#FAF8FF] text-[#1B1535] text-xs font-bold shadow-md flex items-center gap-1.5 transition-transform hover:scale-105 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-[#5B3FD9]" />
                          <span>Preview Document</span>
                        </button>
                      </div>
                    </div>

                    {/* Card Content & Action Footer */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-sm font-bold text-[#1B1535] m-0 group-hover:text-[#5B3FD9] transition-colors truncate">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-xs text-[#6B6585] mt-1 m-0 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E7E3F5] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewItem(item)}
                          className="text-xs font-bold text-[#3B3558] hover:text-[#5B3FD9] transition-colors cursor-pointer"
                        >
                          Inspect Details
                        </button>

                        <Link
                          href={item.targetRoute}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold shadow-2xs transition-all hover:shadow-sm"
                        >
                          <span>Use Template</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="p-12 text-center rounded-3xl bg-[#FAF8FF] border border-[#E7E3F5] max-w-lg mx-auto">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E7E3F5] text-[#5B3FD9] flex items-center justify-center mx-auto mb-4 shadow-2xs">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#1B1535] m-0">No matching templates found</h3>
                <p className="text-xs text-[#6B6585] mt-1 m-0">
                  Try adjusting your search query or reset your filters to browse the complete library.
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedType("all");
                      setSelectedStyle("all");
                    }}
                    className="px-4 py-2 rounded-xl bg-[#5B3FD9] text-white text-xs font-bold shadow-2xs hover:bg-[#4A31B8] transition-all cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 05 — DEDICATED RESUME TEMPLATES EXPERIENCE
            - Anchor: #resume-templates
            - Clear document previews, professional layout styles
            - Navigation directly to /resume/builder?template=${id}
        ═══════════════════════════════════════════════════════════════ */}
        <section id="resume-templates" className="py-20 md:py-28 bg-[#FAF8FF] border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-2 shadow-2xs">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume Studio Collection</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1535] tracking-tight m-0">
                  Engineered for Algorithms. Built for Humans.
                </h2>
                <p className="text-sm sm:text-base text-[#6B6585] mt-1 m-0 max-w-xl">
                  Every layout is tested against Workday, Greenhouse, Taleo, and Lever parsing logic.
                </p>
              </div>

              <Link
                href="/templates/resume"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9] shadow-2xs transition-all"
              >
                <span>View Full Resume Gallery (15)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {RESUME_TEMPLATES_REGISTRY.slice(0, 3).map((tmpl) => (
                <div
                  key={tmpl.id}
                  className="rounded-2xl bg-white border border-[#E7E3F5] overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative aspect-[1/1.35] bg-[#FAF8FF] border-b border-[#E7E3F5] overflow-hidden">
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.33)",
                        transformOrigin: "top left",
                      }}
                    >
                      <ResumeTemplateRenderer
                        data={DEFAULT_RESUME_DATA}
                        templateId={tmpl.id}
                        themeId={tmpl.defaultTheme || "burgundy"}
                        isThumbnail={true}
                      />
                    </div>
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E7E3F5] text-[10px] font-bold text-[#1B1535]">
                      ATS {tmpl.atsScore}%
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-[#1B1535] m-0">{tmpl.name}</h3>
                    <p className="text-xs text-[#6B6585] mt-1 m-0 line-clamp-2">{tmpl.tagline || tmpl.recommendedFor}</p>
                    <div className="mt-4 pt-3 border-t border-[#E7E3F5] flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#5B3FD9]">{tmpl.pageCount || "1 Page"}</span>
                      <Link
                        href={`/resume/builder?template=${tmpl.id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8]"
                      >
                        <span>Select in Builder</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 06 — DEDICATED COVER LETTER TEMPLATES
            - Anchor: #cover-letter-templates
            - Connects to /cover-letter
        ═══════════════════════════════════════════════════════════════ */}
        <section id="cover-letter-templates" className="py-20 md:py-28 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-2">
                  <FileCode className="w-3.5 h-3.5" />
                  <span>Cover Letter Collection</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1535] tracking-tight m-0">
                  Cover Letters That Back Claims with Evidence.
                </h2>
                <p className="text-sm sm:text-base text-[#6B6585] mt-1 m-0 max-w-xl">
                  Move beyond generic opening lines with metric-anchored paragraphs and matched typography.
                </p>
              </div>

              <Link
                href="/templates/cover-letter"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9] shadow-2xs transition-all"
              >
                <span>View All Cover Letters (8)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {COVER_LETTER_TEMPLATES_REGISTRY.slice(0, 3).map((cl) => (
                <div
                  key={cl.id}
                  className="rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative aspect-[1/1.35] bg-white border-b border-[#E7E3F5] overflow-hidden">
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.33)",
                        transformOrigin: "top left",
                      }}
                    >
                      <CoverLetterTemplateRenderer
                        data={DEFAULT_COVER_LETTER_DATA}
                        templateId={cl.id}
                        themeId={cl.defaultTheme || "burgundy"}
                        isThumbnail={true}
                      />
                    </div>
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E7E3F5] text-[10px] font-bold text-[#1B1535]">
                      ATS {cl.atsScore}%
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-[#1B1535] m-0">{cl.name}</h3>
                    <p className="text-xs text-[#6B6585] mt-1 m-0 line-clamp-2">{cl.tagline || cl.description}</p>
                    <div className="mt-4 pt-3 border-t border-[#E7E3F5] flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#5B3FD9]">{cl.layoutType}</span>
                      <Link
                        href={`/cover-letter?template=${cl.id}`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8]"
                      >
                        <span>Use in Builder</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 07 — DEDICATED JOB DESCRIPTION TEMPLATES
            - Anchor: #jd-templates
            - Connects to /templates/job-description & /resume/tailor
        ═══════════════════════════════════════════════════════════════ */}
        <section id="jd-templates" className="py-20 md:py-28 bg-[#FAF8FF] border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-2 shadow-2xs">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Job Specification Library</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1535] tracking-tight m-0">
                  Benchmark Job Descriptions & Hiring Rubrics.
                </h2>
                <p className="text-sm sm:text-base text-[#6B6585] mt-1 m-0 max-w-xl">
                  Calibrated responsibilities, salary ranges, and ATS screening keywords for hiring teams and candidates.
                </p>
              </div>

              <Link
                href="/templates/job-description"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9] shadow-2xs transition-all"
              >
                <span>View All JD Templates (8)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
              {JOB_DESCRIPTIONS_REGISTRY.slice(0, 3).map((jd) => (
                <div
                  key={jd.id}
                  className="rounded-2xl bg-white border border-[#E7E3F5] p-6 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[10px] font-bold text-[#5B3FD9] uppercase">
                        {jd.department}
                      </span>
                      <span className="text-[11px] font-bold text-[#10B981]">{jd.salaryBenchmark?.inr}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#1B1535] m-0 mb-1 leading-snug">{jd.title}</h3>
                    <div className="text-xs text-[#6B6585] mb-3">{jd.level} · {jd.locationPolicy}</div>

                    <p className="text-xs text-[#6B6585] line-clamp-3 leading-relaxed m-0 mb-4">
                      {jd.summary}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-[#E7E3F5] text-xs">
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#1B1535]">Key Hard Skills:</div>
                      <div className="flex flex-wrap gap-1">
                        {jd.hardSkills.slice(0, 4).map((skill, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-[#FAF8FF] border border-[#E7E3F5] text-[10px] text-[#3B3558]">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E7E3F5] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleCopyText(jd.id, `${jd.title}\n\n${jd.summary}\n\nKey Responsibilities:\n${jd.responsibilities.join("\n")}`)}
                      className="text-xs font-bold text-[#3B3558] hover:text-[#5B3FD9] flex items-center gap-1 cursor-pointer"
                    >
                      {copiedId === jd.id ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === jd.id ? "Copied" : "Copy Spec"}</span>
                    </button>

                    <Link
                      href="/resume/tailor"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8]"
                    >
                      <span>Tailor Resume</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 08 — DEDICATED PROFESSIONAL BRANDING
            - Anchor: #branding-templates
            - Connects to /templates/professional-branding
        ═══════════════════════════════════════════════════════════════ */}
        <section id="branding-templates" className="py-20 md:py-28 bg-white border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-2">
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Personal Brand Toolkit</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#1B1535] tracking-tight m-0">
                  Professional Presence Beyond the PDF.
                </h2>
                <p className="text-sm sm:text-base text-[#6B6585] mt-1 m-0 max-w-xl">
                  Cohesive LinkedIn headlines, executive biographies, and portfolio statements.
                </p>
              </div>

              <Link
                href="/templates/professional-branding"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F0ECFF] border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9] shadow-2xs transition-all"
              >
                <span>View All Branding Assets</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {PERSONAL_BRANDING_REGISTRY.slice(0, 2).map((pb) => (
                <div
                  key={pb.id}
                  className="rounded-2xl bg-[#FAF8FF] border border-[#E7E3F5] p-6 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E7E3F5] text-[10px] font-bold text-[#5B3FD9] uppercase">
                        {pb.subcategoryLabel}
                      </span>
                      <span className="text-xs text-[#6B6585]">{pb.wordCountEstimate}</span>
                    </div>

                    <h3 className="text-base font-bold text-[#1B1535] m-0 mb-1">{pb.name}</h3>
                    <p className="text-xs text-[#6B6585] m-0 mb-4">{pb.tagline}</p>

                    <div className="p-4 rounded-xl bg-white border border-[#E7E3F5] text-xs text-[#3B3558] font-mono leading-relaxed mb-4">
                      {pb.contentTemplate}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {pb.highlights.map((hl, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-white border border-[#E7E3F5] text-[10px] text-[#5B3FD9] font-medium">
                          ✓ {hl}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E7E3F5] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleCopyText(pb.id, pb.contentTemplate)}
                      className="text-xs font-bold text-[#3B3558] hover:text-[#5B3FD9] flex items-center gap-1 cursor-pointer"
                    >
                      {copiedId === pb.id ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === pb.id ? "Copied" : "Copy Template"}</span>
                    </button>

                    <Link
                      href="/templates/professional-branding"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#5B3FD9] hover:text-[#4A31B8]"
                    >
                      <span>Customize Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 10 — HOW IT WORKS
            - Heading: "From Template to Professional Document."
            - Minimal editorial 3-step timeline
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-[#FAF8FF] border-b border-[#E7E3F5] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Editorial Timeline</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0">
                From Template to Professional Document.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#6B6585] leading-relaxed m-0">
                A straightforward path to compelling career artifacts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left relative">
              {/* Step 1 */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-8 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9] text-white flex items-center justify-center font-bold text-sm mb-6 shadow-sm">
                  01
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B3FD9] mb-1">DISCOVER</div>
                <h3 className="text-lg font-bold text-[#1B1535] m-0 mb-2">Explore Templates</h3>
                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  Explore professionally designed career document templates engineered for clarity, readability and high ATS scoring.
                </p>
              </div>

              {/* Step 2 */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-8 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9] text-white flex items-center justify-center font-bold text-sm mb-6 shadow-sm">
                  02
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B3FD9] mb-1">PREVIEW</div>
                <h3 className="text-lg font-bold text-[#1B1535] m-0 mb-2">Inspect & Select</h3>
                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  Review layouts and choose a design that suits your professional needs with full A4 rendering and zero guesswork.
                </p>
              </div>

              {/* Step 3 */}
              <div className="rounded-2xl bg-white border border-[#E7E3F5] p-8 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#5B3FD9] text-white flex items-center justify-center font-bold text-sm mb-6 shadow-sm">
                  03
                </div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#5B3FD9] mb-1">PERSONALIZE</div>
                <h3 className="text-lg font-bold text-[#1B1535] m-0 mb-2">Build & Export</h3>
                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  Use the selected template in Hyrevix and customize your document with instant live synchronization and vector PDF export.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════════
            SECTION 11 — FINAL CALL TO ACTION
            - Heading: "Create Something That Represents You."
            - Subtitle: "Choose a template, personalize your content and present your professional story with confidence."
            - Primary CTA: "Explore Resume Templates" (/templates/resume)
            - Secondary CTA: "Build My Resume" (/resume/builder)
        ═══════════════════════════════════════════════════════════════ */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-[#FAF8FF] via-white to-[#FAF8FF] relative overflow-hidden">
          <HeroPatternOverlay opacity={0.14} />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E3F5] text-[#5B3FD9] text-xs font-bold uppercase tracking-wider mb-6 shadow-2xs">
              <Award className="w-3.5 h-3.5" />
              <span>Career Acceleration Engine</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B1535] tracking-tight m-0 max-w-3xl mx-auto leading-tight">
              Create Something That Represents You.
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#6B6585] max-w-2xl mx-auto leading-relaxed m-0 font-normal">
              Choose a template, personalize your content and present your professional story with confidence.
            </p>

            {/* Dual CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/templates/resume"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold transition-all shadow-lg shadow-[#5B3FD9]/25 hover:shadow-xl hover:-translate-y-0.5 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>Explore Resume Templates</span>
              </Link>

              <Link
                href="/resume/builder"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#FAF8FF] border-2 border-[#E7E3F5] hover:border-[#5B3FD9] text-[#1B1535] text-xs font-bold transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#5B3FD9]" />
                <span>Build My Resume</span>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 pt-8 border-t border-[#E7E3F5] flex flex-wrap items-center justify-center gap-8 text-xs text-[#6B6585]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#5B3FD9]" />
                <span className="font-medium">28-Point Deterministic Rubric</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                <span className="font-medium">Real Vector A4 Compilation</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#5B3FD9]" />
                <span className="font-medium">Zero Multi-Column Text Clashing</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════════════════════════════════════════════════════
          SECTION 09 — TEMPLATE PREVIEW EXPERIENCE (INTERACTIVE MODAL)
          - Preserves document aspect ratio
          - Previous / Next template buttons
          - Template title & description
          - "Use This Template" action
      ═══════════════════════════════════════════════════════════════ */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#1B1535]/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
        >
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-4xl w-full max-h-[90vh] sm:max-h-[92vh] overflow-y-auto border border-[#E7E3F5] shadow-2xl p-4 sm:p-8 relative text-left">
            {/* Mobile Drag Indicator */}
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-3 sm:hidden" />

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-9 h-9 rounded-full bg-[#FAF8FF] hover:bg-[#F0ECFF] text-[#6B6585] hover:text-[#1B1535] flex items-center justify-center transition-colors cursor-pointer z-10"
              aria-label="Close Preview"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Left Column: Live Scaled Document Preview Box */}
              <div className="md:col-span-6 bg-[#FAF8FF] rounded-2xl p-3 sm:p-4 border border-[#E7E3F5] flex flex-col items-center justify-center relative overflow-hidden">
                {/* Navigation Arrows */}
                <div className="absolute top-2 left-2 flex items-center gap-1 z-10">
                  <button
                    type="button"
                    onClick={handlePrevPreview}
                    disabled={activeModalIndex <= 0}
                    className="p-1.5 rounded-lg bg-white border border-[#E7E3F5] text-[#3B3558] hover:text-[#5B3FD9] disabled:opacity-30 disabled:pointer-events-none cursor-pointer shadow-2xs"
                    title="Previous Template (Left Arrow)"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPreview}
                    disabled={activeModalIndex >= filteredCatalog.length - 1}
                    className="p-1.5 rounded-lg bg-white border border-[#E7E3F5] text-[#3B3558] hover:text-[#5B3FD9] disabled:opacity-30 disabled:pointer-events-none cursor-pointer shadow-2xs"
                    title="Next Template (Right Arrow)"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="text-[10px] text-[#6B6585] font-medium ml-1">
                    {activeModalIndex + 1} of {filteredCatalog.length}
                  </span>
                </div>

                <div
                  className="relative aspect-[1/1.414] bg-white rounded shadow-md overflow-hidden select-none mt-7 w-[260px] sm:w-[320px] max-w-full"
                >
                  {previewItem.type === "resume" && (
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.40)",
                        transformOrigin: "top left",
                      }}
                    >
                      <ResumeTemplateRenderer
                        data={DEFAULT_RESUME_DATA}
                        templateId={previewItem.id}
                        themeId={previewItem.defaultTheme || "burgundy"}
                        isThumbnail={false}
                      />
                    </div>
                  )}

                  {previewItem.type === "cover-letter" && (
                    <div
                      style={{
                        width: "794px",
                        minHeight: "1123px",
                        transform: "scale(0.40)",
                        transformOrigin: "top left",
                      }}
                    >
                      <CoverLetterTemplateRenderer
                        data={DEFAULT_COVER_LETTER_DATA}
                        templateId={previewItem.id}
                        themeId={previewItem.defaultTheme || "burgundy"}
                        isThumbnail={false}
                      />
                    </div>
                  )}

                  {previewItem.type === "job-description" && (
                    <div className="p-5 text-xs space-y-3 h-full overflow-y-auto">
                      <div className="text-[10px] font-bold text-[#5B3FD9] uppercase">{previewItem.rawItem.department}</div>
                      <h3 className="font-bold text-base text-[#1B1535] m-0">{previewItem.name}</h3>
                      <div className="text-xs text-[#10B981] font-bold">{previewItem.salary}</div>
                      <p className="text-xs text-[#3B3558] leading-relaxed">{previewItem.description}</p>
                      <div className="space-y-1 pt-2 border-t border-[#E7E3F5]">
                        <div className="font-bold text-[11px] text-[#1B1535]">Core Responsibilities:</div>
                        {previewItem.rawItem.responsibilities?.slice(0, 3).map((r: string, idx: number) => (
                          <div key={idx} className="text-[10.5px] text-[#6B6585]">• {r}</div>
                        ))}
                      </div>
                    </div>
                  )}

                  {previewItem.type === "branding" && (
                    <div className="p-5 text-xs space-y-3 h-full overflow-y-auto">
                      <div className="text-[10px] font-bold text-[#5B3FD9] uppercase">{previewItem.categoryLabel}</div>
                      <h3 className="font-bold text-base text-[#1B1535] m-0">{previewItem.name}</h3>
                      <div className="text-xs text-[#6B6585]">{previewItem.wordCount}</div>
                      <div className="p-3 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5] text-xs font-mono text-[#3B3558] leading-relaxed">
                        {previewItem.rawItem.contentTemplate || previewItem.description}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Template Metadata & Actions */}
              <div className="md:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF8FF] border border-[#E7E3F5] text-xs font-bold text-[#5B3FD9]">
                    {previewItem.typeLabel}
                  </span>
                  {previewItem.atsScore && (
                    <span className="px-2.5 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30 text-xs font-bold">
                      ATS Score: {previewItem.atsScore}%
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold text-[#1B1535] m-0 leading-tight">
                  {previewItem.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#6B6585] leading-relaxed m-0">
                  {previewItem.description}
                </p>

                <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#E7E3F5] space-y-2 text-xs">
                  <div className="font-bold text-[#1B1535]">Design Specifications:</div>
                  <div className="text-[#3B3558]"><strong>Category:</strong> {previewItem.categoryLabel}</div>
                  <div className="text-[#3B3558]"><strong>Style Class:</strong> {previewItem.style}</div>
                  {previewItem.recommendedFor && (
                    <div className="text-[#3B3558]"><strong>Recommended For:</strong> {previewItem.recommendedFor}</div>
                  )}
                  {previewItem.industry && (
                    <div className="text-[#3B3558]"><strong>Target Industry:</strong> {previewItem.industry}</div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-4 flex items-center gap-3">
                  <Link
                    href={previewItem.targetRoute}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#5B3FD9] hover:bg-[#4A31B8] text-white text-xs font-bold text-center transition-all shadow-md shadow-[#5B3FD9]/25"
                  >
                    Use This Template
                  </Link>

                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="py-3 px-4 rounded-xl bg-white hover:bg-[#FAF8FF] border border-[#E7E3F5] text-[#3B3558] text-xs font-bold transition-all cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── PRESERVED HYREVIX FOOTER ── */}
      <HirevixFooter />
    </div>
  );
}
