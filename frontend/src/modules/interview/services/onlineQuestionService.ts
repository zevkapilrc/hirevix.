import type { InterviewQuestion } from "../types";

export interface QuestionSourceStatus {
  name: string;
  count: number;
  status: "live" | "cached" | "fallback";
  url?: string;
}

export interface OnlineQuestionBankResponse {
  success: boolean;
  cached?: boolean;
  fetchedAt: string;
  role: string;
  company: string;
  sources: QuestionSourceStatus[];
  total: number;
  questions: InterviewQuestion[];
}

export interface SimulatorEvaluationResult {
  overallScore: number;
  status: "Strong" | "Competent" | "Needs Depth";
  scores: {
    correctness: number;
    relevance: number;
    depth: number;
    clarity: number;
  };
  coveredConcepts: string[];
  missingConcepts: string[];
  strengths: string[];
  improvements: string[];
  modelStructure: string[];
  followUpQuestion: string;
  idealModelAnswer?: string;
  wordCount: number;
  estimatedWpm?: number;
  evaluatedBy: string;
}

export interface FetchQuestionsOptions {
  role?: string;
  category?: string;
  difficulty?: string;
  company?: string;
  count?: number;
  refresh?: boolean;
}

export async function fetchOnlineInterviewQuestions(
  options: FetchQuestionsOptions = {}
): Promise<OnlineQuestionBankResponse> {
  const params = new URLSearchParams();
  if (options.role) params.set("role", options.role);
  if (options.category) params.set("category", options.category);
  if (options.difficulty) params.set("difficulty", options.difficulty);
  if (options.company) params.set("company", options.company);
  if (options.count) params.set("count", String(options.count));
  if (options.refresh) params.set("refresh", "1");

  const res = await fetch(`/api/interview/questions?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch interview questions (${res.status})`);
  }

  return res.json();
}

export async function evaluateSimulatedAnswer(payload: {
  question: string;
  userAnswer: string;
  category?: string;
  role?: string;
  company?: string;
  expectedConcepts?: string[];
  idealAnswer?: string;
  durationSeconds?: number;
}): Promise<SimulatorEvaluationResult> {
  const res = await fetch("/api/interview/evaluate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Evaluation failed (${res.status})`);
  }

  const json = await res.json();
  return json.evaluation;
}

/**
 * Speaks prompt aloud using Web Speech API (gracefully no-ops if muted or unsupported).
 */
export function speakInterviewerPrompt(text: string, onEnd?: () => void): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.98;
    utterance.pitch = 1.0;
    utterance.lang = "en-US";

    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(
      (v) =>
        v.lang.startsWith("en") &&
        (v.name.includes("Natural") || v.name.includes("Google") || v.name.includes("Samantha"))
    );
    if (preferred) {
      utterance.voice = preferred;
    }
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopInterviewerSpeech(): void {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {}
  }
}
