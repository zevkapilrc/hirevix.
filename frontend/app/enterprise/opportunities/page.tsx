"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Briefcase, MapPin, ShieldAlert, RefreshCw } from "lucide-react";
import enterpriseService, {
  EnterpriseInternalOpportunity,
} from "@/src/lib/services/enterpriseService";
import {
  ConsolePageHeader,
  ConsoleStatusBadge,
  ConsoleSearchBar,
  ConsoleLoadingState,
  ConsoleEmptyState,
  ConsoleErrorState,
  resolveStatusTone,
} from "@/src/components/console/ConsolePrimitives";
import toast from "react-hot-toast";

export default function EnterpriseOpportunitiesPage() {
  const [opportunities, setOpportunities] = useState<
    EnterpriseInternalOpportunity[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const fetchOpps = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await enterpriseService.getOpportunities();
      setOpportunities(data);
    } catch (err: any) {
      const msg = err?.message || "Failed to load internal opportunities";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpps();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return opportunities;
    return opportunities.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.required_skills.some((s) => s.toLowerCase().includes(q))
    );
  }, [opportunities, search]);

  if (loading && opportunities.length === 0) {
    return (
      <ConsoleLoadingState label="Loading internal mobility opportunities..." />
    );
  }

  if (error && opportunities.length === 0) {
    return (
      <ConsoleErrorState
        title="Unable to load internal opportunities"
        message={error}
        onRetry={fetchOpps}
      />
    );
  }

  return (
    <div className="space-y-6">
      <ConsolePageHeader
        eyebrow="Internal Mobility"
        title="Internal Roles &amp; Candidate Matching"
        description="Support cross-team mobility and succession planning by surfacing skill-aligned internal talent for open roles."
        actions={
          <button
            type="button"
            onClick={fetchOpps}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9E2FF] bg-white px-4 py-2 text-xs font-semibold text-[#17143F] hover:bg-[#FAF8FF] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-[#6941F5] ${
                loading ? "animate-spin" : ""
              }`}
            />
            Refresh Roles
          </button>
        }
      />

      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p className="m-0 leading-relaxed">
          <span className="font-bold">Human Oversight Notice:</span> Match
          percentages reflect documented skill overlap and career goals to help
          managers discover internal candidates. Hiring and placement decisions
          remain exclusively human-led.
        </p>
      </div>

      <ConsoleSearchBar
        value={search}
        onChange={setSearch}
        placeholder="Filter open roles by title, department, location, or required skill..."
      />

      {filtered.length === 0 ? (
        <ConsoleEmptyState
          icon={Briefcase}
          title="No Open Internal Roles Found"
          description="Adjust your search query or create internal requisitions in your HRIS connector."
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((job) => (
            <div
              key={job.id}
              className="space-y-4 rounded-2xl border border-[#E9E2FF] bg-white p-6 shadow-xs"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-[#E9E2FF] pb-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="m-0 text-base font-bold text-[#17143F]">
                      {job.title}
                    </h3>
                    <ConsoleStatusBadge
                      label={job.status}
                      tone={resolveStatusTone(job.status)}
                      dot
                    />
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#51607A]">
                    <span>{job.department}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {job.location}
                    </span>
                    <span>·</span>
                    <span className="font-mono text-[11px]">ID: {job.id}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {job.required_skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#E9E2FF] bg-[#FAF8FF] px-2.5 py-1 font-mono text-[11px] font-medium text-[#17143F]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-wider text-[#51607A]">
                  Recommended Internal Candidates (Ranked by Skill Overlap)
                </span>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {job.recommended_internal_candidates.map((cand, ci) => (
                    <div
                      key={cand.name + ci}
                      className="flex items-center justify-between rounded-xl border border-[#E9E2FF] bg-[#FAF8FF] p-3.5"
                    >
                      <div>
                        <p className="m-0 text-xs font-bold text-[#17143F]">
                          {cand.name}
                        </p>
                        <p className="m-0 text-[11px] text-[#51607A]">
                          {cand.current_role}
                        </p>
                      </div>
                      <ConsoleStatusBadge
                        label={`${cand.match_pct}% match`}
                        tone="purple"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
