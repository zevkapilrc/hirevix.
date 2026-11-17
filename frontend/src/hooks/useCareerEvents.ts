"use client";

import { useEffect, useCallback } from "react";
import { useCareerProfileStore, CareerProfile } from "@/src/store/useCareerProfileStore";

export function useCareerEvents() {
  const {
    profile,
    syncFromAnalysisResult,
    updateTargetRole,
    updateTargetCompany,
    addMissingSkill,
    updateInterviewScore,
    toggleActionTask,
  } = useCareerProfileStore();

  // Initialize from localStorage if profile isn't loaded yet
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const current = useCareerProfileStore.getState().profile;
        if (current && current.skills && current.skills.length > 0) {
          return;
        }

        const stored = localStorage.getItem("hirevix_unified_career_profile");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && typeof parsed === "object") {
            useCareerProfileStore.getState().setProfile(parsed);
          }
        }
      } catch (e) {
        console.error("Error loading stored career profile", e);
      }
    }
  }, []);

  /**
   * Event 1: skill_gap.detected (From Job Match or Mock Interview)
   * Action: Adds missing skill to unified Career Profile, updating Career Path & Growth recommendations.
   */
  const onSkillGapDetected = useCallback(
    (skillName: string, targetRole?: string) => {
      addMissingSkill(skillName, targetRole);
    },
    [addMissingSkill]
  );

  /**
   * Event 2: career.target.updated / career_goal.updated
   * Action: User selects or changes target role -> recalibrates Job Matches & Interview questions.
   */
  const onTargetRoleChanged = useCallback(
    (role: string) => {
      updateTargetRole(role);
    },
    [updateTargetRole]
  );

  /**
   * Event 3: target_company.selected
   * Action: Calibrates Interview Arena with company questions & culture context.
   */
  const onTargetCompanySelected = useCallback(
    (company: string) => {
      updateTargetCompany(company);
    },
    [updateTargetCompany]
  );

  /**
   * Event 4: interview.completed
   * Action: Records interview score, updates readiness score, and flags any weak skills for the roadmap.
   */
  const onInterviewCompleted = useCallback(
    (category: string, score: number, weakSkillsFound?: string[]) => {
      updateInterviewScore(category, score);
      if (weakSkillsFound && weakSkillsFound.length > 0) {
        weakSkillsFound.forEach((s) => addMissingSkill(s));
      }
    },
    [updateInterviewScore, addMissingSkill]
  );

  /**
   * Event 5: action_task.toggled
   * Action: Marks a roadmap action task as completed/incomplete and calculates updated completion %.
   */
  const onActionTaskToggled = useCallback(
    (phaseNumber: number, taskId: string) => {
      toggleActionTask(phaseNumber, taskId);
    },
    [toggleActionTask]
  );

  return {
    profile,
    onSkillGapDetected,
    onTargetRoleChanged,
    onTargetCompanySelected,
    onInterviewCompleted,
    onActionTaskToggled,
  };
}
