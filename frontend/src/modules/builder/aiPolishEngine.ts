"use client";

import { ResumeData } from "@/src/modules/templates/types/template-types";

export type PolishModeId =
  | "professional"
  | "achievement"
  | "ats_friendly"
  | "executive"
  | "concise"
  | "grammar"
  | "custom";

export type PolishScope = "field" | "section" | "full_resume";

export interface PolishTargetPath {
  section: string;
  itemIndex?: number;
  bulletIndex?: number;
  field?: string;
}

export interface PolishChangeItem {
  item_id: string;
  section_key: string;
  label: string;
  target_path: PolishTargetPath;
  original_text: string;
  polished_text: string;
  rationale: string;
  validation_passed: boolean;
  warnings: string[];
  missing_evidence_prompts: string[];
  rejected_claims: string[];
}

export interface PolishExecutionResponse {
  success: boolean;
  session_id: string;
  scope: PolishScope;
  mode: PolishModeId;
  mode_label: string;
  ai_provider: string;
  ai_model: string;
  used_fallback: boolean;
  provider_notice?: string | null;
  items: PolishChangeItem[];
  warnings: string[];
  error?: string;
}

export interface DiffSegment {
  type: "same" | "added" | "removed";
  text: string;
}

export const POLISH_MODE_OPTIONS: {
  id: PolishModeId;
  label: string;
  shortDesc: string;
}[] = [
  { id: "professional", label: "Professional", shortDesc: "Clarity, tone & grammar" },
  { id: "achievement", label: "Achievement", shortDesc: "Action verbs & impact phrasing" },
  { id: "ats_friendly", label: "ATS-Friendly", shortDesc: "Verified terminology & scannability" },
  { id: "executive", label: "Executive", shortDesc: "Leadership framing where supported" },
  { id: "concise", label: "Concise", shortDesc: "Trim wordiness & repetition" },
  { id: "grammar", label: "Grammar Only", shortDesc: "Spelling, punctuation & caps only" },
  { id: "custom", label: "Custom", shortDesc: "Your exact instruction" },
];

/** Maps legacy AIStudioMode IDs seamlessly onto the 7 AI Polish Engine modes. */
export function mapLegacyAiMode(legacy?: string): PolishModeId {
  switch (legacy) {
    case "star_bullet":
    case "project_impact":
    case "action_verbs":
      return "achievement";
    case "clarity_concise":
      return "concise";
    case "grammar_polish":
      return "grammar";
    case "executive_summary":
      return "executive";
    case "professional":
    case "achievement":
    case "ats_friendly":
    case "executive":
    case "concise":
    case "grammar":
    case "custom":
      return legacy;
    default:
      return "professional";
  }
}

/**
 * Word-level LCS diff utility for interactive Before/After comparison highlighting.
 */
export function computeWordDiff(originalText: string, polishedText: string): {
  originalSegments: DiffSegment[];
  polishedSegments: DiffSegment[];
} {
  const a = (originalText || "").trim().split(/\s+/).filter(Boolean);
  const b = (polishedText || "").trim().split(/\s+/).filter(Boolean);

  const m = a.length;
  const n = b.length;
  if (m === 0 && n === 0) return { originalSegments: [], polishedSegments: [] };
  if (m > 180 || n > 180) {
    return {
      originalSegments: [{ type: "same", text: originalText }],
      polishedSegments: [{ type: "added", text: polishedText }],
    };
  }

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] =
        a[i] === b[j] ? 1 + dp[i + 1][j + 1] : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  const origSegs: DiffSegment[] = [];
  const polSegs: DiffSegment[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      origSegs.push({ type: "same", text: a[i] });
      polSegs.push({ type: "same", text: b[j] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      origSegs.push({ type: "removed", text: a[i] });
      i++;
    } else {
      polSegs.push({ type: "added", text: b[j] });
      j++;
    }
  }
  while (i < m) origSegs.push({ type: "removed", text: a[i++] });
  while (j < n) polSegs.push({ type: "added", text: b[j++] });

  const coalesce = (segs: DiffSegment[]): DiffSegment[] => {
    const out: DiffSegment[] = [];
    for (const s of segs) {
      const last = out[out.length - 1];
      if (last && last.type === s.type) last.text += " " + s.text;
      else out.push({ ...s });
    }
    return out;
  };

  return {
    originalSegments: coalesce(origSegs),
    polishedSegments: coalesce(polSegs),
  };
}

/**
 * Applies user-accepted PolishChangeItems immutably onto canonical ResumeData.
 * Preserves section ordering, unrelated fields, and template styling cleanly.
 */
export function applyPolishItemsToResumeData(
  prev: ResumeData,
  acceptedItems: PolishChangeItem[]
): ResumeData {
  const next = JSON.parse(JSON.stringify(prev)) as ResumeData;

  for (const item of acceptedItems) {
    const tp = item.target_path;
    const val = (item.polished_text || "").trim();
    if (!val || !tp) continue;

    if (tp.section === "summary") {
      next.summary = val;
    } else if (
      tp.section === "experience" &&
      typeof tp.itemIndex === "number" &&
      next.experience?.[tp.itemIndex]
    ) {
      if (typeof tp.bulletIndex === "number" && next.experience[tp.itemIndex].achievements) {
        next.experience[tp.itemIndex].achievements[tp.bulletIndex] = val;
      } else if (tp.field === "description") {
        next.experience[tp.itemIndex].description = val;
      }
    } else if (
      tp.section === "projects" &&
      typeof tp.itemIndex === "number" &&
      next.projects?.[tp.itemIndex]
    ) {
      if (typeof tp.bulletIndex === "number" && next.projects[tp.itemIndex].achievements) {
        next.projects[tp.itemIndex].achievements[tp.bulletIndex] = val;
      } else if (tp.field === "description") {
        next.projects[tp.itemIndex].description = val;
      }
    } else if (
      tp.section === "achievements" &&
      typeof tp.itemIndex === "number" &&
      next.achievements?.[tp.itemIndex]
    ) {
      next.achievements[tp.itemIndex].description = val;
    } else if (
      tp.section === "volunteer" &&
      typeof tp.itemIndex === "number" &&
      next.volunteer?.[tp.itemIndex]
    ) {
      next.volunteer[tp.itemIndex].description = val;
    } else if (
      tp.section === "customSections" &&
      typeof tp.itemIndex === "number" &&
      next.customSections?.[tp.itemIndex]
    ) {
      next.customSections[tp.itemIndex].content = val;
    }
  }

  return next;
}

export async function requestBuilderAIPolish(params: {
  resumeData?: ResumeData;
  scope: PolishScope;
  mode: PolishModeId;
  sectionKey?: string;
  originalText?: string;
  targetPath?: PolishTargetPath;
  customInstruction?: string;
  jobDescription?: string;
}): Promise<PolishExecutionResponse> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  try {
    const { auth } = await import("@/src/lib/firebase");
    const token = await auth.currentUser?.getIdToken().catch(() => null);
    if (token) headers["Authorization"] = `Bearer ${token}`;
  } catch {
    // Non-blocking unauthenticated fallback
  }

  const res = await fetch("/api/resume/builder/polish", {
    method: "POST",
    headers,
    body: JSON.stringify({
      resume_data: params.resumeData,
      scope: params.scope,
      mode: params.mode,
      section_key: params.sectionKey,
      original_text: params.originalText,
      target_path: params.targetPath,
      custom_instruction: params.customInstruction,
      job_description: params.jobDescription,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.detail || err?.error || `AI Polish HTTP ${res.status}`);
  }
  return (await res.json()) as PolishExecutionResponse;
}

export async function recordBuilderPolishDecision(
  sessionId: string,
  acceptedIds: string[],
  rejectedIds: string[]
): Promise<void> {
  if (!sessionId || sessionId.startsWith("local_")) return;
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const { auth } = await import("@/src/lib/firebase");
    const token = await auth.currentUser?.getIdToken().catch(() => null);
    if (token) headers["Authorization"] = `Bearer ${token}`;

    await fetch(`/api/resume/builder/polish/${encodeURIComponent(sessionId)}/decision`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        accepted_item_ids: acceptedIds,
        rejected_item_ids: rejectedIds,
      }),
    });
  } catch {
    // Non-blocking audit persistence
  }
}
