import { NextRequest, NextResponse } from "next/server";
import type { LearningResource } from "@/src/lib/services/types";

export const dynamic = "force-dynamic";

// ── Normalizer ────────────────────────────────────────────────────
function normalizeYouTubeVideo(
  video: Record<string, unknown>,
  skill: string,
  idx: number
): LearningResource {
  const v = video as {
    videoId?: string;
    title?: string;
    channelTitle?: string;
    thumbnails?: { medium?: { url?: string } };
    publishedAt?: string;
    lengthText?: string;
    viewCountText?: string;
  };

  const durationText = v.lengthText || "-";
  const views = parseInt((v.viewCountText || "0").replace(/[^\d]/g, ""), 10) || 0;

  // Best-effort difficulty from title
  const titleLower = (v.title || "").toLowerCase();
  const difficulty: LearningResource["difficulty"] =
    titleLower.includes("advanced") || titleLower.includes("expert")
      ? "advanced"
      : titleLower.includes("beginner") || titleLower.includes("introduction") || titleLower.includes("getting started")
      ? "beginner"
      : "intermediate";

  return {
    id: `yt-${v.videoId || idx}`,
    title: v.title || "Untitled Video",
    channelName: v.channelTitle || "Unknown Channel",
    duration: durationText,
    thumbnailUrl: v.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`,
    videoUrl: `https://www.youtube.com/watch?v=${v.videoId}`,
    skill,
    difficulty,
    viewCount: views,
    publishedAt: v.publishedAt,
  };
}

// ── Mock fallback ─────────────────────────────────────────────────
function buildMockResources(skills: string[]): LearningResource[] {
  const MOCK_BY_SKILL: Record<string, LearningResource[]> = {
    "System Design": [
      { id: "mock-sd-1", title: "System Design Interview - Step By Step Guide", channelName: "Exponent", duration: "22:34", thumbnailUrl: "https://i.ytimg.com/vi/i7twT3x5yv8/mqdefault.jpg", videoUrl: "https://www.youtube.com/watch?v=i7twT3x5yv8", skill: "System Design", difficulty: "intermediate" },
      { id: "mock-sd-2", title: "Grokking the System Design Interview", channelName: "Gaurav Sen", duration: "31:12", thumbnailUrl: "https://i.ytimg.com/vi/quLrc3PbuIw/mqdefault.jpg", videoUrl: "https://www.youtube.com/watch?v=quLrc3PbuIw", skill: "System Design", difficulty: "advanced" },
    ],
    "Docker / Kubernetes": [
      { id: "mock-dk-1", title: "Docker Tutorial for Beginners - Full Course", channelName: "TechWorld with Nana", duration: "3:47:00", thumbnailUrl: "https://i.ytimg.com/vi/3c-iBn73dDE/mqdefault.jpg", videoUrl: "https://www.youtube.com/watch?v=3c-iBn73dDE", skill: "Docker / Kubernetes", difficulty: "beginner" },
      { id: "mock-dk-2", title: "Kubernetes Tutorial for Beginners", channelName: "TechWorld with Nana", duration: "4:17:00", thumbnailUrl: "https://i.ytimg.com/vi/X48VuDVv0do/mqdefault.jpg", videoUrl: "https://www.youtube.com/watch?v=X48VuDVv0do", skill: "Docker / Kubernetes", difficulty: "intermediate" },
    ],
    "GraphQL": [
      { id: "mock-gql-1", title: "GraphQL Full Course - Novice to Expert", channelName: "freeCodeCamp", duration: "4:06:00", thumbnailUrl: "https://i.ytimg.com/vi/ed8SzALpx1Q/mqdefault.jpg", videoUrl: "https://www.youtube.com/watch?v=ed8SzALpx1Q", skill: "GraphQL", difficulty: "beginner" },
    ],
    "PostgreSQL Advanced": [
      { id: "mock-pg-1", title: "PostgreSQL Full Tutorial for Beginners", channelName: "Amigoscode", duration: "3:05:00", thumbnailUrl: "https://i.ytimg.com/vi/qw--VYLpxG4/mqdefault.jpg", videoUrl: "https://www.youtube.com/watch?v=qw--VYLpxG4", skill: "PostgreSQL Advanced", difficulty: "intermediate" },
    ],
    "Testing (Jest/Cypress)": [
      { id: "mock-test-1", title: "Jest Crash Course - Unit Testing in JavaScript", channelName: "Traversy Media", duration: "47:12", thumbnailUrl: "https://i.ytimg.com/vi/7r4xVDI2vho/mqdefault.jpg", videoUrl: "https://www.youtube.com/watch?v=7r4xVDI2vho", skill: "Testing (Jest/Cypress)", difficulty: "beginner" },
    ],
  };

  const result: LearningResource[] = [];
  for (const skill of skills.slice(0, 6)) {
    const key = Object.keys(MOCK_BY_SKILL).find(k =>
      skill.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(skill.toLowerCase())
    );
    if (key && MOCK_BY_SKILL[key]) {
      result.push(...MOCK_BY_SKILL[key]);
    } else {
      // Generic fallback for unknown skill
      result.push({
        id: `mock-generic-${skill.replace(/\s+/g, "-").toLowerCase()}`,
        title: `${skill} - Complete Tutorial`,
        channelName: "freeCodeCamp",
        duration: "2:30:00",
        thumbnailUrl: `https://via.placeholder.com/320x180/7A1B3E/ffffff?text=${encodeURIComponent(skill)}`,
        videoUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(skill + " tutorial")}`,
        skill,
        difficulty: "intermediate",
      });
    }
  }
  return result;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const skillsParam = searchParams.get("skills") || "";
    const skills = skillsParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 6);

    if (skills.length === 0) {
      return NextResponse.json({ resources: [], source: "empty" });
    }

    const rapidApiKey = process.env.RAPIDAPI_KEY || (process.env as Record<string, string | undefined>)["x-rapidapi-key"];

    if (!rapidApiKey) {
      return NextResponse.json({ resources: buildMockResources(skills), source: "mock" });
    }

    const allResources: LearningResource[] = [];
    const errors: string[] = [];

    // Fetch in parallel for each skill (max 3 to avoid rate limits)
    const skillsToFetch = skills.slice(0, 3);
    await Promise.all(
      skillsToFetch.map(async (skill) => {
        try {
          const query = encodeURIComponent(`${skill} tutorial`);
          const url = `https://youtube138.p.rapidapi.com/search/?q=${query}&hl=en&gl=US`;
          const res = await fetch(url, {
            headers: {
              "x-rapidapi-host": "youtube138.p.rapidapi.com",
              "x-rapidapi-key": rapidApiKey,
            },
            next: { revalidate: 3600 },
          });
          if (res.ok) {
            const data = await res.json();
            const items = (data?.contents || []) as Array<{ type?: string; video?: Record<string, unknown> }>;
            const videos = items
              .filter((item) => item.type === "video" && item.video)
              .slice(0, 2)
              .map((item, i) => normalizeYouTubeVideo(item.video!, skill, i));
            allResources.push(...videos);
          } else {
            errors.push(`YouTube ${skill}: ${res.status}`);
          }
        } catch (e) {
          errors.push(`YouTube ${skill}: ${e}`);
        }
      })
    );

    if (allResources.length === 0) {
      return NextResponse.json({ resources: buildMockResources(skills), source: "mock", warnings: errors });
    }

    return NextResponse.json({ resources: allResources, source: "live", warnings: errors });
  } catch (err) {
    console.error("[learning] Error:", err);
    return NextResponse.json({ error: "Learning fetch failed" }, { status: 500 });
  }
}
