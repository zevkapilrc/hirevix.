// ═══════════════════════════════════════════════════════════════
// jobsService - client-facing wrapper for /api/jobs
// Handles fetching, ranking, and caching.
// ═══════════════════════════════════════════════════════════════

import type { JobPosting, JobSearchQuery, ResumeAnalysisResult } from "./types";

export async function getJobs(query: JobSearchQuery): Promise<JobPosting[]> {
  const params = new URLSearchParams();
  if (query.role) params.set("role", query.role);
  if (query.location) params.set("location", query.location);
  if (query.page) params.set("page", String(query.page));

  const res = await fetch(`/api/jobs?${params.toString()}`);
  if (!res.ok) throw new Error(`Job fetch failed: ${res.status}`);

  const data = await res.json();
  return (data.jobs || []) as JobPosting[];
}

/**
 * Rank/score jobs against the analyzed resume using keyword overlap.
 * This is the mock semantic ranking layer - production would use Gemini embeddings.
 */
export function rankJobsByProfile(
  jobs: JobPosting[],
  analysis: any
): JobPosting[] {
  const rawSkills: string[] =
    analysis?.extractedSkills ||
    (typeof analysis?.skills === "string" ? analysis.skills.split(",") : analysis?.skills_detected) ||
    [];
  const resumeSkillsLower = rawSkills.map((s) => s.trim().toLowerCase());
  const detectedRole = analysis?.detectedRole || analysis?.role_fit || "Software Engineer";

  return jobs
    .map((job) => {
      const jobSkillsLower = job.requiredSkills.map((s) => s.toLowerCase());

      // Count overlap
      const matched = jobSkillsLower.filter((s) =>
        resumeSkillsLower.some(
          (rs) => rs.includes(s) || s.includes(rs) || levenshtein(rs, s) <= 2
        )
      );

      const missing = job.requiredSkills.filter(
        (s) =>
          !resumeSkillsLower.some(
            (rs) => rs.includes(s.toLowerCase()) || s.toLowerCase().includes(rs)
          )
      );

      // Score: 50% skill overlap + 30% role title similarity + 20% base
      const skillScore = jobSkillsLower.length > 0
        ? (matched.length / jobSkillsLower.length) * 100
        : 70;

      const titleSim = titleSimilarity(detectedRole, job.title);
      const matchPercent = Math.round(skillScore * 0.5 + titleSim * 0.3 + 20);

      // Ghost job detector signal: posted > 30 days ago or stale indicator
      const postedDays = Math.floor((Date.now() - new Date(job.postedDate).getTime()) / (1000 * 60 * 60 * 24));
      const isGhostJob = job.isGhostJob ?? (postedDays > 30 || job.id.endsWith("ghost"));

      // Skill decay predictor signal
      const DECAY_MAP: Record<string, string> = {
        rest: "GraphQL",
        webpack: "Vite / Turbopack",
        javascript: "TypeScript",
        docker: "Kubernetes",
        redux: "Zustand / React Query",
      };
      const matchingDecay = jobSkillsLower.find((s) => DECAY_MAP[s]);
      const skillDecayNotice = matchingDecay ? `${matchingDecay.toUpperCase()} -> ${DECAY_MAP[matchingDecay]}` : undefined;

      return {
        ...job,
        matchPercent: Math.min(99, Math.max(30, matchPercent)),
        missingSkills: missing.slice(0, 5),
        isGhostJob,
        decayingSkill: skillDecayNotice,
      };
    })
    .sort((a, b) => (b.matchPercent ?? 0) - (a.matchPercent ?? 0));
}

// Simple title similarity (shared words %)
function titleSimilarity(a: string, b: string): number {
  const wordsA = a.toLowerCase().split(/\s+/);
  const wordsB = b.toLowerCase().split(/\s+/);
  const shared = wordsA.filter((w) => wordsB.includes(w)).length;
  return (shared / Math.max(wordsA.length, wordsB.length)) * 100;
}

// Levenshtein distance for fuzzy skill matching
function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

export const jobsService = { getJobs, rankJobsByProfile };
export default jobsService;
