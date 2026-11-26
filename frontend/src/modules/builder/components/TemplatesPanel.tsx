"use client";

import React, { useState } from "react";
import { X, LayoutTemplate, ShieldCheck, Check, Sparkles } from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";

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
  const { templateId, setTemplateId } = useTemplateEngineStore();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTemplates = RESUME_TEMPLATES_REGISTRY.filter((t) => {
    if (activeCategory === "all") return true;
    if (t.categories && t.categories.includes(activeCategory)) return true;
    return t.category === activeCategory;
  });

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
                ? "bg-[#2563EB] text-white border-[#2563EB] shadow-2xs"
                : "bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ── Scrollable Template Cards Grid ── */}
      <div data-lenis-prevent="true" className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          {filteredTemplates.map((tpl) => {
            const isSelected = templateId === tpl.id;
            return (
              <div
                key={tpl.id}
                onClick={() => setTemplateId(tpl.id)}
                className={`group relative rounded-xl border p-2 cursor-pointer transition-all duration-150 flex flex-col justify-between ${
                  isSelected
                    ? "border-[#2563EB] bg-[#EFF6FF] ring-2 ring-[#2563EB]/25 shadow-xs"
                    : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:shadow-2xs"
                }`}
              >
                {/* Simulated Thumbnail Preview */}
                <div className="w-full aspect-1/1.3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-2 flex flex-col justify-between overflow-hidden relative shadow-2xs mb-2 group-hover:border-[#2563EB]/40">
                  <div className="space-y-1">
                    <div
                      className="h-1.5 rounded w-2/3"
                      style={{
                        backgroundColor: isSelected ? "#2563EB" : "#1E293B",
                      }}
                    />
                    <div className="h-1 bg-[#E2E8F0] rounded w-1/2" />
                  </div>

                  {tpl.layoutType?.toLowerCase().includes("two column") ? (
                    <div className="grid grid-cols-5 gap-1 my-1 flex-1">
                      <div className="col-span-3 space-y-1">
                        <div className="h-1 bg-[#E2E8F0] rounded w-3/4" />
                        <div className="h-1 bg-[#F1F5F9] rounded w-full" />
                        <div className="h-1 bg-[#F1F5F9] rounded w-5/6" />
                        <div className="h-1 bg-[#E2E8F0] rounded w-2/3 mt-1" />
                        <div className="h-1 bg-[#F1F5F9] rounded w-full" />
                      </div>
                      <div className="col-span-2 bg-white border border-[#E2E8F0] rounded p-1 space-y-1">
                        <div className="h-1 bg-[#1E293B]/60 rounded w-full" />
                        <div className="h-1 bg-[#CBD5E1] rounded w-4/5" />
                        <div className="h-1 bg-[#CBD5E1] rounded w-full" />
                      </div>
                    </div>
                  ) : tpl.id === "elegant" ? (
                    <div className="grid grid-cols-5 gap-1 my-1 flex-1">
                      <div className="col-span-3 space-y-1">
                        <div className="h-1 bg-[#E2E8F0] rounded w-3/4" />
                        <div className="h-1 bg-[#F1F5F9] rounded w-full" />
                        <div className="h-1 bg-[#F1F5F9] rounded w-5/6" />
                      </div>
                      <div className="col-span-2 bg-[#1E293B] rounded p-1 space-y-1">
                        <div className="h-1 bg-white/60 rounded w-full" />
                        <div className="h-1 bg-white/30 rounded w-4/5" />
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1 my-1 flex-1">
                      <div className="h-1 bg-[#E2E8F0] rounded w-full" />
                      <div className="h-0.5 bg-[#F1F5F9] rounded w-full" />
                      <div className="h-0.5 bg-[#F1F5F9] rounded w-11/12" />
                      <div className="h-1 bg-[#E2E8F0] rounded w-2/5 mt-1" />
                      <div className="h-0.5 bg-[#F1F5F9] rounded w-full" />
                    </div>
                  )}

                  {isSelected && (
                    <div className="absolute top-1.5 right-1.5 bg-[#2563EB] text-white p-0.5 rounded-full shadow-xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold text-[#0F172A] truncate">
                      {tpl.name}
                    </span>
                    {tpl.atsScore >= 98 && (
                      <span className="inline-flex items-center gap-0.5 px-1 py-0.2 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 shrink-0">
                        <ShieldCheck className="w-2.5 h-2.5" />
                        ATS
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-[#64748B] truncate mt-0.5">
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
      className="w-[276px] xl:w-[305px] shrink-0 border-l border-[#E2E8F0] bg-white flex flex-col h-full min-h-0 overflow-hidden select-none z-10"
    >
      <div className="h-11 px-4 border-b border-[#E2E8F0] flex items-center justify-between shrink-0 bg-white">
        <div className="flex items-center gap-2">
          <LayoutTemplate className="w-4 h-4 text-[#2563EB]" />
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
