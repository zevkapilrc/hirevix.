"use client";

import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { SkillDNAWorkspace } from "@/src/components/workspace/SkillDNAWorkspace";

export default function SkillDNAPage() {
  const { isAnalyzed } = useResume();

  if (!isAnalyzed) {
    return <WorkspaceOnboarding module="skill-dna" />;
  }

  return <SkillDNAWorkspace />;
}
