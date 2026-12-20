"use client";

import React from "react";
import { BarChart3 } from "lucide-react";
import { useCareerProfileStore } from "@/src/store/useCareerProfileStore";
import {
  VisualizationCard,
  ChartHeader,
  ScoreIndicator,
  ProgressIndicator,
  EmptyChartState,
  InsightBreakdown,
  type InsightRequirementItem,
} from "@/src/components/visualizations";

interface Props {
  targetRole?: string;
  onPracticeWeakSkill?: (skill: string) => void;
}

export function InterviewAnalyticsView({
  targetRole,
  onPracticeWeakSkill,
}: Props) {
  const { profile } = useCareerProfileStore();
  const resolvedRole =
    targetRole || profile.targetRoles?.[0] || profile.currentRole || "Target Role";

  const prep = profile.interviewPrep;
  const readiness = typeof prep?.readinessScore === "number" ? prep.readinessScore : null;
  const techScore = typeof prep?.technicalScore === "number" ? prep.technicalScore : null;
  const commScore = typeof prep?.communicationScore === "number" ? prep.communicationScore : null;
  const confScore = typeof prep?.confidenceScore === "number" ? prep.confidenceScore : null;

  const hasAnyScore =
    readiness !== null || techScore !== null || commScore !== null || confScore !== null;

  const weakTopics: string[] = Array.isArray((prep as any)?.weakTopics)
    ? (prep as any).weakTopics
    : [];

  const breakdownItems: InsightRequirementItem[] = weakTopics.map((topic) => ({
    label: topic,
    status: "partial",
    detail: "Flagged during recent practice sessions for targeted follow-up drills.",
  }));

  return (
    <div className="w-full flex flex-col gap-6 text-[#28252D]">
      <VisualizationCard ariaLabel="Interview Intelligence Overview">
        <ChartHeader
          eyebrow="INTERVIEW READINESS TELEMETRY"
          title="Interview Intelligence Analytics"
          subtitle={`Recorded practice performance for ${resolvedRole}.`}
          provenance="Verified Evidence"
          actions={
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F4A8B] bg-[#ECF4F1] border border-[#C5DBD2] px-3 py-1 rounded-full">
              <BarChart3 size={13} />
              {resolvedRole}
            </span>
          }
        />

        {!hasAnyScore ? (
          <EmptyChartState
            title="No interview evaluations recorded yet"
            description="Complete a mock interview or practice drill to generate verified readiness, technical accuracy, communication, and clarity metrics."
            height={170}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl border border-[#E5EEEC] bg-[#F7FAF9] flex flex-col items-center justify-center">
              <ScoreIndicator
                score={readiness}
                maxScore={100}
                size={96}
                variant="arc"
                label="Readiness"
                showTierBadge
              />
            </div>

            <div className="p-4 rounded-xl border border-[#E5EEEC] bg-[#FFFFFF] flex flex-col justify-between gap-2">
              <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] text-[#7E778B]">
                Technical Accuracy
              </span>
              <span
                data-numeric="true"
                className="type-dashboard-number font-sans text-3xl font-semibold tabular-nums text-[#28252D]"
              >
                {techScore !== null ? `${techScore}%` : "—"}
              </span>
              <ProgressIndicator value={techScore} max={100} size="sm" showValue={false} />
            </div>

            <div className="p-4 rounded-xl border border-[#E5EEEC] bg-[#FFFFFF] flex flex-col justify-between gap-2">
              <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] text-[#7E778B]">
                Communication Clarity
              </span>
              <span
                data-numeric="true"
                className="type-dashboard-number font-sans text-3xl font-semibold tabular-nums text-[#28252D]"
              >
                {commScore !== null ? `${commScore}%` : "—"}
              </span>
              <ProgressIndicator value={commScore} max={100} size="sm" showValue={false} />
            </div>

            <div className="p-4 rounded-xl border border-[#E5EEEC] bg-[#FFFFFF] flex flex-col justify-between gap-2">
              <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] text-[#7E778B]">
                Delivery Composure
              </span>
              <span
                data-numeric="true"
                className="type-dashboard-number font-sans text-3xl font-semibold tabular-nums text-[#28252D]"
              >
                {confScore !== null ? `${confScore}%` : "—"}
              </span>
              <ProgressIndicator value={confScore} max={100} size="sm" showValue={false} />
            </div>
          </div>
        )}
      </VisualizationCard>

      {breakdownItems.length > 0 && (
        <VisualizationCard ariaLabel="Topics Needing Practice">
          <ChartHeader
            eyebrow="TARGETED PRACTICE"
            title="Concepts Flagged for Drill"
            subtitle="Topics identified from your previous recorded interview responses."
          />
          <InsightBreakdown items={breakdownItems} />
          {onPracticeWeakSkill && weakTopics[0] && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => onPracticeWeakSkill(weakTopics[0])}
                className="type-button px-4 py-2 rounded-xl bg-[#5F4A8B] hover:bg-[#113A2E] text-white text-xs font-semibold cursor-pointer border-none transition-colors"
              >
                Practice {weakTopics[0]}
              </button>
            </div>
          )}
        </VisualizationCard>
      )}
    </div>
  );
}
