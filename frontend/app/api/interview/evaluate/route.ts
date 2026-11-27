import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

interface EvaluateRequestBody {
  question: string;
  userAnswer: string;
  category?: string;
  role?: string;
  company?: string;
  expectedConcepts?: string[];
  idealAnswer?: string;
  durationSeconds?: number;
}

function tokenizeKeywords(phrase: string): string[] {
  return phrase
    .toLowerCase()
    .split(/[^a-z0-9+.#]+/)
    .filter((w) => w.length >= 3 && !["and", "the", "with", "for", "how", "vs"].includes(w));
}

function buildDeterministicEvaluation(body: EvaluateRequestBody) {
  const answer = (body.userAnswer || "").trim();
  const lower = answer.toLowerCase();
  const words = answer.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const expected = Array.isArray(body.expectedConcepts) && body.expectedConcepts.length > 0
    ? body.expectedConcepts
    : ["Core Architecture", "Trade-offs", "Edge Cases", "Measurable Impact"];

  const coveredConcepts: string[] = [];
  const missingConcepts: string[] = [];

  for (const concept of expected) {
    const tokens = tokenizeKeywords(concept);
    const matched = tokens.some((tok) => lower.includes(tok));
    if (matched) {
      coveredConcepts.push(concept);
    } else {
      missingConcepts.push(concept);
    }
  }

  const conceptRatio = coveredConcepts.length / Math.max(1, expected.length);

  // Check evidence signals: metrics/numbers, structural cues, trade-off vocabulary
  const hasMetrics = /\b\d+(%|x|ms|s|kb|mb|gb|k|m)?\b/i.test(answer);
  const hasStructure =
    answer.includes("\n") ||
    /\b(first|second|finally|situation|task|action|result|trade-?off|because|therefore)\b/i.test(answer);
  const hasTradeoffs =
    /\b(trade-?off|latency|throughput|scale|consisten|availab|complexity|memory|o\(|bottleneck|fallback|retry|monitor|metric)\b/i.test(
      answer
    );

  const lengthScore = wordCount >= 90 ? 92 : wordCount >= 50 ? 84 : wordCount >= 25 ? 72 : Math.max(38, wordCount * 2);
  const correctness = Math.min(97, Math.round(48 + conceptRatio * 42 + (hasTradeoffs ? 7 : 0)));
  const depth = Math.min(96, Math.round(lengthScore * 0.65 + (hasMetrics ? 18 : 6) + (hasTradeoffs ? 16 : 5)));
  const relevance = Math.min(96, Math.round(wordCount >= 18 ? 72 + conceptRatio * 24 : 52));
  const clarity = Math.min(96, Math.round((hasStructure ? 88 : 72) + (wordCount >= 20 && wordCount <= 280 ? 6 : 0)));

  const overallScore = Math.round(correctness * 0.35 + depth * 0.25 + relevance * 0.2 + clarity * 0.2);
  const status: "Strong" | "Competent" | "Needs Depth" =
    overallScore >= 80 ? "Strong" : overallScore >= 62 ? "Competent" : "Needs Depth";

  const strengths: string[] = [];
  if (coveredConcepts.length > 0) {
    strengths.push(`Directly addressed ${coveredConcepts.slice(0, 2).join(" and ")} in your explanation.`);
  }
  if (hasMetrics) {
    strengths.push("Included concrete numbers, bounds, or measurable outcomes rather than abstract claims.");
  }
  if (hasStructure) {
    strengths.push("Maintained structured, easy-to-follow communication throughout the response.");
  }
  if (strengths.length === 0) {
    strengths.push("Engaged the core question directly with clear phrasing.");
  }

  const improvements: string[] = [];
  if (missingConcepts.length > 0) {
    improvements.push(`Explicitly cover missing dimensions: ${missingConcepts.slice(0, 2).join(", ")}.`);
  }
  if (!hasMetrics) {
    improvements.push("Add quantifiable metrics (latency targets, QPS, % improvement, or time complexity).");
  }
  if (wordCount < 35) {
    improvements.push("Expand with one concrete production example, edge-case handling, or architectural trade-off.");
  }
  if (improvements.length === 0) {
    improvements.push("Tighten opening summary sentence to state your recommendation within the first 10 seconds.");
  }

  const catLower = (body.category || "").toLowerCase();
  const followUpQuestion =
    missingConcepts.length > 0
      ? `You covered ${coveredConcepts[0] || "the core flow"}, but how would you specifically address ${missingConcepts[0]} under peak load or failure conditions at ${body.company || "scale"}?`
      : catLower.includes("behav") || catLower.includes("hr")
      ? "Looking back at that outcome, what would you redesign or do differently if the team faced twice the constraint today?"
      : "If throughput spiked 10x overnight and a downstream dependency began timing out, what telemetry and circuit-breaking changes would protect your SLA?";

  return {
    overallScore,
    status,
    scores: { correctness, relevance, depth, clarity },
    coveredConcepts: coveredConcepts.length > 0 ? coveredConcepts : [expected[0]],
    missingConcepts,
    strengths,
    improvements,
    modelStructure:
      catLower.includes("behav") || catLower.includes("hr")
        ? [
            "1. Situation & Stakes: Set team size, timeline, and business risk in 2 sentences.",
            "2. Task & Ownership: Clarify what decision or deliverable you personally owned.",
            "3. Action & Trade-offs: Detail the execution steps and why you chose this path.",
            "4. Result & Learning: Quantify impact with concrete metrics and reflection.",
          ]
        : [
            "1. Clarify scope, SLA constraints, and target scale assumptions first.",
            "2. Present the primary architecture/algorithm and why it beats naive baselines.",
            "3. Walk through failure modes, bottlenecks, complexity bounds, and monitoring.",
          ],
    followUpQuestion,
    idealModelAnswer: body.idealAnswer || "",
    wordCount,
    estimatedWpm:
      body.durationSeconds && body.durationSeconds > 5
        ? Math.round((wordCount / body.durationSeconds) * 60)
        : undefined,
    evaluatedBy: "hirevix-rubric-engine",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as EvaluateRequestBody;
    if (!body?.question || !body?.userAnswer?.trim()) {
      return NextResponse.json(
        { success: false, error: "Question and userAnswer are required." },
        { status: 400 }
      );
    }

    const deterministic = buildDeterministicEvaluation(body);

    // Attempt backend AI evaluation and merge richer insights if available
    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/interview/evaluate-advanced`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: body.question,
          user_answer: body.userAnswer,
          category: body.category || "technical",
          expected_concepts: body.expectedConcepts || [],
          ideal_answer: body.idealAnswer || "",
          candidate_context: { role: body.role || "Software Engineer", company: body.company || "" },
        }),
        signal: AbortSignal.timeout(1800),
      });

      if (res.ok) {
        const json = await res.json();
        const aiEval = json?.evaluation;
        if (aiEval) {
          return NextResponse.json({
            success: true,
            evaluation: {
              ...deterministic,
              overallScore: aiEval.overall_score || aiEval.overallScore || deterministic.overallScore,
              scores: {
                correctness: aiEval.scores?.correctness || aiEval.technical_accuracy || deterministic.scores.correctness,
                relevance: aiEval.scores?.relevance || deterministic.scores.relevance,
                depth: aiEval.scores?.depth || aiEval.star_score || deterministic.scores.depth,
                clarity: aiEval.scores?.clarity || aiEval.communication_score || deterministic.scores.clarity,
              },
              strengths:
                Array.isArray(aiEval.strengths) && aiEval.strengths.length > 0
                  ? aiEval.strengths
                  : deterministic.strengths,
              improvements:
                Array.isArray(aiEval.improvements) && aiEval.improvements.length > 0
                  ? aiEval.improvements
                  : Array.isArray(aiEval.weaknesses) && aiEval.weaknesses.length > 0
                  ? aiEval.weaknesses
                  : deterministic.improvements,
              idealModelAnswer: aiEval.ideal_model_answer || deterministic.idealModelAnswer,
              evaluatedBy: "hirevix-ai-engine",
            },
          });
        }
      }
    } catch {
      // Fall through cleanly to deterministic rubric response
    }

    return NextResponse.json({
      success: true,
      evaluation: deterministic,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to evaluate answer." },
      { status: 500 }
    );
  }
}
