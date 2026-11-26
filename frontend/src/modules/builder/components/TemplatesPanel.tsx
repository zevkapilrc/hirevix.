"use client";

import React, { useState } from "react";
import { X, LayoutTemplate, ShieldCheck, Check } from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";

interface TemplatesPanelProps {
  onClose?: () => void;
  embedded?: boolean;
}

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "ats", label: "ATS" },
  { id: "executive", label: "Executive" },
  { id: "modern", label: "Modern" },
  { id: "academic", label: "Tech" },
];

export function TemplatesPanel({ onClose, embedded = false }: TemplatesPanelProps) {
  const { templateId, setTemplateId, themeId, font, resumeData } = useTemplateEngineStore();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTemplates = RESUME_TEMPLATES_REGISTRY.filter((t) => {
    if (activeCategory === "all") return true;
    if (t.categories && t.categories.includes(activeCategory)) return true;
    return t.category === activeCategory;
  });

  const previewData =
    resumeData?.personalInfo?.fullName && resumeData.experience?.length > 0
      ? resumeData
      : DEFAULT_RESUME_DATA;

  const content = (
    <>
      {/* ── Category Filters ── */}
      <div className="px-3 py-2 border-b border-[#E2E8F0] flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 bg-[#F8FAFC]">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              activeCategory === cat.id
                ? "bg-[#6941F5] text-white border-[#6941F5] shadow-2xs"
                : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ── Scrollable Real Resume Preview Image Grid ── */}
      <div data-lenis-prevent="true" className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 pb-16 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          {filteredTemplates.map((tpl) => {
            const isSelected = templateId === tpl.id;
            return (
              <div
                key={tpl.id}
                onClick={() => setTemplateId(tpl.id)}
                className={`group relative rounded-xl border p-1.5 cursor-pointer transition-all duration-150 flex flex-col justify-between ${
                  isSelected
                    ? "border-[#6941F5] bg-[#FAF8FF] ring-2 ring-[#6941F5]/25 shadow-xs"
                    : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:shadow-xs"
                }`}
              >
                {/* Live Miniature A4 Resume Preview Image */}
                <div className="w-full flex items-center justify-center rounded-lg bg-[#F8FAFC] p-1 overflow-hidden relative mb-1.5">
                  <ResumeTemplateRenderer
                    data={previewData}
                    templateId={tpl.id}
                    themeId={tpl.defaultTheme || themeId}
                    font={font}
                    spacing="compact"
                    scale={0.155}
                    isThumbnail={true}
                    className="rounded border border-[#E2E8F0] shadow-2xs"
                  />

                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-[#6941F5] text-white p-0.5 rounded-full shadow-sm z-10">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                <div className="px-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-[#0F172A] truncate">
                      {tpl.name}
                    </span>
                    {tpl.atsScore >= 98 && (
                      <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded text-[8.5px] font-bold bg-emerald-50 text-emerald-700 shrink-0">
                        <ShieldCheck className="w-2.5 h-2.5" />
                        ATS
                      </span>
                    )}
                  </div>
                  <p className="text-[9.5px] text-[#64748B] truncate mt-0.5">
                    {tpl.categoryLabel || tpl.layoutType}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );

  if (embedded) return content;

  return (
    <aside
      aria-label="Resume Templates Gallery"
      data-lenis-prevent="true"
      className="w-[290px] xl:w-[320px] shrink-0 border-l border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden select-none z-10"
    >
      <div className="h-11 px-4 border-b border-[#E2E8F0] flex items-center justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          <LayoutTemplate className="w-4 h-4 text-[#6941F5]" />
          <h2 className="text-[13px] font-bold text-[#0F172A] tracking-tight">
            Resume Templates
          </h2>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer border-none bg-transparent"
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
