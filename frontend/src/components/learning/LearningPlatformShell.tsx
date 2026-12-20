"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { GraduationCap } from "lucide-react";
import { FixedPlatformLabelBar } from "@/src/components/navigation/FixedPlatformLabelBar";
import {
  LearningHubTab,
  LearningShellContext,
  buildLearningNavItems,
} from "@/src/components/learning/LearningHubNav";
import { ExploreLearningWorkspace } from "@/src/components/learning/ExploreLearningWorkspace";
import { ProgressiveProfileBanner } from "@/src/components/profile/ProgressiveProfileBanner";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useCareerOSStore } from "@/src/store/useCareerOSStore";

const CoursesWorkspace = dynamic(
  () =>
    import("@/src/components/learning/CoursesWorkspace").then(
      (m) => m.CoursesWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Technical Courses...
      </div>
    ),
  }
);

const FreeSkillsWorkspace = dynamic(
  () =>
    import("@/src/components/learning/FreeSkillsWorkspace").then(
      (m) => m.FreeSkillsWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Free Skills Library...
      </div>
    ),
  }
);

const CategoriesWorkspace = dynamic(
  () =>
    import("@/src/components/learning/CategoriesWorkspace").then(
      (m) => m.CategoriesWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading Categories...
      </div>
    ),
  }
);

const MyLearningWorkspace = dynamic(
  () =>
    import("@/src/components/learning/MyLearningWorkspace").then(
      (m) => m.MyLearningWorkspace
    ),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[340px] rounded-[24px] bg-white border border-[#E6E1EC] flex items-center justify-center font-mono text-xs text-[#575163]">
        Loading My Learning...
      </div>
    ),
  }
);

export function normalizeLearningTab(raw?: string | null): LearningHubTab {
  if (!raw) return "explore";
  const lower = raw.replace(/^#/, "").toLowerCase();
  if (lower === "courses") return "courses";
  if (lower === "skills" || lower === "free-skills" || lower === "paths") return "skills";
  if (lower === "categories") return "categories";
  if (lower === "mylearning" || lower === "my-learning") return "mylearning";
  return "explore";
}

export interface LearningPlatformShellProps {
  initialTab?: LearningHubTab | string | null;
  showProfileBanner?: boolean;
}

export function LearningPlatformShell({
  initialTab,
  showProfileBanner = false,
}: LearningPlatformShellProps) {
  const [activeTab, setActiveTab] = useState<LearningHubTab>(() =>
    normalizeLearningTab(initialTab)
  );
  const { enrolledPathIds, savedResourceIds } = useLearningStore();
  const profile = useCareerProfileStore((s) => s.profile);
  const activeTargetRole = useCareerProfileStore((s) => s.activeTargetRole);
  const { context } = useCareerOSStore();

  useEffect(() => {
    if (initialTab) return;
    const sync = () => {
      const hash = window.location.hash;
      const search = new URLSearchParams(window.location.search).get("tab");
      if (hash) setActiveTab(normalizeLearningTab(hash));
      else if (search) setActiveTab(normalizeLearningTab(search));
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [initialTab]);

  const handleSelectTab = useCallback((tab: LearningHubTab) => {
    setActiveTab(tab);
    if (typeof window !== "undefined") {
      const nextHash = tab === "explore" ? "" : `#${tab}`;
      if (window.location.pathname.startsWith("/learning/")) {
        window.history.replaceState(
          window.history.state,
          "",
          tab === "explore" ? "/learning" : `/learning#${tab}`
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

  const myLearningCount = enrolledPathIds.length + savedResourceIds.length;
  const targetRole =
    context?.identity?.target_role ||
    activeTargetRole ||
    profile?.targetRole ||
    profile?.targetRoles?.[0] ||
    undefined;

  const items = useMemo(
    () => buildLearningNavItems(myLearningCount),
    [myLearningCount]
  );

  const shellCtx = useMemo(
    () => ({ activeTab, onSelectTab: handleSelectTab }),
    [activeTab, handleSelectTab]
  );

  return (
    <LearningShellContext.Provider value={shellCtx}>
      <div className="space-y-4 md:space-y-5">
        <FixedPlatformLabelBar
          inAppShell
          testIdPrefix="learning"
          ariaLabel="Learning Ecosystem Navigation"
          activeId={activeTab}
          onSelect={(id) => handleSelectTab(id as LearningHubTab)}
          items={items}
          rightSlot={
            targetRole ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D9CEE6] text-[11px] font-medium text-[#28252D] shadow-2xs">
                <GraduationCap className="w-3.5 h-3.5 text-[#5F4A8B] shrink-0" />
                <span className="truncate max-w-[160px]">{targetRole}</span>
              </span>
            ) : undefined
          }
        />

        {showProfileBanner && (
          <ProgressiveProfileBanner
            featureName="Learning Hub"
            reason="Tell us what skills or learning topics you want to build next for personalized course recommendations."
            requiredFields={["primary_career_goal", "learning_interests", "skills"]}
          />
        )}

        <div id="learning-platform-content" role="tabpanel">
          {activeTab === "explore" && <ExploreLearningWorkspace />}
          {activeTab === "courses" && <CoursesWorkspace />}
          {activeTab === "skills" && <FreeSkillsWorkspace />}
          {activeTab === "categories" && <CategoriesWorkspace />}
          {activeTab === "mylearning" && <MyLearningWorkspace />}
        </div>
      </div>
    </LearningShellContext.Provider>
  );
}

export default LearningPlatformShell;
