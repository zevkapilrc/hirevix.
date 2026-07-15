"use client";

import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { LearningRoadmap } from "@/src/components/workspace/LearningRoadmap";

export default function LearningRoadmapPage() {
  const { isAnalyzed } = useResume();

  if (!isAnalyzed) {
    return <WorkspaceOnboarding />;
  }

  return <LearningRoadmap />;
}
