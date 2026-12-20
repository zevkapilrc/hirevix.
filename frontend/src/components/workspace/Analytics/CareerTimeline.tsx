"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Clock, ArrowRight } from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useLearningStore } from "@/src/modules/learning/store/useLearningStore";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import { VisualizationCard, ChartHeader } from "@/src/components/visualizations";

interface Milestone {
  id: string;
  stage: string;
  title: string;
  status: "Completed" | "In Progress" | "Pending";
  description: string;
  href: string;
  cta: string;
}

export function CareerTimeline() {
  const profile = useCareerProfileStore((s) => s.profile);
  const analysisResult = useResumeAIStore((s) => s.analysisResult);
  const completedModuleIds = useLearningStore((s) => s.completedModuleIds) || [];
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs) || {};

  const targetRole =
    profile?.targetRoles?.[0] || profile?.currentRole || "Target Role";
  const hasSkills = Array.isArray(profile?.skills) && profile.skills.length >= 3;
  const atsScore =
    typeof analysisResult?.atsScore === "number"
      ? analysisResult.atsScore
      : typeof analysisResult?.overallScore === "number"
      ? analysisResult.overallScore
      : null;
  const savedJobsCount = Object.keys(savedJobsMap).length;
  const interviewDone = typeof profile?.interviewPrep?.readinessScore === "number";

  const milestones: Milestone[] = useMemo(
    () => [
      {
        id: "profile",
        stage: "Step 01 · Foundation",
        title: "Master Profile & Skills Recorded",
        status: hasSkills ? "Completed" : "In Progress",
        description: hasSkills
          ? `${profile?.skills?.length || 0} skills captured for ${targetRole}.`
          : "Add your target role, skills, and education in Profile Settings.",
        href: "/profile",
        cta: "Open Profile",
      },
      {
        id: "resume",
        stage: "Step 02 · ATS Baseline",
        title: "Deterministic Resume Audit",
        status: atsScore !== null ? (atsScore >= 75 ? "Completed" : "In Progress") : "Pending",
        description:
          atsScore !== null
            ? `Latest recorded ATS score is ${atsScore}/100.`
            : "Upload a resume to run the 28-point deterministic audit.",
        href: "/resume/analyze",
        cta: "Open Analyzer",
      },
      {
        id: "learning",
        stage: "Step 03 · Skill Building",
        title: "Roadmap & Module Completion",
        status:
          completedModuleIds.length >= 3
            ? "Completed"
            : completedModuleIds.length > 0
            ? "In Progress"
            : "Pending",
        description: `${completedModuleIds.length} learning modules marked complete.`,
        href: "/learning",
        cta: "Open Learning",
      },
      {
        id: "interview",
        stage: "Step 04 · Readiness",
        title: "Mock Interview Evaluation",
        status: interviewDone ? "Completed" : "Pending",
        description: interviewDone
          ? `Recorded readiness score: ${profile?.interviewPrep?.readinessScore}%.`
          : "Complete a technical or behavioral practice loop.",
        href: "/interview/mock",
        cta: "Start Practice",
      },
      {
        id: "jobs",
        stage: "Step 05 · Pipeline",
        title: "Targeted Role Applications",
        status: savedJobsCount > 0 ? "In Progress" : "Pending",
        description:
          savedJobsCount > 0
            ? `${savedJobsCount} roles tracked in your job pipeline.`
            : "Save and track matching jobs to monitor applications.",
        href: "/jobs",
        cta: "Explore Jobs",
      },
    ],
    [hasSkills, profile, targetRole, atsScore, completedModuleIds.length, interviewDone, savedJobsCount]
  );

  const [selectedId, setSelectedId] = useState<string>("resume");
  const selected = milestones.find((m) => m.id === selectedId) || milestones[0];
  const completedCount = milestones.filter((m) => m.status === "Completed").length;

  return (
    <VisualizationCard ariaLabel="Career Progress Timeline">
      <ChartHeader
        eyebrow="VERIFIED MILESTONES"
        title="Career Progression Timeline"
        subtitle={`${completedCount} of ${milestones.length} operating stages completed for ${targetRole}.`}
        provenance="Verified Evidence"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {milestones.map((m) => {
          const isSelected = m.id === selected.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                isSelected
                  ? "bg-[#ECF4F1]/60 border-[#5F4A8B]"
                  : "bg-[#FFFFFF] border-[#E5EEEC] hover:border-[#E6E1EC]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="type-tech-label font-mono text-[10px] text-[#7E778B]">
                  {m.stage}
                </span>
                {m.status === "Completed" ? (
                  <CheckCircle2 size={14} className="text-[#5F4A8B] shrink-0" />
                ) : m.status === "In Progress" ? (
                  <Clock size={14} className="text-[#B45309] shrink-0" />
                ) : (
                  <Circle size={14} className="text-[#8CA096] shrink-0" />
                )}
              </div>
              <div className="font-heading text-xs font-semibold text-[#28252D] leading-snug">
                {m.title}
              </div>
              <span
                className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-medium ${
                  m.status === "Completed"
                    ? "bg-[#ECF4F1] border-[#C5DBD2] text-[#5F4A8B]"
                    : m.status === "In Progress"
                    ? "bg-[#FEF7EC] border-[#F3D9B1] text-[#B45309]"
                    : "bg-[#F7FAF9] border-[#E6E1EC] text-[#7E778B]"
                }`}
              >
                {m.status}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 p-4 rounded-xl bg-[#F7FAF9] border border-[#E5EEEC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs text-[#575163]">
          <strong className="font-semibold text-[#28252D]">{selected.title}:</strong>{" "}
          {selected.description}
        </div>
        <Link
          href={selected.href}
          className="type-button inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F4A8B] hover:underline shrink-0 no-underline"
        >
          <span>{selected.cta}</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </VisualizationCard>
  );
}
