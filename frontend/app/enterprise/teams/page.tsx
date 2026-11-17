"use client";

import React, { useState, useEffect } from "react";
import { Building2, RefreshCw } from "lucide-react";
import enterpriseService, {
  EnterpriseTeam,
} from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseTeamsPage() {
  const [teams, setTeams] = useState<EnterpriseTeam[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<EnterpriseTeam | null>(null);

  const fetchTeams = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await enterpriseService.getTeams();
      setTeams(data);
      if (data.length > 0 && !selectedTeam) {
        setSelectedTeam(data[0]);
      }
    } catch (err: any) {
      const msg = err?.message || "Failed to load enterprise teams";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  if (loading && teams.length === 0) {
    return <ConsoleLoadingState label="Loading organizational units..." />;
  }

  if (error && teams.length === 0) {
    return (
      <ConsoleErrorState
        title="Unable to load organization teams"
        message={error}
        onRetry={fetchTeams}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Team Benchmarks"
        title="Teams &amp; Organizational Divisions"
        description="Compare skill coverage, readiness scores, learning progress, and open roles across departmental units."
        actions={
          <button
            type="button"
            onClick={fetchTeams}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Teams
          </button>
        }
      />

      {teams.length === 0 ? (
        <ConsoleEmptyState
          icon={Building2}
          title="No Teams Configured"
          description="Add organizational divisions in Settings to track departmental benchmarks."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {teams.map((team) => {
              const isSelected = selectedTeam?.id === team.id;
              return (
                <button
                  type="button"
                  key={team.id}
                  onClick={() => setSelectedTeam(team)}
                  className={`flex flex-col justify-between space-y-4 rounded-2xl border p-5 text-left transition cursor-pointer ${
                    isSelected
                      ? "border-[#6941F5] bg-white ring-2 ring-[#6941F5]/15 shadow-md"
                      : "border-[#E9E2FF] bg-white hover:border-[#6941F5]/40 shadow-xs"
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <div>
                      <h3 className="m-0 text-sm font-bold text-[#17143F]">
                        {team.name}
                      </h3>
                      <p className="m-0 mt-0.5 font-mono text-[11px] text-[#51607A]">
                        Lead: {team.lead}
                      </p>
                    </div>
                    <ConsoleStatusBadge
                      label={`${team.headcount} Members`}
                      tone="purple"
                    />
                  </div>

                  <div className="grid w-full grid-cols-2 gap-3 border-t border-[#E9E2FF] pt-3 text-xs">
                    <div>
                      <span className="block text-[10px] font-semibold text-[#51607A]">
                        AVG READINESS
                      </span>
                      <span className="text-base font-bold text-[#17143F]">
                        {team.average_career_score}
                      </span>
                      <span className="text-[10px] text-[#51607A]"> / 100</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-[#51607A]">
                        SKILL COVERAGE
                      </span>
                      <span className="text-base font-bold text-[#5427D9]">
                        {team.skill_coverage_pct}%
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-[#51607A]">
                        LEARNING
                      </span>
                      <span className="font-bold text-emerald-600">
                        {team.learning_progress_pct}%
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-semibold text-[#51607A]">
                        OPEN ROLES
                      </span>
                      <span className="font-bold text-[#17143F]">
                        {team.open_opportunities} Positions
                      </span>
                    </div>
                  </div>

                  <div className="w-full space-y-1.5">
                    <span className="font-mono text-[10px] text-[#51607A]">
                      CORE COMPETENCIES
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {team.top_skills.map((skill, si) => (
                        <span
                          key={si}
                          className="rounded-md border border-[#E9E2FF] bg-[#FAF8FF] px-2 py-0.5 text-[10px] font-medium text-[#17143F]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {selectedTeam && (
            <div className="rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-sm space-y-4">
              <div className="flex flex-col justify-between gap-2 border-b border-[#E9E2FF] pb-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="m-0 text-base font-bold text-[#17143F]">
                    {selectedTeam.name} · Unit Summary
                  </h2>
                  <p className="m-0 text-xs text-[#51607A]">
                    Department Lead: {selectedTeam.lead} ·{" "}
                    {selectedTeam.headcount} active team members
                  </p>
                </div>
                <ConsoleStatusBadge
                  label={`${selectedTeam.open_opportunities} Open Roles`}
                  tone="purple"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 text-xs md:grid-cols-3">
                <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 space-y-1.5">
                  <span className="font-mono text-[10px] text-[#51607A]">
                    READINESS BASELINE
                  </span>
                  <p className="m-0 text-sm font-bold text-[#17143F]">
                    {selectedTeam.average_career_score} / 100 Average Score
                  </p>
                  <p className="m-0 text-[11px] text-[#51607A]">
                    Learning completion across enrolled tracks:{" "}
                    {selectedTeam.learning_progress_pct}%.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 space-y-1.5">
                  <span className="font-mono text-[10px] text-[#51607A]">
                    COMPETENCY VERIFICATION
                  </span>
                  <p className="m-0 text-sm font-bold text-emerald-700">
                    {selectedTeam.skill_coverage_pct}% Skill Coverage
                  </p>
                  <p className="m-0 text-[11px] text-[#51607A]">
                    Primary skills: {selectedTeam.top_skills.join(", ")}.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-4 space-y-1.5">
                  <span className="font-mono text-[10px] text-[#51607A]">
                    INTERNAL MOBILITY DEMAND
                  </span>
                  <p className="m-0 text-sm font-bold text-[#5427D9]">
                    {selectedTeam.open_opportunities} Open Positions
                  </p>
                  <p className="m-0 text-[11px] text-[#51607A]">
                    Headcount currently indexed in unit:{" "}
                    {selectedTeam.headcount}.
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
