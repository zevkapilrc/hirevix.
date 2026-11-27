"use client";

import React, { useState } from "react";
import { X, LayoutTemplate, Check } from "lucide-react";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { DEFAULT_RESUME_DATA, ResumeData } from "@/src/modules/templates/types/template-types";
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

const GALLERY_FILLED_SAMPLE: ResumeData = {
  ...DEFAULT_RESUME_DATA,
  personalInfo: {
    ...DEFAULT_RESUME_DATA.personalInfo,
    fullName: DEFAULT_RESUME_DATA.personalInfo?.fullName || "ALEXANDER MORGAN",
    professionalTitle: DEFAULT_RESUME_DATA.personalInfo?.professionalTitle || "Senior Product Engineer",
    email: DEFAULT_RESUME_DATA.personalInfo?.email || "alex.morgan@hyrevix.ai",
    phone: DEFAULT_RESUME_DATA.personalInfo?.phone || "+1 (555) 234-8901",
    location: DEFAULT_RESUME_DATA.personalInfo?.location || "Bengaluru, India",
    linkedin: DEFAULT_RESUME_DATA.personalInfo?.linkedin || "linkedin.com/in/alex-morgan",
  },
  projects: DEFAULT_RESUME_DATA.projects?.length
    ? DEFAULT_RESUME_DATA.projects
    : [
        {
          id: "g_proj_1",
          name: "Hyrevix ATS Engine",
          description: "High-throughput semantic parser built with FastAPI & Next.js.",
          technologies: ["Python", "Next.js"],
          achievements: ["Sub-40ms p99 scoring latency"],
        },
      ],
  certifications: DEFAULT_RESUME_DATA.certifications?.length
    ? DEFAULT_RESUME_DATA.certifications
    : [
        {
          id: "g_cert_1",
          name: "AWS Solutions Architect",
          issuer: "Amazon Web Services",
          date: "2024",
        },
      ],
  languages: DEFAULT_RESUME_DATA.languages?.length
    ? DEFAULT_RESUME_DATA.languages
    : ["English (Native)", "Spanish (Proficient)"],
};

export function TemplatesPanel({ onClose, embedded = false }: TemplatesPanelProps) {
  const { templateId, setTemplateId, themeId, font, resumeData } = useTemplateEngineStore();
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTemplates = RESUME_TEMPLATES_REGISTRY.filter((t) => {
    if (activeCategory === "all") return true;
    if (t.categories && t.categories.includes(activeCategory)) return true;
    return t.category === activeCategory;
  });

  // Always show a richly populated full-resume preview card in the gallery
  const previewData: ResumeData =
    resumeData?.personalInfo?.fullName && (resumeData.experience?.length || 0) >= 2
      ? {
          ...GALLERY_FILLED_SAMPLE,
          ...resumeData,
          projects: resumeData.projects?.length ? resumeData.projects : GALLERY_FILLED_SAMPLE.projects,
          achievements: resumeData.achievements?.length
            ? resumeData.achievements
            : GALLERY_FILLED_SAMPLE.achievements,
          languages: resumeData.languages?.length ? resumeData.languages : GALLERY_FILLED_SAMPLE.languages,
        }
      : GALLERY_FILLED_SAMPLE;

  const content = (
    <>
      {/* ── Simple Category Filter Pills ── */}
      <div className="px-3 py-2 border-b border-[#F1F5F9] flex gap-1.5 overflow-x-auto scrollbar-none shrink-0 bg-white">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            className={`px-2.5 py-1 rounded-md text-[10.5px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              activeCategory === cat.id
                ? "bg-[#6941F5] text-white border-[#6941F5]"
                : "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0] hover:text-[#17143F]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* ── Clean Simple Templates Grid ── */}
      <div
        data-lenis-prevent="true"
        data-testid="templates-panel-scroll"
        className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 pb-16"
      >
        <div className="grid grid-cols-2 gap-3">
          {filteredTemplates.map((tpl) => {
            const isSelected = templateId === tpl.id;
            return (
              <div
                key={tpl.id}
                data-testid={`template-gallery-card-${tpl.id}`}
                onClick={() => setTemplateId(tpl.id)}
                className="group relative cursor-pointer flex flex-col"
              >
                <div
                  className={`relative w-full aspect-[794/1123] flex items-start justify-center rounded-lg overflow-hidden bg-white border transition-all duration-150 ${
                    isSelected
                      ? "border-[#6941F5] ring-2 ring-[#6941F5]/20 shadow-xs"
                      : "border-[#E2E8F0] group-hover:border-[#6941F5]/50"
                  }`}
                >
                  <ResumeTemplateRenderer
                    data={previewData}
                    templateId={tpl.id}
                    themeId={tpl.defaultTheme || themeId}
                    font={font}
                    spacing="compact"
                    scale={0.16}
                    isThumbnail={true}
                    className="border-none shadow-none rounded-none"
                  />

                  {isSelected && (
                    <div className="absolute top-1.5 right-1.5 bg-[#6941F5] text-white p-0.5 rounded-full shadow-xs z-10">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </div>

                <span
                  className={`mt-1.5 text-[10.5px] truncate px-0.5 ${
                    isSelected ? "font-bold text-[#6941F5]" : "font-semibold text-[#1E293B]"
                  }`}
                >
                  {tpl.name}
                </span>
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
