"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, X } from "lucide-react";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { RESUME_TEMPLATES_REGISTRY } from "@/src/modules/templates/registry/template-registry";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { getAnalysisById } from "@/src/modules/resume-ai/api/resume-api";
import {
  convertAnalysisResultToResumeData,
  recommendTemplateForResume,
} from "@/src/modules/templates/utils/resumeDataAdapter";
import { ResumeStudioWorkspace } from "@/src/modules/builder/ResumeStudioWorkspace";
import { LatticeLoader } from "@/src/components/ui/LatticeLoader";
import { masterProfileClient } from "@/src/lib/profile/masterProfileClient";
import { ProfileMergeReviewModal } from "@/src/components/profile/ProfileMergeReviewModal";
import type { ResumeData } from "@/src/modules/templates/types/template-types";
import toast from "react-hot-toast";

function buildResumeDataFromProjection(proj: Record<string, any>, existing: ResumeData): ResumeData {
  const id = proj.identity || {};
  return {
    ...existing,
    personalInfo: {
      ...existing.personalInfo,
      fullName: id.full_name || existing.personalInfo.fullName,
      professionalTitle: id.headline || existing.personalInfo.professionalTitle,
      email: id.email || existing.personalInfo.email,
      phone: id.phone || existing.personalInfo.phone,
      location: id.location || existing.personalInfo.location,
      linkedin: id.linkedin_url || existing.personalInfo.linkedin,
      github: id.github_url || existing.personalInfo.github,
      portfolio: id.portfolio_url || existing.personalInfo.portfolio,
    },
    summary: id.professional_summary || existing.summary,
    education: Array.isArray(proj.education) && proj.education.length
      ? proj.education.map((e: any, idx: number) => ({
          id: `edu-${e.id || idx}`,
          institution: e.institution || "",
          degree: e.degree || "",
          field: e.specialization || "",
          location: "",
          startDate: e.start_year || "",
          endDate: e.graduation_year || "",
          grade: e.grade || "",
        }))
      : existing.education,
    experience: Array.isArray(proj.experience) && proj.experience.length
      ? proj.experience.map((ex: any, idx: number) => ({
          id: `exp-${ex.id || idx}`,
          company: ex.company_name || "",
          position: ex.job_title || "",
          location: ex.location || "",
          startDate: ex.start_date || "",
          endDate: ex.currently_working ? "Present" : ex.end_date || "",
          current: Boolean(ex.currently_working),
          description: ex.responsibilities || "",
          achievements: ex.achievements ? [ex.achievements] : [],
        }))
      : existing.experience,
    skills: Array.isArray(proj.skills) && proj.skills.length
      ? {
          ...existing.skills,
          technical: proj.skills,
        }
      : existing.skills,
    projects: Array.isArray(proj.projects) && proj.projects.length
      ? proj.projects.map((pr: any, idx: number) => ({
          id: `proj-${pr.id || idx}`,
          name: pr.project_name || "",
          description: pr.description || "",
          technologies: pr.technologies || [],
          url: pr.project_url || "",
          github: pr.repository_url || "",
          achievements: [],
        }))
      : existing.projects,
    certifications: Array.isArray(proj.certifications) && proj.certifications.length
      ? proj.certifications.map((ct: any, idx: number) => ({
          id: `cert-${ct.id || idx}`,
          name: ct.certification_name || "",
          issuer: ct.issuing_organization || "",
          date: ct.issue_date || "",
          credentialUrl: ct.credential_url || "",
        }))
      : existing.certifications,
  };
}

function ResumeBuilderPageContent() {
  const searchParams = useSearchParams();
  const templateQueryParam = searchParams.get("template");
  const analysisIdQueryParam = searchParams.get("analysisId");

  const { analysisResult } = useResumeAIStore();
  const {
    resumeData,
    templateId,
    themeId,
    setTemplateId,
    setThemeId,
    setResumeData,
  } = useTemplateEngineStore();

  const lastSyncedTemplateParamRef = useRef<string | null>(null);

  // 1. Sync template query param (?template=...) on initial arrival or param change only
  useEffect(() => {
    if (!templateQueryParam) return;
    if (lastSyncedTemplateParamRef.current === templateQueryParam) return;
    lastSyncedTemplateParamRef.current = templateQueryParam;
    setTemplateId(templateQueryParam);
    const matched = RESUME_TEMPLATES_REGISTRY.find(
      (t) => t.id === templateQueryParam
    );
    if (matched?.defaultTheme) {
      setThemeId(matched.defaultTheme);
    }
  }, [templateQueryParam, setTemplateId, setThemeId]);

  const [pendingSyncProj, setPendingSyncProj] = useState<Record<string, any> | null>(null);
  const [syncingProfile, setSyncingProfile] = useState(false);
  const [savingVersion, setSavingVersion] = useState(false);
  const [activeAnalysisId, setActiveAnalysisId] = useState<string | null>(analysisIdQueryParam);
  const [builderMergeOpen, setBuilderMergeOpen] = useState(false);

  const isTailoredResume = Boolean(
    searchParams.get("jobId") ||
      searchParams.get("jd") ||
      (typeof window !== "undefined" && localStorage.getItem("hirevix_tailored_job_id"))
  );

  const builderIncomingPayload = {
    full_name: resumeData.personalInfo?.fullName || "",
    email: resumeData.personalInfo?.email || "",
    phone: resumeData.personalInfo?.phone || "",
    headline: resumeData.personalInfo?.professionalTitle || "",
    professional_summary: resumeData.summary || "",
    linkedin_url: resumeData.personalInfo?.linkedin || "",
    github_url: resumeData.personalInfo?.github || "",
    portfolio_url: resumeData.personalInfo?.portfolio || "",
    education: (resumeData.education || []).map((e) => ({
      institution: e.institution,
      degree: e.degree,
      specialization: e.field,
      start_year: e.startDate,
      graduation_year: e.endDate,
      grade: e.grade,
    })),
    experience: (resumeData.experience || []).map((ex) => ({
      company_name: ex.company,
      job_title: ex.position,
      location: ex.location,
      start_date: ex.startDate,
      end_date: ex.endDate,
      currently_working: ex.current,
      bullets: ex.achievements,
    })),
    projects: (resumeData.projects || []).map((pr) => ({
      project_name: pr.name,
      description: pr.description,
      technologies: pr.technologies,
      project_url: pr.url,
      repository_url: pr.github,
    })),
    skills: [
      ...(resumeData.skills?.technical || []),
      ...(resumeData.skills?.tools || []),
      ...(resumeData.skills?.soft || []),
    ].map((s) => ({ skill_name: s })),
    certifications: (resumeData.certifications || []).map((c) => ({
      certification_name: c.name,
      issuing_organization: c.issuer,
      issue_date: c.date,
      credential_url: c.credentialUrl,
    })),
    languages: (resumeData.languages || []).map((l) =>
      typeof l === "string"
        ? { language: l, proficiency: "Conversational" }
        : { language: (l as any).name || "", proficiency: (l as any).level || "Conversational" }
    ),
    achievements: (resumeData.achievements || []).map((a) =>
      typeof a === "string" ? { title: a } : { title: a.title, description: a.description, date: a.date }
    ),
  };

  useEffect(() => {
    if (analysisIdQueryParam) {
      setActiveAnalysisId(analysisIdQueryParam);
    } else if (typeof window !== "undefined") {
      const savedId = localStorage.getItem("hirevix_active_analysis_id");
      if (savedId) setActiveAnalysisId(savedId);
    }
  }, [analysisIdQueryParam]);

  // 2. Synchronize analyzed resume OR prepopulate new blank builder draft from Master Profile
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const storedAnalysisId = localStorage.getItem("hirevix_active_analysis_id");
        const directResumeData = localStorage.getItem("hirevix_analyzed_resume_data");
        if (
          directResumeData &&
          (!analysisIdQueryParam || storedAnalysisId === analysisIdQueryParam)
        ) {
          const parsed = JSON.parse(directResumeData);
          if (parsed && parsed.personalInfo && (parsed.personalInfo.fullName || parsed.summary || (parsed.experience?.length || 0) > 0)) {
            setResumeData(parsed);
            return;
          }
        }

        if (analysisIdQueryParam) {
          void getAnalysisById(analysisIdQueryParam).then((res) => {
            if (res?.success && res?.data) {
              const adapted = convertAnalysisResultToResumeData(res.data, res.data.rawText || "", true);
              if (adapted?.personalInfo?.fullName || adapted?.summary || (adapted?.experience?.length || 0) > 0) {
                const tpl = templateQueryParam || recommendTemplateForResume(adapted);
                setResumeData(adapted);
                setTemplateId(tpl);
                localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(adapted));
                localStorage.setItem("hirevix_active_analysis_id", analysisIdQueryParam);
              }
            }
          }).catch(() => {});
          return;
        }

        if (analysisResult) {
          const adapted = convertAnalysisResultToResumeData(analysisResult, "", true);
          if (adapted && adapted.personalInfo && adapted.personalInfo.fullName) {
            setResumeData(adapted);
            return;
          }
        }
      } catch (err) {
        console.error("Failed to load cached resume data in builder:", err);
      }
    }

    if (!resumeData?.personalInfo?.fullName) {
      void masterProfileClient
        .getFeatureProjection("resume_builder")
        .then((proj) => {
          if (proj?.identity?.full_name) {
            setResumeData(buildResumeDataFromProjection(proj, resumeData));
          }
        })
        .catch(() => {});
    }
  }, [analysisResult, analysisIdQueryParam, setResumeData]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSaveAnalysisVersion = async (label: string) => {
    setSavingVersion(true);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      const { auth } = await import("@/src/lib/firebase");
      const token = await auth.currentUser?.getIdToken().catch(() => null);
      if (token) headers["Authorization"] = `Bearer ${token}`;

      if (activeAnalysisId && activeAnalysisId !== "sample" && activeAnalysisId !== "demo") {
        await fetch(`/api/resume/analysis/${encodeURIComponent(activeAnalysisId)}/versions`, {
          method: "POST",
          headers,
          body: JSON.stringify({
            label,
            resume_data: resumeData,
            template_id: templateId,
            theme_id: themeId,
          }),
        });
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("hirevix_analyzed_resume_data", JSON.stringify(resumeData));
      }
      toast.success(`Saved "${label}" cleanly (Original upload preserved).`);
      if (!isTailoredResume) {
        setBuilderMergeOpen(true);
      }
    } catch {
      toast.error("Could not save resume version.");
    } finally {
      setSavingVersion(false);
    }
  };

  const handleRequestProfileSync = async () => {
    setSyncingProfile(true);
    try {
      const proj = await masterProfileClient.getFeatureProjection("resume_builder");
      setPendingSyncProj(proj);
    } catch {
      // Ignore if unauthenticated
    } finally {
      setSyncingProfile(false);
    }
  };

  return (
    <div className="h-[100dvh] w-full flex flex-col bg-[#FFFFFF] text-navy-900 overflow-hidden">
      {pendingSyncProj && (
        <div className="bg-[#FAF8F5] border-b border-[#E6E1EC] px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <span className="text-[#28252D] font-medium text-[11px] sm:text-xs">
            Update this resume using my latest profile (identity, education, skills &amp; experience)?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setResumeData(buildResumeDataFromProjection(pendingSyncProj, resumeData));
                setPendingSyncProj(null);
              }}
              className="type-button inline-flex items-center gap-1 rounded-lg bg-[#5F4A8B] text-white px-2.5 py-1 text-[11px] cursor-pointer border-none"
            >
              <Check className="w-3 h-3" /> Confirm Sync
            </button>
            <button
              type="button"
              onClick={() => setBuilderMergeOpen(true)}
              className="type-button inline-flex items-center gap-1 rounded-lg border border-[#E6E1EC] bg-white text-[#28252D] px-2.5 py-1 text-[11px] cursor-pointer"
            >
              Push Builder Edits to Profile
            </button>
            <button
              type="button"
              onClick={() => setPendingSyncProj(null)}
              className="inline-flex items-center gap-1 text-[#7E778B] hover:text-[#28252D] text-[11px] cursor-pointer bg-transparent border-none"
            >
              <X className="w-3 h-3" /> Cancel
            </button>
          </div>
        </div>
      )}
      <ProfileMergeReviewModal
        open={builderMergeOpen}
        source="builder"
        incomingData={builderIncomingPayload}
        isTailored={isTailoredResume}
        title="Sync Builder Changes to Career Profile"
        onClose={() => setBuilderMergeOpen(false)}
        onApplied={(_, appliedFields) => {
          toast.success(
            appliedFields.length
              ? `Synced ${appliedFields.length} section(s) to your Career Profile.`
              : "Career Profile kept unchanged."
          );
        }}
      />
      {/* ── LIVE RESUME BUILDER WORKSPACE (FULL VIEWPORT STUDIO) ── */}
      <main className="flex-1 flex flex-col min-h-0 h-full overflow-hidden relative">
        <ResumeStudioWorkspace
          hasAnalysisVersionTarget={Boolean(activeAnalysisId)}
          savingVersion={savingVersion}
          onSaveFinalVersion={() => handleSaveAnalysisVersion("Final Resume")}
          syncingProfile={syncingProfile}
          onSyncLatestProfile={handleRequestProfileSync}
        />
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
          <p className="text-xs font-semibold text-[#7E778B]">
            Initializing Live Resume Workspace...
          </p>
        </div>
      }
    >
      <ResumeBuilderPageContent />
    </Suspense>
  );
}
