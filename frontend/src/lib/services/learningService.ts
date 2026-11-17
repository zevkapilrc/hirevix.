// ═══════════════════════════════════════════════════════════════
// learningService - client-facing wrapper for /api/learning
// ═══════════════════════════════════════════════════════════════

import type { LearningResource, SkillGap } from "./types";

export async function getLearningResources(
  skillGaps: SkillGap[]
): Promise<LearningResource[]> {
  // Only fetch resources for missing/partial skills (not already present)
  const targetSkills = skillGaps
    .filter((g) => g.status !== "present")
    .sort((a, b) => {
      const priority = { critical: 0, high: 1, medium: 2, low: 3 };
      return priority[a.importance] - priority[b.importance];
    })
    .slice(0, 6)
    .map((g) => g.skill);

  if (targetSkills.length === 0) return [];

  const params = new URLSearchParams({ skills: targetSkills.join(",") });
  const res = await fetch(`/api/learning?${params.toString()}`);

  if (!res.ok) throw new Error(`Learning fetch failed: ${res.status}`);

  const data = await res.json();
  return (data.resources || []) as LearningResource[];
}

export const learningService = { getLearningResources };
export default learningService;
