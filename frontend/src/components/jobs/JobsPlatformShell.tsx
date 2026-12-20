"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { Briefcase } from "lucide-react";
import { FixedPlatformLabelBar } from "@/src/components/navigation/FixedPlatformLabelBar";
import {
  JobsHubTab,
  JobsShellContext,
  buildJobsNavItems,
} from "@/src/components/jobs/JobsHubNav";
import { FindJobsWorkspace } from "@/src/components/jobs/FindJobsWorkspace";
import { ProgressiveProfileBanner } from "@/src/components/profile/ProgressiveProfileBanner";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useCareerOSStore } from "@/src/store/useCareerOSStore";

const SavedJobsWorkspace = dynamic(
  () =>
    import("@/src/components/jobs/SavedJobsWorkspace").then(
      (m) => m.SavedJobsWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Saved Jobs...
      </div>
    ),
  }
);

const MyApplicationsWorkspace = dynamic(
  () =>
    import("@/src/components/jobs/MyApplicationsWorkspace").then(
      (m) => m.MyApplicationsWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Applications...
      </div>
    ),
  }
);

const ApplicationTrackerWorkspace = dynamic(
  () =>
    import("@/src/components/jobs/ApplicationTrackerWorkspace").then(
      (m) => m.ApplicationTrackerWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Application Tracker...
      </div>
    ),
  }
);

export function normalizeJobsTab(raw?: string | null): JobsHubTab {
  if (!raw) return "find";
  const lower = raw.replace(/^#/, "").toLowerCase();
  if (lower === "saved") return "saved";
  if (lower === "applications" || lower === "applied") return "applications";
  if (lower === "tracker") return "tracker";
  return "find";
}

export interface JobsPlatformShellProps {
  initialTab?: JobsHubTab | string | null;
  showProfileBanner?: boolean;
}

export function JobsPlatformShell({
  initialTab,
  showProfileBanner = false,
}: JobsPlatformShellProps) {
  const [activeTab, setActiveTab] = useState<JobsHubTab>(() =>
    normalizeJobsTab(initialTab)
  );
  const { savedJobs } = useSavedJobsStore();
  const profile = useCareerProfileStore((s) => s.profile);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);
  const { context } = useCareerOSStore();

  useEffect(() => {
    if (initialTab) return;
    const sync = () => {
      const hash = window.location.hash;
      const search = new URLSearchParams(window.location.search).get("tab");
      if (hash) setActiveTab(normalizeJobsTab(hash));
      else if (search) setActiveTab(normalizeJobsTab(search));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [initialTab]);

  const handleSelectTab = useCallback((tab: JobsHubTab) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const nextHash = tab === "find" ? "" : `#${tab}`;
      if (window.location.pathname.startsWith("/jobs/")) {
        window.history.replaceState(
          window.history.state,
          "",
          tab === "find" ? "/jobs" : `/jobs#${tab}`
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

  const savedCount = Object.keys(savedJobs || {}).length;
  const targetRole =
    context?.identity?.target_role ||
    activeTargetRole ||
    profile?.targetRole ||
    profile?.targetRoles?.[0] ||
    undefined;

  const items = useMemo(() => buildJobsNavItems(savedCount), [savedCount]);
  const shellCtx = useMemo(
    () => ({ activeTab, onSelectTab: handleSelectTab }),
    [activeTab, handleSelectTab]
  );

  return (
    <JobsShellContext.Provider value={shellCtx}>
      <div className="space-y-4 md:space-y-5">
        <FixedPlatformLabelBar
          inAppShell
          testIdPrefix="jobs"
          ariaLabel="Jobs Ecosystem Navigation"
          activeId={activeTab}
          onSelect={(id) => handleSelectTab(id as JobsHubTab)}
          items={items}
          rightSlot={
            targetRole ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] font-medium text-[#28252D] shadow-2xs">
                <Briefcase className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
                <span className="truncate max-w-[160px]">{targetRole}</span>
              </span>
            ) : undefined
          }
        />

        {showProfileBanner && (
          <ProgressiveProfileBanner
            featureName="Jobs"
            reason="Add preferred job roles, locations, and work modes to tailor matching opportunities without overwriting manual searches."
            requiredFields={["preferred_roles", "preferred_locations", "work_modes"]}
          />
        )}

        <div id="jobs-platform-content" role="tabpanel">
          {activeTab === "find" && <FindJobsWorkspace />}
          {activeTab === "saved" && <SavedJobsWorkspace />}
          {activeTab === "applications" && <MyApplicationsWorkspace />}
          {activeTab === "tracker" && <ApplicationTrackerWorkspace />}
        </div>
      </div>
    </JobsShellContext.Provider>
  );
}

export default JobsPlatformShell;
