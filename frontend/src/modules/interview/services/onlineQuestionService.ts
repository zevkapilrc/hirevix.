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
  page?: number;
  sources: QuestionSourceStatus[];
  total: number;
  totalAvailable?: number;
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
  query?: string;
  page?: number;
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
  if (options.query) params.set("query", options.query);
  if (options.page) params.set("page", String(options.page));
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

let elevenLabsChecked: boolean | null = null;

/**
 * Plays realistic voice audio (ElevenLabs API if enabled on server, otherwise Web Speech API cleanly with zero failed network calls).
 */
export async function playHrInterviewerAudio(
  text: string,
  audioElementRef: { current: HTMLAudioElement | null },
  onEnd?: () => void
): Promise<void> {
  stopInterviewerSpeech();
  if (audioElementRef.current) {
    try {
      audioElementRef.current.pause();
      audioElementRef.current = null;
    } catch {}
  }

  try {
    if (elevenLabsChecked === null) {
      const checkRes = await fetch("/api/interview/tts", { method: "GET" });
      if (checkRes.ok) {
        const checkJson = await checkRes.json();
        elevenLabsChecked = Boolean(checkJson?.enabled);
      } else {
        elevenLabsChecked = false;
      }
    }

    if (elevenLabsChecked) {
      const res = await fetch("/api/interview/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (res.ok && res.headers.get("content-type")?.includes("audio")) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const audio = new Audio(url);
        audioElementRef.current = audio;
        audio.onended = () => {
          URL.revokeObjectURL(url);
          onEnd?.();
        };
        audio.onerror = () => {
          URL.revokeObjectURL(url);
          speakInterviewerPrompt(text, onEnd);
        };
        await audio.play();
        return;
      }
      elevenLabsChecked = false;
    }
  } catch {
    elevenLabsChecked = false;
  }

  const started = speakInterviewerPrompt(text, onEnd);
  if (!started) {
    onEnd?.();
  }
}
