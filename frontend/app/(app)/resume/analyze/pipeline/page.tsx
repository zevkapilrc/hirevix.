"use client";

import React, { useState, useEffect } from "react";
import { usePipelineStream } from "./hooks/usePipelineStream";
import { FocusShell } from "./components/FocusShell";
import { ResumeScanner } from "./components/ResumeScanner";
import { PipelineTimeline } from "./components/PipelineTimeline";
import { CompletionModal } from "./components/CompletionModal";

export default function ResumeAnalyzePipelinePage() {
  const { state, handleCancel, handleRetry } = usePipelineStream();
  const [fileName, setFileName] = useState("Priya_Sharma_Resume.pdf");
  const [targetRole, setTargetRole] = useState("Full Stack Engineer");

  useEffect(() => {
    try {
      const storedFile = sessionStorage.getItem("hirevix_last_analyzed_resume");
      const storedRole = sessionStorage.getItem("hirevix_target_role");
      if (storedFile) setFileName(storedFile);
      if (storedRole) setTargetRole(storedRole);
    } catch (e) {}
  }, []);

  const isComplete = state.status === "done";
  const isCancelled = state.status === "cancelled";
  const isFailed = state.status === "failed";

  return (
    <FocusShell
      fileName={fileName}
      targetRole={targetRole}
      elapsedSeconds={state.elapsedSeconds}
      currentStageNumber={state.currentStageIndex + 1}
      totalStages={state.stages.length}
      isComplete={isComplete}
      isCancelled={isCancelled}
      isFailed={isFailed}
      errorMessage={state.errorMessage}
      onCancel={handleCancel}
      onRetry={handleRetry}
    >
      {/* Main Diagnostic 2-Column Split (50% Document Scanner / 50% Pipeline Stepper) */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] relative z-10">
        
        {/* Left Zone: Document Telemetry Inspector */}
        <div className="lg:col-span-6 h-full overflow-y-auto bg-black/40 backdrop-blur-xs">
          <ResumeScanner
            detections={state.detections}
            activeDetectionId={state.activeDetectionId}
            isComplete={isComplete}
            fileName={fileName}
          />
        </div>

        {/* Right Zone: Inspection Pipeline Stepper */}
        <div className="lg:col-span-6 h-full overflow-y-auto bg-black/20 backdrop-blur-xs">
          <PipelineTimeline
            stages={state.stages}
            currentStageIndex={state.currentStageIndex}
            onRetry={handleRetry}
          />
        </div>

      </div>

      {/* Completion Modal */}
      <CompletionModal
        score={state.score.overall}
        verdict={state.score.verdict}
        analysisId={state.analysisId}
        isOpen={isComplete}
      />
    </FocusShell>
  );
}
