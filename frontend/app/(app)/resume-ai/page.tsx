"use client";

import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { ResumeIntelligence } from "@/src/components/workspace/ResumeIntelligence";

export default function ResumeIntelligencePage() {
  const { isAnalyzed } = useResume();

  if (!isAnalyzed) {
    return <WorkspaceOnboarding />;
  }

  return <ResumeIntelligence />;
}
