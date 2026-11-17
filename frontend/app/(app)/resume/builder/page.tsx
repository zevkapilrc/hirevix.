"use client";

import React, { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { convertAnalysisResultToResumeData } from "@/src/modules/templates/utils/resumeDataAdapter";
import { ResumeBuilderWorkspace } from "@/src/modules/builder/ResumeBuilderWorkspace";
import { LatticeLoader } from "@/src/components/ui/LatticeLoader";
import { MarketingNavbar } from "@/src/navigation/components/MarketingNavbar";

function ResumeBuilderPageContent() {
  const searchParams = useSearchParams();
  const templateQueryParam = searchParams.get("template");

  const { analysisResult } = useResumeAIStore();
  const {
    resumeData,
    templateId,
    setTemplateId,
    setThemeId,
    setResumeData,
  } = useTemplateEngineStore();

  // 1. Sync template query param (?template=...)
  useEffect(() => {
    if (templateQueryParam && templateQueryParam !== templateId) {
      setTemplateId(templateQueryParam);
      const matched = RESUME_TEMPLATES_REGISTRY.find(
        (t) => t.id === templateQueryParam
      );
      if (matched?.defaultTheme) {
        setThemeId(matched.defaultTheme);
      }
    }
  }, [templateQueryParam, templateId, setTemplateId, setThemeId]);

  // 2. Synchronize analyzed resume if user came from AI resume analyzer
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const directResumeData = localStorage.getItem(
          "hirevix_analyzed_resume_data"
        );
        if (directResumeData) {
          const parsed = JSON.parse(directResumeData);
          if (parsed && parsed.personalInfo && parsed.personalInfo.fullName) {
            setResumeData(parsed);
            return;
          }
        }

        if (analysisResult) {
          const adapted = convertAnalysisResultToResumeData(analysisResult);
          if (adapted && adapted.personalInfo && adapted.personalInfo.fullName) {
            setResumeData(adapted);
          }
        }
      } catch (err) {
        console.error("Failed to load cached resume data in builder:", err);
      }
    }
  }, [analysisResult, setResumeData]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-navy-900 overflow-x-hidden">
      {/* ── 1. GLOBAL NAVIGATION BAR (Hidden in print) ── */}
      <div className="print:hidden shrink-0 z-50">
        <MarketingNavbar />
      </div>

      {/* ── 2. LIVE RESUME BUILDER WORKSPACE ── */}
      <main className="flex-1 flex flex-col min-h-0 h-[calc(100vh-68px)] overflow-hidden relative">
        <ResumeBuilderWorkspace />
      </main>
    </div>
  );
}

export default function ResumeBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="w-screen h-screen flex flex-col items-center justify-center bg-[#FFFFFF] gap-3">
          <LatticeLoader />
          <p className="text-xs font-semibold text-[#6B6585]">
            Initializing Live Resume Workspace...
          </p>
        </div>
      }
    >
      <ResumeBuilderPageContent />
    </Suspense>
  );
}
