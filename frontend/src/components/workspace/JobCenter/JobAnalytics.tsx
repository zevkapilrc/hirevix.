"use client";

import React from "react";
import { Briefcase, BookmarkCheck, TrendingUp, Zap } from "lucide-react";
import { useSavedJobsStore } from "@/src/store/useSavedJobsStore";
import {
  VisualizationCard,
  ChartHeader,
  PremiumBarChart,
  HIREVIX_VIZ_PALETTE,
} from "@/src/components/visualizations";

export function JobAnalytics() {
  const savedJobsMap = useSavedJobsStore((s) => s.savedJobs);
  const records = Object.values(savedJobsMap || {});

  const statusCounts = records.reduce(
    (acc, item: any) => {
      const status = String(item?.status || "saved").toLowerCase();
      if (status.includes("offer")) acc.offer += 1;
      else if (status.includes("interview")) acc.interview += 1;
      else if (status.includes("applied") || status.includes("submitted")) acc.applied += 1;
      else acc.saved += 1;
      return acc;
    },
    { saved: 0, applied: 0, interview: 0, offer: 0 }
  );

  const totalTracked = records.length;
  const scoredRecords = records.filter((r: any) => typeof r?.matchScore === "number");
  const avgMatchScore =
    scoredRecords.length > 0
      ? Math.round(
          scoredRecords.reduce((sum: number, r: any) => sum + Number(r.matchScore || 0), 0) /
            scoredRecords.length
        )
      : null;

  const stats = [
    { label: "Saved & Tracked", value: String(totalTracked), icon: BookmarkCheck },
    { label: "Applied", value: String(statusCounts.applied + statusCounts.interview + statusCounts.offer), icon: Briefcase },
    { label: "Active Interviews", value: String(statusCounts.interview), icon: TrendingUp },
    {
      label: "Avg Match Score",
      value: avgMatchScore !== null ? `${avgMatchScore}%` : "—",
      icon: Zap,
    },
  ];

  const funnelBars =
    totalTracked > 0
      ? [
          { label: "Saved / Shortlisted", value: totalTracked, color: HIREVIX_VIZ_PALETTE.primary },
          {
            label: "Submitted Applications",
            value: statusCounts.applied + statusCounts.interview + statusCounts.offer,
            color: HIREVIX_VIZ_PALETTE.cobalt,
          },
          {
            label: "Interviews",
            value: statusCounts.interview + statusCounts.offer,
            color: HIREVIX_VIZ_PALETTE.teal,
          },
          { label: "Offers", value: statusCounts.offer, color: HIREVIX_VIZ_PALETTE.amber },
        ]
      : [];

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <VisualizationCard key={s.label} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="type-tech-label font-mono text-[10px] uppercase tracking-[0.08em] text-[#7E778B]">
                  {s.label}
                </span>
                <div className="w-7 h-7 rounded-lg bg-[#ECF4F1] border border-[#C5DBD2] flex items-center justify-center text-[#5F4A8B]">
                  <Icon size={13} />
                </div>
              </div>
              <div
                data-numeric="true"
                data-typography-role="dashboard-number"
                className="type-dashboard-number font-sans text-2xl sm:text-3xl font-semibold tabular-nums text-[#28252D] leading-none"
              >
                {s.value}
              </div>
            </VisualizationCard>
          );
        })}
      </div>

      <VisualizationCard ariaLabel="Application Conversion Funnel">
        <ChartHeader
          eyebrow="JOB PIPELINE TELEMETRY"
          title="Application Conversion Funnel"
          subtitle="Live stage counts derived from your tracked and applied roles."
          provenance="Verified Evidence"
        />
        <PremiumBarChart
          data={funnelBars}
          layout="horizontal"
          primaryLabel="Roles"
          emptyTitle="No jobs tracked yet"
          emptyDescription="Save or apply to roles in Job Match to visualize your real pipeline conversion funnel."
          height={180}
        />
      </VisualizationCard>
    </div>
  );
}
