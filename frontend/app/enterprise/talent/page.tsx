"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, RefreshCw, AlertCircle } from "lucide-react";
import enterpriseService, {
  EnterpriseTalentGap,
  EnterpriseWorkforceInsight,
} from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseTalentPage() {
  const [skillGaps, setSkillGaps] = useState<EnterpriseTalentGap[]>([]);
  const [insights, setInsights] = useState<EnterpriseWorkforceInsight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTalentData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await enterpriseService.getTalentIntelligence();
      setSkillGaps(data.top_skill_gaps || []);
      setInsights(data.ai_workforce_insights || []);
    } catch (err: any) {
      const msg = err?.message || "Failed to load talent intelligence data";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTalentData();
  }, []);

  if (loading && skillGaps.length === 0 && insights.length === 0) {
    return (
      <ConsoleLoadingState label="Analyzing organizational skill gaps..." />
    );
  }

  if (error && skillGaps.length === 0 && insights.length === 0) {
    return (
      <ConsoleErrorState
        title="Unable to load talent intelligence"
        message={error}
        onRetry={fetchTalentData}
      />
    );
  }

  return (
    <div className="space-y-8">
      <ConsolePageHeader
        eyebrow="Workforce Capability"
        title="Talent Intelligence &amp; Skill Gaps"
        description="Track capability coverage across core roles, distinguish verified workforce findings from recommended upskilling tracks, and prioritize development plans."
        actions={
          <button
            type="button"
            onClick={fetchTalentData}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Data
          </button>
        }
      />

      {/* Skill Gaps */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Organization Skill Gaps
            </h2>
            <p className="m-0 text-xs text-[#51607A]">
              Derived from verified member profiles, resume assessments, and role benchmarks.
            </p>
          </div>
        </div>

        {skillGaps.length === 0 ? (
          <ConsoleEmptyState
            icon={TrendingUp}
            title="No Critical Skill Gaps Identified"
            description="Your teams currently meet configured role competency baselines."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {skillGaps.map((gap, i) => (
              <div
                key={gap.skill + i}
                className="space-y-3 rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="m-0 text-sm font-bold text-[#17143F]">
                    {gap.skill}
                  </h3>
                  <ConsoleStatusBadge
                    label={gap.priority}
                    tone={
                      gap.priority === "CRITICAL" || gap.priority === "HIGH"
                        ? "rose"
                        : "amber"
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px] text-[#51607A]">
                    <span>Current Coverage</span>
                    <span className="font-bold text-[#17143F]">
                      {gap.current_coverage_pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0ECFF]">
                    <div
                      className={`h-full rounded-full ${
                        gap.current_coverage_pct < 70
                          ? "bg-rose-500"
                          : "bg-[#6941F5]"
                      }`}
                      style={{ width: `${gap.current_coverage_pct}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#E9E2FF] pt-2.5 font-mono text-[11px]">
                  <span className="text-[#51607A]">
                    {gap.affected_roles} roles affected
                  </span>
                  <span className="font-semibold text-[#5427D9]">
                    {gap.trend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Workforce Findings */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#6941F5]" />
            <h2 className="m-0 text-base font-bold text-[#17143F]">
              Workforce Findings &amp; Recommended Actions
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#51607A]">
            Verified Organizational Telemetry
          </span>
        </div>

        {insights.length === 0 ? (
          <ConsoleEmptyState
            icon={AlertCircle}
            title="No Recommendations Available"
            description="Recommendations will populate as member profiles and skill assessments accumulate."
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {insights.map((ins) => {
              const isRec = ins.type === "AI_RECOMMENDATION";
              return (
                <div
                  key={ins.id}
                  className="flex flex-col justify-between space-y-3 rounded-2xl border border-[#E9E2FF] bg-white p-5 shadow-xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <ConsoleStatusBadge
                        label={
                          isRec ? "Recommended Action" : "Verified Data Point"
                        }
                        tone={isRec ? "purple" : "emerald"}
                      />
                      <span className="text-[11px] font-semibold text-[#51607A]">
                        {ins.category}
                      </span>
                    </div>

                    <h3 className="m-0 text-sm font-bold text-[#17143F]">
                      {ins.title}
                    </h3>

                    <p className="m-0 text-xs leading-relaxed text-[#51607A]">
                      {ins.description}
                    </p>
                  </div>

                  <div className="border-t border-[#E9E2FF] pt-3 text-xs">
                    <span className="block font-mono text-[10px] uppercase text-[#51607A]">
                      Expected Impact
                    </span>
                    <p className="m-0 mt-0.5 font-semibold text-[#17143F]">
                      {ins.impact}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
