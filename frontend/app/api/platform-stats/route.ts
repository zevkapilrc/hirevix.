import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/src/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export interface MonthlyBreakdownPoint {
  analyses: number;
  interviews: number;
  members: number;
  total: number;
}

export interface PlatformYearStats {
  year: number;
  label: string;
  ats_analyses: number;
  interviews_completed: number;
  registered_members: number;
  resumes_uploaded: number;
  monthly_activity: number[];
  monthly_breakdown: MonthlyBreakdownPoint[];
}

export interface PlatformStatsPayload {
  source: "live_db" | "supabase_live" | "offline_empty";
  generated_at: string;
  totals: {
    users: number;
    resumes: number;
    analyses: number;
    interviews: number;
    public_profiles: number;
    evidence_records: number;
    avg_ats_score: number | null;
  };
  years: PlatformYearStats[];
}

const BACKEND_API_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

function buildEmptyYearStats(year: number): PlatformYearStats {
  return {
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
  };
}

function buildBaselinePayload(source: PlatformStatsPayload["source"]): PlatformStatsPayload {
  const currentYear = new Date().getUTCFullYear();
  const years = [currentYear - 2, currentYear - 1, currentYear].map(buildEmptyYearStats);
  return {
    source,
    generated_at: new Date().toISOString(),
    totals: {
      users: 0,
      resumes: 0,
      analyses: 0,
      interviews: 0,
      public_profiles: 0,
      evidence_records: 0,
      avg_ats_score: null,
    },
    years,
  };
}

function parseUtcDate(value: unknown): Date | null {
  if (!value) return null;
  const d = new Date(String(value));
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function GET() {
  // 1. Primary source: live FastAPI + SQL database telemetry
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${BACKEND_API_URL}/api/career-intelligence/platform-stats`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = await res.json();
      if (json?.success && json?.data && Array.isArray(json.data.years)) {
        return NextResponse.json(
          { success: true, ...json.data },
          {
            headers: {
              "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
            },
          },
        );
      }
    }
  } catch {
    // Backend may be offline in standalone frontend previews; check Supabase live records next.
  }

  // 2. Secondary source: direct Supabase live table aggregation (real timestamps only)
  if (supabaseAdmin) {
    try {
      const [analysesRes, interviewsRes, usersRes, resumesRes, passportsRes] = await Promise.all([
        supabaseAdmin.from("resume_analyses").select("created_at, ats_score"),
        supabaseAdmin.from("interview_sessions").select("started_at"),
        supabaseAdmin.from("users").select("created_at"),
        supabaseAdmin.from("resumes").select("created_at"),
        supabaseAdmin
          .from("career_passport_configs")
          .select("id", { count: "exact", head: true })
          .eq("is_public", true),
      ]);

      const anySucceeded =
        !analysesRes.error ||
        !interviewsRes.error ||
        !usersRes.error ||
        !resumesRes.error ||
        !passportsRes.error;

      if (anySucceeded) {
        const currentYear = new Date().getUTCFullYear();
        const analysisRows = Array.isArray(analysesRes.data) ? analysesRes.data : [];
        const interviewRows = Array.isArray(interviewsRes.data) ? interviewsRes.data : [];
        const userRows = Array.isArray(usersRes.data) ? usersRes.data : [];
        const resumeRows = Array.isArray(resumesRes.data) ? resumesRes.data : [];

        const analysisDates = analysisRows
          .map((r) => parseUtcDate(r.created_at))
          .filter((d): d is Date => d !== null);
        const interviewDates = interviewRows
          .map((r) => parseUtcDate(r.started_at))
          .filter((d): d is Date => d !== null);
        const userDates = userRows
          .map((r) => parseUtcDate(r.created_at))
          .filter((d): d is Date => d !== null);
        const resumeDates = resumeRows
          .map((r) => parseUtcDate(r.created_at))
          .filter((d): d is Date => d !== null);

        const validScores = analysisRows
          .map((r) => Number(r.ats_score))
          .filter((s) => Number.isFinite(s) && s > 0);

        const allDates = [...analysisDates, ...interviewDates, ...userDates, ...resumeDates];
        const earliestYear = allDates.reduce(
          (minYear, d) => Math.min(minYear, d.getUTCFullYear()),
          currentYear,
        );
        const startYear = Math.max(currentYear - 4, Math.min(earliestYear, currentYear - 2));

        const yearMap = new Map<number, PlatformYearStats>();
        for (let y = startYear; y <= currentYear; y += 1) {
          yearMap.set(y, buildEmptyYearStats(y));
        }

        for (const dt of analysisDates) {
          const entry = yearMap.get(dt.getUTCFullYear());
          if (entry) {
            const m = dt.getUTCMonth();
            entry.ats_analyses += 1;
            entry.monthly_activity[m] += 1;
            entry.monthly_breakdown[m].analyses += 1;
            entry.monthly_breakdown[m].total += 1;
          }
        }

        for (const dt of interviewDates) {
          const entry = yearMap.get(dt.getUTCFullYear());
          if (entry) {
            const m = dt.getUTCMonth();
            entry.interviews_completed += 1;
            entry.monthly_activity[m] += 1;
            entry.monthly_breakdown[m].interviews += 1;
            entry.monthly_breakdown[m].total += 1;
          }
        }

        for (const dt of userDates) {
          const entry = yearMap.get(dt.getUTCFullYear());
          if (entry) {
            const m = dt.getUTCMonth();
            entry.registered_members += 1;
            entry.monthly_activity[m] += 1;
            entry.monthly_breakdown[m].members += 1;
            entry.monthly_breakdown[m].total += 1;
          }
        }

        for (const dt of resumeDates) {
          const entry = yearMap.get(dt.getUTCFullYear());
          if (entry) {
            entry.resumes_uploaded += 1;
          }
        }

        const avgScore =
          validScores.length > 0
            ? Number((validScores.reduce((acc, s) => acc + s, 0) / validScores.length).toFixed(1))
            : null;

        const payload: PlatformStatsPayload = {
          source: "supabase_live",
          generated_at: new Date().toISOString(),
          totals: {
            users: userRows.length,
            resumes: resumeRows.length,
            analyses: analysisRows.length,
            interviews: interviewRows.length,
            public_profiles: passportsRes.count ?? 0,
            evidence_records: 0,
            avg_ats_score: avgScore,
          },
          years: Array.from(yearMap.values()),
        };

        return NextResponse.json(
          { success: true, ...payload },
          {
            headers: {
              "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
            },
          },
        );
      }
    } catch {
      // Non-fatal; return honest empty counts below instead of inventing fake metrics.
    }
  }

  return NextResponse.json(
    { success: true, ...buildBaselinePayload("offline_empty") },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    },
  );
}
