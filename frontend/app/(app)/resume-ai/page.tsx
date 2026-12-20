"use client";

import React, { useState, useRef, useEffect } from "react";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { uploadAndAnalyze } from "@/src/modules/resume-ai/api/resume-api";
import toast from "react-hot-toast";

// Core Modular Components
import GlobalNavbar from "@/src/components/layout/GlobalNavbar";
import GlobalFooter from "@/src/components/layout/GlobalFooter";
import { ResumeUploadHero, SampleProfile } from "./components/ResumeUploadHero";
import { ResumeIntelligenceEditorialSections } from "./components/ResumeIntelligenceEditorialSections";
import { ProcessingPipelineScreen } from "./components/ProcessingPipelineScreen";
import { ProfileConfirmationScreen } from "./components/ProfileConfirmationScreen";
import { ResumeIntelligenceReportHub } from "./components/ResumeIntelligenceReportHub";
import { HirevixResumeIntelligence } from "./components/HirevixResumeIntelligence";
import { FixWithAIModal } from "./components/FixWithAIModal";
import { SpotlightCoachMarks } from "@/src/components/signals";

export default function ResumeAIPage() {
  const {
    jobDescription,
    analysisResult,
    setAnalysisResult,
    validateAndSetAnalysisResult,
    startUploadSession,
    clearAll,
  } = useResumeAIStore();

  const [isPipelineRunning, setIsPipelineRunning] = useState(false);
  const [isProfileConfirmed, setIsProfileConfirmed] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const currentSignalRef = useRef<AbortSignal | null>(null);
  const currentRequestIdRef = useRef<string | null>(null);

  // Scroll to top immediately when analysis state or pipeline changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [analysisResult, isPipelineRunning]);

  // Fix With AI Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSection, setModalSection] = useState("experience");
  const [modalContent, setModalContent] = useState("");

  const heroUploadRef = useRef<HTMLDivElement>(null);

  const analysisPromiseRef = useRef<Promise<any> | null>(null);

  // Trigger Analysis Pipeline
  const handleStartAnalysis = async () => {
    if (!pendingFile) return;

    // Generate unique session and request identifiers
    const resumeId = `res_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const requestId = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    currentRequestIdRef.current = requestId;

    // Start upload session which atomically wipes previous candidate data & creates AbortSignal
    const signal = startUploadSession(resumeId, requestId, sessionId, undefined, pendingFile.name);
    currentSignalRef.current = signal;

    // Launch analysis in parallel with pipeline animation
    analysisPromiseRef.current = uploadAndAnalyze(
      pendingFile,
      jobDescription,
      undefined,
      signal || undefined,
      resumeId,
      requestId,
      sessionId
    );

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    setIsPipelineRunning(true);
  };

  // Pipeline Animation Complete -> Await & Render
  const handlePipelineComplete = async (completedResult?: any) => {
    if (!pendingFile) return;

    const activeRequestId = currentRequestIdRef.current;
    const activeResumeId = useResumeAIStore.getState().activeResumeId;
    const activeSignal = currentSignalRef.current;

    try {
      let res = completedResult || null;
      if (!res) {
        if (analysisPromiseRef.current) {
          res = await analysisPromiseRef.current;
        } else {
          res = await uploadAndAnalyze(
            pendingFile,
            jobDescription,
            undefined,
            activeSignal || undefined,
            activeResumeId || undefined,
            activeRequestId || undefined
          );
        }
      }

      if (res) {
        validateAndSetAnalysisResult(res, activeRequestId || undefined, activeResumeId || undefined);
      }
    } catch (err: any) {
      if (activeSignal?.aborted) {
        console.log("Analysis cancelled due to newer upload.");
        return;
      }
      console.error("Resume analysis error:", err);
      toast.error(err?.message || "Could not complete resume analysis. Please try uploading again.");
    } finally {
      setIsPipelineRunning(false);
      analysisPromiseRef.current = null;
    }
  };

  const handleFileSelect = (file: File) => {
    // Clear all previous candidate data immediately when selecting a new file
    clearAll();
    setIsProfileConfirmed(false);
    setPendingFile(file);
  };

  const handleSelectSampleProfile = (profile: SampleProfile) => {
    clearAll();
    setIsProfileConfirmed(false);
    const blob = new Blob([profile.sampleText], { type: "text/plain" });
    const file = new File([blob], profile.fileName, { type: "text/plain" });
    setPendingFile(file);

    const resumeId = `res_${profile.id}_${Date.now()}`;
    const requestId = `${Date.now()}_${profile.id}`;
    const sessionId = `session_${Date.now()}_${profile.id}`;
    currentRequestIdRef.current = requestId;

    const signal = startUploadSession(resumeId, requestId, sessionId, undefined, profile.fileName);
    currentSignalRef.current = signal;

    analysisPromiseRef.current = uploadAndAnalyze(
      file,
      profile.targetRole,
      undefined,
      signal || undefined,
      resumeId,
      requestId,
      sessionId
    );

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    setIsPipelineRunning(true);
  };

  const handleScrollToHowItWorks = () => {
    const el = document.getElementById("how-it-works");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToUpload = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#171717] font-sans selection:bg-[#F7F5F2] selection:text-[#5F4A8B]">
      
      {/* ── Top Executive Master Global Navbar ── */}
      <GlobalNavbar />

      {/* ── PAGE 1: RESUME INTELLIGENCE UPLOAD WORKSPACE ── */}
      {!analysisResult && !isPipelineRunning && (
        <main>
          <div ref={heroUploadRef}>
            <ResumeUploadHero
              pendingFile={pendingFile}
              onFileSelect={handleFileSelect}
              onStartAnalysis={handleStartAnalysis}
              onScrollToHowItWorks={handleScrollToHowItWorks}
              onSelectSampleProfile={handleSelectSampleProfile}
            />
          </div>

          <ResumeIntelligenceEditorialSections
            onScrollToUpload={handleScrollToUpload}
            onSelectSampleProfile={handleSelectSampleProfile}
          />
        </main>
      )}

      {/* ── PAGE 2: ANALYSIS PROCESSING SCREEN ── */}
      {isPipelineRunning && (
        <ProcessingPipelineScreen
          fileName={pendingFile?.name || "Resume.pdf"}
          fileSize={pendingFile?.size}
          fileType={pendingFile?.type}
          analysisPromise={analysisPromiseRef.current}
          onComplete={handlePipelineComplete}
          onCancel={() => {
            setIsPipelineRunning(false);
            setPendingFile(null);
            clearAll();
          }}
          onRetry={() => {
            handleStartAnalysis();
          }}
        />
      )}

      {/* ── PAGE 3: FIRST SCREEN AFTER UPLOAD - PROFILE IDENTIFICATION & INTENT CONFIRMATION ── */}
      {analysisResult && !isPipelineRunning && !isProfileConfirmed && (
        <ProfileConfirmationScreen
          data={analysisResult}
          fileName={pendingFile?.name || (analysisResult as any)?.resumeFileName || (analysisResult as any)?.fileName || "Resume.pdf"}
          onConfirm={(confirmedProfile) => {
            setIsProfileConfirmed(true);
            window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
          }}
          onReUpload={() => {
            clearAll();
            setPendingFile(null);
            setIsProfileConfirmed(false);
          }}
        />
      )}

      {/* ── PAGE 4: CENTRAL INTELLIGENCE HUB (PRODUCTION-GRADE REPORT A TO M) ── */}
      {analysisResult && !isPipelineRunning && isProfileConfirmed && (
        <ResumeIntelligenceReportHub
          data={analysisResult}
          fileName={pendingFile?.name || (analysisResult as any)?.resumeFileName || (analysisResult as any)?.fileName || "Resume.pdf"}
          rawResumeText={(analysisResult as any)?.rawText || ""}
          onReUpload={() => {
            clearAll();
            setPendingFile(null);
            setIsProfileConfirmed(false);
          }}
          onEditInBuilder={() => setModalOpen(true)}
        />
      )}

      {/* ── FIX WITH AI MODAL ── */}
      <FixWithAIModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        sectionType={modalSection}
        originalContent={modalContent}
      />

      
      {/* ── Spotlight Coach Marks for Analyze First-Run (Signal A7) ── */}
      <SpotlightCoachMarks
        tourId="analyze_first_run"
        steps={[
          {
            title: "Upload & Ingest Document",
            description: "Drop your PDF resume to extract clean single-column geometry and parse section headings.",
          },
          {
            title: "Deterministic 28-Point Audit",
            description: "Our scoring engine runs 28 checks covering active verbs, quantifiable metrics, and ATS compatibility.",
          },
          {
            title: "Evidence-Backed Diff Review",
            description: "Review line-by-line STAR accomplishment rewrites with 1-click apply readiness.",
          },
        ]}
      />

      {/* ── Canonical Corporate Global Footer ── */}
      {!isPipelineRunning && <GlobalFooter />}
    </div>
  );
}
