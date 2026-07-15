"use client";

import { useResume } from "@/src/context/ResumeContext";
import { WorkspaceOnboarding } from "@/src/components/workspace/WorkspaceOnboarding";
import { PremiumAnalytics } from "@/src/components/premium/Analytics";

export default function AnalyticsPage() {
  const { isAnalyzed } = useResume();

  if (!isAnalyzed) {
    return <WorkspaceOnboarding />;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto flex flex-col gap-6">
      <div className="pb-4 border-b border-white/[0.04] mb-4">
        <span className="tag-burgundy text-[9px] font-black uppercase tracking-widest mb-1.5 inline-block">Workspace Activity</span>
        <h1 className="font-display font-black text-3xl text-white mb-2 leading-none">Analytics Dashboard</h1>
        <p className="text-xs text-text-muted">Target milestones progress tracker, profile views, and resume download indices.</p>
      </div>
      <PremiumAnalytics />
    </div>
  );
}
