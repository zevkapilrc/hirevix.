import { NextRequest, NextResponse } from "next/server";
import { CURATED_FREE_RESOURCES } from "@/src/modules/learning/data/curatedFreeResources";

export const dynamic = "force-dynamic";

const BACKEND_URL = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : "http://127.0.0.1:8000")
).replace(/\/$/, "");

// Single canonical mapping from curated resource short category labels -> the 8 shared UI/backend category names
const CURATED_TO_CANONICAL_CATEGORY: Record<string, string> = {
  "programming": "Programming & Software Engineering",
  "computer science": "Programming & Software Engineering",
  "programming & software engineering": "Programming & Software Engineering",
  "machine learning": "Artificial Intelligence & Machine Learning",
  "generative ai": "Artificial Intelligence & Machine Learning",
  "artificial intelligence & machine learning": "Artificial Intelligence & Machine Learning",
  "data science": "Data Science & Analytics",
  "databases": "Data Science & Analytics",
  "data science & analytics": "Data Science & Analytics",
  "web development": "Web & Mobile Development",
  "mobile development": "Web & Mobile Development",
  "web & mobile development": "Web & Mobile Development",
  "cloud computing": "Cloud Computing & DevOps",
  "devops & mlops": "Cloud Computing & DevOps",
  "cloud & devops": "Cloud Computing & DevOps",
  "cloud computing & devops": "Cloud Computing & DevOps",
  "cybersecurity": "Cybersecurity & Networks",
  "cybersecurity & networks": "Cybersecurity & Networks",
  "ui/ux design": "UI/UX Design & Product",
  "ui/ux design & product": "UI/UX Design & Product",
  "career & professional skills": "Business, Management & Professional Skills",
  "business, management & professional skills": "Business, Management & Professional Skills",
};

function parseDurationHours(raw?: string): number {
  if (!raw) return 9999;
  const s = raw.toLowerCase();
  const num = parseFloat(s.match(/[\d.]+/)?.[0] || "");
  if (!Number.isFinite(num)) return 9999;
  if (s.includes("week")) return num * 6;
  if (s.includes("month")) return num * 24;
  if (s.includes("min")) return num / 60;
  return num;
}

function normalizeCategoryName(cat?: string): string {
  const key = (cat || "").trim().toLowerCase();
  return CURATED_TO_CANONICAL_CATEGORY[key] || (cat || "").trim();
}

function buildCuratedFallback(searchParams: URLSearchParams) {
  const rawCategory = (searchParams.get("category") || "").trim();
  const targetCanonical = rawCategory && rawCategory !== "All" ? normalizeCategoryName(rawCategory).toLowerCase() : "";
  const difficulty = (searchParams.get("difficulty") || "").trim().toLowerCase();
  const accessType = (searchParams.get("access_type") || "").trim().toLowerCase();
  const search = (searchParams.get("search") || "").trim().toLowerCase();
  const sortBy = (searchParams.get("sort_by") || "popular").trim().toLowerCase();
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 12)));

  let items = CURATED_FREE_RESOURCES.filter((c) => {
    if (targetCanonical) {
      const courseCanonical = normalizeCategoryName(c.category).toLowerCase();
      if (courseCanonical !== targetCanonical) return false;
    }
    if (difficulty && difficulty !== "all" && (c.difficulty || "").toLowerCase() !== difficulty) {
      return false;
    }
    if (accessType && accessType !== "all") {
      const cAccess = (c.accessType || "").toLowerCase();
      if (accessType === "free") {
        if (!["free", "free_with_account", "free_audit"].includes(cAccess)) return false;
      } else if (accessType === "audit") {
        if (!["audit", "free_audit"].includes(cAccess)) return false;
      } else if (cAccess !== accessType) {
        return false;
      }
    }
    if (search) {
      const hay = [
        c.title,
        c.description,
        c.provider,
        c.category,
        normalizeCategoryName(c.category),
        ...(c.skills || []),
        ...(c.topics || []),
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (sortBy === "alphabetical") {
    items = [...items].sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortBy === "duration_asc") {
    items = [...items].sort((a, b) => parseDurationHours(a.duration) - parseDurationHours(b.duration));
  } else if (sortBy === "rating") {
    items = [...items].sort((a, b) => Number((b as any).rating || 0) - Number((a as any).rating || 0));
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

  if (BACKEND_URL) {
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
  }

  // Fallback to Hirevix's verified real external courses/resources (never returns fake courses or empty 500)
  return NextResponse.json(buildCuratedFallback(searchParams));
}
