"use client";

import React, { useState } from "react";
import { RefreshCw } from "lucide-react";
import { useResumeAIStore } from "@/src/modules/resume-ai/store/useResumeAIStore";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import { useResume } from "@/src/context/ResumeContext";
import { AIExecutiveBrief } from "./AIExecutiveBrief";
import { CareerTimeline } from "./CareerTimeline";
import { GoalsTracker } from "./GoalsTracker";
import { AchievementsPanel } from "./AchievementsPanel";
import {
  VisualizationCard,
  ChartHeader,
  ProgressIndicator,
  PremiumLineChart,
  HIREVIX_VIZ_PALETTE,
  type LineSeriesPoint,
} from "@/src/components/visualizations";

export function AnalyticsDashboard() {
  const [refreshing, setRefreshing] = useState(false);
  const analysisResult = useResumeAIStore((s) => s.analysisResult);
  const profile = useCareerProfileStore((s) => s.profile);
  const { resumeData } = useResume();

  const realAtsScore =
    typeof analysisResult?.atsScore === "number"
      ? analysisResult.atsScore
      : typeof analysisResult?.overallScore === "number"
      ? analysisResult.overallScore
      : null;

  const realProfileScore =
    typeof profile?.progressHistory?.careerReadiness?.current === "number"
      ? profile.progressHistory.careerReadiness.current
      : typeof profile?.careerReadiness === "number"
      ? profile.careerReadiness
      : null;

  const targetRole =
    profile?.currentRole ||
    (profile?.targetRoles && profile.targetRoles[0]) ||
    "Not specified";

  const realSkillCount =
    Array.isArray(profile?.skills) && profile.skills.length > 0
      ? profile.skills.length
      : Array.isArray(resumeData?.skills)
      ? resumeData.skills.length
      : 0;

  const realJobMatch =
    typeof analysisResult?.job_match?.best_match_percentage === "number"
      ? analysisResult.job_match.best_match_percentage
      : null;

  const dynamicMetrics = [
    {
      label: "Deterministic ATS Score",
      value: realAtsScore,
      max: 100,
      suffix: "/100",
      tag: realAtsScore !== null ? "Engine Scored" : "Awaiting Scan",
      tone: "emerald" as const,
    },
    {
      label: "Profile Completeness",
      value: realProfileScore,
      max: 100,
      suffix: "%",
      tag: realProfileScore !== null ? "Master Profile" : "Incomplete",
      tone: "cobalt" as const,
    },
    {
      label: "Target Role Match Fit",
      value: realJobMatch,
      max: 100,
      suffix: "%",
      tag: realJobMatch !== null ? "JD Verified" : "Awaiting JD",
      tone: "teal" as const,
    },
    {
      label: "Documented Skills",
      value: realSkillCount > 0 ? realSkillCount : null,
      max: Math.max(20, realSkillCount),
      suffix: " skills",
      tag: realSkillCount > 0 ? "Verified List" : "None Added",
      tone: "amber" as const,
    },
  ];

  // Genuine recorded history snapshots (zero synthetic interpolation)
  const rawHistory = (profile?.progressHistory as any)?.snapshots;
  const skillTrendData: LineSeriesPoint[] = Array.isArray(rawHistory)
    ? rawHistory
        .filter((pt: any) => typeof pt?.score === "number")
        .map((pt: any, idx: number) => ({
          label: pt.label || pt.date || `Scan ${idx + 1}`,
          value: pt.score,
          secondary: typeof pt.match === "number" ? pt.match : undefined,
        }))
    : realAtsScore !== null
    ? [
        {
          label: "Latest Scan",
          value: realAtsScore,
          secondary: realJobMatch ?? undefined,
        },
      ]
    : [];

  const handleRefresh = () => {
    setRefreshing(true);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("career-profile-updated"));
    }
    setTimeout(() => setRefreshing(false), 300);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E6E1EC]">
        <div>
          <span className="type-tech-label font-mono text-[11px] uppercase tracking-[0.12em] text-[#5F4A8B]">
            ANALYTICS · TELEMETRY CENTER
          </span>
          <h1
            data-typography-role="page-heading"
            className="type-page-heading font-heading text-2xl sm:text-3xl font-bold text-[#28252D] tracking-tight mt-1 m-0"
          >
            Executive Analytics Center
          </h1>
          <p className="type-body font-sans text-xs sm:text-sm text-[#7E778B] mt-1 m-0">
            Telemetry derived strictly from your saved Master Profile, analyzed resumes, and deterministic ATS checks.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          className="type-button inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E1EC] hover:border-[#5F4A8B] text-xs font-semibold text-[#28252D] transition-colors cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw size={13} className={`text-[#5F4A8B] ${refreshing ? "animate-spin" : ""}`} />
          Sync Telemetry
        </button>
      </div>

      {/* Narrative + KPI widgets grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <AIExecutiveBrief />
        </div>

        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          {dynamicMetrics.map((m) => (
            <VisualizationCard key={m.label} className="flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] text-[#7E778B]">
                  {m.label}
                </span>
                <span className="type-tech-label font-mono text-[10px] text-[#5F4A8B] bg-[#ECF4F1] px-2 py-0.5 rounded-full border border-[#C5DBD2]">
                  {m.tag}
                </span>
              </div>
              <div
                data-numeric="true"
                data-typography-role="dashboard-number"
                className="type-dashboard-number font-sans text-3xl font-semibold tabular-nums leading-none text-[#28252D]"
              >
                {m.value !== null ? `${m.value}${m.suffix}` : "—"}
              </div>
              <ProgressIndicator
                value={m.value}
                max={m.max}
                tone={m.tone}
                size="sm"
                showValue={false}
              />
            </VisualizationCard>
          ))}
        </div>
      </div>

      <CareerTimeline />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisualizationCard ariaLabel="Profile Competency Progression">
          <ChartHeader
            eyebrow="SCORE PROGRESSION"
            title="Profile Competency Trend"
            subtitle={`Target role: ${targetRole}`}
            provenance="Verified Evidence"
          />
          <PremiumLineChart
            data={skillTrendData}
            primaryLabel="ATS Score"
            secondaryLabel={realJobMatch !== null ? "Job Match %" : undefined}
            valueSuffix="%"
            height={220}
            primaryColor={HIREVIX_VIZ_PALETTE.primary}
            secondaryColor={HIREVIX_VIZ_PALETTE.cobalt}
            emptyTitle="No ATS scans recorded yet"
            emptyDescription="Analyze a resume in the Studio to start recording real score snapshots over time."
          />
        </VisualizationCard>

        <GoalsTracker />
      </div>

      <AchievementsPanel />
    </div>
  );
}

export default AnalyticsDashboard;
