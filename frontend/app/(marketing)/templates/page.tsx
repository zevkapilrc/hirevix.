"use client";

import React, { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUpRight01Icon,
  Bookmark01Icon,
  Cancel01Icon,
  EyeIcon,
  Search01Icon,
  Shield01Icon,
} from "@hugeicons/core-free-icons";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import {
  TemplatesHubNav,
  type TemplatesHubTab,
} from "@/app/(marketing)/templates/components/TemplatesHubNav";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { HomeHeroBackdrop } from "@/src/components/ui/HeroPatternOverlay";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { COVER_LETTER_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/cover-letter-registry";
import { JOB_DESCRIPTIONS_REGISTRY } from "@/src/modules/templates/registry/job-descriptions-registry";
import { PERSONAL_BRANDING_REGISTRY } from "@/src/modules/templates/registry/personal-branding-registry";
import { CAREER_DOCUMENTS_REGISTRY } from "@/src/modules/templates/registry/career-documents-registry";
import { JOB_APPLICATIONS_REGISTRY } from "@/src/modules/templates/registry/job-applications-registry";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import {
  CoverLetterTemplateRenderer,
  DEFAULT_COVER_LETTER_DATA,
} from "@/src/modules/templates/components/CoverLetterTemplateRenderer";
import { UniversalTemplateDocRenderer } from "@/src/modules/templates/components/UniversalTemplateDocRenderer";
import { BrandingBannerPreview } from "@/src/modules/templates/components/BrandingBannerPreview";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  usePersonalizedResumeData,
  getSampleCandidateForTemplate,
} from "@/src/modules/templates/utils/usePersonalizedResumeData";
import {
  fetchBackendFavorites,
  fetchBackendRecentTemplates,
  recordBackendRecentTemplate,
  toggleBackendFavorite,
} from "@/src/modules/templates/services/templateApiClient";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { TemplateDbCatalogBrowser } from "./components/TemplateDbCatalogBrowser";

type SectionType = "all" | "resume" | "cover-letter" | "branding" | "other-documents";
type SortMode = "recommended" | "newest" | "alphabetical";
type TierFilter = "all" | "free" | "pro";
type AtsFilter = "all" | "ats_first" | "ats_conscious";

interface MarketplaceItem {
  uid: string;
  id: string;
  type: Exclude<SectionType, "all">;
  studioTargetType:
    | "resume"
    | "cover-letter"
    | "professional-branding"
    | "career-document"
    | "job-description"
    | "job-application";
  name: string;
  description: string;
  categoryLabel: string;
  industry: string;
  experienceLevel: string;
  designStyle: string;
  atsClassLabel: "ATS-Optimized" | "ATS-Conscious" | "Visual / Creative" | null;
  isAtsCompatible: boolean;
  isPremium: boolean;
  defaultTheme: string;
  layoutLabel: string;
  recommendedFor: string;
  recommendationReason: string;
  recommendationScore: number;
  rawItem: any;
}

const THEME_SWATCHES = [
  { id: "default", label: "Original", color: "#252124" },
  { id: "forest-green", label: "Deep Emerald", color: "#174C3C" },
  { id: "navy", label: "Executive Navy", color: "#1E3A5F" },
  { id: "teal", label: "Muted Teal", color: "#0F766E" },
  { id: "charcoal", label: "Charcoal", color: "#334155" },
  { id: "burgundy", label: "Burgundy", color: "#6D001A" },
] as const;

const PAGE_SIZE = 18;

function TemplatesMarketplaceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCat = searchParams.get("category") || "all";
  const mappedInitialCat: SectionType =
    rawCat === "job-description"
      ? "other-documents"
      : ["all", "resume", "cover-letter", "branding", "other-documents"].includes(rawCat)
      ? (rawCat as SectionType)
      : "all";
  const initialQuery = searchParams.get("q") || "";

  const [activeCategory, setActiveCategory] = useState<SectionType>(mappedInitialCat);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [industryFilter, setIndustryFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [styleFilter, setStyleFilter] = useState("all");
  const [atsFilter, setAtsFilter] = useState<AtsFilter>("all");
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [sortBy, setSortBy] = useState<SortMode>("recommended");
  const [collectionView, setCollectionView] = useState<"catalog" | "favorites" | "recent">("catalog");
  const [themeOverride, setThemeOverride] = useState<string>("default");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedItem, setSelectedItem] = useState<MarketplaceItem | null>(null);
  const [backendRecents, setBackendRecents] = useState<string[]>([]);

  const favoriteIds = useTemplateEngineStore((s) => s.favoriteTemplateIds);
  const recentIds = useTemplateEngineStore((s) => s.recentlyUsedTemplateIds);
  const toggleFavorite = useTemplateEngineStore((s) => s.toggleFavorite);
  const careerProfile = useCareerProfileStore((s) => s.profile);
  const candidateProfile = useCareerProfileStore((s) => s.candidateProfile);

  const { isPersonalized, resumeData: personalizedResumeData } = usePersonalizedResumeData(
    selectedItem?.type === "resume" ? selectedItem.id : undefined
  );

  useEffect(() => {
    fetchBackendFavorites().then((ids) => {
      if (ids.length > 0) {
        const store = useTemplateEngineStore.getState();
        for (const id of ids) {
          if (!store.favoriteTemplateIds.includes(id)) {
            store.toggleFavorite(id);
          }
        }
      }
    });
    fetchBackendRecentTemplates().then((ids) => {
      if (ids.length > 0) setBackendRecents(ids);
    });
  }, []);

  const userProfileRole = (careerProfile?.targetRole || candidateProfile?.domain?.primaryDomain || "").toLowerCase();
  const userSkills = useMemo(() => {
    const raw = [
      ...(candidateProfile?.skills?.technical || []),
      ...(careerProfile?.detailedSkills || []).map((s) => s.name),
    ];
    return raw.map((s) => s.toLowerCase());
  }, [candidateProfile, careerProfile]);

  const computeRecommendation = useCallback(
    (name: string, industry: string, style: string, atsClass: string | null, category: string) => {
      let score = 60;
      const reasons: string[] = [];
      const hay = `${name} ${industry} ${style}`.toLowerCase();
      if (userProfileRole && userProfileRole.split(/\s+/).some((t) => t.length > 2 && hay.includes(t))) {
        score += 24;
        reasons.push(`Aligned with your target role (${careerProfile?.targetRole || candidateProfile?.domain?.primaryDomain}).`);
      }
      const matchedSkills = userSkills.filter((sk) => hay.includes(sk));
      if (matchedSkills.length > 0) {
        score += 12;
        reasons.push(`Matches ${matchedSkills.slice(0, 2).join(", ")} from your profile.`);
      }
      if (atsClass === "ATS-Optimized") {
        score += 6;
        reasons.push("Clean single-column or deterministic parser hierarchy.");
      } else if (category === "branding") {
        reasons.push("Structured directly for profile sheets, bios & LinkedIn banners.");
      }
      if (reasons.length === 0) {
        reasons.push(`Balanced ${style} layout tailored for ${industry}.`);
      }
      return { score: Math.min(100, score), reason: reasons.slice(0, 2).join(" ") };
    },
    [userProfileRole, userSkills, careerProfile, candidateProfile]
  );

  // Strict category-separated catalog spanning Resume, Cover Letter, Personal Branding, and Other Documents
  const allCatalogItems: MarketplaceItem[] = useMemo(() => {
    const resumes: MarketplaceItem[] = RESUME_TEMPLATES_REGISTRY.map((t) => {
      const style = t.designStyle || t.category || "modern";
      const atsLabel: MarketplaceItem["atsClassLabel"] =
        t.atsClassification === "ats_first"
          ? "ATS-Optimized"
          : t.atsClassification === "ats_conscious_visual"
          ? "ATS-Conscious"
          : "Visual / Creative";
      const rec = computeRecommendation(t.name, t.industry, style, atsLabel, "resume");
      return {
        uid: `resume-${t.id}`,
        id: t.id,
        type: "resume",
        studioTargetType: "resume",
        name: t.name,
        description: t.tagline,
        categoryLabel: "Resume",
        industry: t.industry || "General Corporate",
        experienceLevel: String(t.experienceLevel || "all"),
        designStyle: style,
        atsClassLabel: atsLabel,
        isAtsCompatible: t.atsClassification !== "creative_visual",
        isPremium: Boolean(t.isPremium),
        defaultTheme: t.defaultTheme || "forest-green",
        layoutLabel: t.layoutType || "Single Column",
        recommendedFor: t.recommendedFor || "All Roles",
        recommendationReason: t.aiMatchReason || rec.reason,
        recommendationScore: rec.score,
        rawItem: t,
      };
    });

    const coverLetters: MarketplaceItem[] = COVER_LETTER_TEMPLATES_REGISTRY.map((c) => {
      const style = c.category || "modern";
      const rec = computeRecommendation(c.name, c.industry, style, null, "cover-letter");
      return {
        uid: `cl-${c.id}`,
        id: c.id,
        type: "cover-letter",
        studioTargetType: "cover-letter",
        name: c.name,
        description: c.tagline,
        categoryLabel: "Cover Letter",
        industry: c.industry || "Corporate & Tech",
        experienceLevel: c.category === "executive" ? "executive" : c.category === "academic" ? "student" : "all",
        designStyle: style,
        atsClassLabel: null,
        isAtsCompatible: false,
        isPremium: Boolean(c.isPremium),
        defaultTheme: c.defaultTheme || "forest-green",
        layoutLabel: c.layoutType || "Modern Header",
        recommendedFor: c.recommendedFor || "Candidates",
        recommendationReason: c.aiMatchReason || rec.reason,
        recommendationScore: rec.score,
        rawItem: c,
      };
    });

    const brandings: MarketplaceItem[] = PERSONAL_BRANDING_REGISTRY.map((b) => {
      const style = b.defaultTone || "modern";
      const rec = computeRecommendation(b.name, "Personal Branding", style, null, "branding");
      return {
        uid: `brand-${b.id}`,
        id: b.id,
        type: "branding",
        studioTargetType: "professional-branding",
        name: b.name,
        description: b.tagline,
        categoryLabel: "Personal Branding",
        industry: "Personal Branding",
        experienceLevel: b.defaultTone === "executive" ? "executive" : b.defaultTone === "student" ? "student" : "all",
        designStyle: style,
        atsClassLabel: null,
        isAtsCompatible: false,
        isPremium: Boolean(b.isPremium),
        defaultTheme: b.defaultTheme || "forest-green",
        layoutLabel: b.dimensions || b.wordCountEstimate,
        recommendedFor: b.recommendedFor || "LinkedIn & Portfolio",
        recommendationReason: rec.reason,
        recommendationScore: rec.score,
        rawItem: b,
      };
    });

    const careerDocs: MarketplaceItem[] = CAREER_DOCUMENTS_REGISTRY.map((cd) => {
      const rec = computeRecommendation(cd.name, cd.categoryLabel, cd.designStyle, null, "other-documents");
      return {
        uid: `cdoc-${cd.id}`,
        id: cd.id,
        type: "other-documents",
        studioTargetType: "career-document",
        name: cd.name,
        description: cd.tagline,
        categoryLabel: "Other Documents",
        industry: cd.categoryLabel,
        experienceLevel: cd.documentKind === "internship-dossier" ? "student" : "all",
        designStyle: cd.designStyle,
        atsClassLabel: null,
        isAtsCompatible: false,
        isPremium: Boolean(cd.isPremium),
        defaultTheme: cd.defaultTheme || "forest-green",
        layoutLabel: cd.layoutVariant === "directory" ? "Directory" : cd.layoutVariant === "cards" ? "Case Study Cards" : "Structured Sheet",
        recommendedFor: cd.recommendedFor,
        recommendationReason: rec.reason,
        recommendationScore: rec.score,
        rawItem: cd,
      };
    });

    const jobApps: MarketplaceItem[] = JOB_APPLICATIONS_REGISTRY.map((appItem) => {
      const rec = computeRecommendation(appItem.name, appItem.subcategoryLabel, appItem.defaultTone, null, "other-documents");
      return {
        uid: `japp-${appItem.id}`,
        id: appItem.id,
        type: "other-documents",
        studioTargetType: "job-application",
        name: appItem.name,
        description: appItem.tagline,
        categoryLabel: "Other Documents",
        industry: appItem.subcategoryLabel,
        experienceLevel: appItem.defaultTone === "student" ? "student" : "all",
        designStyle: "modern",
        atsClassLabel: null,
        isAtsCompatible: false,
        isPremium: Boolean(appItem.isPremium),
        defaultTheme: appItem.defaultTheme || "forest-green",
        layoutLabel: "Application Brief",
        recommendedFor: appItem.recommendedFor,
        recommendationReason: rec.reason,
        recommendationScore: rec.score,
        rawItem: appItem,
      };
    });

    const jds: MarketplaceItem[] = JOB_DESCRIPTIONS_REGISTRY.map((j) => {
      const rec = computeRecommendation(j.title, j.categoryLabel, "minimal", null, "other-documents");
      return {
        uid: `jd-${j.id}`,
        id: j.id,
        type: "other-documents",
        studioTargetType: "job-description",
        name: j.title.replace(/[—–]/g, "-"),
        description: j.summary.replace(/[—–]/g, "-"),
        categoryLabel: "Other Documents",
        industry: j.categoryLabel || "Technology",
        experienceLevel:
          j.level.includes("Entry") ? "entry" : j.level.includes("Senior") || j.level.includes("Lead") ? "senior" : "mid",
        designStyle: "minimal",
        atsClassLabel: null,
        isAtsCompatible: false,
        isPremium: Boolean(j.isPremium),
        defaultTheme: "teal",
        layoutLabel: j.level.replace(/[—–]/g, "-"),
        recommendedFor: j.department.replace(/[—–]/g, "-"),
        recommendationReason: rec.reason,
        recommendationScore: rec.score,
        rawItem: j,
      };
    });

    return [...resumes, ...coverLetters, ...brandings, ...careerDocs, ...jobApps, ...jds];
  }, [computeRecommendation]);

  const countsByCategory = useMemo(() => {
    return {
      all: allCatalogItems.length,
      resume: allCatalogItems.filter((i) => i.type === "resume").length,
      "cover-letter": allCatalogItems.filter((i) => i.type === "cover-letter").length,
      branding: allCatalogItems.filter((i) => i.type === "branding").length,
      "other-documents": allCatalogItems.filter((i) => i.type === "other-documents").length,
    };
  }, [allCatalogItems]);

  const availableIndustries = useMemo(() => {
    const set = new Set<string>();
    const scoped =
      activeCategory === "all"
        ? allCatalogItems
        : allCatalogItems.filter((i) => i.type === activeCategory);
    for (const item of scoped) {
      if (item.industry) set.add(item.industry);
    }
    return ["all", ...Array.from(set).sort()];
  }, [allCatalogItems, activeCategory]);

  const mergedRecents = useMemo(
    () => Array.from(new Set([...recentIds, ...backendRecents])),
    [recentIds, backendRecents]
  );

  // Clear ATS filter cleanly if user switches to non-resume tabs
  useEffect(() => {
    if (activeCategory !== "all" && activeCategory !== "resume" && atsFilter !== "all") {
      setAtsFilter("all");
    }
  }, [activeCategory, atsFilter]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = allCatalogItems.filter((item) => {
      if (collectionView === "favorites" && !favoriteIds.includes(item.id)) return false;
      if (collectionView === "recent" && !mergedRecents.includes(item.id)) return false;
      if (activeCategory !== "all" && item.type !== activeCategory) return false;
      if (industryFilter !== "all" && item.industry !== industryFilter) return false;
      if (experienceFilter !== "all" && item.experienceLevel !== experienceFilter && item.experienceLevel !== "all")
        return false;
      if (styleFilter !== "all" && item.designStyle !== styleFilter) return false;
      if (atsFilter !== "all") {
        if (item.type !== "resume") return false;
        if (atsFilter === "ats_first" && item.atsClassLabel !== "ATS-Optimized") return false;
        if (atsFilter === "ats_conscious" && item.atsClassLabel === "Visual / Creative") return false;
      }
      if (tierFilter === "free" && item.isPremium) return false;
      if (tierFilter === "pro" && !item.isPremium) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.categoryLabel} ${item.industry} ${item.recommendedFor} ${item.designStyle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "recommended") {
      list = [...list].sort((a, b) => b.recommendationScore - a.recommendationScore);
    } else if (sortBy === "alphabetical") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].reverse();
    }
    return list;
  }, [
    allCatalogItems,
    collectionView,
    favoriteIds,
    mergedRecents,
    activeCategory,
    industryFilter,
    experienceFilter,
    styleFilter,
    atsFilter,
    tierFilter,
    searchQuery,
    sortBy,
  ]);

  const visibleItems = useMemo(() => filteredItems.slice(0, visibleCount), [filteredItems, visibleCount]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, searchQuery, industryFilter, experienceFilter, styleFilter, atsFilter, tierFilter, collectionView]);

  const resolveTheme = useCallback(
    (defaultTheme?: string) => (themeOverride !== "default" ? themeOverride : defaultTheme || "forest-green"),
    [themeOverride]
  );

  const handleToggleFav = useCallback(
    (id: string) => {
      toggleFavorite(id);
      toggleBackendFavorite(id);
    },
    [toggleFavorite]
  );

  const handleOpenPreview = useCallback((item: MarketplaceItem) => {
    setSelectedItem(item);
    recordBackendRecentTemplate(item.id);
  }, []);

  const handleUseTemplate = useCallback(
    (item: MarketplaceItem) => {
      recordBackendRecentTemplate(item.id);
      const chosenTheme = resolveTheme(item.defaultTheme);
      if (item.studioTargetType === "resume") {
        try {
          useTemplateEngineStore.getState().setTemplateId(item.id);
          if (themeOverride !== "default") useTemplateEngineStore.getState().setThemeId(chosenTheme);
        } catch {
          // Non-blocking
        }
        router.push(`/resume/builder?template=${encodeURIComponent(item.id)}&theme=${encodeURIComponent(chosenTheme)}`);
        return;
      }
      if (item.studioTargetType === "cover-letter") {
        router.push(`/cover-letter?template=${encodeURIComponent(item.id)}`);
        return;
      }
      if (item.studioTargetType === "career-document") {
        router.push(`/templates/studio?type=career-document&id=${encodeURIComponent(item.id)}`);
        return;
      }
      if (item.studioTargetType === "job-description") {
        router.push(`/templates/studio?type=job-description&id=${encodeURIComponent(item.id)}`);
        return;
      }
      if (item.studioTargetType === "job-application") {
        router.push(`/templates/studio?type=job-application&id=${encodeURIComponent(item.id)}`);
        return;
      }
      router.push(`/templates/studio?type=professional-branding&id=${encodeURIComponent(item.id)}`);
    },
    [resolveTheme, themeOverride, router]
  );

  const selectedIndex = useMemo(() => {
    if (!selectedItem) return -1;
    return filteredItems.findIndex((i) => i.uid === selectedItem.uid);
  }, [filteredItems, selectedItem]);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
      else if (e.key === "ArrowRight" && selectedIndex >= 0 && selectedIndex < filteredItems.length - 1)
        setSelectedItem(filteredItems[selectedIndex + 1]);
      else if (e.key === "ArrowLeft" && selectedIndex > 0) setSelectedItem(filteredItems[selectedIndex - 1]);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "unset";
    };
  }, [selectedItem, selectedIndex, filteredItems]);

  const showAtsFilter = activeCategory === "all" || activeCategory === "resume";

  return (
    <div className="min-h-screen bg-[#F7F5F2] text-[#28252D] font-sans flex flex-col">
      <MarketingNavbar />
      <TemplatesHubNav
        activeTab={activeCategory as TemplatesHubTab}
        counts={countsByCategory}
        onSelect={(catId) => {
          const next = (catId === "job-description" ? "other-documents" : catId) as SectionType;
          setActiveCategory(["all", "resume", "cover-letter", "branding", "other-documents"].includes(next) ? next : "all");
          setCollectionView("catalog");
          setIndustryFilter("all");
          if (typeof window !== "undefined") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      />

      <main id="main-content" className="flex-1 w-full">
        {/* ═══ COMPACT EDITORIAL DESIGN STUDIO HERO ═══ */}
        <section className="relative isolate overflow-hidden border-b border-[#E6E1EC] bg-[#FFFFFF] pt-7 pb-7 sm:pt-9 sm:pb-9">
          <HomeHeroBackdrop />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FEF8D4] border border-[#EDE3AE] text-[#49376F] text-[11px] font-mono font-semibold uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5F4A8B]" />
                  <span>Hirevix Document Design Studio</span>
                </div>
                <h1 className="type-page-heading font-heading text-2xl sm:text-4xl lg:text-[40px] font-bold text-[#28252D] tracking-tight leading-[1.12] m-0">
                  Calibrated career templates built for real documents.
                </h1>
                <p className="type-body text-sm sm:text-base text-[#575163] leading-relaxed m-0">
                  Explore {countsByCategory.resume} resumes, {countsByCategory["cover-letter"]} cover letters, {countsByCategory.branding} personal branding kits, and {countsByCategory["other-documents"]} structured career documents — each opening directly inside its matching A4 editor.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  data-testid="templates-saved-filter-btn"
                  onClick={() => setCollectionView(collectionView === "favorites" ? "catalog" : "favorites")}
                  className={`h-10 px-4 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    collectionView === "favorites"
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-[#FAF8F5] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]"
                  }`}
                >
                  <HugeiconsIcon icon={Bookmark01Icon} size={14} />
                  <span>My Saved ({favoriteIds.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCollectionView(collectionView === "recent" ? "catalog" : "recent")}
                  className={`h-10 px-4 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                    collectionView === "recent"
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-[#FAF8F5] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]"
                  }`}
                >
                  <span>Recently Used ({mergedRecents.length})</span>
                </button>
                <Link
                  href="/resume/builder"
                  className="type-button h-10 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold inline-flex items-center gap-1.5 no-underline transition-colors shadow-xs"
                >
                  <span>Open Resume Studio</span>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                </Link>
              </div>
            </div>

            {/* Powered by Hirevix Studio Branding Line */}
            <div className="pt-4 border-t border-[#E6E1EC]/80 flex flex-wrap items-center gap-2.5 text-xs text-[#575163]">
              <span className="font-medium">Editable templates are powered by</span>
              <span className="inline-flex items-stretch leading-none select-none shadow-[0_2px_6px_-2px_rgba(0,0,0,0.24)]">
                <span className="bg-[#0A0A0A] text-white font-bold uppercase tracking-[0.18em] px-1.5 py-[2px] text-[9px] flex items-center">
                  HIREVIX
                </span>
                <span className="bg-white text-[#0A0A0A] border-y border-r border-[#0A0A0A] font-bold uppercase tracking-[0.18em] px-1.5 py-[2px] text-[9px] flex items-center">
                  STUDIO
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* ═══ SEARCH, CATEGORY-AWARE FILTERS & SORT BAR ═══ */}
        <section className="border-b border-[#E6E1EC] bg-[#FFFFFF]/95 backdrop-blur-sm lg:sticky lg:top-[120px] z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[260px]">
              <div className="relative w-full sm:w-64">
                <HugeiconsIcon
                  icon={Search01Icon}
                  size={15}
                  className="text-[#716A6D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search templates, roles, document types..."
                  aria-label="Search templates"
                  data-testid="templates-search-input"
                  className="w-full h-9 pl-9 pr-3 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs text-[#28252D] focus:bg-white focus:border-[#5F4A8B] focus:outline-none"
                />
              </div>

              <select
                value={industryFilter}
                onChange={(e) => setIndustryFilter(e.target.value)}
                aria-label="Filter by domain or industry"
                className="h-9 px-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs font-medium text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
              >
                {availableIndustries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind === "all" ? "All Domains" : ind}
                  </option>
                ))}
              </select>

              <select
                value={experienceFilter}
                onChange={(e) => setExperienceFilter(e.target.value)}
                aria-label="Filter by experience level"
                className="h-9 px-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs font-medium text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
              >
                <option value="all">All Levels</option>
                <option value="student">Student / Intern</option>
                <option value="entry">Entry Level</option>
                <option value="mid">Mid-Level</option>
                <option value="senior">Senior</option>
                <option value="executive">Executive</option>
              </select>

              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                aria-label="Filter by design style"
                className="h-9 px-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs font-medium text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
              >
                <option value="all">All Styles</option>
                <option value="classic">Classic</option>
                <option value="modern">Modern</option>
                <option value="minimal">Minimal</option>
                <option value="executive">Executive</option>
                <option value="technical">Technical</option>
                <option value="creative">Creative</option>
                <option value="academic">Academic</option>
              </select>

              <select
                value={tierFilter}
                onChange={(e) => setTierFilter(e.target.value as TierFilter)}
                aria-label="Filter by Free or Pro"
                data-testid="templates-tier-filter"
                className="h-9 px-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs font-medium text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
              >
                <option value="all">Free &amp; Pro</option>
                <option value="free">Free Only</option>
                <option value="pro">Pro Only</option>
              </select>

              {showAtsFilter && (
                <select
                  value={atsFilter}
                  onChange={(e) => setAtsFilter(e.target.value as AtsFilter)}
                  aria-label="Filter resumes by ATS compatibility"
                  data-testid="templates-ats-filter"
                  className="h-9 px-2.5 rounded-xl bg-[#F3EEF8] border border-[#D9CEE6] text-xs font-semibold text-[#5F4A8B] focus:border-[#5F4A8B] focus:outline-none"
                >
                  <option value="all">ATS Compatibility: All</option>
                  <option value="ats_first">ATS-Optimized Resumes</option>
                  <option value="ats_conscious">ATS-Conscious &amp; Above</option>
                </select>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-[#FAF8F5] px-2.5 h-9 rounded-xl border border-[#E6E1EC]" title="Accent Color Override">
                {THEME_SWATCHES.map((sw) => (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => setThemeOverride(sw.id)}
                    aria-label={`Color ${sw.label}`}
                    title={sw.label}
                    className={`w-3.5 h-3.5 rounded-full cursor-pointer transition-transform ${
                      themeOverride === sw.id ? "scale-125 ring-2 ring-[#5F4A8B] ring-offset-1" : "opacity-80 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: sw.color }}
                  />
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                aria-label="Sort templates"
                className="h-9 px-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6E1EC] text-xs font-semibold text-[#28252D] focus:border-[#5F4A8B] focus:outline-none"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="alphabetical">Sort: Name (A-Z)</option>
                <option value="newest">Sort: Newest</option>
              </select>
            </div>
          </div>
        </section>

        {/* ═══ CATALOG GRID ═══ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
          <div className="flex items-center justify-between gap-4 text-xs text-[#575163]">
            <span>
              Showing <strong className="text-[#28252D]">{visibleItems.length}</strong> of{" "}
              <strong className="text-[#28252D]">{filteredItems.length}</strong>{" "}
              {activeCategory === "all" ? "templates" : activeCategory.replace("-", " ") + " templates"}
            </span>
            {sortBy === "recommended" && (
              <span className="px-2.5 py-1 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] font-medium">
                Ranked using profile alignment &amp; structural readiness
              </span>
            )}
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E6E1EC] p-12 text-center max-w-md mx-auto space-y-3">
              <p className="text-sm font-bold text-[#28252D] m-0">No templates matched these filters.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                  setIndustryFilter("all");
                  setExperienceFilter("all");
                  setStyleFilter("all");
                  setAtsFilter("all");
                  setTierFilter("all");
                  setCollectionView("catalog");
                }}
                className="h-9 px-4 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-semibold cursor-pointer border-none"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleItems.map((item) => {
                const activeTheme = resolveTheme(item.defaultTheme);
                const isSaved = favoriteIds.includes(item.id);
                const sampleResume = getSampleCandidateForTemplate(item.id);

                return (
                  <article
                    key={item.uid}
                    data-testid={`template-card-${item.id}`}
                    data-template-category={item.type}
                    className="group rounded-2xl bg-white border border-[#E6E1EC] hover:border-[#5F4A8B] shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
                  >
                    {/* Live Authentic Scaled Preview Stage */}
                    <div
                      onClick={() => handleOpenPreview(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleOpenPreview(item);
                        }
                      }}
                      className="relative bg-[#FAF8F5] border-b border-[#E6E1EC] p-4 flex items-center justify-center min-h-[250px] overflow-hidden cursor-pointer"
                    >
                      {/* Top-left Tier + Category badge */}
                      <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                            item.isPremium
                              ? "bg-[#28252D] text-[#FEF8D4] border-[#28252D]"
                              : "bg-white text-[#5F4A8B] border-[#D9CEE6]"
                          }`}
                        >
                          {item.isPremium ? "PRO" : "FREE"}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white/95 border border-[#E6E1EC] text-[#28252D] text-[10px] font-mono font-semibold">
                          {item.categoryLabel}
                        </span>
                      </div>

                      {/* Top-right Favorite Toggle */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleFav(item.id);
                        }}
                        aria-label={isSaved ? `Remove ${item.name} from favorites` : `Save ${item.name} to favorites`}
                        className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                          isSaved
                            ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                            : "bg-white/95 text-[#575163] border-[#E6E1EC] hover:text-[#5F4A8B]"
                        }`}
                      >
                        <HugeiconsIcon icon={Bookmark01Icon} size={14} />
                      </button>

                      {item.type === "resume" && (
                        <div className="transform transition-transform duration-200 group-hover:scale-[1.02]">
                          <ResumeTemplateRenderer
                            data={sampleResume}
                            templateId={item.id}
                            themeId={activeTheme}
                            scale={0.28}
                            isThumbnail
                            ignoreTransientPreview
                          />
                        </div>
                      )}

                      {item.type === "cover-letter" && (
                        <div className="transform transition-transform duration-200 group-hover:scale-[1.02]">
                          <CoverLetterTemplateRenderer
                            template={item.rawItem}
                            data={{
                              ...DEFAULT_COVER_LETTER_DATA,
                              opening: item.rawItem.sampleLetter?.opening || DEFAULT_COVER_LETTER_DATA.opening,
                              bodyParagraph1: item.rawItem.sampleLetter?.bodyParagraph1 || DEFAULT_COVER_LETTER_DATA.bodyParagraph1,
                              bodyParagraph2: item.rawItem.sampleLetter?.bodyParagraph2 || DEFAULT_COVER_LETTER_DATA.bodyParagraph2,
                            }}
                            themeId={activeTheme}
                            scale={0.28}
                            isThumbnail
                          />
                        </div>
                      )}

                      {item.type === "branding" && (
                        <div className="w-full pt-5">
                          <BrandingBannerPreview template={item.rawItem} compact />
                        </div>
                      )}

                      {item.type === "other-documents" && item.studioTargetType === "career-document" && (
                        <div className="transform transition-transform duration-200 group-hover:scale-[1.02]">
                          <UniversalTemplateDocRenderer
                            doc={{
                              kind: "career-document",
                              documentKind: item.rawItem.documentKind,
                              ...item.rawItem.sampleStructuredData,
                            }}
                            themeId={activeTheme}
                            scale={0.28}
                            isThumbnail
                            syncWithDesignStore={false}
                          />
                        </div>
                      )}

                      {item.type === "other-documents" && item.studioTargetType !== "career-document" && (
                        <div className="w-full pt-5">
                          <div className="rounded-xl border border-[#E6E1EC] bg-white p-4 text-left space-y-2 shadow-2xs">
                            <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-[#5F4A8B]">
                              <span>{item.rawItem.department || item.rawItem.subcategoryLabel}</span>
                              <span>{item.rawItem.experienceRange || item.layoutLabel}</span>
                            </div>
                            <div className="text-sm font-bold text-[#28252D]">{item.name}</div>
                            <p className="text-[11px] text-[#575163] line-clamp-3 m-0">{item.description}</p>
                            <div className="flex flex-wrap gap-1 pt-1">
                              {(item.rawItem.hardSkills || item.rawItem.highlights || []).slice(0, 3).map((sk: string) => (
                                <span
                                  key={sk}
                                  className="px-2 py-0.5 rounded bg-[#F3EEF8] text-[#5F4A8B] text-[10px] font-semibold"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Metadata & Actions */}
                    <div className="p-4 sm:p-5 space-y-3 text-left flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm sm:text-base font-bold text-[#28252D] m-0 leading-snug">
                            {item.name}
                          </h3>
                          {item.atsClassLabel ? (
                            <span
                              className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold ${
                                item.atsClassLabel === "ATS-Optimized"
                                  ? "bg-[#F3EEF8] text-[#5F4A8B]"
                                  : item.atsClassLabel === "ATS-Conscious"
                                  ? "bg-[#FAF8F5] text-[#28252D] border border-[#E6E1EC]"
                                  : "bg-[#FEF8D4] text-[#49376F] border border-[#EDE3AE]"
                              }`}
                            >
                              {item.atsClassLabel}
                            </span>
                          ) : (
                            <span className="shrink-0 px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E6E1EC] text-[#575163] text-[10px] font-mono">
                              {item.layoutLabel}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#575163] line-clamp-2 m-0 leading-relaxed">{item.description}</p>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[#716A6D] font-mono">
                          <span>{item.industry}</span>
                          <span>·</span>
                          <span className="capitalize">{item.experienceLevel}</span>
                          <span>·</span>
                          <span className="capitalize">{item.designStyle}</span>
                        </div>
                        {sortBy === "recommended" && (
                          <p className="text-[11px] text-[#49376F] bg-[#FAF8FD] px-2.5 py-1.5 rounded-lg m-0 border border-[#F3EEF8]">
                            {item.recommendationReason}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-[#E6E1EC]">
                        <button
                          type="button"
                          onClick={() => handleOpenPreview(item)}
                          className="h-9 px-3 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EEF8] text-[#28252D] border border-[#E6E1EC] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <HugeiconsIcon icon={EyeIcon} size={13} />
                          <span>Preview</span>
                        </button>
                        <Link
                          href={`/templates/${encodeURIComponent(item.id)}`}
                          className="h-9 px-3 rounded-xl bg-white hover:bg-[#FAF8F5] text-[#5F4A8B] border border-[#E6E1EC] text-xs font-semibold inline-flex items-center no-underline"
                        >
                          Details
                        </Link>
                        <button
                          type="button"
                          data-testid={`use-template-${item.id}`}
                          onClick={() => handleUseTemplate(item)}
                          className="flex-1 h-9 px-3 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer border-none whitespace-nowrap"
                        >
                          <span>Use Template</span>
                          <HugeiconsIcon icon={ArrowUpRight01Icon} size={13} />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {visibleCount < filteredItems.length && (
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="h-11 px-6 rounded-xl bg-white hover:bg-[#F3EEF8] border border-[#E6E1EC] hover:border-[#5F4A8B] text-[#28252D] text-xs font-bold cursor-pointer transition-colors shadow-xs"
              >
                Load More Templates ({filteredItems.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </section>

        {/* ── Live 1,350-Template Database Library (properly above footer) ── */}
        <TemplateDbCatalogBrowser />
      </main>

      <HirevixFooter />

      {/* ═══ FULL PREVIEW MODAL ═══ */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white rounded-2xl border border-[#E6E1EC] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="px-6 py-4 border-b border-[#E6E1EC] flex items-center justify-between gap-4 bg-[#FAF8F5]">
                <div className="text-left min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-[#28252D] m-0 truncate">{selectedItem.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-[#F3EEF8] border border-[#D9CEE6] text-[#5F4A8B] text-[10px] font-mono font-bold">
                      {selectedItem.categoryLabel}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        selectedItem.isPremium ? "bg-[#28252D] text-[#FEF8D4]" : "bg-[#FAF8F5] text-[#28252D] border border-[#E6E1EC]"
                      }`}
                    >
                      {selectedItem.isPremium ? "PRO" : "FREE"}
                    </span>
                    {selectedItem.atsClassLabel && (
                      <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E1EC] text-[#5F4A8B] text-[10px] font-mono font-semibold inline-flex items-center gap-1">
                        <HugeiconsIcon icon={Shield01Icon} size={11} />
                        {selectedItem.atsClassLabel}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#575163] m-0 mt-0.5 truncate">{selectedItem.recommendedFor}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={selectedIndex <= 0}
                    onClick={() => selectedIndex > 0 && setSelectedItem(filteredItems[selectedIndex - 1])}
                    className="w-8 h-8 rounded-lg border border-[#E5E3DE] bg-white flex items-center justify-center text-[#252124] disabled:opacity-40 cursor-pointer"
                    aria-label="Previous template"
                  >
                    <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={selectedIndex < 0 || selectedIndex >= filteredItems.length - 1}
                    onClick={() =>
                      selectedIndex >= 0 &&
                      selectedIndex < filteredItems.length - 1 &&
                      setSelectedItem(filteredItems[selectedIndex + 1])
                    }
                    className="w-8 h-8 rounded-lg border border-[#E5E3DE] bg-white flex items-center justify-center text-[#252124] disabled:opacity-40 cursor-pointer"
                    aria-label="Next template"
                  >
                    <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="w-8 h-8 rounded-lg border border-[#E5E3DE] bg-white flex items-center justify-center text-[#252124] cursor-pointer"
                    aria-label="Close preview"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={14} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 bg-[#F5F4F2] flex items-start justify-center">
                {selectedItem.type === "resume" && (
                  <ResumeTemplateRenderer
                    data={isPersonalized ? personalizedResumeData : getSampleCandidateForTemplate(selectedItem.id)}
                    templateId={selectedItem.id}
                    themeId={resolveTheme(selectedItem.defaultTheme)}
                    scale={0.72}
                    ignoreTransientPreview
                  />
                )}
                {selectedItem.type === "cover-letter" && (
                  <CoverLetterTemplateRenderer
                    template={selectedItem.rawItem}
                    data={{
                      ...DEFAULT_COVER_LETTER_DATA,
                      opening: selectedItem.rawItem.sampleLetter?.opening || DEFAULT_COVER_LETTER_DATA.opening,
                      bodyParagraph1: selectedItem.rawItem.sampleLetter?.bodyParagraph1 || DEFAULT_COVER_LETTER_DATA.bodyParagraph1,
                      bodyParagraph2: selectedItem.rawItem.sampleLetter?.bodyParagraph2 || DEFAULT_COVER_LETTER_DATA.bodyParagraph2,
                    }}
                    themeId={resolveTheme(selectedItem.defaultTheme)}
                    scale={0.72}
                  />
                )}
                {selectedItem.type === "branding" && (
                  <div className="w-full max-w-2xl">
                    <BrandingBannerPreview template={selectedItem.rawItem} />
                  </div>
                )}
                {selectedItem.type === "other-documents" && selectedItem.studioTargetType === "career-document" && (
                  <UniversalTemplateDocRenderer
                    doc={{
                      kind: "career-document",
                      documentKind: selectedItem.rawItem.documentKind,
                      ...selectedItem.rawItem.sampleStructuredData,
                    }}
                    themeId={resolveTheme(selectedItem.defaultTheme)}
                    scale={0.72}
                    syncWithDesignStore={false}
                  />
                )}
                {selectedItem.type === "other-documents" && selectedItem.studioTargetType !== "career-document" && (
                  <div className="w-full max-w-2xl rounded-2xl bg-white border border-[#E5E3DE] p-6 text-left space-y-4">
                    <div className="flex items-center justify-between border-b border-[#E5E3DE] pb-3">
                      <div>
                        <h4 className="text-lg font-bold text-[#252124] m-0">{selectedItem.name}</h4>
                        <p className="text-xs text-[#5C575B] m-0">
                          {selectedItem.rawItem.department || selectedItem.rawItem.subcategoryLabel} · {selectedItem.layoutLabel}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-[#252124] leading-relaxed m-0">{selectedItem.description}</p>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#5F4A8B] mb-1.5">
                        Key Components
                      </div>
                      <ul className="space-y-1 text-xs text-[#5C575B] pl-4 m-0">
                        {(selectedItem.rawItem.responsibilities || selectedItem.rawItem.highlights || []).map((r: string) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 border-t border-[#E5E3DE] bg-white flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#5C575B]">{selectedItem.recommendationReason}</div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/templates/${encodeURIComponent(selectedItem.id)}`}
                    className="h-10 px-4 rounded-xl border border-[#E5E3DE] bg-[#F5F4F2] text-[#252124] text-xs font-semibold inline-flex items-center no-underline"
                  >
                    Open Full Specs
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleUseTemplate(selectedItem)}
                    className="h-10 px-5 rounded-xl bg-[#5F4A8B] hover:bg-[#49376F] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer border-none"
                  >
                    <span>Start Creating with Template</span>
                    <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TemplatesMarketplacePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center font-mono text-xs text-[#5C575B]">
          Loading Hirevix Design Studio Templates...
        </div>
      }
    >
      <TemplatesMarketplaceContent />
    </Suspense>
  );
}
