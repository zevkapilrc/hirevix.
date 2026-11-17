"use client";

import { CareerProfile } from "@/src/store/useCareerProfileStore";
import { useSavedJobsStore, SavedJobRecord } from "@/src/store/useSavedJobsStore";

export interface RecentAnalysisItem {
  analysisId: string;
  resumeId?: string;
  fileName: string;
  overallScore: number;
  atsScore: number;
  status: "COMPLETED" | "PROCESSING" | "FAILED";
  createdAt: string;
}

export interface ResumeDraftItem {
  id: string;
  title: string;
  lastUpdated: string;
  status: "Draft" | "Analyzed" | "Ready";
  sectionCount: number;
}

export interface ProfileActionStep {
  id: string;
  label: string;
  description: string;
  href: string;
  isComplete: boolean;
  priority: "High" | "Medium" | "Low";
}

/**
 * Retrieves all verified, persistent resume analyses for the candidate
 * combining backend API persistence with local client storage cache.
 */
export async function getCandidateAnalyses(authToken?: string): Promise<RecentAnalysisItem[]> {
  const map = new Map<string, RecentAnalysisItem>();

  // 1. Discover client-persisted analyses in localStorage first (Instant, 0ms)
  if (typeof window !== "undefined") {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;

        if (
          key.startsWith("hirevix_analysis_") &&
          key !== "hirevix_analysis_latest" &&
          !key.includes("active")
        ) {
          try {
            const raw = localStorage.getItem(key);
            if (!raw) continue;
            const parsed = JSON.parse(raw);
            const id = parsed.analysisId || parsed.resumeId || key.replace("hirevix_analysis_", "");

            if (id && !map.has(id)) {
              const score =
                Number(parsed.overallScore) ||
                Number(parsed.atsScore) ||
                Number(parsed.scores?.overall) ||
                80;

              map.set(id, {
                analysisId: id.startsWith("hirevix_analysis_") ? id : `hirevix_analysis_${id}`,
                resumeId: parsed.resumeId || id,
                fileName: parsed.fileName || parsed.filename || "Uploaded Resume.pdf",
                overallScore: score,
                atsScore: Number(parsed.atsScore) || score,
                status: "COMPLETED",
                createdAt: parsed.createdAt || parsed.timestamp || new Date().toISOString(),
              });
            }
          } catch (e) {
            // ignore non-json
          }
        }
      }
    } catch (e) {
      console.warn("[getCandidateAnalyses] localStorage scan error:", e);
    }
  }

  // 2. Fetch from backend API with a 2-second timeout
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const headers: Record<string, string> = { "Cache-Control": "no-store" };
    if (authToken) {
      headers["Authorization"] = `Bearer ${authToken}`;
    } else if (typeof window !== "undefined") {
      const localToken =
        localStorage.getItem("token") ||
        localStorage.getItem("auth_token") ||
        localStorage.getItem("hv_token");
      if (localToken) headers["Authorization"] = `Bearer ${localToken}`;
    }

    const res = await fetch("/api/resume/my-analyses", {
      method: "GET",
      headers,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        for (const item of json.data) {
          if (item && item.analysisId) {
            map.set(item.analysisId, {
              analysisId: item.analysisId,
              resumeId: item.resumeId,
              fileName: item.fileName || "Resume.pdf",
              overallScore: Number(item.overallScore) || 75,
              atsScore: Number(item.atsScore) || Number(item.overallScore) || 75,
              status: item.status || "COMPLETED",
              createdAt: item.createdAt || new Date().toISOString(),
            });
          }
        }
      }
    }
  } catch (err) {
    // Timeout or network notice - gracefully rely on map from localStorage
  }

  const list = Array.from(map.values());
  // Sort descending by date
  list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  return list;
}

/**
 * Checks for saved resumes or drafts in Resume Forge / Builder.
 */
export function getSavedResumeDrafts(): ResumeDraftItem[] {
  const drafts: ResumeDraftItem[] = [];

  if (typeof window !== "undefined") {
    try {
      const rawData = localStorage.getItem("hirevix_analyzed_resume_data");
      const lastSynced = localStorage.getItem("hirevix_resume_last_synced");

      if (rawData) {
        const parsed = JSON.parse(rawData);
        const name = parsed.personalInfo?.name || "My Master Resume";
        const expCount = (parsed.experience || []).length;
        const eduCount = (parsed.education || []).length;
        const projCount = (parsed.projects || []).length;
        const total = expCount + eduCount + projCount;

        drafts.push({
          id: "master-draft",
          title: name,
          lastUpdated: lastSynced ? new Date(lastSynced).toLocaleDateString() : "Recently",
          status: "Ready",
          sectionCount: total,
        });
      }
    } catch (e) {
      console.warn("[getSavedResumeDrafts] Parse error:", e);
    }
  }

  return drafts;
}

/**
 * Inspects real profile completeness and identifies missing high-leverage fields.
 */
export function auditProfileCompleteness(profile: CareerProfile): {
  score: number;
  missingSteps: ProfileActionStep[];
} {
  const steps: ProfileActionStep[] = [];

  // Step 1: Target Role
  const hasTarget = Boolean(profile?.targetRoles && profile.targetRoles.length > 0 && profile.targetRoles[0]);
  steps.push({
    id: "step-target-role",
    label: "Specify target career role",
    description: "Aligns your resume checks and job recommendations with specific hiring tracks.",
    href: "/career-path",
    isComplete: hasTarget,
    priority: "High",
  });

  // Step 2: Resume Uploaded & Analyzed
  const hasResume = Boolean(profile?.atsScore && profile.atsScore > 0);
  steps.push({
    id: "step-resume-analysis",
    label: "Complete 28-point deterministic ATS scan",
    description: "Detects unquantified bullets, layout traps, and keyword gaps.",
    href: "/resume/analyze",
    isComplete: hasResume,
    priority: "High",
  });

  // Step 3: Verified Technical Skills
  const skillCount = (profile?.skills?.length || 0) + (profile?.technicalSkills?.length || 0);
  steps.push({
    id: "step-skills",
    label: "Verify core technical skills",
    description: "At least 3 verified technical skills required for automated employer matching.",
    href: "/skill-gap",
    isComplete: skillCount >= 3,
    priority: "Medium",
  });

  // Step 4: Education or Experience
  const hasExpOrEdu = Boolean(
    (profile?.education && profile.education.length > 0) ||
    (profile?.experience && profile.experience.length > 0) ||
    (profile?.projects && profile.projects.length > 0)
  );
  steps.push({
    id: "step-experience",
    label: "Add education or project history",
    description: "Grounds your resume in verified dates, degree, or GitHub repositories.",
    href: "/profile",
    isComplete: hasExpOrEdu,
    priority: "Medium",
  });

  const completed = steps.filter((s) => s.isComplete).length;
  const score = Math.round((completed / steps.length) * 100);

  return {
    score,
    missingSteps: steps.filter((s) => !s.isComplete),
  };
}
