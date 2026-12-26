import { NextRequest, NextResponse } from "next/server";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";

export const dynamic = "force-dynamic";

const BACKEND_URL = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

function buildCuratedFallback(searchParams: URLSearchParams) {
  const category = (searchParams.get("category") || "").trim();
  const difficulty = (searchParams.get("difficulty") || "").trim().toLowerCase();
  const accessType = (searchParams.get("access_type") || "").trim().toLowerCase();
  const search = (searchParams.get("search") || "").trim().toLowerCase();
  const sortBy = (searchParams.get("sort_by") || "popular").trim().toLowerCase();
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 12)));

  let items = CURATED_FREE_RESOURCES.filter((c) => {
    if (category && category !== "All" && (c.category || "").toLowerCase() !== category.toLowerCase()) {
      return false;
    }
    if (difficulty && difficulty !== "all" && (c.difficulty || "").toLowerCase() !== difficulty) {
      return false;
    }
    if (accessType && accessType !== "all" && (c.accessType || "").toLowerCase() !== accessType) {
      return false;
    }
    if (search) {
      const hay = [c.title, c.description, c.provider, c.category, ...(c.skills || []), ...(c.topics || [])]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (sortBy === "alphabetical") {
    items = [...items].sort((a, b) => a.title.localeCompare(b.title));
  }

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  return {
    success: true,
    source: "verified_curated_catalog",
    courses: items.slice(start, start + limit),
    total,
    page,
    limit,
    total_pages: totalPages,
  };
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const backendParams = new URLSearchParams();
  searchParams.forEach((val, key) => {
    backendParams.set(key, val);
  });

  const backendUrl = `${BACKEND_URL}/api/v1/learning/courses?${backendParams.toString()}`;

  try {
    const res = await fetch(backendUrl, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (res.ok) {
      const data = await res.json();
      if (data && Array.isArray(data.courses) && (data.courses.length > 0 || searchParams.toString())) {
        return NextResponse.json(data);
      }
    }
  } catch (error) {
    console.warn("[Learning Courses Proxy] Backend unreachable, using verified catalog:", error);
  }

  // Fallback to Hirevix's 102 verified real external courses/resources (never returns fake courses or empty 500)
  return NextResponse.json(buildCuratedFallback(searchParams));
}
