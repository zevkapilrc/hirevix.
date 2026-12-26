import { TemplateMetadata } from "../types/template-types";
import { RESUME_TEMPLATES_REGISTRY } from "../registry/template-registry";

export interface TemplateRecommendationInput {
  targetRole?: string;
  industry?: string;
  experienceLevel?: "student" | "entry" | "mid" | "senior" | "executive" | "academic" | "all";
  requireAtsFirst?: boolean;
  preferredStyle?: "classic" | "modern" | "minimal" | "creative" | "technical" | "executive" | "academic";
  limit?: number;
}

export interface ScoredTemplateRecommendation {
  template: TemplateMetadata;
  score: number;
  reasons: string[];
}

export function recommendTemplatesForUser(
  input: TemplateRecommendationInput
): ScoredTemplateRecommendation[] {
  const roleTokens = (input.targetRole || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
  const industryLower = (input.industry || "").toLowerCase().trim();
  const limit = Math.max(1, Math.min(20, input.limit ?? 6));

  const scored = RESUME_TEMPLATES_REGISTRY.map((tpl): ScoredTemplateRecommendation => {
    let score = 0;
    const reasons: string[] = [];
    const haystack = `${tpl.name} ${tpl.categoryLabel} ${tpl.industry} ${tpl.recommendedFor} ${(tpl.tags || []).join(" ")}`.toLowerCase();

    // 1. Role keyword overlap
    let roleMatches = 0;
    for (const token of roleTokens) {
      if (haystack.includes(token)) {
        roleMatches += 1;
      }
    }
    if (roleMatches > 0) {
      score += roleMatches * 22;
      reasons.push(`Matches "${input.targetRole}" role metadata`);
    }

    // 2. Industry match
    if (industryLower && tpl.industry.toLowerCase().includes(industryLower)) {
      score += 20;
      reasons.push(`Tailored for ${tpl.industry}`);
    }

    // 3. Experience level match
    if (input.experienceLevel && input.experienceLevel !== "all") {
      if (tpl.experienceLevel === input.experienceLevel) {
        score += 18;
        reasons.push(`Built for ${input.experienceLevel} profiles`);
      } else if (tpl.experienceLevel === "all") {
        score += 6;
      }
    }

    // 4. ATS priority
    if (input.requireAtsFirst) {
      if (tpl.atsClassification === "ats_first") {
        score += 25;
        reasons.push("ATS-first single-column structure");
      } else if (tpl.atsClassification === "creative_visual") {
        score -= 15;
      }
    } else if (tpl.atsScore >= 97) {
      score += 6;
    }

    // 5. Preferred design style
    if (input.preferredStyle && tpl.designStyle === input.preferredStyle) {
      score += 16;
      reasons.push(`${tpl.designStyle} aesthetic`);
    }

    if (reasons.length === 0) {
      reasons.push(`Balanced ${tpl.designStyle} layout (${tpl.layoutType})`);
    }

    return { template: tpl, score, reasons };
  });

  return scored
    .sort((a, b) => b.score - a.score || b.template.atsScore - a.template.atsScore || a.template.name.localeCompare(b.template.name))
    .slice(0, limit);
}
