"use client";

import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { AnalyticsDashboard } from "@/src/components/workspace/Analytics/AnalyticsDashboard";

export default function AnalyticsPage() {
  const { isAnalyzed } = useResume();

  if (!isAnalyzed) {
    return <WorkspaceOnboarding module="analytics" />;
  }

  return (
    <div className="flex flex-col h-full">
      <AnalyticsDashboard />
    </div>
  );
}
