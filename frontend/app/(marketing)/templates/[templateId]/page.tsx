"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { DEFAULT_RESUME_DATA } from "@/src/modules/templates/types/template-types";
import { useParams, useRouter } from "next/navigation";
import {
  FileText,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  Star,
  Layers,
  ChevronRight,
} from "lucide-react";
import MarketingNavbar from "@/src/navigation/components/MarketingNavbar";
import HirevixFooter from "@/src/components/layout/HirevixFooter";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { cn } from "@/lib/utils";


export default function TemplateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const templateId = (params?.templateId as string) || "double-column";

  // Look up template in the real production registry
  const registryMatch = RESUME_TEMPLATES_REGISTRY.find(
    (t) => t.id === templateId || (templateId === "timeline-with-logos" && t.id === "timeline-logos")
  );

  const template = registryMatch || RESUME_TEMPLATES_REGISTRY[0];
  const [imgError, setImgError] = useState(false);

  const handleUseTemplate = () => {
    try {
      useTemplateEngineStore.getState().setTemplateId(template.id);
      if (template.defaultTheme) {
        useTemplateEngineStore.getState().setThemeId(template.defaultTheme);
      }
    } catch (e) {
      console.warn("Template store sync notice:", e);
    }
    router.push(`/resume/builder?template=${encodeURIComponent(template.id)}`);
  };

  return (
    <div className="min-h-screen bg-white text-[#17143F] flex flex-col font-sans selection:bg-[#F0ECFF] selection:text-[#6941F5] justify-between">
      <MarketingNavbar />

      <main id="main-content" className="flex-1 py-8 sm:py-12 w-full max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#51607A] mb-8 font-medium">
          <Link href="/" className="hover:text-[#6941F5] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#51607A]/50" />
          <Link href="/templates" className="hover:text-[#6941F5] transition-colors">Templates</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#51607A]/50" />
          <Link href="/templates/resume" className="hover:text-[#6941F5] transition-colors">Resume Templates</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#51607A]/50" />
          <span className="text-[#6941F5] font-semibold">{template.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
          {/* Left Column: Template Information (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#6941F5] bg-[#F0ECFF] px-2.5 py-0.5 rounded-full border border-[#E9E2FF]">
                  {template.categoryLabel || template.layoutType}
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#10B981] bg-[#F0FAF4] px-2.5 py-0.5 rounded-full border border-[#D0F0DE]">
                  ATS {template.atsScore}%
                </span>
                <span className="text-xs text-[#51607A]">
                  · {template.isPremium ? "Pro Tier" : "Free Plan"}
                </span>
                <div className="flex items-center gap-1 text-xs text-[#51607A] ml-2">
                  <Star className="w-3.5 h-3.5 text-[#F59E0B] fill-[#F59E0B]" />
                  <span className="font-semibold text-[#17143F]">{template.rating}</span>
                  <span className="text-[10px]">({(template.uses / 1000).toFixed(1)}k uses)</span>
                </div>
              </div>

              <h1 className="font-display font-black text-3xl sm:text-4xl text-[#17143F] tracking-tight mb-3">
                {template.name}
              </h1>
              <p className="text-base text-[#51607A] leading-relaxed">
                {template.tagline || template.aiMatchReason}
              </p>
            </div>

            {/* Who It's Designed For */}
            <div className="p-5 rounded-2xl bg-[#FAF8FF] border border-[#E9E2FF] space-y-2">
              <h3 className="text-xs font-mono font-bold text-[#6941F5] uppercase tracking-wider m-0">
                Target Candidates &amp; Recommended Professions
              </h3>
              <p className="text-sm font-semibold text-[#17143F] leading-snug m-0">
                {template.recommendedFor}
              </p>
              <p className="text-xs text-[#51607A] m-0">
                Industry: <strong className="text-[#17143F]">{template.industry}</strong>
              </p>
            </div>

            {/* Parser Guarantees */}
            <div>
              <h3 className="font-display font-bold text-lg text-[#17143F] mb-3">
                Architecture &amp; Parser Compliance
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Strict single/balanced semantic coordinates",
                  "No floating graphic frames or nested table conflicts",
                  "Tested across Workday, Greenhouse, Taleo, and Lever",
                  "High-density metric layout with standard Unicode fonts",
                ].map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-[#E9E2FF]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#17143F] leading-snug">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Layout Specifications */}
            <div className="p-4 rounded-xl bg-white border border-[#E9E2FF] text-xs space-y-2">
              <div className="flex justify-between text-[#51607A]">
                <span>Page Capacity:</span>
                <strong className="text-[#17143F]">{template.pageCount || "One Page (Standard A4)"}</strong>
              </div>
              <div className="flex justify-between text-[#51607A]">
                <span>Layout Architecture:</span>
                <strong className="text-[#17143F]">{template.layoutType}</strong>
              </div>
              <div className="flex justify-between text-[#51607A]">
                <span>Headshot Photo:</span>
                <strong className="text-[#17143F]">{template.supportsPhoto ? "Supported" : "Strict OCR Text Only"}</strong>
              </div>
            </div>

            {/* CTA row */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleUseTemplate}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#6941F5] hover:bg-[#5427D9] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-soft-sm cursor-pointer"
              >
                <span>Use this template in Builder</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/resume/analyze"
                className="w-full sm:w-auto px-5 py-3 rounded-xl border border-[#E9E2FF] hover:border-[#6941F5] bg-white hover:bg-[#FAF8FF] text-[#17143F] text-xs font-semibold text-center transition-all shadow-2xs no-underline"
              >
                <span>Audit existing resume first</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Mockup Preview (5 cols) */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="rounded-2xl bg-white border border-[#E9E2FF] p-4 shadow-soft-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#E9E2FF] mb-3">
                <span className="text-xs font-mono text-[#51607A] uppercase tracking-wider">
                  A4 Structured Preview
                </span>
                <span className="text-xs text-[#10B981] font-mono font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>ATS Verified</span>
                </span>
              </div>

              {/* Realistic Document Preview Rendered 100% in Code */}
              <div className="aspect-[1/1.414] w-full bg-[#FAF8FF] border border-[#E9E2FF] rounded-xl overflow-hidden relative shadow-inner">
                <div
                  className="absolute top-0 left-0 origin-top-left pointer-events-none select-none"
                  style={{
                    width: "794px",
                    minHeight: "1123px",
                    transform: "scale(0.55)",
                    transformOrigin: "top left",
                  }}
                >
                  <ResumeTemplateRenderer
                    data={DEFAULT_RESUME_DATA}
                    templateId={template.id}
                    themeId={template.defaultTheme || "burgundy"}
                    isThumbnail={true}
                  />
                </div>
              </div>

              <div className="pt-3 text-center">
                <span className="text-[11px] font-mono text-[#51607A]">
                  Deterministic parsing layout · Hirevix Career Operating System
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <HirevixFooter />
    </div>
  );
}
