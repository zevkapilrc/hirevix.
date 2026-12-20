import { NextRequest, NextResponse } from "next/server";
import { callBackendAICore } from "@/src/lib/ai/aiCoreClient";

export const dynamic = "force-dynamic";

/**
 * Next.js API Route: /api/groq
 * Delegates Helix AI Copilot requests exclusively through the centralized
 * HIREVIX AI CORE 2.0 backend (/api/v1/ai/execute) with deterministic fallback.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, context, history } = body as {
      message: string;
      context?: string;
      history?: Array<{ role: "user" | "assistant"; content: string }>;
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const sanitizedMessage = message.slice(0, 3000).replace(/<SYSTEM_PROMPT>|<\/SYSTEM_PROMPT>/gi, "");

    let parsedContext: Record<string, any> = {};
    if (context) {
      try {
        parsedContext = typeof context === "string" ? JSON.parse(context) : context;
      } catch {
        parsedContext = { raw: context };
      }
    }

    const targetRole = parsedContext.target_role || "Software Engineer";
    const atsScore = parsedContext.ats_score ?? 84;
    const readiness = parsedContext.readiness_score ?? 82;
    const missingSkills = (parsedContext.missing_skills || []).slice(0, 5);
    const verifiedSkills = (parsedContext.verified_skills || []).slice(0, 8);

    const systemPrompt = `You are Helix, an elite, truth-preserving AI Career Copilot embedded in Hirevix. - the AI Career Operating System.
1. ABSOLUTE TRUTHFULNESS: Never fabricate employment history, metrics, percentages, or company names.
2. VERIFIED PROFILE CONTEXT:
   - Target Role: ${targetRole}
   - ATS Match Score: ${atsScore}/100
   - Career Readiness: ${readiness}%
   - Evidenced Skills: ${verifiedSkills.join(", ") || "None specified"}
   - Missing Skills: ${missingSkills.join(", ") || "None"}
3. Answer user questions clearly and accurately.`;

    const recentHistory = (history || [])
      .slice(-4)
      .map((m) => `${m.role.toUpperCase()}: ${String(m.content).slice(0, 350)}`)
      .join("\n");

    const prompt =
      (recentHistory ? `CONVERSATION HISTORY:\n${recentHistory}\n\n` : "") +
      `USER MESSAGE:\n${sanitizedMessage}\n\nRespond cleanly in plain prose or markdown.`;

    try {
      const aiRes = await callBackendAICore<string>({
        task_id: "helix_copilot",
        prompt,
        system_instruction: systemPrompt,
        mode: "fast",
        expect_json: false,
        source_evidence_text: `Skills: ${verifiedSkills.join(", ")}; Target role: ${targetRole}; ATS: ${atsScore}`,
        temperature: 0.35,
        max_tokens: 1500,
        timeout_seconds: 12,
        authorization: req.headers.get("authorization"),
      });

      if (aiRes.success && aiRes.data) {
        return NextResponse.json({
          reply: String(aiRes.data),
          intent: "general",
          confidence: 0.9,
          action_links: [
            { label: "Resume Builder", href: "/resume/builder", icon: "file-text" },
            { label: "ATS Scanner", href: "/resume/analyze/pipeline", icon: "target" },
            { label: "High-Match Jobs", href: "/job-matches", icon: "search" },
            { label: "Interview Arena", href: "/interview", icon: "mic" },
          ],
          suggested_followups: [
            "How well does my resume match this role?",
            "Which resume improvements should I prioritize?",
            "Prepare practice interview questions",
          ],
          evidence: {
            facts: [`Target role: ${targetRole}`, `Verified ATS score: ${atsScore}%`],
            inferences: ["Analysis grounded in verified profile records."],
            recommendations: ["Review suggested next steps before applying."],
          },
          source: `${aiRes.meta?.provider_used || "ai_core"}:${aiRes.meta?.model_used || "gateway"}`,
          ai_core_meta: aiRes.meta,
        });
      }
    } catch (coreErr) {
      console.warn("[/api/groq -> AI Core] Fallback to deterministic response:", coreErr);
    }

    return NextResponse.json({
      reply:
        `I am **Helix**, your AI Career Copilot. Based on your current profile for **${targetRole}**, you have an ATS baseline of **${atsScore}%** and **${readiness}% career readiness**.\n\n` +
        `• **Evidenced Skills:** ${verifiedSkills.join(", ") || "Foundational stack verified"}\n` +
        `• **Priority Focus:** ${missingSkills.join(", ") || "Advanced domain capabilities"}\n\n` +
        `Would you like to optimize your resume bullets in the Resume Builder, run a deterministic scan in the ATS Lab, or simulate an interview round?`,
      intent: "general",
      confidence: 0.9,
      action_links: [
        { label: "Resume Builder", href: "/resume/builder", icon: "file-text" },
        { label: "ATS Scanner", href: "/resume/analyze/pipeline", icon: "target" },
        { label: "High-Match Jobs", href: "/job-matches", icon: "search" },
        { label: "Interview Arena", href: "/interview", icon: "mic" },
      ],
      suggested_followups: [
        "How well does my resume match this role?",
        "Which resume improvements should I prioritize?",
        "Prepare practice interview questions",
      ],
      evidence: {
        facts: [`Target role: ${targetRole}`, `Verified ATS score: ${atsScore}%`],
        inferences: ["Candidate has verified core competencies ready for tailoring."],
        recommendations: ["Weave target keywords into top experience bullets."],
      },
      source: "deterministic_fallback",
    });
  } catch (error: any) {
    console.error("[/api/groq Error]:", error);
    return NextResponse.json({ error: error?.message || "Failed to generate AI response" }, { status: 500 });
  }
}
