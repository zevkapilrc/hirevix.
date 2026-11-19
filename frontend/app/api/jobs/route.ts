import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL = process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

/**
 * Next.js Server API Route: /api/jobs
 * Pure proxy to the Unified 3-Source Backend Engine (/api/v1/jobs/search).
 * Strictly NO mock data, NO fake companies, NO hardcoded fallback catalog.
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const query = searchParams.get("q") || searchParams.get("keyword") || searchParams.get("role") || "";
    const location = searchParams.get("location") || searchParams.get("loc") || "All";
    const country = searchParams.get("country") || "";
    const category = searchParams.get("category") || "";
    const source = searchParams.get("source") || "";
    const page = searchParams.get("page") || "1";
    const limit = searchParams.get("limit") || "20";
    const workMode = searchParams.get("work_mode") || "";
    const employmentType = searchParams.get("employment_type") || "";
    const experienceLevel = searchParams.get("experience_level") || "";
    const salaryMin = searchParams.get("salary_min") || "";
    const industry = searchParams.get("industry") || "";
    const sort = searchParams.get("sort") || "best_match";
    const remote = searchParams.get("remote") || "";

    const backendParams = new URLSearchParams();
    if (query) backendParams.set("q", query);
    if (location) backendParams.set("location", location);
    if (country) backendParams.set("country", country);
    if (category) backendParams.set("category", category);
    if (source) backendParams.set("source", source);
    if (page) backendParams.set("page", page);
    if (limit) backendParams.set("limit", limit);
    if (workMode) backendParams.set("work_mode", workMode);
    if (employmentType) backendParams.set("employment_type", employmentType);
    if (experienceLevel) backendParams.set("experience_level", experienceLevel);
    if (salaryMin) backendParams.set("salary_min", salaryMin);
    if (industry) backendParams.set("industry", industry);
    if (sort) backendParams.set("sort", sort);
    if (remote) backendParams.set("remote", remote);

    const backendUrl = `${BACKEND_URL}/api/v1/jobs/search?${backendParams.toString()}`;
    console.log(`[Next.js API Proxy] Forwarding to Unified Backend: ${backendUrl}`);

    const res = await fetch(backendUrl, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error(`[Next.js API Proxy] Backend returned HTTP ${res.status}:`, errText);
      return NextResponse.json(
        {
          success: false,
          jobs: [],
          total: 0,
          totalUniqueJobs: 0,
          error: `Backend engine returned status ${res.status}`,
          providers: {
            adzuna: { success: false, count: 0 },
            jsearch: { success: false, count: 0 },
            active_jobs_db: { success: false, count: 0 },
          },
        },
        { status: res.status }
      );
    }

    const data = await res.json();
    console.log(`[Next.js API Proxy] Backend returned ${data.jobs?.length || 0} real jobs (Total: ${data.totalUniqueJobs || data.total})`);

    return NextResponse.json({
      success: true,
      jobs: data.jobs || [],
      pagination: data.pagination || { page: Number(page), limit: Number(limit), hasMore: false },
      providers: data.providers || {},
      total: data.total || data.totalUniqueJobs || 0,
      totalUniqueJobs: data.totalUniqueJobs || data.total || 0,
      sources: data.sources || [],
    });
  } catch (error: any) {
    console.error("[Next.js API Proxy] Exception querying backend job engine:", error);
    return NextResponse.json(
      {
        success: false,
        jobs: [],
        total: 0,
        totalUniqueJobs: 0,
        error: "Job providers are temporarily unavailable. Please try again.",
        providers: {
          adzuna: { success: false, count: 0 },
          jsearch: { success: false, count: 0 },
          active_jobs_db: { success: false, count: 0 },
        },
      },
      { status: 503 }
    );
  }
}
