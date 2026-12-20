import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

function fallbackPolish(raw: string, mode: string): { text: string; rationale: string } {
  let cleaned = (raw || "").trim().replace(/^[•\-*]\s*/, "").replace(/\s{2,}/g, " ");
  cleaned = cleaned
    .replace(/\bteh\b/gi, "the")
    .replace(/\brecieve\b/gi, "receive")
    .replace(/\bseperate\b/gi, "separate")
    .replace(/\bexperiance\b/gi, "experience")
    .replace(/\bmanagment\b/gi, "management");

  if (mode !== "grammar") {
    cleaned = cleaned.replace(/\b(I am|I have|I was|I did|I)\b\s*/gi, "");
    cleaned = cleaned.replace(/\b(my|our)\b\s*/gi, "the ");
    const swaps: [string, string][] = [
      ["responsible for developing", "Engineered"],
      ["responsible for", "Spearheaded"],
      ["worked on", "Developed"],
      ["helped with", "Collaborated to deliver"],
      ["assisted with", "Supported"],
      ["duties included", "Executed"],
    ];
    const low = cleaned.toLowerCase();
    for (const [w, s] of swaps) {
      if (low.startsWith(w)) {
        cleaned = s + cleaned.slice(w.length);
        break;
      }
    }
  }
  cleaned = cleaned.trim();
  if (cleaned) {
    cleaned = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
    if (!/[.!?]$/.test(cleaned)) cleaned += ".";
  }
  return {
    text: cleaned || raw,
    rationale: "Fact-preserving grammar & verb cleanup (backend AI service offline).",
  };
}

export async function POST(req: NextRequest) {
  let body: any = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ detail: "Invalid JSON payload" }, { status: 400 });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort("AI_POLISH_TIMEOUT"), 24000);

  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const auth = req.headers.get("authorization");
    if (auth) headers["Authorization"] = auth;

    const upstream = await fetch(`${BACKEND_URL}/api/v1/resume/builder/polish`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (upstream.ok) {
      const json = await upstream.json();
      return NextResponse.json(json, { status: 200 });
    }
  } catch {
    // Graceful deterministic fallback with explicit provider_notice below
  } finally {
    clearTimeout(timeout);
  }

  // Deterministic non-fabricating fallback when FastAPI/AI providers are unreachable
  const scope = body?.scope || "field";
  const mode = body?.mode || "professional";
  const rd = body?.resume_data || {};
  const items: any[] = [];

  if (scope === "field") {
    const orig = String(body?.original_text || "");
    const fb = fallbackPolish(orig, mode);
    items.push({
      item_id: "field_single",
      section_key: body?.section_key || "experience",
      label: String(body?.section_key || "Selected Text").replace(/_/g, " "),
      target_path: body?.target_path || { section: body?.section_key || "experience" },
      original_text: orig,
      polished_text: fb.text,
      rationale: fb.rationale,
      validation_passed: true,
      warnings: [],
      missing_evidence_prompts:
        mode === "achievement" && !/\d/.test(orig)
          ? ["Add a verified metric if available (e.g., latency reduced or throughput handled)."]
          : [],
      rejected_claims: [],
    });
  } else {
    if (scope === "full_resume" || body?.section_key === "summary") {
      if (rd.summary?.trim()) {
        const fb = fallbackPolish(rd.summary, mode);
        items.push({
          item_id: "summary_main",
          section_key: "summary",
          label: "Professional Summary",
          target_path: { section: "summary" },
          original_text: rd.summary,
          polished_text: fb.text,
          rationale: fb.rationale,
          validation_passed: true,
          warnings: [],
          missing_evidence_prompts: [],
          rejected_claims: [],
        });
      }
    }
    if (scope === "full_resume" || body?.section_key === "experience") {
      (rd.experience || []).forEach((exp: any, ei: number) => {
        (exp.achievements || []).forEach((ach: string, bi: number) => {
          if (ach?.trim()) {
            const fb = fallbackPolish(ach, mode);
            items.push({
              item_id: `exp_${ei}_bullet_${bi}`,
              section_key: "experience",
              label: `${exp.position || "Role"} · Bullet ${bi + 1}`,
              target_path: { section: "experience", itemIndex: ei, bulletIndex: bi },
              original_text: ach,
              polished_text: fb.text,
              rationale: fb.rationale,
              validation_passed: true,
              warnings: [],
              missing_evidence_prompts: [],
              rejected_claims: [],
            });
          }
        });
      });
    }
    if (scope === "full_resume" || body?.section_key === "projects") {
      (rd.projects || []).forEach((proj: any, pi: number) => {
        if (proj.description?.trim()) {
          const fb = fallbackPolish(proj.description, mode);
          items.push({
            item_id: `proj_${pi}_desc`,
            section_key: "projects",
            label: `Project: ${proj.name || pi + 1}`,
            target_path: { section: "projects", itemIndex: pi, field: "description" },
            original_text: proj.description,
            polished_text: fb.text,
            rationale: fb.rationale,
            validation_passed: true,
            warnings: [],
            missing_evidence_prompts: [],
            rejected_claims: [],
          });
        }
      });
    }
  }

  return NextResponse.json({
    success: true,
    session_id: `local_${Date.now()}`,
    scope,
    mode,
    mode_label: mode,
    ai_provider: "deterministic-fallback",
    ai_model: "local-rule-engine",
    used_fallback: true,
    provider_notice:
      "AI server unavailable right now — applied safe grammar & action-verb cleanup without inventing facts.",
    items,
    warnings: [],
  });
}
