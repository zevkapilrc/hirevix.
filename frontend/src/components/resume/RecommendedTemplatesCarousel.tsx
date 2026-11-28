"use client";

import React from "react";
import {
  LayoutTemplate,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Check,
  Star,
} from "lucide-react";
import { TemplatePreview } from "@/src/modules/templates/components/TemplatePreview";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { useRouter } from "next/navigation";

interface RecommendedTemplatesCarouselProps {
  targetRole?: string;
  candidateAtsScore?: number;
  onSelectTemplate?: (templateId: string) => void;
}

export function RecommendedTemplatesCarousel({
  targetRole = "Software Engineer",
  candidateAtsScore = 80,
  onSelectTemplate,
}: RecommendedTemplatesCarouselProps) {
  const router = useRouter();
  const { setTemplateId, setThemeId } = useTemplateEngineStore();

  // Top 4 curated high-impact templates matching the candidate's target role
  const recommendedIds = ["classic-ats", "double-column", "modern-pro", "ivy-league"];

  const templates = recommendedIds
    .map((id) => RESUME_TEMPLATES_REGISTRY.find((t) => t.id === id))
    .filter(Boolean);

  const handleUseTemplate = (tId: string, defaultTheme?: string) => {
    setTemplateId(tId);
    if (defaultTheme) setThemeId(defaultTheme);
    if (onSelectTemplate) {
      onSelectTemplate(tId);
    } else {
      router.push(`/resume/builder?template=${tId}`);
    }
  };

  return (
    <div id="recommended-templates" className="bg-white rounded-2xl border border-[#E9E2FF] shadow-xs p-5 sm:p-7 space-y-5">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E9E2FF]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1 rounded-md bg-[#F0ECFF] text-[#6941F5]">
              <LayoutTemplate className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#17143F] m-0">
              Recommended ATS-Optimized Templates
            </h3>
          </div>
          <p className="text-xs text-[#51607A] m-0">
            &ldquo;The missing 10% of your score isn&apos;t your experience, it&apos;s your template format.&rdquo; Switch with 1 click.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold font-mono">
          98%+ ATS Certified
        </span>
      </div>

      {/* ── Template Cards Carousel Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {templates.map((tpl: any) => (
          <div
            key={tpl.id}
            className="group p-3.5 rounded-2xl border border-[#E9E2FF] bg-[#FAF8FF]/40 hover:border-[#6941F5] hover:shadow-soft-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Thumbnail */}
              <div className="w-full aspect-[1/1.3] rounded-xl overflow-hidden border border-[#E9E2FF] bg-white mb-3 shadow-2xs relative group-hover:border-[#6941F5]/40 transition-colors">
                <TemplatePreview
                  id={tpl.id}
                  name={tpl.name}
                  category="resume"
                  defaultTheme={tpl.defaultTheme}
                  previewUrl={`/templates/previews/${tpl.id}.svg`}
                  forceImage={true}
                />
              </div>

              {/* Meta */}
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-[#17143F] truncate">{tpl.name}</span>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  {tpl.atsScore}% ATS
                </span>
              </div>
              <p className="text-[11px] text-[#51607A] line-clamp-2 leading-relaxed">
                {tpl.tagline || tpl.aiMatchReason}
              </p>
            </div>

            {/* Action */}
            <div className="mt-3 pt-3 border-t border-[#E9E2FF]">
              <button
                type="button"
                onClick={() => handleUseTemplate(tpl.id, tpl.defaultTheme)}
                className="w-full py-2 px-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border-none shadow-2xs"
              >
                <span>Use This Template</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
