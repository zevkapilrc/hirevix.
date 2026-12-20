import { NextRequest, NextResponse } from "next/server";
import { callBackendAICore } from "@/src/lib/ai/aiCoreClient";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const docType = String(body?.docType || "cover_letter").trim();
    const action = String(body?.action || "draft").trim();
    const candidateEvidence = String(body?.candidateEvidence || "").trim();
    const targetContext = String(body?.targetContext || "").trim();
    const currentText = String(body?.currentText || "").trim();
    const tone = String(body?.tone || "professional").trim();

    if (!candidateEvidence && !currentText) {
      return NextResponse.json(
        { success: false, error: "Provide resume details or existing draft text to continue." },
        { status: 400 }
      );
    }

    const authorization = req.headers.get("authorization");

    const prompt = [
      `TASK: Improve or draft a ${docType} section (${action}) in a ${tone} tone.`,
      "STRICT TRUTHFULNESS RULE: Use ONLY facts, roles, projects, education, skills, and metrics explicitly present in CANDIDATE_EVIDENCE or CURRENT_TEXT. NEVER invent companies, dates, titles, degrees, or numerical percentages not present in the source evidence.",
      targetContext ? `TARGET_ROLE_CONTEXT:\n${targetContext}` : "",
      candidateEvidence ? `CANDIDATE_EVIDENCE:\n${candidateEvidence}` : "",
      currentText ? `CURRENT_TEXT:\n${currentText}` : "",
      'Respond with strict JSON: { "draft": "...", "rationale": "..." }',
    ]
      .filter(Boolean)
      .join("\n\n");

    const aiRes = await callBackendAICore<{ draft?: string; rationale?: string }>({
      task_id: "helix_writing",
      prompt,
      system_instruction:
        "You are Hirevix Document Editor AI. Produce crisp, executive-ready career copy grounded strictly in verified candidate facts without hallucinating metrics or experience.",
      expect_json: true,
      expected_keys: ["draft"],
      source_evidence_text: `${candidateEvidence}\n${currentText}`.trim(),
      temperature: 0.2,
      max_tokens: 900,
      authorization,
    });

    if (!aiRes.success || !aiRes.data?.draft) {
      return NextResponse.json(
        {
          success: false,
          service_unavailable: aiRes.service_unavailable ?? true,
          error: aiRes.error || "AI drafting service is temporarily unavailable.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      draft: aiRes.data.draft,
      rationale: aiRes.data.rationale || "Refined strictly from your verified career details.",
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        success: false,
        error: err?.message || "Failed to generate grounded draft.",
      },
      { status: 500 }
    );
  }
}
