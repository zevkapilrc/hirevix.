import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/src/lib/supabase";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export interface PublicCaseProfile {
  share_slug: string;
  display_name: string;
  headline: string;
  bio: string;
  target_role: string;
  industry: string;
  experience_years: number | null;
  verified_skills: string[];
  evidence_count: number;
  updated_at: string | null;
}

const BACKEND_API_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

function sanitizeRecord(raw: any): PublicCaseProfile | null {
  if (!raw || typeof raw !== "object") return null;
  const slug = String(raw.share_slug || "").trim();
  const displayName = String(raw.display_name || "").trim();
  if (!slug || !displayName) return null;

  return {
    share_slug: slug,
    display_name: displayName,
    headline: String(raw.headline || "Verified Member").trim(),
    bio: String(raw.bio || "").trim(),
    target_role: String(raw.target_role || "").trim(),
    industry: String(raw.industry || "Member Profile").trim(),
    experience_years:
      typeof raw.experience_years === "number" && Number.isFinite(raw.experience_years)
        ? raw.experience_years
        : null,
    verified_skills: Array.isArray(raw.verified_skills)
      ? raw.verified_skills.map((s: unknown) => String(s || "").trim()).filter(Boolean).slice(0, 6)
      : Array.isArray(raw.selected_skills)
      ? raw.selected_skills.map((s: unknown) => String(s || "").trim()).filter(Boolean).slice(0, 6)
      : [],
    evidence_count:
      typeof raw.evidence_count === "number" && Number.isFinite(raw.evidence_count)
        ? raw.evidence_count
        : 0,
    updated_at: raw.updated_at ? String(raw.updated_at) : null,
  };
}

export async function GET() {
  const bySlug = new Map<string, PublicCaseProfile>();

  // 1. Live query to FastAPI backend public-profiles endpoint
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${BACKEND_API_URL}/api/career-intelligence/public-profiles?limit=9`, {
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const json = await res.json();
      const rows = Array.isArray(json?.data) ? json.data : [];
      for (const row of rows) {
        const clean = sanitizeRecord(row);
        if (clean) bySlug.set(clean.share_slug, clean);
      }
    }
  } catch {
    // Backend may be offline in standalone frontend previews; return zero invented records.
  }

  // 2. Live query to Supabase opt-in career_passport_configs (no PII columns selected)
  if (supabaseAdmin) {
    try {
      const { data: sbRows, error } = await supabaseAdmin
        .from("career_passport_configs")
        .select("share_slug, display_name, headline, bio, target_role, selected_skills, updated_at")
        .eq("is_public", true)
        .order("updated_at", { ascending: false })
        .limit(9);

      if (!error && Array.isArray(sbRows)) {
        for (const row of sbRows) {
          if (!row?.share_slug || bySlug.has(row.share_slug)) continue;
          const clean = sanitizeRecord(row);
          if (clean) bySlug.set(clean.share_slug, clean);
        }
      }
    } catch {
      // Non-fatal if Supabase table is absent or unreachable.
    }
  }

  const items = Array.from(bySlug.values());

  return NextResponse.json(
    {
      success: true,
      items,
      total: items.length,
      fetchedAt: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}
