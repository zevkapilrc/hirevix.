"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { MembershipBadge } from "@/src/components/membership/MembershipSystem";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Lock,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  LayoutGrid,
  Eye,
  X,
} from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

interface DbTemplateItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  design_style: string;
  is_ats_compatible: boolean;
  is_pro: boolean;
  ats_score?: number | null;
  layout_config?: {
    layoutId?: string;
    layoutLabel?: string;
    headerAlignment?: "left" | "center" | "right";
  };
  color_config?: {
    primary?: string;
    accent?: string;
    surface?: string;
    muted?: string;
    text?: string;
  };
  typography_config?: {
    heading?: string;
    body?: string;
  };
  page_config?: {
    size?: string;
  };
}

const CATEGORIES: { id: string; label: string }[] = [
  { id: "all", label: "All Categories" },
  { id: "resume", label: "Resume" },
  { id: "cover-letter", label: "Cover Letter" },
  { id: "branding", label: "Personal Branding" },
  { id: "professional-documents", label: "Professional Docs" },
  { id: "student-academic", label: "Student & Academic" },
  { id: "creative-personal", label: "Creative & Personal" },
  { id: "business-freelance", label: "Business & Freelance" },
  { id: "job-description", label: "Job Descriptions" },
];

/**
 * Renders a crisp, rich, realistic miniature document preview directly from the
 * template's actual layout_config, color_config, category, and subcategory —
 * never blank gray boxes or fake screenshots.
 */
function LiveSchemaMiniPreview({ tpl }: { tpl: DbTemplateItem }) {
  const layout = tpl.layout_config?.layoutId || "single-column";
  const align = tpl.layout_config?.headerAlignment || "left";
  const primary = tpl.color_config?.primary || "#6D44B8";
  const accent = tpl.color_config?.accent || "#7966A0";
  const muted = tpl.color_config?.muted || "#F6F3FA";
  const textColor = tpl.color_config?.text || "#28252D";
  const surface = tpl.color_config?.surface || "#FFFFFF";
  const alignCls =
    align === "center"
      ? "items-center text-center"
      : align === "right"
      ? "items-end text-right"
      : "items-start text-left";

  const isSidebarLeft = layout === "two-column-left" || layout === "asymmetric-split";
  const isSidebarRight = layout === "two-column-right";
  const isBanner = layout === "header-band" || layout === "typographic-poster";
  const isGrid = layout === "grid-modular" || layout === "card-bento";

  const cat = (tpl.category || "resume").toLowerCase();
  const displayName =
    cat === "job-description"
      ? tpl.name.replace(/\s+JD$/i, "")
      : "Elsa";
  const displayRole =
    cat === "job-description"
      ? `${tpl.subcategory || "Role"} · Full-Time`
      : cat === "cover-letter"
      ? `Cover Letter · ${tpl.subcategory || "Professional"}`
      : cat === "branding"
      ? `Personal Brand · ${tpl.subcategory || "Profile"}`
      : tpl.subcategory || "Software Engineer";

  const headings =
    cat === "cover-letter"
      ? { a: "Dear Hiring Manager,", b: "Why This Role", c: "Sincerely, Elsa" }
      : cat === "job-description"
      ? { a: "Responsibilities", b: "Qualifications", c: "Core Skills" }
      : cat === "branding"
      ? { a: "Profile", b: "Key Highlights", c: "Expertise" }
      : { a: "Experience", b: "Education", c: "Skills" };

  const miniSkills = [tpl.subcategory || "Strategy", "Leadership", "Analytics"].slice(0, 3);

  return (
    <div
      className="relative w-full aspect-[3/4] rounded-xl border border-[#E6E1EC] overflow-hidden p-3 flex flex-col gap-2 shadow-2xs select-none"
      style={{ backgroundColor: surface, color: textColor }}
    >
      {/* Document Header */}
      <div
        className={`rounded-lg px-2.5 py-2 flex flex-col gap-0.5 ${alignCls}`}
        style={{
          backgroundColor: isBanner ? primary : muted,
          borderBottom: isBanner ? "none" : `2px solid ${primary}`,
        }}
      >
        <div
          className="text-[11px] font-bold leading-tight truncate max-w-full tracking-tight"
          style={{ color: isBanner ? "#FFFFFF" : primary }}
        >
          {displayName}
        </div>
        <div
          className="text-[7.5px] font-medium leading-tight truncate max-w-full opacity-85"
          style={{ color: isBanner ? "#FEF8D4" : accent }}
        >
          {displayRole}
        </div>
        {cat !== "job-description" && (
          <div
            className="text-[6px] font-mono opacity-65 truncate max-w-full mt-0.5"
            style={{ color: isBanner ? "#FFFFFF" : textColor }}
          >
            elsa@hirevix.ai · linkedin.com/in/elsa
          </div>
        )}
      </div>

      {/* Body driven by actual layoutId */}
      {isSidebarLeft ? (
        <div className="flex-1 flex gap-2 min-h-0 overflow-hidden">
          <div
            className="w-[37%] rounded-md p-1.5 flex flex-col gap-1.5"
            style={{ backgroundColor: muted }}
          >
            <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: primary }}>
              {headings.c}
            </div>
            <div className="flex flex-col gap-1">
              {miniSkills.map((s) => (
                <span
                  key={s}
                  className="text-[5.5px] px-1 py-0.5 rounded bg-white/85 truncate border border-black/5"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="text-[6.5px] font-bold uppercase tracking-wider mt-1" style={{ color: primary }}>
              {headings.b}
            </div>
            <div className="text-[5.5px] leading-snug opacity-75">
              B.Tech · Honors
              <br />
              2019 – 2023
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-1.5 py-0.5 min-w-0">
            <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: primary }}>
              {headings.a}
            </div>
            <div className="text-[6px] font-semibold leading-tight truncate">
              {cat === "job-description" ? "Lead core initiatives" : "Senior Specialist · Hirevix."}
            </div>
            <p className="text-[5.5px] leading-[1.35] opacity-75 m-0">
              {tpl.description?.slice(0, 110) ||
                "Delivered measurable outcomes across cross-functional projects, documentation, and quality reviews."}
            </p>
            <div className="text-[6px] font-semibold leading-tight truncate mt-0.5">
              {headings.b}
            </div>
            <div className="text-[5.5px] leading-[1.35] opacity-70">
              • Clear structured sections
              <br />• Clean print-ready margins
            </div>
          </div>
        </div>
      ) : isSidebarRight ? (
        <div className="flex-1 flex gap-2 min-h-0 overflow-hidden">
          <div className="flex-1 flex flex-col gap-1.5 py-0.5 min-w-0">
            <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: primary }}>
              {headings.a}
            </div>
            <div className="text-[6px] font-semibold leading-tight truncate">
              {cat === "job-description" ? "Role Overview" : "Professional Summary"}
            </div>
            <p className="text-[5.5px] leading-[1.35] opacity-75 m-0">
              {tpl.description?.slice(0, 115) ||
                "Organized hierarchy built for readability, hiring clarity, and effortless editing."}
            </p>
            <div className="text-[6.5px] font-bold uppercase tracking-wider mt-0.5" style={{ color: primary }}>
              {headings.b}
            </div>
            <div className="text-[5.5px] leading-[1.35] opacity-70">
              • Verified structure &amp; pacing
              <br />• Consistent section rhythm
            </div>
          </div>
          <div
            className="w-[36%] rounded-md p-1.5 flex flex-col gap-1"
            style={{ backgroundColor: muted }}
          >
            <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: accent }}>
              {headings.c}
            </div>
            {miniSkills.map((s) => (
              <span
                key={s}
                className="text-[5.5px] px-1 py-0.5 rounded bg-white/85 truncate border border-black/5"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      ) : isGrid ? (
        <div className="flex-1 grid grid-cols-2 gap-1.5 overflow-hidden">
          {[
            { t: headings.a, b: "Structured summary & impact focus" },
            { t: headings.b, b: "Clear milestones & verified credentials" },
            { t: headings.c, b: miniSkills.join(" · ") },
            { t: "Format", b: `${tpl.page_config?.size || "A4"} · Print Ready` },
          ].map((box, k) => (
            <div
              key={box.t}
              className="rounded-md p-1.5 border border-[#E6E1EC] flex flex-col gap-0.5 min-w-0"
              style={{ backgroundColor: k === 0 ? muted : "#FFFFFF" }}
            >
              <div className="text-[6px] font-bold uppercase tracking-wider truncate" style={{ color: primary }}>
                {box.t}
              </div>
              <p className="text-[5.5px] leading-[1.3] opacity-75 m-0 line-clamp-3">
                {box.b}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-1.5 py-0.5 overflow-hidden">
          <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: primary }}>
            {headings.a}
          </div>
          <p className="text-[5.5px] leading-[1.35] opacity-80 m-0 line-clamp-3">
            {tpl.description?.slice(0, 145) ||
              "Clean single-column structure designed for ATS readability, crisp visual hierarchy, and fast recruiter scanning."}
          </p>
          <div className="h-px w-full bg-[#ECEAE4] my-0.5" />
          <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: primary }}>
            {headings.b}
          </div>
          <div className="text-[5.5px] leading-[1.35] opacity-75">
            • Balanced whitespace &amp; clear alignment
            <br />• Editable sections tailored to {tpl.subcategory || "your role"}
          </div>
          <div className="h-px w-full bg-[#ECEAE4] my-0.5" />
          <div className="text-[6.5px] font-bold uppercase tracking-wider" style={{ color: accent }}>
            {headings.c}
          </div>
          <div className="flex flex-wrap gap-1">
            {miniSkills.map((s) => (
              <span
                key={s}
                className="text-[5.5px] px-1.5 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: muted, color: primary }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Subtle layout & page footer tag */}
      <div className="flex items-center justify-between text-[7.5px] font-mono text-[#7E778B] pt-1 border-t border-[#ECEAE4]">
        <span className="truncate">{tpl.design_style || layout}</span>
        <span className="shrink-0">{tpl.page_config?.size || "A4"}</span>
      </div>
    </div>
  );
}

export function TemplateDbCatalogBrowser() {
  const [items, setItems] = useState<DbTemplateItem[]>([]);
  const [total, setTotal] = useState(0);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [tier, setTier] = useState<"all" | "free" | "pro">("all");
  const [atsOnly, setAtsOnly] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 24;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<DbTemplateItem | null>(null);

  const getEditorHref = (tpl: DbTemplateItem) => {
    if (tpl.category === "resume") {
      return `/resume/builder?template=${encodeURIComponent(tpl.slug)}`;
    }
    return `/templates/studio?template=${encodeURIComponent(tpl.slug)}&category=${encodeURIComponent(tpl.category)}`;
  };

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        page_size: String(pageSize),
      });
      if (category !== "all") params.set("category", category);
      if (search.trim()) params.set("q", search.trim());
      if (tier === "free") params.set("tier", "free");
      if (tier === "pro") params.set("tier", "pro");
      if (atsOnly) params.set("ats_compatible", "true");

      const res = await fetch(`${API_BASE}/api/v1/templates/catalog?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
      setTotal(Number(data.total || 0));
      if (data.category_counts) setCategoryCounts(data.category_counts);
    } catch {
      setError("Could not load the live template library from the backend.");
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [category, search, tier, atsOnly, page]);

  useEffect(() => {
    const t = setTimeout(loadCatalog, 200);
    return () => clearTimeout(t);
  }, [loadCatalog]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const grandTotal = Object.values(categoryCounts).reduce((a, b) => a + b, 0);

  return (
    <section
      id="complete-template-library"
      className="w-full bg-white border-t border-[#E6E1EC] py-14 sm:py-16"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E1EC] pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 type-tech-label text-[11px] uppercase tracking-wider text-[#6D44B8]">
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Complete Template Library</span>
          </div>
          <h2 className="type-page-heading text-2xl sm:text-3xl text-[#28252D] m-0">
            Browse All {grandTotal > 0 ? grandTotal.toLocaleString() : ""} Editable Templates
          </h2>
          <p className="type-body text-sm text-[#575163] m-0">
            Showing {total.toLocaleString()} matching templates with live schema previews and Free / Pro access filters.
          </p>
        </div>

        <button
          type="button"
          onClick={loadCatalog}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E6E1EC] bg-[#FAF9F7] text-xs font-semibold text-[#28252D] hover:border-[#6D44B8] hover:bg-[#F3EEF8] transition cursor-pointer shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* Category Pills with REAL DB Counts */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const cnt = c.id === "all" ? grandTotal : categoryCounts[c.id] || 0;
          const active = category === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setCategory(c.id);
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                active
                  ? "bg-[#6D44B8] text-white border-[#6D44B8] shadow-xs"
                  : "bg-[#FAF9F7] text-[#575163] border-[#E6E1EC] hover:border-[#6D44B8]/45 hover:text-[#28252D]"
              }`}
            >
              <span>{c.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full tabular-nums ${
                  active ? "bg-white/20 text-white" : "bg-white text-[#575163]"
                }`}
              >
                {cnt}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search + Filter Controls */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#7E778B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by template name, role, or style..."
            className="w-full h-10 pl-10 pr-4 rounded-xl border border-[#E6E1EC] bg-[#FAF9F7] text-sm text-[#28252D] placeholder:text-[#7E778B] focus:outline-none focus:bg-white focus:border-[#6D44B8] focus:ring-2 focus:ring-[#6D44B8]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["all", "free", "pro"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setTier(t);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer capitalize transition ${
                tier === t
                  ? "bg-[#6D44B8] text-white border-[#6D44B8]"
                  : "bg-white text-[#575163] border-[#E6E1EC] hover:border-[#6D44B8]/40"
              }`}
            >
              {t === "all" ? "All Access" : t}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setAtsOnly((prev) => !prev);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer inline-flex items-center gap-1 transition ${
              atsOnly
                ? "bg-[#ECF5F0] text-[#287A55] border-[#CBE3D6]"
                : "bg-white text-[#575163] border-[#E6E1EC] hover:border-[#287A55]/40"
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            ATS-Compatible
          </button>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] text-[#B91C1C] text-sm flex items-center justify-between gap-3">
          <span className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {error}
          </span>
          <button
            type="button"
            onClick={loadCatalog}
            className="px-3 py-1 rounded-lg bg-white border border-[#FCA5A5] text-xs font-semibold cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Template Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] rounded-2xl border border-[#E5E2DC] bg-[#FAF8F5] animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 && !error ? (
        <div className="p-10 rounded-2xl border border-[#E5E2DC] bg-[#FAF8F5] text-center text-sm text-[#5C5752]">
          No templates matched your current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((tpl) => (
            <div
              key={tpl.id}
              className="group rounded-2xl border border-[#E6E1EC] bg-white p-3.5 flex flex-col gap-3 hover:border-[#6D44B8] hover:shadow-md transition-all"
            >
              <button
                type="button"
                onClick={() => setPreviewItem(tpl)}
                className="relative w-full text-left bg-transparent border-0 p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D44B8] rounded-xl"
                aria-label={`Preview ${tpl.name}`}
              >
                <LiveSchemaMiniPreview tpl={tpl} />
                <span className="absolute inset-0 rounded-xl bg-[#18151F]/0 group-hover:bg-[#18151F]/20 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-[#28252D] text-xs font-semibold shadow-md">
                    <Eye className="w-3.5 h-3.5 text-[#6D44B8]" />
                    Preview
                  </span>
                </span>
              </button>

              <div className="space-y-1 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E778B] truncate">
                    {tpl.design_style || tpl.category}
                  </span>
                  <MembershipBadge tier={tpl.is_pro ? "pro" : "free"} locked={tpl.is_pro} />
                </div>
                <h3 className="text-sm font-semibold text-[#28252D] m-0 line-clamp-1">
                  {tpl.name}
                </h3>
                <p className="text-[11px] text-[#575163] m-0 line-clamp-2 leading-relaxed">
                  {tpl.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0EDE6]">
                <button
                  type="button"
                  onClick={() => setPreviewItem(tpl)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#575163] hover:text-[#6D44B8] bg-transparent border-0 p-0 cursor-pointer"
                >
                  <Eye className="w-3 h-3" />
                  Preview
                </button>
                <Link
                  href={getEditorHref(tpl)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-[11px] font-semibold no-underline shrink-0 transition-colors"
                >
                  Use Template
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Server-Side Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-[#E5E2DC]">
          <span className="text-xs font-mono text-[#78716C]">
            Page {page} of {totalPages} ({total.toLocaleString()} templates)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-white text-xs font-semibold text-[#28252D] hover:border-[#6D44B8] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E6E1EC] bg-white text-xs font-semibold text-[#28252D] hover:border-[#6D44B8] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
      </div>

      {/* Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${previewItem.name}`}
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white border border-[#E6E1EC] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-6 bg-[#F7F5F2] p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E6E1EC]">
              <div className="w-full max-w-[260px]">
                <LiveSchemaMiniPreview tpl={previewItem} />
              </div>
            </div>
            <div className="md:col-span-6 p-6 flex flex-col justify-between gap-5 text-left">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="type-tech-label text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#EEE8FA] text-[#5B34A3]">
                      {previewItem.category}
                    </span>
                    <MembershipBadge tier={previewItem.is_pro ? "pro" : "free"} locked={previewItem.is_pro} />
                    {previewItem.is_ats_compatible && (
                      <span className="type-tech-label text-[10px] px-2 py-0.5 rounded bg-[#ECF5F0] text-[#287A55]">
                        ATS-Compatible
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="p-1.5 rounded-lg hover:bg-[#F3EEF8] text-[#575163] cursor-pointer"
                    aria-label="Close preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="type-section-heading text-xl text-[#28252D] m-0">
                  {previewItem.name}
                </h3>
                <p className="type-body text-sm text-[#575163] leading-relaxed m-0">
                  {previewItem.description}
                </p>

                <dl className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E6E1EC] text-xs m-0">
                  <div>
                    <dt className="type-tech-label text-[10px] uppercase text-[#7E778B]">Style</dt>
                    <dd className="font-semibold text-[#28252D] mt-0.5 m-0">
                      {previewItem.design_style || "Modern"}
                    </dd>
                  </div>
                  <div>
                    <dt className="type-tech-label text-[10px] uppercase text-[#7E778B]">Page Format</dt>
                    <dd className="font-semibold text-[#28252D] mt-0.5 m-0">
                      {previewItem.page_config?.size || "A4"}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex items-center gap-2.5 pt-4 border-t border-[#E6E1EC]">
                <Link
                  href={getEditorHref(previewItem)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl bg-[#6D44B8] hover:bg-[#5B34A3] text-white text-xs font-semibold no-underline transition-colors"
                >
                  <span>
                    {previewItem.category === "resume"
                      ? "Open in Resume Studio"
                      : "Use Template"}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="h-10 px-4 rounded-xl border border-[#E6E1EC] bg-white hover:bg-[#F3EEF8] text-xs font-semibold text-[#28252D] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
