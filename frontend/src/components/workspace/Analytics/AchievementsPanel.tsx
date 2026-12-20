"use client";

import React from "react";
import { Award, Zap, Trophy, Flame, Search, Sparkles } from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { VisualizationCard, ChartHeader } from "@/src/components/visualizations";

export function AchievementsPanel() {
  const profile = useCareerProfileStore((s) => s.profile);
  const analysisResult = useResumeAIStore((s) => s.analysisResult);
  const completedModules = useLearningStore((s) => s.completedModuleIds) || [];
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs) || {};

  const atsScore =
    typeof analysisResult?.atsScore === "number"
      ? analysisResult.atsScore
      : typeof analysisResult?.overallScore === "number"
      ? analysisResult.overallScore
      : 0;
  const skillCount = Array.isArray(profile?.skills) ? profile.skills.length : 0;
  const interviewReadiness = profile?.interviewPrep?.readinessScore ?? 0;
  const jobsCount = Object.keys(savedJobsMap).length;

  const badges = [
    {
      id: "profile",
      name: "Profile Foundation",
      desc: "Set up target role and core career profile.",
      unlocked: Boolean(profile?.targetRoles?.length || profile?.currentRole),
      icon: Search,
    },
    {
      id: "ats",
      name: "Strong ATS Structure",
      desc: "Achieve deterministic ATS score >= 80.",
      unlocked: atsScore >= 80,
      icon: Trophy,
    },
    {
      id: "skills",
      name: "Skill Inventory",
      desc: "Record 5 or more verified profile skills.",
      unlocked: skillCount >= 5,
      icon: Sparkles,
    },
    {
      id: "learning",
      name: "Curriculum Momentum",
      desc: "Complete at least 1 structured learning module.",
      unlocked: completedModules.length >= 1,
      icon: Flame,
    },
    {
      id: "interview",
      name: "Interview Ready",
      desc: "Complete a scored mock interview evaluation.",
      unlocked: interviewReadiness > 0,
      icon: Award,
    },
    {
      id: "jobs",
      name: "Pipeline Active",
      desc: "Save or track 3+ matching opportunities.",
      unlocked: jobsCount >= 3,
      icon: Zap,
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <VisualizationCard ariaLabel="Milestone Achievements">
      <ChartHeader
        eyebrow="WORKSPACE MILESTONES"
        title="Platform Milestones"
        subtitle={`${unlockedCount} of ${badges.length} verified milestones unlocked from your workspace activity.`}
        provenance="Verified Evidence"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {badges.map((b) => {
          const Icon = b.icon;
          return (
            <div
              key={b.id}
              className={`rounded-xl border p-3.5 text-center flex flex-col items-center gap-2 transition-colors ${
                b.unlocked
                  ? "bg-[#ECF4F1]/50 border-[#C5DBD2]"
                  : "bg-[#F7FAF9] border-[#E5EEEC] opacity-60"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                  b.unlocked
                    ? "bg-[#5F4A8B] border-[#5F4A8B] text-white"
                    : "bg-[#FFFFFF] border-[#E6E1EC] text-[#8CA096]"
                }`}
              >
                <Icon size={15} />
              </div>
              <div>
                <h4 className="font-heading text-xs font-semibold text-[#28252D] leading-tight m-0">
                  {b.name}
                </h4>
                <p className="text-[11px] text-[#7E778B] leading-snug mt-1 m-0">{b.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </VisualizationCard>
  );
}
