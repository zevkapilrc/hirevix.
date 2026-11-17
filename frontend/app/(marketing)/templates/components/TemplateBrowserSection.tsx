"use client";

import React, { useState, useMemo } from "react";
import { 
  Filter, X, Check, Search, RotateCcw, SlidersHorizontal, ArrowUpDown
} from "lucide-react";
import { TemplateMarketplaceItem } from "./types";
import { TemplateDocumentPreview } from "./TemplateDocumentPreview";

interface FilterState {
  styles: string[];
  careerLevels: string[];
  industries: string[];
  layouts: string[];
  atsOnly: boolean;
  searchQuery: string;
  sortBy: "popular" | "name" | "ats";
}

interface TemplateBrowserSectionProps {
  templates: TemplateMarketplaceItem[];
  selectedCategory: string;
  onPreview: (template: TemplateMarketplaceItem) => void;
  onUseTemplate: (template: TemplateMarketplaceItem) => void;
  externalSearch?: string;
  onResetAllFilters?: () => void;
}

const STYLES_OPTIONS = [
  { id: "minimal", label: "Minimal" },
  { id: "modern", label: "Modern" },
  { id: "professional", label: "Professional" },
  { id: "creative", label: "Creative" },
  { id: "executive", label: "Executive" },
];

const CAREER_LEVEL_OPTIONS = [
  { id: "student", label: "Student" },
  { id: "entry", label: "Entry Level" },
  { id: "mid", label: "Mid Level" },
  { id: "senior", label: "Senior" },
  { id: "executive", label: "Executive" },
];

const INDUSTRY_OPTIONS = [
  { id: "tech", label: "Technology" },
  { id: "finance", label: "Finance" },
  { id: "marketing", label: "Marketing" },
  { id: "healthcare", label: "Healthcare" },
  { id: "engineering", label: "Engineering" },
  { id: "education", label: "Education" },
  { id: "design", label: "Design" },
  { id: "sales", label: "Sales" },
  { id: "consulting", label: "Consulting" },
];

const LAYOUT_OPTIONS = [
  { id: "single-column", label: "Single Column" },
  { id: "two-column", label: "Two Column" },
  { id: "sidebar", label: "Sidebar" },
];

export const TemplateBrowserSection: React.FC<TemplateBrowserSectionProps> = ({
  templates = [],
  selectedCategory,
  onPreview,
  onUseTemplate,
  externalSearch = "",
  onResetAllFilters,
}) => {
  const [styles, setStyles] = useState<string[]>([]);
  const [careerLevels, setCareerLevels] = useState<string[]>([]);
  const [industries, setIndustries] = useState<string[]>([]);
  const [layouts, setLayouts] = useState<string[]>([]);
  const [atsOnly, setAtsOnly] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<"popular" | "name" | "ats">("popular");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync external search query
  React.useEffect(() => {
    if (externalSearch !== undefined) {
      setSearch(externalSearch);
    }
  }, [externalSearch]);

  const toggleItem = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleClearFilters = () => {
    setStyles([]);
    setCareerLevels([]);
    setIndustries([]);
    setLayouts([]);
    setAtsOnly(false);
    setSearch("");
    if (onResetAllFilters) onResetAllFilters();
  };

  const hasActiveFilters = 
    styles.length > 0 || 
    careerLevels.length > 0 || 
    industries.length > 0 || 
    layouts.length > 0 || 
    atsOnly || 
    search.trim().length > 0;

  // Filter logic
  const filteredTemplates = useMemo(() => {
    return templates.filter((tpl) => {
      // 1. Search query
      if (search.trim()) {
        const query = search.toLowerCase();
        const matchesName = tpl.name.toLowerCase().includes(query);
        const matchesDesc = tpl.description.toLowerCase().includes(query);
        const matchesTags = ((tpl as any).tags || tpl.careerLevels || []).some((t: string) => t.toLowerCase().includes(query));
        const matchesRole = typeof tpl.recommendedFor === "string"
          ? tpl.recommendedFor.toLowerCase().includes(query)
          : Array.isArray(tpl.recommendedFor)
          ? (tpl.recommendedFor as string[]).some((r: string) => r.toLowerCase().includes(query))
          : false;
        if (!matchesName && !matchesDesc && !matchesTags && !matchesRole) {
          return false;
        }
      }

      // 2. Category matching
      if (selectedCategory && selectedCategory !== "all") {
        if (selectedCategory === "popular") {
          if (!tpl.isPopular && !(tpl as any).isFeatured) return false;
        } else if (selectedCategory === "ats-friendly") {
          if (!tpl.atsFriendly) return false;
        } else if (selectedCategory === "minimal") {
          if (tpl.style !== "minimal") return false;
        } else if (selectedCategory === "modern") {
          if (tpl.style !== "modern") return false;
        } else if (selectedCategory === "professional") {
          if (tpl.style !== "professional") return false;
        } else if (selectedCategory === "executive") {
          if (tpl.style !== "executive" && !tpl.careerLevels.includes("executive")) return false;
        } else if (selectedCategory === "creative") {
          if (tpl.style !== "creative") return false;
        } else if (selectedCategory === "student" || selectedCategory === "entry-level") {
          if (!tpl.careerLevels.includes("student") && !tpl.careerLevels.includes("entry")) return false;
        } else if (selectedCategory === "tech") {
          if (!tpl.industries.includes("technology")) return false;
        } else if (selectedCategory === "academic") {
          if (!tpl.industries.includes("education") && tpl.category !== "academic") return false;
        }
      }

      // 3. Style filter
      if (styles.length > 0 && !styles.includes(tpl.style)) {
        return false;
      }

      // 4. Career level filter
      if (careerLevels.length > 0) {
        const matches = careerLevels.some((lvl) => tpl.careerLevels.includes(lvl as any));
        if (!matches) return false;
      }

      // 5. Industry filter
      if (industries.length > 0) {
        const matches = industries.some((ind) => tpl.industries.includes(ind as any));
        if (!matches) return false;
      }

      // 6. Layout filter
      if (layouts.length > 0 && !layouts.includes(tpl.layout)) {
        return false;
      }

      // 7. ATS only
      if (atsOnly && !tpl.atsFriendly) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "popular") {
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      }
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "ats") {
        return b.atsScore - a.atsScore;
      }
      return 0;
    });
  }, [templates, search, selectedCategory, styles, careerLevels, industries, layouts, atsOnly, sortBy]);

  return (
    <section id="explore-templates" className="w-full py-12 sm:py-16 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Search / Sort Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#6941F5]" />
              <span className="text-[12px] font-bold tracking-wider uppercase text-[#17143F]">
                Complete Library
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 tracking-tight">
              Explore all templates
            </h2>
            <p className="text-sm text-[#6B6585] mt-1">
              Showing <span className="font-semibold text-navy-900">{filteredTemplates.length}</span> verified resume designs
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6585]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search templates..."
                className="w-full pl-9 pr-8 py-2.5 bg-[#FFFFFF] border border-[#D9CDD6] rounded-lg text-xs text-navy-900 placeholder-[#6B6585] focus:outline-none focus:border-[#2B5A8F] focus:ring-1 focus:ring-[#2B5A8F] transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6585] hover:text-navy-900"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Sort templates by"
                className="appearance-none bg-[#FFFFFF] border border-[#D9CDD6] rounded-lg pl-3 pr-8 py-2.5 text-xs font-semibold text-navy-900 cursor-pointer hover:border-[#E7E3F5] focus:outline-none focus:border-[#2B5A8F]"
              >
                <option value="popular">Sort: Most Popular</option>
                <option value="ats">Sort: Highest ATS Score</option>
                <option value="name">Sort: Alphabetical (A-Z)</option>
              </select>
              <ArrowUpDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6585] pointer-events-none" />
            </div>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="lg:hidden flex items-center gap-2 px-3.5 py-2.5 bg-[#FFFFFF] border border-slate-200 rounded-lg text-xs font-semibold text-navy-900 hover:border-[#6941F5]"
            >
              <SlidersHorizontal size={14} />
              <span>Filters {hasActiveFilters && `(${styles.length + careerLevels.length + industries.length + layouts.length + (atsOnly ? 1 : 0)})`}</span>
            </button>
          </div>
        </div>

        {/* Main Content: Sticky Left Filter Panel + Right Template Grid */}
        <div className="mt-8 flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Sidebar Filter Panel */}
          <aside
            className={`w-full lg:w-64 shrink-0 space-y-6 ${
              isMobileFilterOpen ? "block" : "hidden lg:block"
            } bg-[#FFFFFF] lg:bg-transparent p-5 lg:p-0 rounded-xl border lg:border-none border-slate-200 shadow-sm lg:shadow-none`}
          >
            {/* Header with Clear button */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Filter size={15} className="text-[#17143F]" />
                <span className="text-xs font-bold uppercase tracking-wider text-navy-900">
                  Filter Templates
                </span>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={handleClearFilters}
                  className="flex items-center gap-1 text-[11px] font-semibold text-[#17143F] hover:underline cursor-pointer"
                >
                  <RotateCcw size={11} />
                  <span>Reset</span>
                </button>
              )}
            </div>

            {/* ATS Compatibility Checkbox */}
            <div className="space-y-2.5">
              <label className="text-[12px] font-bold text-navy-900 uppercase tracking-wide block">
                ATS Compatibility
              </label>
              <label className="flex items-center gap-2.5 text-xs text-navy-900 cursor-pointer group select-none">
                <input
                  type="checkbox"
                  checked={atsOnly}
                  onChange={(e) => setAtsOnly(e.target.checked)}
                  className="w-4 h-4 rounded border-[#D9CDD6] text-[#17143F] focus:ring-[#2B5A8F] cursor-pointer"
                />
                <span className="group-hover:text-[#6941F5] font-medium transition-colors">
                  ATS-Friendly Only
                </span>
              </label>
            </div>

            {/* Template Style */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200">
              <label className="text-[12px] font-bold text-navy-900 uppercase tracking-wide block">
                Template Style
              </label>
              <div className="space-y-2">
                {STYLES_OPTIONS.map((opt) => (
                  <label key={opt.id} className="flex items-center gap-2.5 text-xs text-navy-900 cursor-pointer group select-none">
                    <input
                      type="checkbox"
                      checked={styles.includes(opt.id)}
                      onChange={() => toggleItem(styles, setStyles, opt.id)}
                      className="w-4 h-4 rounded border-[#D9CDD6] text-[#17143F] focus:ring-[#2B5A8F] cursor-pointer"
                    />
                    <span className="group-hover:text-[#6941F5] transition-colors">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Layout */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200">
              <label className="text-[12px] font-bold text-navy-900 uppercase tracking-wide block">
                Layout
              </label>
              <div className="space-y-2">
                {LAYOUT_OPTIONS.map((opt) => (
                  <label key={opt.id} className="flex items-center gap-2.5 text-xs text-navy-900 cursor-pointer group select-none">
                    <input
                      type="checkbox"
                      checked={layouts.includes(opt.id)}
                      onChange={() => toggleItem(layouts, setLayouts, opt.id)}
                      className="w-4 h-4 rounded border-[#D9CDD6] text-[#17143F] focus:ring-[#2B5A8F] cursor-pointer"
                    />
                    <span className="group-hover:text-[#6941F5] transition-colors">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Career Level */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200">
              <label className="text-[12px] font-bold text-navy-900 uppercase tracking-wide block">
                Career Level
              </label>
              <div className="space-y-2">
                {CAREER_LEVEL_OPTIONS.map((opt) => (
                  <label key={opt.id} className="flex items-center gap-2.5 text-xs text-navy-900 cursor-pointer group select-none">
                    <input
                      type="checkbox"
                      checked={careerLevels.includes(opt.id)}
                      onChange={() => toggleItem(careerLevels, setCareerLevels, opt.id)}
                      className="w-4 h-4 rounded border-[#D9CDD6] text-[#17143F] focus:ring-[#2B5A8F] cursor-pointer"
                    />
                    <span className="group-hover:text-[#6941F5] transition-colors">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Industry */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200">
              <label className="text-[12px] font-bold text-navy-900 uppercase tracking-wide block">
                Industry
              </label>
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {INDUSTRY_OPTIONS.map((opt) => (
                  <label key={opt.id} className="flex items-center gap-2.5 text-xs text-navy-900 cursor-pointer group select-none">
                    <input
                      type="checkbox"
                      checked={industries.includes(opt.id)}
                      onChange={() => toggleItem(industries, setIndustries, opt.id)}
                      className="w-4 h-4 rounded border-[#D9CDD6] text-[#17143F] focus:ring-[#2B5A8F] cursor-pointer"
                    />
                    <span className="group-hover:text-[#6941F5] transition-colors">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Template Grid */}
          <main className="flex-1 w-full">
            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7">
                {filteredTemplates.map((tpl) => (
                  <TemplateDocumentPreview
                    key={tpl.id}
                    template={tpl}
                    onPreview={onPreview}
                    onUseTemplate={onUseTemplate}
                    cardHeight="h-[430px] sm:h-[450px]"
                  />
                ))}
              </div>
            ) : (
              /* Polished Empty State */
              <div className="py-20 px-6 rounded-2xl bg-[#FFFFFF] border border-slate-200 text-center max-w-lg mx-auto shadow-sm">
                <div className="w-14 h-14 rounded-full bg-navy-50 border border-slate-200 flex items-center justify-center mx-auto text-[#17143F] mb-4">
                  <Search size={24} />
                </div>
                <h3 className="text-lg font-bold text-navy-900">
                  No templates found
                </h3>
                <p className="text-sm text-[#6B6585] mt-1.5 max-w-sm mx-auto leading-relaxed">
                  Try another style, industry, or career level, or clear your current filters.
                </p>
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={handleClearFilters}
                    className="px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-[#6941F5] hover:bg-[#1B1535] transition-all cursor-pointer shadow-sm hover:shadow"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </section>
  );
};
