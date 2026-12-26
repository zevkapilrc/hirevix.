"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShieldCheck, X, Eye, ArrowRight } from "lucide-react";
import { V2_TEMPLATES } from "@/src/modules/templates/v2/registry";
import { V2_TEST_FIXTURES } from "@/src/modules/templates/v2/fixtures";
import { ResumeRenderer } from "@/src/modules/templates/v2/ResumeRenderer";
import type {
  ResumeTemplateConfig,
  V2PaperSize,
  V2TemplateCategory,
} from "@/src/modules/templates/v2/types";

const CATEGORY_TABS: Array<{ id: "all" | V2TemplateCategory; label: string }> = [
  { id: "all", label: "All (30)" },
  { id: "ats", label: "ATS / Simple" },
  { id: "modern", label: "Modern" },
  { id: "academic", label: "Academic" },
  { id: "creative", label: "Creative" },
  { id: "photo", label: "Photo" },
  { id: "timeline", label: "Timeline" },
  { id: "student", label: "Student" },
];

export default function V2TemplateGalleryPage() {
  const router = useRouter();
  const [category, setCategory] = useState<"all" | V2TemplateCategory>("all");
  const [colFilter, setColFilter] = useState<"all" | "1col" | "2col">("all");
  const [photoOnly, setPhotoOnly] = useState(false);
  const [atsOnly, setAtsOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [activePreview, setActivePreview] = useState<ResumeTemplateConfig | null>(null);
  const [selectedId, setSelectedId] = useState<string>("hv-ats-ledger");
  const [previewMode, setPreviewMode] = useState<"sample" | "mine">("sample");
  const [paperSize, setPaperSize] = useState<V2PaperSize>("a4");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return V2_TEMPLATES.filter((t) => {
      if (category !== "all" && !t.categories.includes(category)) return false;
      const isTwoCol =
        t.layout === "left-sidebar" || t.layout === "right-sidebar" || t.layout === "two-column";
      if (colFilter === "1col" && isTwoCol) return false;
      if (colFilter === "2col" && !isTwoCol) return false;
      if (photoOnly && !t.photo) return false;
      if (atsOnly && !t.atsSafe) return false;
      if (!q) return true;
      return `${t.name} ${t.description} ${t.layout} ${t.categories.join(" ")}`
        .toLowerCase()
        .includes(q);
    });
  }, [category, colFilter, photoOnly, atsOnly, search]);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#18181B]">
      <header className="sticky top-0 z-20 bg-white border-b border-[#E4E4E7] px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="type-page-heading text-xl sm:text-2xl text-[#102844] m-0">
              Hyrevix Resume Templates
            </h1>
            <p className="text-xs text-[#52525B] mt-0.5 mb-0">
              30 original live-rendered templates — thumbnail, preview, and exported PDF share one renderer.
            </p>
          </div>
          <Link
            href="/resume/builder"
            className="h-9 px-4 rounded-lg bg-[#174C3C] hover:bg-[#123D30] text-white text-xs font-semibold inline-flex items-center gap-1.5 no-underline"
          >
            <span>Open Builder</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-5">
        {/* Search & Filters */}
        <div className="bg-white border border-[#E4E4E7] rounded-2xl p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search templates by name, style, or layout..."
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-[#E4E4E7] text-sm focus:outline-none focus:border-[#174C3C]"
              />
            </div>

            <select
              value={colFilter}
              onChange={(e) => setColFilter(e.target.value as "all" | "1col" | "2col")}
              className="h-9 px-2.5 rounded-lg border border-[#E4E4E7] bg-white text-xs font-medium"
            >
              <option value="all">All Columns</option>
              <option value="1col">1 Column</option>
              <option value="2col">2 Column / Sidebar</option>
            </select>

            <button
              type="button"
              onClick={() => setPhotoOnly((v) => !v)}
              className={`h-9 px-3 rounded-lg border text-xs font-medium cursor-pointer ${
                photoOnly
                  ? "bg-[#102844] text-white border-[#102844]"
                  : "bg-white text-[#374151] border-[#E4E4E7]"
              }`}
            >
              Photo
            </button>

            <button
              type="button"
              onClick={() => setAtsOnly((v) => !v)}
              className={`h-9 px-3 rounded-lg border text-xs font-medium inline-flex items-center gap-1 cursor-pointer ${
                atsOnly
                  ? "bg-[#174C3C] text-white border-[#174C3C]"
                  : "bg-white text-[#374151] border-[#E4E4E7]"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ATS-Safe</span>
            </button>

            <span className="text-xs font-mono text-[#71717A] ml-auto">
              {filtered.length} / {V2_TEMPLATES.length}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border cursor-pointer ${
                  category === tab.id
                    ? "bg-[#174C3C] text-white border-[#174C3C]"
                    : "bg-[#F4F4F5] text-[#3F3F46] border-transparent hover:bg-[#E4E4E7]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Wider 2-Column Live Rendered Template Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filtered.map((tpl) => {
            const isSelected = selectedId === tpl.id;
            return (
            <article
              key={tpl.id}
              data-testid={`v2-card-${tpl.id}`}
              style={{ contentVisibility: "auto", containIntrinsicSize: "400px 560px" }}
              className={`group bg-white rounded-2xl border overflow-hidden flex flex-col transition-all ${
                isSelected
                  ? "border-[#174C3C] ring-2 ring-[#174C3C]/20 shadow-sm"
                  : "border-[#E4E4E7] hover:border-[#174C3C]/50"
              }`}
            >
              <div
                onClick={() => {
                  setSelectedId(tpl.id);
                  setActivePreview(tpl);
                }}
                className="relative bg-[#F4F4F5] p-4 flex justify-center cursor-pointer border-b border-[#E4E4E7]"
              >
                <div className="shadow-sm border border-[#E4E4E7] bg-white">
                  <ResumeRenderer
                    data={V2_TEST_FIXTURES.medium}
                    config={tpl}
                    scale={0.44}
                    isThumbnail
                  />
                </div>
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 border border-[#E4E4E7] text-[#18181B]">
                  {tpl.atsSafe ? "ATS-Safe" : "Visual Layout"}
                </span>
                {isSelected && (
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#174C3C] text-white">
                    Selected
                  </span>
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-[#102844] m-0">{tpl.name}</h2>
                  <p className="text-xs text-[#52525B] mt-1 mb-0 line-clamp-2">
                    {tpl.description}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F4F4F5]">
                  <span className="text-[10.5px] font-mono text-[#71717A]">
                    {tpl.layout}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(tpl.id);
                      setActivePreview(tpl);
                    }}
                    className="h-8 px-3 rounded-md bg-[#F4F4F5] hover:bg-[#174C3C] hover:text-white text-[#18181B] text-[11px] font-semibold inline-flex items-center gap-1 border-none cursor-pointer transition-colors"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </main>

      {/* Full Preview Modal */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setActivePreview(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92dvh] bg-white rounded-2xl border border-[#E4E4E7] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-[#E4E4E7] flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#102844] m-0">
                  {activePreview.name}
                </h3>
                <p className="text-xs text-[#52525B] m-0">{activePreview.description}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-md border border-[#E4E4E7] bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewMode("sample")}
                    className={`px-2 py-1 rounded text-[11px] font-medium border-none cursor-pointer ${
                      previewMode === "sample" ? "bg-[#174C3C] text-white" : "bg-transparent text-[#52525B]"
                    }`}
                  >
                    Sample
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode("mine")}
                    className={`px-2 py-1 rounded text-[11px] font-medium border-none cursor-pointer ${
                      previewMode === "mine" ? "bg-[#174C3C] text-white" : "bg-transparent text-[#52525B]"
                    }`}
                  >
                    My data
                  </button>
                </div>
                <select
                  value={paperSize}
                  onChange={(e) => setPaperSize(e.target.value as V2PaperSize)}
                  className="h-8 px-2 rounded-md border border-[#E4E4E7] text-xs bg-white"
                >
                  <option value="a4">A4</option>
                  <option value="letter">Letter</option>
                </select>
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="w-8 h-8 rounded-lg hover:bg-[#F4F4F5] inline-flex items-center justify-center border-none bg-transparent cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#F4F4F5] p-6 flex justify-center">
              <div className="shadow-lg bg-white">
                <ResumeRenderer
                  data={previewMode === "mine" ? V2_TEST_FIXTURES.short : V2_TEST_FIXTURES.medium}
                  config={activePreview}
                  pageSize={paperSize}
                />
              </div>
            </div>

            <div className="px-5 py-3 border-t border-[#E4E4E7] flex items-center justify-between gap-3 bg-white">
              <Link
                href={`/resume/v2-preview?template=${encodeURIComponent(activePreview.id)}&size=${paperSize}`}
                target="_blank"
                className="text-xs font-medium text-[#102844] hover:underline"
              >
                Open print route
              </Link>
              <button
                type="button"
                onClick={() => {
                  router.push(`/resume/builder?template=${encodeURIComponent(activePreview.id)}`);
                }}
                className="h-9 px-4 rounded-lg bg-[#174C3C] hover:bg-[#123D30] text-white text-xs font-semibold border-none cursor-pointer"
              >
                Use template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
