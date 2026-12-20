"use client";

import React, { useState, useEffect } from "react";
import { Target, DollarSign, Building, Sparkles } from "lucide-react";
import { Dialog } from "@/src/components/ui/Dialog";
import { Button } from "@/src/components/ui/Button";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import {
  VisualizationCard,
  ChartHeader,
  ProgressIndicator,
} from "@/src/components/visualizations";

interface GoalTargets {
  salary: string;
  company: string;
  role: string;
  skillCount: number;
}

export function GoalsTracker() {
  const profile = useCareerProfileStore((s) => s.profile);
  const analysisResult = useResumeAIStore((s) => s.analysisResult);

  const derivedRole =
    profile?.targetRoles?.[0] || profile?.currentRole || "Not specified";
  const currentSkillsCount = Array.isArray(profile?.skills) ? profile.skills.length : 0;
  const atsScore =
    typeof analysisResult?.atsScore === "number"
      ? analysisResult.atsScore
      : typeof analysisResult?.overallScore === "number"
      ? analysisResult.overallScore
      : null;

  const [targets, setTargets] = useState<GoalTargets>({
    salary: "",
    company: "",
    role: derivedRole,
    skillCount: 10,
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("hirevix_career_goals_v2");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          setTargets((prev) => ({
            salary: typeof parsed.salary === "string" ? parsed.salary : prev.salary,
            company: typeof parsed.company === "string" ? parsed.company : prev.company,
            role: typeof parsed.role === "string" && parsed.role ? parsed.role : derivedRole,
            skillCount:
              typeof parsed.skillCount === "number" && parsed.skillCount > 0
                ? parsed.skillCount
                : prev.skillCount,
          }));
        }
      }
    } catch {}
  }, [derivedRole]);

  const handleSaveGoals = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("hirevix_career_goals_v2", JSON.stringify(targets));
    } catch {}
    setIsEditing(false);
  };

  const skillProgressPct = Math.min(
    100,
    Math.round((currentSkillsCount / Math.max(1, targets.skillCount)) * 100)
  );

  const cards = [
    {
      id: "role",
      title: "Target Role",
      target: targets.role || derivedRole,
      status: atsScore !== null ? `${atsScore}% ATS Fit` : "Scan pending",
      progress: atsScore,
      icon: Target,
      tone: "emerald" as const,
    },
    {
      id: "skills",
      title: "Target Skill Core",
      target: `${targets.skillCount} Recorded Skills`,
      status: `${currentSkillsCount} recorded`,
      progress: currentSkillsCount > 0 ? skillProgressPct : 0,
      icon: Sparkles,
      tone: "teal" as const,
    },
    {
      id: "company",
      title: "Target Employers",
      target: targets.company || "Not set yet",
      status: targets.company ? "Tracking target" : "Optional",
      progress: targets.company ? 100 : null,
      icon: Building,
      tone: "cobalt" as const,
    },
    {
      id: "salary",
      title: "Target Compensation",
      target: targets.salary || "Not set yet",
      status: targets.salary ? "Saved target" : "Optional",
      progress: targets.salary ? 100 : null,
      icon: DollarSign,
      tone: "amber" as const,
    },
  ];

  return (
    <VisualizationCard ariaLabel="Career Goals Tracker">
      <ChartHeader
        eyebrow="USER-DEFINED TARGETS"
        title="Career Goals"
        subtitle="Personal role, skill, and employer targets stored with your workspace."
        actions={
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="type-button px-3 py-1.5 rounded-xl bg-[#F7FAF9] hover:bg-[#ECF4F1] border border-[#E6E1EC] text-xs font-semibold text-[#5F4A8B] transition-colors cursor-pointer"
          >
            Edit Targets
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {cards.map((goal) => {
          const Icon = goal.icon;
          return (
            <div
              key={goal.id}
              className="rounded-xl bg-[#F7FAF9] border border-[#E5EEEC] p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#E6E1EC] flex items-center justify-center shrink-0 text-[#5F4A8B]">
                    <Icon size={14} />
                  </div>
                  <div className="min-w-0">
                    <span className="type-tech-label font-mono text-[10px] uppercase tracking-wider text-[#7E778B] block">
                      {goal.title}
                    </span>
                    <span className="font-heading text-xs font-semibold text-[#28252D] block mt-0.5 truncate">
                      {goal.target}
                    </span>
                  </div>
                </div>
                <span className="type-tech-label font-mono text-[10px] text-[#7E778B] shrink-0">
                  {goal.status}
                </span>
              </div>

              <ProgressIndicator
                value={goal.progress}
                max={100}
                tone={goal.tone}
                size="sm"
                showValue={goal.progress !== null}
              />
            </div>
          );
        })}
      </div>

      <Dialog
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        title="Update Career Goals"
        description="Set personal compensation, target company, target role, and skill targets."
      >
        <form onSubmit={handleSaveGoals} className="space-y-4 pt-2">
          <div>
            <label className="text-xs font-semibold text-[#28252D] block mb-1">
              Target Compensation (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g., ₹24,00,000 CTC or $150,000"
              value={targets.salary}
              onChange={(e) => setTargets({ ...targets, salary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#E6E1EC] rounded-xl bg-white text-[#28252D]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#28252D] block mb-1">
              Target Company (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g., Stripe, Atlassian"
              value={targets.company}
              onChange={(e) => setTargets({ ...targets, company: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#E6E1EC] rounded-xl bg-white text-[#28252D]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#28252D] block mb-1">
              Target Role Title
            </label>
            <input
              type="text"
              value={targets.role}
              onChange={(e) => setTargets({ ...targets, role: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#E6E1EC] rounded-xl bg-white text-[#28252D]"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#28252D] block mb-1">
              Skill Inventory Target Count
            </label>
            <input
              type="number"
              min={1}
              max={50}
              value={targets.skillCount}
              onChange={(e) =>
                setTargets({ ...targets, skillCount: Number(e.target.value) || 10 })
              }
              className="w-full px-3 py-2 text-sm border border-[#E6E1EC] rounded-xl bg-white text-[#28252D]"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Goals</Button>
          </div>
        </form>
      </Dialog>
    </VisualizationCard>
  );
}
