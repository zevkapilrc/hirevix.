"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  BarChart3,
  FileCheck2,
  Mic,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import type {
  PlatformStatsPayload,
  PlatformYearStats,
} from "@/app/api/platform-stats/route";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function createFallbackYears(): PlatformYearStats[] {
  const currentYear = new Date().getUTCFullYear();
  return [currentYear - 2, currentYear - 1, currentYear].map((year) => ({
    year,
    label: `Recorded Activity (${year})`,
    ats_analyses: 0,
    interviews_completed: 0,
    registered_members: 0,
    resumes_uploaded: 0,
    monthly_activity: Array.from({ length: 12 }, () => 0),
    monthly_breakdown: Array.from({ length: 12 }, () => ({
      analyses: 0,
      interviews: 0,
      members: 0,
      total: 0,
    })),
  }));
}

const INITIAL_STATS: PlatformStatsPayload = {
  source: "offline_empty",
  generated_at: "",
  totals: {
    users: 0,
    resumes: 0,
    analyses: 0,
    interviews: 0,
    public_profiles: 0,
    evidence_records: 0,
    avg_ats_score: null,
  },
  years: createFallbackYears(),
};

/**
 * HomeStatsRuler — Stats 21 Block
 * Three growth numbers scrubbed by an interactive draggable year ruler and 12 monthly activity bars,
 * sourced strictly from live database counts with zero synthetic numbers.
 */
export function HomeStatsRuler() {
  const [stats, setStats] = useState<PlatformStatsPayload>(INITIAL_STATS);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedIdx, setSelectedIdx] = useState<number>(INITIAL_STATS.years.length - 1);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    async function loadLiveStats() {
      try {
        const res = await fetch("/api/platform-stats", { cache: "no-store" });
        if (!res.ok) return;
        const json = await res.json();
        if (!active || !Array.isArray(json?.years) || json.years.length === 0) return;

        setStats({
          source: json.source || "offline_empty",
          generated_at: json.generated_at || new Date().toISOString(),
          totals: json.totals || INITIAL_STATS.totals,
          years: json.years,
        });
        setSelectedIdx(json.years.length - 1);
      } catch {
        // Keep zero/empty baseline when network or API is offline; never invent numbers.
      } finally {
        if (active) setLoading(false);
      }
    }

    loadLiveStats();
    return () => {
      active = false;
    };
  }, []);

  const yearsList = stats.years.length > 0 ? stats.years : INITIAL_STATS.years;
  const safeIdx = Math.max(0, Math.min(selectedIdx, yearsList.length - 1));
  const current = yearsList[safeIdx];

  const maxMonthlyValue = useMemo(() => {
    return Math.max(0, ...current.monthly_activity);
  }, [current]);

  const totalYearlyEvents = useMemo(() => {
    return current.monthly_activity.reduce((sum, val) => sum + val, 0);
  }, [current]);

  const scrubToClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el || yearsList.length <= 1) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    const nextIdx = Math.round(ratio * (yearsList.length - 1));
    setSelectedIdx(nextIdx);
  };

  const isLive = stats.source === "live_db" || stats.source === "supabase_live";
  const statusBadgeText = loading
    ? "Querying Live Database..."
    : isLive
      ? "Live Database Telemetry · Real Counts"
      : "Real-Time Telemetry · Zero Synthetic Numbers";

  return (
    <section
      id="stats-ruler"
      data-testid="stats21-section"
      aria-labelledby="stats21-heading"
      className="relative overflow-hidden border-b border-[#7966A0] bg-gradient-to-br from-[#23121A] via-[#5F4A8B] to-[#2B1722] py-16 text-white sm:py-24"
    >
      {/* Subtle golden & rose dot lattice highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage: "radial-gradient(#CFC7DC 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 text-left lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#CFC7DC]/35 bg-[#CFC7DC]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#CFC7DC]">
              <Activity
                className="h-3.5 w-3.5 text-[#CFC7DC]"
                strokeWidth={1.75}
              />
              <span>{statusBadgeText}</span>
            </div>

            <h2
              id="stats21-heading"
              className="m-0 font-display text-[28px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[40px]"
            >
              Verified platform activity across every cohort year
            </h2>

            <p className="mt-3 mb-0 text-sm leading-relaxed text-[#E6E1EC]/85 sm:text-base">
              Scrub the year ruler below to inspect actual recorded ATS resume audits, AI mock interview sessions, and registered Hirevix member workspaces by year and calendar month.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-white/15 bg-black/25 px-4 py-2.5 font-mono text-xs text-[#E6E1EC] shadow-xs lg:self-auto">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#CFC7DC]" strokeWidth={1.75} />
            <span>
              Selected Year: <strong className="text-white">{current.year}</strong> ·{" "}
              {stats.totals.avg_ats_score !== null
                ? `Mean ATS ${stats.totals.avg_ats_score}%`
                : `${totalYearlyEvents.toLocaleString()} events`}
            </span>
          </div>
        </div>

        {/* Three Big Growth Numbers */}
        <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Metric 1: ATS Audits (Emerald) */}
          <div className="rounded-[16px] border border-white/15 bg-white/[0.06] p-6 text-left">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#E8DFF0]">
                ATS Resume Audits
              </span>
              <FileCheck2 className="h-4 w-4 text-[#E8DFF0]" strokeWidth={1.75} />
            </div>
            <div
              data-testid="stats21-kpi-analyses"
              className="font-display text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl"
            >
              {loading ? "..." : current.ats_analyses.toLocaleString()}
            </div>
            <p className="mt-2.5 mb-0 text-xs leading-relaxed text-[#E6E1EC]/80">
              28-point diagnostic reports generated in {current.year} (All-time total:{" "}
              <strong className="text-white">{stats.totals.analyses.toLocaleString()}</strong>).
            </p>
          </div>

          {/* Metric 2: Mock Interviews (Champagne Gold) */}
          <div className="rounded-[16px] border border-white/15 bg-white/[0.06] p-6 text-left">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#CFC7DC]">
                Mock Interview Sessions
              </span>
              <Mic className="h-4 w-4 text-[#7966A0]" strokeWidth={1.75} />
            </div>
            <div
              data-testid="stats21-kpi-interviews"
              className="font-display text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl"
            >
              {loading ? "..." : current.interviews_completed.toLocaleString()}
            </div>
            <p className="mt-2.5 mb-0 text-xs leading-relaxed text-[#E6E1EC]/80">
              HR &amp; role-specific interview rounds initiated in {current.year} (All-time total:{" "}
              <strong className="text-white">{stats.totals.interviews.toLocaleString()}</strong>).
            </p>
          </div>

          {/* Metric 3: Registered Member Workspaces (Soft Rose) */}
          <div className="rounded-[16px] border border-white/15 bg-white/[0.06] p-6 text-left">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#E6E1EC]">
                Member Workspaces
              </span>
              <Users className="h-4 w-4 text-[#E6E1EC]" strokeWidth={1.75} />
            </div>
            <div
              data-testid="stats21-kpi-members"
              className="font-display text-4xl font-bold tracking-tight text-white tabular-nums sm:text-5xl"
            >
              {loading ? "..." : current.registered_members.toLocaleString()}
            </div>
            <p className="mt-2.5 mb-0 text-xs leading-relaxed text-[#E6E1EC]/80">
              Candidate accounts created in {current.year} (All-time total:{" "}
              <strong className="text-white">{stats.totals.users.toLocaleString()}</strong> ·{" "}
              {stats.totals.public_profiles.toLocaleString()} public profiles).
            </p>
          </div>
        </div>

        {/* Monthly Activity Bars + Draggable Year Ruler */}
        <div className="rounded-[20px] border border-white/15 bg-black/25 p-5 sm:p-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#CFC7DC]">
              <BarChart3 className="h-3.5 w-3.5 text-[#CFC7DC]" strokeWidth={1.75} />
              <span>Monthly Activity Distribution ({current.year})</span>
            </div>
            <span className="font-mono text-xs text-[#E6E1EC]/80">
              {totalYearlyEvents.toLocaleString()} recorded actions
            </span>
          </div>

          {/* 12-Month Vertical Bar Chart */}
          <div
            data-testid="stats21-monthly-bars"
            className="mb-7 grid grid-cols-12 items-end gap-1.5 pt-4 sm:gap-3"
          >
            {current.monthly_activity.map((val, mIdx) => {
              const ratio = maxMonthlyValue > 0 ? val / maxMonthlyValue : 0;
              const barHeightPx = val === 0 ? 6 : Math.max(14, Math.round(ratio * 124));
              const isPeak = maxMonthlyValue > 0 && val === maxMonthlyValue;
              const breakdown = current.monthly_breakdown?.[mIdx];

              return (
                <div key={MONTHS[mIdx]} className="flex flex-col items-center gap-2">
                  <div className="flex h-[140px] w-full flex-col items-center justify-end gap-1.5">
                    <span className="font-mono text-[10px] text-[#E6E1EC]/80 tabular-nums">
                      {val > 0 ? val : "0"}
                    </span>
                    <div
                      className={`w-full max-w-[34px] rounded-t-[6px] transition-all duration-300 ease-out ${
                        val === 0
                          ? "bg-white/15"
                          : isPeak
                            ? "bg-gradient-to-t from-[#C48A2C] to-[#FCD34D]"
                            : "bg-gradient-to-t from-[#5F4A8B] to-[#D46A7E]"
                      }`}
                      style={{ height: `${barHeightPx}px` }}
                      title={
                        breakdown
                          ? `${MONTHS[mIdx]} ${current.year}: ${breakdown.analyses} audits, ${breakdown.interviews} interviews, ${breakdown.members} signups`
                          : `${MONTHS[mIdx]} ${current.year}: ${val} recorded events`
                      }
                    />
                  </div>
                  <span className="font-mono text-[10px] text-[#E6E1EC]/75">{MONTHS[mIdx]}</span>
                </div>
              );
            })}
          </div>

          {/* Interactive Draggable Year Ruler */}
          <div className="border-t border-white/15 pt-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#E6E1EC]/80">
              <span>DRAG OR CLICK YEAR RULER</span>
              <span className="font-semibold text-[#CFC7DC]">
                {current.year} Snapshot Selected
              </span>
            </div>

            <div
              ref={trackRef}
              role="slider"
              tabIndex={0}
              data-testid="stats21-year-slider"
              aria-label="Platform telemetry year ruler"
              aria-valuemin={yearsList[0].year}
              aria-valuemax={yearsList[yearsList.length - 1].year}
              aria-valuenow={current.year}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setSelectedIdx((i) => Math.min(yearsList.length - 1, i + 1));
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setSelectedIdx((i) => Math.max(0, i - 1));
                }
              }}
              onPointerDown={(e) => {
                setIsDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                scrubToClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (isDragging) scrubToClientX(e.clientX);
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerCancel={() => setIsDragging(false)}
              className="relative cursor-ew-resize touch-none select-none rounded-xl px-2 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFC7DC]"
            >
              {/* Ruler Baseline & Active Fill */}
              <div className="relative h-2 rounded-full bg-white/15">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#5F4A8B] to-[#CFC7DC] transition-all duration-200"
                  style={{
                    width:
                      yearsList.length > 1
                        ? `${(safeIdx / (yearsList.length - 1)) * 100}%`
                        : "100%",
                  }}
                />
              </div>

              {/* Ruler Tick Nodes */}
              <div className="relative -mt-3 flex items-center justify-between">
                {yearsList.map((snap, idx) => {
                  const active = idx === safeIdx;
                  return (
                    <button
                      key={snap.year}
                      type="button"
                      data-testid={`stats21-year-${snap.year}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIdx(idx);
                      }}
                      className="group flex min-w-[48px] cursor-pointer flex-col items-center gap-2 border-none bg-transparent p-0"
                    >
                      <span
                        className={`h-4 w-4 rounded-full border-2 transition-all ${
                          active
                            ? "scale-125 border-[#CFC7DC] bg-[#FFFFFF] shadow-[0_0_0_4px_rgba(232,192,125,0.28)]"
                            : idx < safeIdx
                              ? "border-[#CFC7DC] bg-[#CFC7DC]"
                              : "border-white/40 bg-[#23121A] group-hover:border-[#CFC7DC]"
                        }`}
                      />
                      <span
                        className={`font-mono text-xs transition-colors ${
                          active
                            ? "font-bold text-[#CFC7DC]"
                            : "text-[#E6E1EC]/75 group-hover:text-white"
                        }`}
                      >
                        {snap.year}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeStatsRuler;
