/**
 * Zustand store for Resume AI state management V8.0.
 * Implements strict state machine lifecycle, immutable session isolation,
 * cryptographic text hash verification, and zero fallback merging.
 */

import { create } from "zustand";
import type {
  FullAnalysisResult,
  UploadState,
  AnalysisPipelineStep,
  ResumeAnalysisSession,
  AnalysisSessionState,
} from "../types";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useTemplateEngineStore } from "@/src/modules/templates/store/useTemplateEngineStore";
import { syncAnalysisToResumeBuilder } from "@/src/modules/templates/utils/resumeDataAdapter";

export const DEFAULT_PIPELINE_STEPS: AnalysisPipelineStep[] = [
  { id: "step-1", name: "Multi-Stage Document Parsing", description: "Extracting text, fonts, tables, and layout structure via dual PyMuPDF + PDFPlumber engines.", status: "pending" },
  { id: "step-2", name: "Section Detection & Validation", description: "Identifying Summary, Experience, Projects/Fieldwork, Education, and Skills sections with zero hallucination.", status: "pending" },
  { id: "step-3", name: "Contact & Evidence Extraction", description: "Verifying email, phone, location, LinkedIn, and professional presence URLs.", status: "pending" },
  { id: "step-4", name: "Domain-Adaptive ATS Simulation", description: "Simulating major ATS systems with domain-adaptive weighting tailored to candidate discipline.", status: "pending" },
  { id: "step-5", name: "Universal Skill Taxonomy", description: "Categorizing technical, clinical, legal, and professional skills across 16 domains.", status: "pending" },
  { id: "step-6", name: "Practical Experience Analysis", description: "Evaluating projects, clinical rotations, moot courts, field trials, and measurable outcomes.", status: "pending" },
  { id: "step-7", name: "Experience & STAR Audit", description: "Analyzing action verb strength, quantification rates, and bullet point structure.", status: "pending" },
  { id: "step-8", name: "Education & Credential Audit", description: "Checking degree formatting, institution recognition, and specialization details.", status: "pending" },
  { id: "step-9", name: "Domain Career Path Intelligence", description: "Generating evidence-grounded career blueprints and qualification validations.", status: "pending" },
  { id: "step-10", name: "Grammar & Passive Voice Audit", description: "Scanning for passive phrases, buzzwords, weak verbs, and writing tone issues.", status: "pending" },
  { id: "step-11", name: "Layout & Machine Readability", description: "Auditing font consistency, table parsing risks, and whitespace distribution.", status: "pending" },
  { id: "step-12", name: "6-Second Recruiter Eye Scan", description: "Simulating industry recruiter visual scan pattern and shortlist decision.", status: "pending" },
  { id: "step-13", name: "Career Trajectory & Readiness", description: "Determining candidate stage, promotion readiness, and career level classification.", status: "pending" },
  { id: "step-14", name: "Improvement & Learning Engine", description: "Generating concrete, evidence-backed improvements and domain learning roadmaps.", status: "pending" },
  { id: "step-15", name: "Executive Report & Intelligence", description: "Assembling weighted multi-category score model and final intelligence report.", status: "pending" },
];

interface ResumeAIState {
  // Session State Machine & Isolation
  activeSession: ResumeAnalysisSession | null;
  sessionState: AnalysisSessionState;
  activeResumeId: string | null;
  activeRequestId: string | null;
  activeTextHash: string | null;
  activeUploadSessionId: string | null;
  abortController: AbortController | null;

  // Upload State
  uploadState: UploadState;
  setUploadState: (state: Partial<UploadState>) => void;
  resetUpload: () => void;

  // Session Lifecycle Actions
  startUploadSession: (
    resumeId: string,
    requestId: string,
    uploadSessionId?: string,
    textHash?: string,
    fileName?: string
  ) => AbortSignal;
  setSessionStatus: (status: AnalysisSessionState, errorMsg?: string) => void;

  // Pipeline
  pipelineSteps: AnalysisPipelineStep[];
  updatePipelineStep: (stepId: string, status: AnalysisPipelineStep["status"]) => void;
  resetPipeline: () => void;

  // Job Description
  jobDescription: string;
  setJobDescription: (jd: string) => void;

  // Analysis Result (Strict Non-Merging Replacement)
  analysisResult: FullAnalysisResult | null;
  setAnalysisResult: (result: FullAnalysisResult) => void;
  validateAndSetAnalysisResult: (
    result: FullAnalysisResult,
    expectedRequestId?: string,
    expectedResumeId?: string,
    expectedTextHash?: string
  ) => boolean;

  // Active resume file
  activeFile: File | null;
  setActiveFile: (file: File | null) => void;

  // UI State
  activeTab: string;
  setActiveTab: (tab: string) => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;

  // Clear all
  clearAll: () => void;
}

const initialUpload: UploadState = {
  status: "idle",
  progress: 0,
};

function clearAllStorageAndSubstores() {
  if (typeof window !== "undefined") {
    try {
      localStorage.removeItem("hirevix_analysis_latest");
      localStorage.removeItem("hirevix_unified_career_profile");
      localStorage.removeItem("hirevix_analysis_history");
      localStorage.removeItem("hirevix_analyzed_resume_data");
      localStorage.removeItem("hirevix_resume_last_synced");
      localStorage.removeItem("hirevix_template_engine_v4");
      sessionStorage.removeItem("hirevix_current_session");
    } catch (e) {
      console.warn("[clearAllStorageAndSubstores] Storage purge error:", e);
    }
  }

  try {
    useCareerProfileStore.getState().resetForNewResume();
  } catch (err) {
    console.warn("useCareerProfileStore reset error:", err);
  }

  try {
    useTemplateEngineStore.getState().resetForNewResume();
  } catch (err) {
    console.warn("useTemplateEngineStore reset error:", err);
  }
}

export const useResumeAIStore = create<ResumeAIState>((set, get) => ({
  // Session State Machine & Isolation
  activeSession: null,
  sessionState: "IDLE",
  activeResumeId: null,
  activeRequestId: null,
  activeTextHash: null,
  activeUploadSessionId: null,
  abortController: null,

  // Upload State
  uploadState: initialUpload,
  setUploadState: (state) => {
    if (state.status === "uploading") {
      clearAllStorageAndSubstores();
    }
    set((prev) => ({ uploadState: { ...prev.uploadState, ...state } }));
  },

  startUploadSession: (resumeId, requestId, uploadSessionId, textHash, fileName) => {
    const prevCtrl = get().abortController;
    if (prevCtrl) {
      prevCtrl.abort("New resume uploaded - cancelling previous in-flight session.");
    }

    // Phase 4: Complete frontend reset
    clearAllStorageAndSubstores();

    const newCtrl = new AbortController();
    const resolvedSessionId = uploadSessionId || `session_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const resolvedAnalysisId = `analysis_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const now = new Date().toISOString();

    const session: ResumeAnalysisSession = {
      uploadSessionId: resolvedSessionId,
      resumeId,
      analysisId: resolvedAnalysisId,
      requestId,
      textHash: textHash || "",
      createdAt: now,
      status: "UPLOADING",
      fileName,
    };

    console.log(
      `[SESSION CREATED] resumeId: ${resumeId} | analysisId: ${resolvedAnalysisId} | requestId: ${requestId} | uploadSessionId: ${resolvedSessionId}`
    );

    set({
      activeSession: session,
      sessionState: "UPLOADING",
      activeResumeId: resumeId,
      activeRequestId: requestId,
      activeTextHash: textHash || null,
      activeUploadSessionId: resolvedSessionId,
      abortController: newCtrl,
      analysisResult: null,
      pipelineSteps: DEFAULT_PIPELINE_STEPS,
      uploadState: { status: "uploading", progress: 10 },
    });

    return newCtrl.signal;
  },

  setSessionStatus: (status, errorMsg) => {
    set((prev) => ({
      sessionState: status,
      activeSession: prev.activeSession
        ? { ...prev.activeSession, status, errorMessage: errorMsg }
        : null,
    }));
  },

  resetUpload: () => {
    const prevCtrl = get().abortController;
    if (prevCtrl) {
      prevCtrl.abort("Upload reset");
    }
    clearAllStorageAndSubstores();
    set({
      activeSession: null,
      sessionState: "IDLE",
      uploadState: initialUpload,
      activeResumeId: null,
      activeRequestId: null,
      activeTextHash: null,
      activeUploadSessionId: null,
      abortController: null,
      analysisResult: null,
      pipelineSteps: DEFAULT_PIPELINE_STEPS,
    });
  },

  // Pipeline
  pipelineSteps: DEFAULT_PIPELINE_STEPS,
  updatePipelineStep: (stepId, status) =>
    set((prev) => ({
      pipelineSteps: prev.pipelineSteps.map((step) =>
        step.id === stepId ? { ...step, status } : step
      ),
    })),
  resetPipeline: () => set({ pipelineSteps: DEFAULT_PIPELINE_STEPS }),

  // Job Description
  jobDescription: "",
  setJobDescription: (jd) => set({ jobDescription: jd }),

  // Analysis Result (Strict Complete Replacement)
  analysisResult: null,
  setAnalysisResult: (result) => {
    if (typeof window !== "undefined" && result) {
      try {
        // Primary: strictly keyed by resumeId and analysisId for multi-user/multi-resume isolation
        const resumeKey = result.resumeId || get().activeResumeId;
        if (resumeKey) {
          localStorage.setItem(`hirevix_analysis_${resumeKey}`, JSON.stringify(result));
          sessionStorage.setItem("hirevix_active_resume_id", resumeKey);
        }
        if (result.analysisId) {
          localStorage.setItem(`hirevix_analysis_${result.analysisId}`, JSON.stringify(result));
        }
        // Purge global unisolated key to prevent stale cache resurrection
        localStorage.removeItem("hirevix_analysis_latest");
      } catch (e) {
        console.error("Failed to persist analysis to storage", e);
      }
    }
    
    // Automatically populate the central Career Profile store and Resume Builder
    if (result) {
      try {
        useCareerProfileStore.getState().syncFromAnalysisResult(result);
      } catch (err) {
        console.error("Error syncing career profile", err);
      }

      try {
        syncAnalysisToResumeBuilder(result);
      } catch (err) {
        console.error("Error syncing resume builder", err);
      }
    }

    set({ analysisResult: result });
  },

  // Phase 13 & 25: Response Integrity Gate
  validateAndSetAnalysisResult: (result, expectedRequestId, expectedResumeId, expectedTextHash) => {
    const currentRequestId = get().activeRequestId;
    const currentResumeId = get().activeResumeId;
    const currentTextHash = get().activeTextHash;

    const reqMatch = !expectedRequestId || !currentRequestId || expectedRequestId === currentRequestId;
    const resIdMatch = !expectedResumeId || !currentResumeId || expectedResumeId === currentResumeId;
    const hashMatch = !expectedTextHash || !currentTextHash || expectedTextHash === currentTextHash;

    if (!reqMatch || !resIdMatch || !hashMatch) {
      console.warn(
        `[VALIDATION FAILED] Stale response dropped. Expected req=${currentRequestId}, res=${currentResumeId}; Received req=${expectedRequestId}, res=${expectedResumeId}`
      );
      get().setSessionStatus("CANCELLED", "Stale response discarded");
      return false;
    }

    if (!result || typeof result !== "object") {
      console.error("[VALIDATION FAILED] Invalid or empty analysis result payload");
      get().setSessionStatus("FAILED", "Invalid analysis payload");
      return false;
    }

    console.log(
      `[UI UPDATE] activeResumeId: ${currentResumeId} | responseResumeId: ${result.resumeId || currentResumeId} | analysisId: ${result.analysisId}`
    );

    get().setAnalysisResult(result);
    get().setSessionStatus("COMPLETED");
    return true;
  },

  // File
  activeFile: null,
  setActiveFile: (file) => set({ activeFile: file }),

  // UI
  activeTab: "overview",
  setActiveTab: (tab) => set({ activeTab: tab }),
  chatOpen: false,
  setChatOpen: (open) => set({ chatOpen: open }),

  // Clear All
  clearAll: () => {
    const prevCtrl = get().abortController;
    if (prevCtrl) {
      prevCtrl.abort("Session cleared");
    }
    clearAllStorageAndSubstores();
    set({
      activeSession: null,
      sessionState: "IDLE",
      uploadState: initialUpload,
      activeResumeId: null,
      activeRequestId: null,
      activeTextHash: null,
      activeUploadSessionId: null,
      abortController: null,
      pipelineSteps: DEFAULT_PIPELINE_STEPS,
      jobDescription: "",
      analysisResult: null,
      activeFile: null,
      activeTab: "overview",
      chatOpen: false,
    });
  },
}));
