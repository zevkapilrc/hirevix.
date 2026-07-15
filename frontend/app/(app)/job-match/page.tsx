"use client";

import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { CompanyReadiness } from "@/src/components/workspace/CompanyReadiness";

export default function JobMatchPage() {
  const { isAnalyzed } = useResume();

  if (!isAnalyzed) {
    return <WorkspaceOnboarding />;
  }

  return <CompanyReadiness />;
}
