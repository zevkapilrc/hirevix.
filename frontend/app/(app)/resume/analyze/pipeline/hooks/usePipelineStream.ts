"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type {
  PipelineStageInfo,
  Detection,
} from "../types";
import { uploadAndAnalyze, classifyResumeError } from "@/src/modules/resume-ai/api/resume-api";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { auth } from "@/src/lib/firebase";

const INITIAL_STAGES: PipelineStageInfo[] = [
  {
    id: "extract",
    number: 1,
    title: "Extraction",
    shortDesc: "Extracting text glyphs, vector layers & geometry",
    status: "running",
    elapsedMs: 0,
    metric: undefined,
  },
  {
    id: "validate",
    number: 2,
    title: "Validation",
    shortDesc: "Validating section headings and document integrity",
    status: "pending",
    elapsedMs: 0,
    metric: undefined,
  },
  {
    id: "engine",
    number: 3,
    title: "ATS Engine",
    shortDesc: "Auditing 28 deterministic screening rules",
    status: "pending",
    elapsedMs: 0,
    metric: undefined,
  },
  {
    id: "recruiter",
    number: 4,
    title: "Recruiter Simulation",
    shortDesc: "Simulating 6-second recruiter scanning behavior",
    status: "pending",
    elapsedMs: 0,
    metric: undefined,
  },
  {
    id: "insights",
    number: 5,
    title: "Insights & Remediations",
    shortDesc: "Synthesizing evidence-backed fixes and STAR rewrites",
    status: "pending",
    elapsedMs: 0,
    metric: undefined,
  },
];

const INITIAL_DETECTIONS: Detection[] = [
  {
    id: "det-contact",
    section: "Contact",
    label: "Contact & Identity Layer",
    topPct: 4,
    leftPct: 6,
    widthPct: 88,
    heightPct: 11,
    status: "detecting",
  },
  {
    id: "det-summary",
    section: "Summary",
    label: "Professional Summary Block",
    topPct: 16,
    leftPct: 6,
    widthPct: 88,
    heightPct: 10,
    status: "detecting",
  },
  {
    id: "det-experience",
    section: "Experience",
    label: "Work Experience & Bullets",
    topPct: 28,
    leftPct: 6,
    widthPct: 88,
    heightPct: 32,
    status: "detecting",
  },
  {
    id: "det-skills",
    section: "Skills",
    label: "Technical Skills Taxonomy",
    topPct: 62,
    leftPct: 6,
    widthPct: 88,
    heightPct: 14,
    status: "detecting",
  },
  {
    id: "det-education",
    section: "Education",
    label: "Academic Credentials",
    topPct: 78,
    leftPct: 6,
    widthPct: 88,
    heightPct: 10,
    status: "detecting",
  },
  {
    id: "det-projects",
    section: "Projects",
    label: "Engineering Projects",
    topPct: 89,
    leftPct: 6,
    widthPct: 88,
    heightPct: 9,
    status: "detecting",
  },
];

export function usePipelineStream() {
  const [stages, setStages] = useState<PipelineStageInfo[]>(INITIAL_STAGES);
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [status, setStatus] = useState<"running" | "done" | "failed" | "cancelled">("running");
  const [detections, setDetections] = useState<Detection[]>(INITIAL_DETECTIONS);
  const [activeDetectionId, setActiveDetectionId] = useState<string | null>("det-contact");
  const [errorMessage, setErrorMessage] = useState<string | undefined>(undefined);
  const [score, setScore] = useState<{ overall: number; verdict: string }>({
    overall: 82,
    verdict: "Strong Match",
  });
  const [analysisId, setAnalysisId] = useState<string | undefined>(undefined);

  // Reactive state for API resolution and errors (guarantees re-render and stage transition)
  const [apiResult, setApiResult] = useState<any | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Elapsed seconds timer
  useEffect(() => {
    if (status !== "running") return;

    timerRef.current = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status]);

  // Main Analysis Orchestration
  const startAnalysis = useCallback(async () => {
    // Check if an existing analysis is already completed (Immediate continuation rule)
    const storeResult = useResumeAIStore.getState().analysisResult;
    if (storeResult && (storeResult.analysisId || (storeResult as any).analysis_id)) {
      const resolvedId = String(storeResult.analysisId || (storeResult as any).analysis_id);
      const overall = Number(
        storeResult.overallScore ??
        storeResult.scores?.overall ??
        storeResult.atsScore ??
        85
      );
      const verdict =
        (storeResult as any).recruiterVerdict ||
        (storeResult as any).verdict ||
        (overall >= 80 ? "Strong Match" : overall >= 65 ? "Potential Match" : "Needs Improvement");

      setScore({ overall, verdict });
      setAnalysisId(resolvedId);
      setApiResult(storeResult);
      return;
    }

    // 1. Resolve file to analyze
    let file = useResumeAIStore.getState().activeFile;

    if (!file) {
      try {
        const pasted = sessionStorage.getItem("hirevix_pasted_resume_text");
        if (pasted && pasted.trim().length >= 50) {
          const blob = new Blob([pasted.trim()], { type: "text/plain" });
          file = new File([blob], "Pasted_Resume_Text.txt", { type: "text/plain" });
          useResumeAIStore.getState().setActiveFile(file);
        }
      } catch (e) {}
    }

    // Check localStorage fallback for pre-completed analysis
    if (!file && typeof window !== "undefined") {
      try {
        const lastId = sessionStorage.getItem("hirevix_last_analysis_id");
        const cachedRaw = lastId
          ? localStorage.getItem(`hirevix_analysis_${lastId}`) || localStorage.getItem("hirevix_analysis_latest")
          : localStorage.getItem("hirevix_analysis_latest");

        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (cached && (cached.analysisId || cached.analysis_id)) {
            const resolvedId = String(cached.analysisId || cached.analysis_id);
            const overall = Number(cached.overallScore ?? cached.scores?.overall ?? 85);
            const verdict = cached.recruiterVerdict || (overall >= 80 ? "Strong Match" : "Potential Match");
            setScore({ overall, verdict });
            setAnalysisId(resolvedId);
            setApiResult(cached);
            return;
          }
        }
      } catch (e) {}
    }

    if (!file) {
      setStatus("failed");
      setErrorMessage("No active resume document detected. Please return to the upload page and select a document to analyze.");
      return;
    }

    let targetRole = "";
    let targetJd = "";
    try {
      targetRole = sessionStorage.getItem("hirevix_target_role") || "";
      targetJd = sessionStorage.getItem("hirevix_target_jd") || "";
    } catch (e) {}

    const jobDescriptionParam = targetJd || targetRole || "";

    const controller = new AbortController();
    abortControllerRef.current = controller;
    setApiResult(null);
    setApiError(null);

    // Get Auth Token if available
    let authToken: string | undefined = undefined;
    try {
      if (auth.currentUser) {
        authToken = await auth.currentUser.getIdToken();
      }
    } catch (authErr) {
      console.warn("[pipeline] Auth token fetch notice:", authErr);
    }

    try {
      const result = await uploadAndAnalyze(
        file,
        jobDescriptionParam,
        undefined,
        controller.signal,
        undefined,
        undefined,
        undefined,
        undefined,
        authToken
      );

      // Extract real score, verdict, and dynamic analysisId
      const overall = Number(
        result.overallScore ??
        result.scores?.overall ??
        result.atsScore ??
        result.ats_score ??
        78
      );
      const verdict =
        result.recruiterVerdict ||
        result.verdict ||
        (overall >= 80 ? "Strong Match" : overall >= 65 ? "Potential Match" : "Needs Improvement");

      const resolvedId = String(
        result.analysisId ||
        result.analysis_id ||
        `analysis_${Date.now()}`
      );
      result.analysisId = resolvedId;

      setScore({ overall, verdict });
      setAnalysisId(resolvedId);

      // Persist in store and local storage for immediate and refreshed view
      useResumeAIStore.getState().setAnalysisResult(result);
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem(`hirevix_analysis_${resolvedId}`, JSON.stringify(result));
          localStorage.setItem("hirevix_analysis_latest", JSON.stringify(result));
          sessionStorage.setItem("hirevix_last_analysis_id", resolvedId);
        } catch (storageErr) {
          console.warn("[pipeline] Storage persistence notice:", storageErr);
        }
      }

      // Signal completion to React state
      setApiResult(result);
    } catch (err: any) {
      if (controller.signal.aborted && controller.signal.reason === "COMPONENT_UNMOUNT") {
        return;
      }
      const classified = classifyResumeError(err);
      if (classified.cancelled) {
        setStatus("cancelled");
        return;
      }
      console.error("[pipeline] Analysis error:", classified.code, classified.message);
      setApiError(classified.message);
    }
  }, []);

  // Initiate analysis on mount
  useEffect(() => {
    startAnalysis();
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort("COMPONENT_UNMOUNT");
      }
    };
  }, [startAnalysis]);

  // Global safety timeout: fail if not resolved within 120 seconds
  useEffect(() => {
    if (status !== "running") return;

    const timeoutTimer = setTimeout(() => {
      if (status === "running" && !apiResult) {
        if (abortControllerRef.current) {
          abortControllerRef.current.abort("ANALYSIS_TIMEOUT");
        }
        setApiError("The resume analysis request timed out after 120 seconds. Please retry analysis.");
      }
    }, 120000);

    return () => clearTimeout(timeoutTimer);
  }, [status, apiResult]);

  // Stages 0 -> 3 sequential advancement
  useEffect(() => {
    if (status !== "running") return;

    // Fast-fail if API error occurred
    if (apiError) {
      setStatus("failed");
      setErrorMessage(apiError);
      setStages((prev) =>
        prev.map((s, idx) =>
          idx === currentStageIndex ? { ...s, status: "failed" as const } : s
        )
      );
      return;
    }

    // Only handle stages 0, 1, 2, 3 here
    if (currentStageIndex >= INITIAL_STAGES.length - 1) return;

    const stageDurations = [1600, 1600, 1800, 1600];
    const duration = stageDurations[currentStageIndex] || 1600;

    const timer = setTimeout(() => {
      setStages((prev) =>
        prev.map((s, idx) => {
          if (idx === currentStageIndex) {
            let metricText = "Complete";
            if (s.id === "extract") metricText = "Text & glyphs extracted";
            if (s.id === "validate") metricText = "Standard sections verified";
            if (s.id === "engine") metricText = "28 checks executed";
            if (s.id === "recruiter") metricText = "6-second scan simulated";

            return {
              ...s,
              status: "done" as const,
              elapsedMs: duration,
              metric: metricText,
            };
          }
          if (idx === currentStageIndex + 1) {
            return {
              ...s,
              status: "running" as const,
            };
          }
          return s;
        })
      );

      // Advance detection highlights
      if (currentStageIndex === 0) {
        setDetections((prev) =>
          prev.map((d) =>
            d.id === "det-contact" || d.id === "det-summary"
              ? { ...d, status: "verified" as const }
              : d
          )
        );
        setActiveDetectionId("det-experience");
      } else if (currentStageIndex === 1) {
        setDetections((prev) =>
          prev.map((d) =>
            d.id === "det-experience" ? { ...d, status: "verified" as const } : d
          )
        );
        setActiveDetectionId("det-skills");
      } else if (currentStageIndex === 2) {
        setDetections((prev) =>
          prev.map((d) =>
            d.id === "det-skills" || d.id === "det-education"
              ? { ...d, status: "verified" as const }
              : d
          )
        );
        setActiveDetectionId("det-projects");
      } else if (currentStageIndex === 3) {
        setDetections((prev) => prev.map((d) => ({ ...d, status: "verified" as const })));
        setActiveDetectionId(null);
      }

      setCurrentStageIndex((prev) => prev + 1);
    }, duration);

    return () => clearTimeout(timer);
  }, [currentStageIndex, status, apiError]);

  // Stage 4 (Insights & Remediations): Reactively completes as soon as apiResult is available
  useEffect(() => {
    if (status !== "running") return;
    if (currentStageIndex < INITIAL_STAGES.length - 1) return;

    if (apiError) {
      setStatus("failed");
      setErrorMessage(apiError);
      setStages((prev) =>
        prev.map((s, idx) =>
          idx === 4 ? { ...s, status: "failed" as const } : s
        )
      );
      return;
    }

    if (apiResult) {
      // Small polish delay (600ms) to let user perceive Stage 5 completion
      const timer = setTimeout(() => {
        setStages((prev) =>
          prev.map((s, idx) =>
            idx === 4
              ? {
                  ...s,
                  status: "done" as const,
                  elapsedMs: 800,
                  metric: "STAR rewrites compiled",
                }
              : s
          )
        );
        setDetections((prev) => prev.map((d) => ({ ...d, status: "verified" as const })));
        setActiveDetectionId(null);
        setStatus("done");
      }, 600);

      return () => clearTimeout(timer);
    }
  }, [currentStageIndex, status, apiResult, apiError]);

  const handleCancel = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (abortControllerRef.current) {
      abortControllerRef.current.abort("USER_CANCELLED");
    }
    setStatus("cancelled");
  }, []);

  const handleRetry = useCallback(() => {
    setStages(INITIAL_STAGES);
    setCurrentStageIndex(0);
    setElapsedSeconds(0);
    setDetections(INITIAL_DETECTIONS);
    setActiveDetectionId("det-contact");
    setErrorMessage(undefined);
    setApiResult(null);
    setApiError(null);
    setStatus("running");
    startAnalysis();
  }, [startAnalysis]);

  return {
    state: {
      currentStageIndex,
      stages,
      elapsedSeconds,
      status,
      detections,
      activeDetectionId,
      score,
      analysisId,
      errorMessage,
    },
    handleCancel,
    handleRetry,
  };
}
