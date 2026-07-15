"use client";

import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { CareerTimeline } from "@/src/components/workspace/CareerTimeline";

export default function CareerPathPage() {
  const { isAnalyzed } = useResume();

  if (!isAnalyzed) {
    return <WorkspaceOnboarding />;
  }

  return <CareerTimeline />;
}
