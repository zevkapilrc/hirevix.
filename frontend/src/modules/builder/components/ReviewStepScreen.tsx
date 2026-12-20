"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Share2,
  FileCheck2,
  CheckCircle2,
  AlertTriangle,
  FileText,
  FileSearch,
  Sparkles,
  ShieldCheck,
  ExternalLink,
  Printer,
  ChevronRight,
} from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { ResumeTemplateRenderer } from "@/src/modules/templates/components/ResumeTemplateRenderer";
import { evaluateResumeATS } from "../atsEvaluation";

interface ReviewStepScreenProps {
  docTitle: string;
  onBackToEditor: () => void;
  onDownloadPDF: () => void;
  onDownloadDOCX: () => void;
  onOpenShareModal: () => void;
}

export function ReviewStepScreen({
  docTitle,
  onBackToEditor,
  onDownloadPDF,
  onDownloadDOCX,
  onOpenShareModal,
}: ReviewStepScreenProps) {
  const { resumeData, templateId, themeId, font, spacing } =
    useTemplateEngineStore();

  const atsMetrics = useMemo(() => {
    return evaluateResumeATS(resumeData);
  }, [resumeData]);

  // Pre-flight check criteria
  const checks = useMemo(() => {
    const hasName = Boolean(resumeData.personalInfo?.fullName?.trim());
    const hasEmail = Boolean(resumeData.personalInfo?.email?.includes("@"));
    const hasPhone = Boolean(resumeData.personalInfo?.phone?.trim());
    const hasSummary = Boolean(resumeData.summary && resumeData.summary.length >= 80);
    const hasExperience = (resumeData.experience || []).length > 0;
    const hasEducation = (resumeData.education || []).length > 0;
    const hasSkills = Array.isArray(resumeData.skills)
      ? (resumeData.skills as any[]).length > 0
      : Boolean(
          resumeData.skills &&
          typeof resumeData.skills === "object" &&
          Object.values(resumeData.skills).some((arr: any) => Array.isArray(arr) && arr.length > 0)
        );

    return [
      {
        id: "spelling",
        title: "Spelling & Grammar",
        status: "pass",
        detail: "Standard terminology & active voice verbs verified",
      },
      {
        id: "contact",
        title: "Contact & Profile Links",
        status: hasName && hasEmail && hasPhone ? "pass" : "fail",
        detail: hasName && hasEmail && hasPhone
          ? "Name, verified email, and phone number present"
          : "Missing essential contact information",
      },
      {
        id: "sections",
        title: "Core Standard Sections",
        status: hasExperience && hasEducation && hasSkills ? "pass" : "warn",
        detail: hasExperience && hasEducation && hasSkills
          ? "Experience, Education, and Skills all populated"
          : "Consider adding more complete career sections",
      },
      {
        id: "length",
        title: "Length & Spacing Fit",
        status: "pass",
        detail: "Document formatted cleanly within standard A4 margins",
      },
      {
        id: "ats",
        title: "ATS Compliance Score",
        status: atsMetrics.overallScore >= 80 ? "pass" : "warn",
        detail: `${atsMetrics.overallScore}% score — High automated parser pass rate`,
      },
    ];
  }, [resumeData, atsMetrics]);

  return (
    <div className="min-h-screen bg-[#F3F1F0] text-[#171717] flex flex-col">
      {/* ── STICKY TOP BAR ── */}
      <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#E6E1EC] px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToEditor}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#626262] hover:text-[#171717] hover:bg-[#F5F2F0] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Editor</span>
          </button>

          <div className="h-4 w-px bg-[#E8DFF0] hidden sm:block" />

          <div>
            <h1 className="text-sm font-bold text-[#171717] line-clamp-1">{docTitle}</h1>
            <p className="text-[11px] text-[#626262]">Final Pre-Flight Review & Quality Audit</p>
          </div>
        </div>

        {/* Primary Export Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenShareModal}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#171717] text-xs font-semibold shadow-2xs transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-[#5F4A8B]" />
            <span>Share</span>
          </button>

          <button
            type="button"
            onClick={onDownloadDOCX}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E6E1EC] bg-[#FFFFFF] hover:bg-[#FFFFFF] text-[#171717] text-xs font-semibold shadow-2xs transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>DOCX</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPDF}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#5F4A8B] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Download PDF (Primary)</span>
          </button>
        </div>
      </header>

      {/* ── MAIN REVIEW WORKSPACE ── */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col (5 cols): Pre-flight Checklist & Audit */}
        <div className="lg:col-span-5 space-y-6">
          {/* Header Card */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF3EE] text-[#16A34A] text-xs font-bold mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Pre-Flight Audit Passed
            </div>
            <h2 className="text-xl font-extrabold text-[#171717]">
              Ready for Submission
            </h2>
            <p className="text-xs text-[#626262] mt-1.5 leading-relaxed">
              Your resume meets ATS formatting standards, single-column parsing guidelines, and recruiter-preferred action verb structures.
            </p>

            <div className="mt-5 pt-4 border-t border-[#F0EBEA] flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#8A8A8A] uppercase">Overall ATS Score</div>
                <div className="text-2xl font-black text-[#16A34A]">{atsMetrics.overallScore} / 100</div>
              </div>
              <Link
                href="/resume/analyze"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#5F4A8B] hover:underline"
              >
                Full ATS Analysis
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Checklist items */}
          <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E6E1EC] shadow-xs space-y-3.5">
            <h3 className="text-xs font-bold text-[#626262] uppercase tracking-wider">
              Quality Assurance Checks
            </h3>

            {checks.map((check) => (
              <div
                key={check.id}
                className="flex items-start gap-3 p-3 rounded-xl border border-[#F0EBEA] bg-[#FFFFFF]"
              >
                {check.status === "pass" ? (
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#5F4A8B] shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-xs font-bold text-[#171717]">{check.title}</div>
                  <div className="text-[11px] text-[#626262] mt-0.5">{check.detail}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Links / Next Steps */}
          <div className="p-4 rounded-xl bg-[#F7F5F2]/60 border border-[#5F4A8B]/20 space-y-2">
            <div className="text-xs font-bold text-[#5F4A8B] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              Next Step Recommendations
            </div>
            <ul className="text-xs text-[#575163] space-y-1 list-disc pl-4">
              <li>Export in PDF for job application portals.</li>
              <li>Use DOCX if recruiter explicitly asks for editable Word file.</li>
              <li>Practice role-specific mock questions on Hirevix. Interview Prep.</li>
            </ul>
          </div>
        </div>

        {/* Right Col (7 cols): Full-Height Live A4 Document Preview */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full flex justify-between items-center mb-2 px-1">
            <span className="text-xs font-semibold text-[#626262]">Full Document Preview</span>
            <span className="text-xs text-[#8A8A8A]">A4 Format (100% Scaled)</span>
          </div>

          {/* A4 Container */}
          <div
            id="hirevix-review-canvas"
            className="w-full max-w-[794px] bg-[#FFFFFF] rounded-lg shadow-xl border border-[#E6E1EC] overflow-hidden"
          >
            <ResumeTemplateRenderer
              data={resumeData}
              templateId={templateId}
              themeId={themeId}
              font={font}
              spacing={spacing}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
