"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  X,
  LayoutTemplate,
  Check,
  Search,
  Star,
  Eye,
  ShieldCheck,
  Clock,
  Sparkles,
} from "lucide-react";
import {
  CURATED_12_TEMPLATE_IDS,
  getCurated12Templates,
  findResumeTemplateById,
} from "@/src/modules/templates/registry/template-registry";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import {
  ResumeData,
  TemplateFont,
  TemplateMetadata,
} from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { getGallerySampleResume } from "@/src/modules/templates/utils/sampleResumeData";

interface TemplatesPanelProps {
  onClose?: () => void;
  embedded?: boolean;
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "fresher", label: "Fresher" },
  { id: "tech", label: "Tech" },
  { id: "business", label: "Business" },
  { id: "academic", label: "Academic" },
];

class TemplateCardErrorBoundary extends React.Component<
  { templateId: string; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { templateId: string; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error(`[TemplatesPanel] Failed to render template "${this.props.templateId}":`, error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          data-testid={`template-error-${this.props.templateId}`}
          className="w-full h-full flex flex-col items-center justify-center bg-[#FEF2F2] text-[#991B1B] p-2 text-center text-[10px] font-medium"
        >
          <span>Preview error</span>
          <span className="font-mono text-[9px] mt-0.5 opacity-80">{this.props.templateId}</span>
        </div>
      );
    }
    return this.props.children;
  }
}

function ResponsiveTemplateThumbnail({
  data,
  tpl,
  fallbackThemeId,
  fallbackFont,
}: {
  data: ResumeData;
  tpl: TemplateMetadata;
  fallbackThemeId: string;
  fallbackFont: TemplateFont;
  scrollRootRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.19);

  // Measure actual card width for accurate full-A4 scaling
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / 794);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid={`template-thumb-inner-${tpl.id}`}
      data-thumb-rendered="true"
      className="relative w-full h-full overflow-hidden bg-white"
    >
      <TemplateCardErrorBoundary templateId={tpl.id}>
        <div
          className="absolute top-0 left-0 origin-top-left pointer-events-none select-none"
          style={{
            width: "794px",
            height: "1123px",
            transform: `scale(${scale}) translateZ(0)`,
            transformOrigin: "top left",
            willChange: "transform",
          }}
        >
          <ResumeTemplateRenderer
            data={data}
            templateId={tpl.id}
            themeId={tpl.defaultTheme || fallbackThemeId}
            font={tpl.renderPreset?.defaultFont || fallbackFont}
            spacing={tpl.renderPreset?.spacing || "compact"}
            scale={1}
            isThumbnail={true}
            className="border-none shadow-none rounded-none"
          />
        </div>
      </TemplateCardErrorBoundary>
    </div>
  );
}

export function TemplatesPanel({ onClose, embedded = false }: TemplatesPanelProps) {
  const {
    templateId,
    setTemplateId,
    themeId,
    font,
    resumeData,
    favoriteTemplateIds = [],
    recentlyUsedTemplateIds = [],
    toggleFavorite,
  } = useTemplateEngineStore();

  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [layoutFilter, setLayoutFilter] = useState<"all" | "single" | "two-col">("all");
  const [sortBy, setSortBy] = useState<"recommended" | "alpha">("recommended");
  const [previewModalTpl, setPreviewModalTpl] = useState<TemplateMetadata | null>(null);
  const [previewDataMode, setPreviewDataMode] = useState<"sample" | "mine">("sample");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const curatedTemplates = useMemo(() => getCurated12Templates(), []);
  const isLegacyHiddenTemplate = !CURATED_12_TEMPLATE_IDS.has(templateId);

  const recentTemplates = useMemo(
    () =>
      recentlyUsedTemplateIds
        .filter((id) => CURATED_12_TEMPLATE_IDS.has(id))
        .map((id) => curatedTemplates.find((c) => c.id === id) || findResumeTemplateById(id))
        .filter((t): t is TemplateMetadata => Boolean(t))
        .slice(0, 4),
    [recentlyUsedTemplateIds, curatedTemplates]
  );

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = curatedTemplates.filter((t) => {
      if (layoutFilter === "single" && t.renderPreset?.columnLayout !== "single") {
        return false;
      }
      if (layoutFilter === "two-col" && t.renderPreset?.columnLayout === "single") {
        return false;
      }
      if (activeCategory !== "all") {
        if (!t.curatedFilters.includes(activeCategory as "fresher" | "tech" | "business" | "academic")) {
          return false;
        }
      }

      if (!q) return true;
      const haystack = `${t.name} ${t.categoryLabel} ${t.industry} ${t.recommendedFor} ${t.layoutType} ${(t.tags || []).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === "alpha") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [curatedTemplates, activeCategory, searchQuery, layoutFilter, sortBy]);

  const content = (
    <>
      {embedded && (
        <div className="hidden md:flex h-11 px-3.5 border-b border-[#E4E4E7] bg-white items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#18181B]">Templates</span>
            <span className="px-2 py-0.5 rounded-full bg-[#F4F4F5] text-[#52525B] text-xs font-medium tabular-nums">
              {curatedTemplates.length}
            </span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-lg text-[#71717A] hover:text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer border-none bg-transparent inline-flex items-center justify-center"
              title="Collapse panel"
              aria-label="Close panel"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* ── Search + ATS-First Quick Toggle ── */}
      <div className="px-3 pt-2.5 pb-2 bg-[#FFFFFF] border-b border-[#E4E4E7] space-y-2 shrink-0">
        <div className="relative flex items-center">
          <Search className="w-3.5 h-3.5 text-[#7E778B] absolute left-2.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${curatedTemplates.length} ATS-safe templates...`}
            aria-label="Search resume templates"
            className="w-full pl-7 pr-7 py-1.5 rounded-lg border border-[#E2DAE9] bg-[#FAF8FC] text-[11px] text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear template search"
              className="absolute right-2 text-[#7E778B] hover:text-[#28252D] cursor-pointer border-none bg-transparent"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#ECF5F0] text-[#287A55] border border-[#A7D7BD]">
            <ShieldCheck className="w-3 h-3" />
            <span>ATS-friendly</span>
          </span>

          <span className="text-[10px] font-mono text-[#7E778B]">
            {filteredTemplates.length}/{curatedTemplates.length}
          </span>
        </div>

        {/* Filter Controls: Layout & Sort */}
        <div className="grid grid-cols-2 gap-1.5">
          <select
            data-testid="template-filter-layout"
            aria-label="Filter by layout"
            value={layoutFilter}
            onChange={(e) => setLayoutFilter(e.target.value as "all" | "single" | "two-col")}
            className="h-7 px-1.5 rounded-md border border-[#E6DFEE] bg-white text-[10px] font-medium text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
          >
            <option value="all">All Layouts</option>
            <option value="single">Single Column</option>
            <option value="two-col">Two Column</option>
          </select>

          <select
            data-testid="template-sort-by"
            aria-label="Sort templates"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "recommended" | "alpha")}
            className="h-7 px-1.5 rounded-md border border-[#E6DFEE] bg-white text-[10px] font-medium text-[#28252D] focus:outline-none focus:border-[#5F4A8B]"
          >
            <option value="recommended">Recommended</option>
            <option value="alpha">A → Z</option>
          </select>
        </div>

        {isLegacyHiddenTemplate && (
          <div
            data-testid="legacy-template-switch-banner"
            className="p-2 rounded-lg bg-[#FEF8D4] border border-[#E5D89B] flex items-center justify-between gap-2 text-[10.5px] text-[#49376F]"
          >
            <span>Using a legacy template.</span>
            <button
              type="button"
              onClick={() => setTemplateId("classic")}
              className="px-2 py-0.5 rounded bg-[#5F4A8B] text-white font-semibold border-none cursor-pointer shrink-0"
            >
              Switch template
            </button>
          </div>
        )}
      </div>

      {/* ── Wrapped Category Filter Chips (no horizontal scrollbar) ── */}
      <div className="px-2.5 py-2 border-b border-[#E6E1EC] flex flex-wrap gap-1.5 shrink-0 bg-white">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-2 py-1 rounded-md text-[10.5px] font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
              activeCategory === cat.id
                ? "bg-[#6D28D9] text-white border-[#6D28D9]"
                : "bg-white text-[#71717A] border-[#E4E4E7] hover:text-[#18181B]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ── Scrollable Gallery ── */}
      <div
        ref={scrollContainerRef}
        data-lenis-prevent="true"
        data-testid="templates-panel-scroll"
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-2.5 pb-6 space-y-3"
      >
        {/* Recently Used Quick Strip */}
        {activeCategory === "all" && !searchQuery && recentTemplates.length > 0 && (
          <div className="space-y-1">
            <div className="flex items-center gap-1 px-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#7E778B]">
              <Clock className="w-2.5 h-2.5" />
              <span>Recently Used</span>
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {recentTemplates.map((rt) => (
                <button
                  key={rt.id}
                  type="button"
                  onClick={() => setTemplateId(rt.id)}
                  className={`px-2 py-1 rounded-md text-[10px] font-semibold whitespace-nowrap border cursor-pointer transition-colors ${
                    templateId === rt.id
                      ? "bg-[#5F4A8B] text-white border-[#5F4A8B]"
                      : "bg-[#FAF8FC] text-[#28252D] border-[#E6E1EC] hover:border-[#5F4A8B]/50"
                  }`}
                >
                  {rt.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {filteredTemplates.length === 0 ? (
          <div className="py-8 px-3 text-center bg-[#FAF8FC] rounded-xl border border-[#E6E1EC] space-y-1.5">
            <Sparkles className="w-5 h-5 text-[#5F4A8B] mx-auto" />
            <p className="text-xs font-bold text-[#28252D]">No matching templates</p>
            <p className="text-[10.5px] text-[#7E778B]">
              Try clearing your search or switching off strict filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {filteredTemplates.map((tpl) => {
              const isSelected = templateId === tpl.id;
              const isFav = favoriteTemplateIds.includes(tpl.id);

              return (
                <div
                  key={tpl.id}
                  data-testid={`template-gallery-card-${tpl.id}`}
                  onClick={() => setTemplateId(tpl.id)}
                  className="group relative cursor-pointer flex flex-col"
                >
                  <div
                    className={`relative w-full aspect-[794/1123] overflow-hidden rounded-lg bg-[#FFFFFF] border transition-all duration-150 ${
                      isSelected
                        ? "border-[#174C3C] ring-2 ring-[#174C3C]/25 shadow-sm"
                        : "border-[#E4E4E7] group-hover:border-[#174C3C]/50"
                    }`}
                  >
                    <ResponsiveTemplateThumbnail
                      data={getGallerySampleResume(Boolean(tpl.supportsPhoto), tpl.id)}
                      tpl={tpl}
                      fallbackThemeId={themeId}
                      fallbackFont={font}
                      scrollRootRef={scrollContainerRef}
                    />

                    {/* Top Left: Favorite Toggle */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(tpl.id);
                      }}
                      title={isFav ? "Remove from Saved" : "Save Template"}
                      aria-label={isFav ? `Remove ${tpl.name} from favorites` : `Save ${tpl.name}`}
                      className={`absolute top-1.5 left-1.5 w-5 h-5 rounded-full flex items-center justify-center border transition-all cursor-pointer z-10 ${
                        isFav
                          ? "bg-[#FEF8D4] border-[#DFD18F] text-[#B45309]"
                          : "bg-white/90 border-[#E6E1EC] text-[#7E778B] opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      <Star className={`w-2.5 h-2.5 ${isFav ? "fill-current" : ""}`} />
                    </button>

                    {/* Bottom Right: Live Preview Trigger */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewModalTpl(tpl);
                      }}
                      title="Preview this template with your live data"
                      aria-label={`Preview ${tpl.name}`}
                      className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-md bg-[#28252D]/85 text-white text-[9px] font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer border-none z-10"
                    >
                      <Eye className="w-2.5 h-2.5" />
                      <span>Preview</span>
                    </button>

                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 bg-[#6D28D9] text-white p-0.5 rounded-full shadow-xs z-10">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </div>

                  <div className="mt-1.5 px-0.5 space-y-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`text-[10.5px] truncate ${
                          isSelected ? "font-bold text-[#6D28D9]" : "font-semibold text-[#18181B]"
                        }`}
                      >
                        {tpl.name}
                      </span>
                      <span className="shrink-0 px-1 py-0.2 rounded text-[8px] font-bold bg-[#ECF5F0] text-[#287A55]">
                        ATS-friendly
                      </span>
                    </div>
                    <div className="text-[9px] text-[#7E778B] truncate">
                      {tpl.categoryLabel}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Live Template Preview Modal (renders user's actual data before selecting) ── */}
      {previewModalTpl && (
        <div
          className="fixed inset-0 z-[110] bg-[#0B090A]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewModalTpl.name}`}
          onClick={() => setPreviewModalTpl(null)}
        >
          <div
            className="bg-[#FFFFFF] rounded-2xl border border-[#DDD4E6] shadow-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#FAF8FC] border-b border-[#E6E1EC] flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-sm font-bold text-[#28252D]">{previewModalTpl.name}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ECF5F0] text-[#287A55]">
                    ATS-friendly
                  </span>
                </div>
                <p className="text-[11px] text-[#575163] mt-0.5">{previewModalTpl.tagline}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="inline-flex rounded-lg border border-[#E4E4E7] bg-white p-0.5">
                  <button
                    type="button"
                    data-testid="preview-mode-sample"
                    onClick={() => setPreviewDataMode("sample")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border-none cursor-pointer ${
                      previewDataMode === "sample"
                        ? "bg-[#174C3C] text-white"
                        : "bg-transparent text-[#52525B]"
                    }`}
                  >
                    Sample
                  </button>
                  <button
                    type="button"
                    data-testid="preview-mode-mine"
                    onClick={() => setPreviewDataMode("mine")}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium border-none cursor-pointer ${
                      previewDataMode === "mine"
                        ? "bg-[#174C3C] text-white"
                        : "bg-transparent text-[#52525B]"
                    }`}
                  >
                    My data
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewModalTpl(null)}
                  aria-label="Close template preview"
                  className="p-1.5 rounded-lg text-[#575163] hover:text-[#28252D] hover:bg-[#E8DFF0]/60 cursor-pointer border-none bg-transparent"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#F4F3F6] p-4 flex justify-center">
              <ResumeTemplateRenderer
                data={
                  previewDataMode === "mine"
                    ? resumeData
                    : getGallerySampleResume(Boolean(previewModalTpl.supportsPhoto), previewModalTpl.id)
                }
                templateId={previewModalTpl.id}
                themeId={previewModalTpl.defaultTheme || themeId}
                font={previewModalTpl.renderPreset?.defaultFont || font}
                spacing={previewModalTpl.renderPreset?.spacing || "normal"}
                scale={0.62}
                isThumbnail={true}
                className="shadow-lg"
              />
            </div>

            <div className="px-5 py-3 bg-[#FFFFFF] border-t border-[#E6E1EC] flex items-center justify-between gap-3">
              <span className="text-[11px] text-[#575163]">
                {previewModalTpl.layoutType} · Keeps all your current resume details
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewModalTpl(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-[#575163] hover:bg-[#F5F2F8] cursor-pointer border-none bg-transparent"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTemplateId(previewModalTpl.id);
                    setPreviewModalTpl(null);
                  }}
                  className="px-4 py-1.5 rounded-xl bg-[#5F4A8B] text-[#FFFFFF] text-xs font-bold hover:bg-[#49376F] cursor-pointer border-none"
                >
                  Use This Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );

  if (embedded) return content;

  return (
    <aside
      aria-label="Resume Templates Gallery"
      data-lenis-prevent="true"
      className="w-[290px] xl:w-[320px] shrink-0 border-l border-[#E6E1EC] bg-[#FFFFFF] flex flex-col h-full min-h-0 overflow-hidden select-none z-10"
    >
      <div className="h-11 px-4 border-b border-[#E6E1EC] flex items-center justify-between shrink-0 bg-[#FFFFFF]">
        <div className="flex items-center gap-2">
          <LayoutTemplate className="w-4 h-4 text-[#5F4A8B]" />
          <h2 className="text-[13px] font-bold text-[#28252D] tracking-tight">
            Resume Templates
          </h2>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#7E778B] hover:text-[#28252D] hover:bg-[#F7F5F2] transition-colors cursor-pointer border-none bg-transparent"
            title="Close Templates panel"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {content}
    </aside>
  );
}
