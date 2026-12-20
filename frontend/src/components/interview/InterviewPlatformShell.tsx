"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { Target } from "lucide-react";
import { FixedPlatformLabelBar } from "@/src/components/navigation/FixedPlatformLabelBar";
import {
  InterviewNavTabId,
  InterviewShellContext,
  buildInterviewNavItems,
} from "@/src/components/interview/InterviewHubNav";
import { InterviewOverviewWorkspace } from "@/src/components/interview/InterviewOverviewWorkspace";
import { ProgressiveProfileBanner } from "@/src/components/profile/ProgressiveProfileBanner";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useCareerOSStore } from "@/src/store/useCareerOSStore";

const QuestionBankWorkspace = dynamic(
  () =>
    import("@/src/components/interview/QuestionBankWorkspace").then(
      (m) => m.QuestionBankWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Question Bank...
      </div>
    ),
  }
);

const InterviewPrepWorkspace = dynamic(
  () =>
    import("@/src/components/interview/InterviewPrepWorkspace").then(
      (m) => m.InterviewPrepWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading 21-Day Preparation Plan...
      </div>
    ),
  }
);

const InterviewAnalyticsWorkspace = dynamic(
  () =>
    import("@/src/components/interview/InterviewAnalyticsWorkspace").then(
      (m) => m.InterviewAnalyticsWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Interview Analytics...
      </div>
    ),
  }
);

export function normalizeInterviewTab(raw?: string | null): InterviewNavTabId {
  if (!raw) return "overview";
  const lower = raw.replace(/^#/, "").toLowerCase();
  if (lower === "questions" || lower === "mock") return "questions";
  if (lower === "prep" || lower === "plan") return "prep";
  if (lower === "analytics") return "analytics";
  return "overview";
}

export interface InterviewPlatformShellProps {
  initialTab?: InterviewNavTabId | string | null;
  showProfileBanner?: boolean;
}

export function InterviewPlatformShell({
  initialTab,
  showProfileBanner = false,
}: InterviewPlatformShellProps) {
  const [activeTab, setActiveTab] = useState<InterviewNavTabId>(() =>
    normalizeInterviewTab(initialTab)
  );
  const profile = useCareerProfileStore((s) => s.profile);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);
  const { context } = useCareerOSStore();

  useEffect(() => {
    if (initialTab) return;
    const sync = () => {
      const hash = window.location.hash;
      const search = new URLSearchParams(window.location.search).get("tab");
      if (hash) setActiveTab(normalizeInterviewTab(hash));
      else if (search) setActiveTab(normalizeInterviewTab(search));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [initialTab]);

  const handleSelectTab = useCallback((tab: InterviewNavTabId) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const nextHash = tab === "overview" ? "" : `#${tab}`;
      if (window.location.pathname.startsWith("/interview/")) {
        window.history.replaceState(
          window.history.state,
          "",
          tab === "overview" ? "/interview" : `/interview#${tab}`
        );
      } else if (window.location.hash !== nextHash) {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${nextHash}`
        );
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const displayRole =
    context?.identity?.target_role ||
    activeTargetRole ||
    profile?.targetRoles?.[0] ||
    profile?.currentRole ||
    "Software Systems Engineer";

  const readinessScore = profile?.interviewPrep?.readinessScore;

  const items = useMemo(
    () => buildInterviewNavItems(readinessScore),
    [readinessScore]
  );

  const shellCtx = useMemo(
    () => ({ activeTab, onSelectTab: handleSelectTab }),
    [activeTab, handleSelectTab]
  );

  return (
    <InterviewShellContext.Provider value={shellCtx}>
      <div className="space-y-4 md:space-y-5">
        <FixedPlatformLabelBar
          inAppShell
          testIdPrefix="interview"
          ariaLabel="Interview Arena Navigation"
          activeId={activeTab}
          onSelect={(id) => handleSelectTab(id as InterviewNavTabId)}
          items={items}
          rightSlot={
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#C9DFD2] text-[11px] font-medium text-[#18221E] shadow-2xs">
              <Target className="w-3.5 h-3.5 text-[#174C3C] shrink-0" />
              <span className="truncate max-w-[160px]">{displayRole}</span>
            </span>
          }
        />

        {showProfileBanner && (
          <ProgressiveProfileBanner
            featureName="Interview Arena"
            reason="Share your target role and experience level to personalize question difficulty and feedback."
            requiredFields={["primary_career_goal", "experience_level", "skills"]}
          />
        )}

        <div id="interview-platform-content" role="tabpanel">
          {activeTab === "overview" && <InterviewOverviewWorkspace />}
          {activeTab === "questions" && <QuestionBankWorkspace />}
          {activeTab === "prep" && <InterviewPrepWorkspace />}
          {activeTab === "analytics" && <InterviewAnalyticsWorkspace />}
        </div>
      </div>
    </InterviewShellContext.Provider>
  );
}

export default InterviewPlatformShell;
