"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Users,
  Activity,
  Award,
  CheckCircle2,
  TrendingUp,
  Briefcase,
  GitFork,
  ArrowRight,
  ShieldCheck,
  Building2,
  RefreshCw,
} from "lucide-react";
import enterpriseService, {
  EnterpriseKPIs,
  EnterpriseOrganization,
  EnterpriseTeam,
  EnterpriseWorkforceInsight,
} from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatCard,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [org, setOrg] = useState<EnterpriseOrganization | null>(null);
  const [kpis, setKpis] = useState<EnterpriseKPIs | null>(null);
  const [teams, setTeams] = useState<EnterpriseTeam[]>([]);
  const [insights, setInsights] = useState<EnterpriseWorkforceInsight[]>([]);

  const fetchOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const [overviewRes, teamsRes, intelRes] = await Promise.allSettled([
        enterpriseService.getOverview(),
        enterpriseService.getTeams(),
        enterpriseService.getTalentIntelligence(),
      ]);

      if (overviewRes.status === "rejected") {
        throw new Error(
          overviewRes.reason?.message || "Failed to load organization overview"
        );
      }

      setOrg(overviewRes.value.organization);
      setKpis(overviewRes.value.kpis);

      if (teamsRes.status === "fulfilled") {
        setTeams(teamsRes.value || []);
      }
      if (intelRes.status === "fulfilled") {
        setInsights(intelRes.value?.ai_workforce_insights || []);
      }
    } catch (err: any) {
      const msg = err?.message || "Unable to load organization metrics";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  if (loading && !kpis) {
    return (
      <ConsoleLoadingState label="Loading organization talent overview..." />
    );
  }

  if (error && !kpis) {
    return (
      <ConsoleErrorState
        title="Unable to load organization overview"
        message={error}
        onRetry={fetchOverview}
      />
    );
  }

  const metrics: EnterpriseKPIs = kpis || {
    total_employees: 0,
    active_users: 0,
    profile_completion_pct: 0,
    average_career_score: 0,
    skill_coverage_pct: 0,
    learning_progress_pct: 0,
    internal_mobility_pct: 0,
    open_opportunities: 0,
  };

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Organization Overview"
        title={`${org?.name || "Enterprise"} · Workforce Overview`}
        description="Monitor organization skill readiness, employee profile completion, team capability coverage, and internal mobility paths."
        badge={
          org?.subscription_tier ? (
            <ConsoleStatusBadge label={org.subscription_tier} tone="purple" />
          ) : undefined
        }
        actions={
          <>
            <button
              type="button"
              onClick={fetchOverview}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#6941F5] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              Refresh
            </button>
            <Link
              href="/enterprise/talent"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6941F5] px-4 py-2 text-xs font-semibold text-white no-underline transition hover:bg-[#5427D9]"
            >
              <TrendingUp className="h-3.5 w-3.5" />
              Talent Intelligence
            </Link>
          </>
        }
      />

      {/* Core KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ConsoleStatCard
          label="Total Workforce"
          value={metrics.total_employees.toLocaleString()}
          icon={Users}
          tone="purple"
          subtext={`Across ${teams.length || 0} tracked divisions`}
        />
        <ConsoleStatCard
          label="Active Members"
          value={metrics.active_users.toLocaleString()}
          icon={Activity}
          tone="emerald"
          subtext="Active in current workspace window"
        />
        <ConsoleStatCard
          label="Profile Completion"
          value={`${metrics.profile_completion_pct}%`}
          icon={CheckCircle2}
          tone="purple"
          subtext="Verified workforce skill & role profiles"
        />
        <ConsoleStatCard
          label="Avg Career Readiness"
          value={`${metrics.average_career_score} / 100`}
          icon={Award}
          tone="emerald"
          subtext="Organization-wide readiness score"
        />
        <ConsoleStatCard
          label="Skill Coverage"
          value={`${metrics.skill_coverage_pct}%`}
          icon={ShieldCheck}
          tone="purple"
          subtext="Role competency requirements met"
        />
        <ConsoleStatCard
          label="Learning Progress"
          value={`${metrics.learning_progress_pct}%`}
          icon={TrendingUp}
          tone="emerald"
          subtext="Active learning path completion"
        />
        <ConsoleStatCard
          label="Internal Mobility"
          value={`${metrics.internal_mobility_pct}%`}
          icon={GitFork}
          tone="purple"
          subtext="Workforce matched to internal paths"
        />
        <ConsoleStatCard
          label="Open Opportunities"
          value={metrics.open_opportunities.toLocaleString()}
          icon={Briefcase}
          tone="purple"
          subtext="Active internal transition roles"
        />
      </div>

      {/* Team Benchmarks + Workforce Highlights */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Teams */}
        <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#6941F5]" />
              <h2 className="m-0 text-base font-bold text-[#17143F]">
                Department Coverage &amp; Readiness
              </h2>
            </div>
            <Link
              href="/enterprise/teams"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6941F5] no-underline hover:underline"
            >
              All Teams
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {teams.length === 0 ? (
            <ConsoleEmptyState
              icon={Building2}
              title="No Department Data Available"
              description="Team benchmarks will display here once divisions are configured."
            />
          ) : (
            <div className="space-y-3">
              {teams.slice(0, 5).map((team) => (
                <div
                  key={team.id}
                  className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5"
                >
                  <div>
                    <h3 className="m-0 text-xs font-bold text-[#17143F]">
                      {team.name}
                    </h3>
                    <p className="m-0 mt-0.5 text-[11px] text-[#51607A]">
                      {team.headcount.toLocaleString()} members · Lead:{" "}
                      {team.lead}
                    </p>
                  </div>
                  <div className="flex items-center gap-5 text-right text-xs">
                    <div>
                      <span className="block text-[10px] text-[#51607A]">
                        Readiness
                      </span>
                      <span className="font-bold text-[#17143F]">
                        {team.average_career_score}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#51607A]">
                        Coverage
                      </span>
                      <span className="font-bold text-[#5427D9]">
                        {team.skill_coverage_pct}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Workforce Highlights */}
        <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E9E2FF] pb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#6941F5]" />
              <h2 className="m-0 text-base font-bold text-[#17143F]">
                Workforce &amp; Mobility Highlights
              </h2>
            </div>
            <Link
              href="/enterprise/talent"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6941F5] no-underline hover:underline"
            >
              Talent Center
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {insights.length === 0 ? (
            <ConsoleEmptyState
              icon={TrendingUp}
              title="No Workforce Highlights Recorded"
              description="Talent capability summaries will populate from your organization assessment stream."
            />
          ) : (
            <div className="space-y-3">
              {insights.slice(0, 3).map((ins) => (
                <div
                  key={ins.id}
                  className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <ConsoleStatusBadge
                      label={ins.category}
                      tone={ins.type === "VERIFIED_FINDING" ? "emerald" : "purple"}
                    />
                    <span className="text-[11px] font-semibold text-[#51607A]">
                      {ins.type === "VERIFIED_FINDING"
                        ? "Verified"
                        : "Recommended"}
                    </span>
                  </div>
                  <h3 className="m-0 text-xs font-bold text-[#17143F]">
                    {ins.title}
                  </h3>
                  <p className="m-0 text-xs leading-relaxed text-[#51607A]">
                    {ins.description}
                  </p>
                  {ins.impact && (
                    <p className="m-0 pt-1 text-[11px] font-semibold text-[#5427D9]">
                      Impact: {ins.impact}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
