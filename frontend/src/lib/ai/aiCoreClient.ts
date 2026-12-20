/**
 * Unified Frontend Server-Side Client for HIREVIX AI CORE 2.0
 * Every Next.js API route delegates to the centralized FastAPI AI Core (`/api/v1/ai/*`)
 * so zero unmanaged Gemini or Groq calls exist in the frontend tier.
 */

export const AI_CORE_BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export interface AICoreExecuteOptions {
  task_id: string;
  prompt: string;
  system_instruction?: string;
  mode?: "primary" | "fast" | "fallback" | "dual_verification" | "consensus";
  preferred_provider?: "gemini" | "groq";
  expect_json?: boolean;
  expected_keys?: string[];
  source_evidence_text?: string;
  temperature?: number;
  max_tokens?: number;
  timeout_seconds?: number;
  bypass_cache?: boolean;
  authorization?: string | null;
}

export interface AICoreExecuteResponse<T = any> {
  success: boolean;
  service_unavailable?: boolean;
  error?: string;
  data: T | null;
  raw_text?: string;
  meta?: Record<string, any>;
}

export async function callBackendAICore<T = any>(
  options: AICoreExecuteOptions
): Promise<AICoreExecuteResponse<T>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (options.authorization) {
    headers["Authorization"] = options.authorization;
  }

  const res = await fetch(`${AI_CORE_BACKEND_URL}/api/v1/ai/execute`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      task_id: options.task_id,
      prompt: options.prompt,
      system_instruction: options.system_instruction,
      mode: options.mode,
      preferred_provider: options.preferred_provider,
      expect_json: options.expect_json,
      expected_keys: options.expected_keys,
      source_evidence_text: options.source_evidence_text,
      temperature: options.temperature,
      max_tokens: options.max_tokens,
      timeout_seconds: options.timeout_seconds,
      bypass_cache: options.bypass_cache ?? false,
    }),
    signal: AbortSignal.timeout((options.timeout_seconds || 18) * 1000 + 2500),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`AI Core HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }

  return (await res.json()) as AICoreExecuteResponse<T>;
}

export async function callBackendAICoreOCR(
  buffer: Buffer,
  mimeType: string,
  authorization?: string | null
): Promise<string> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (authorization) {
      headers["Authorization"] = authorization;
    }

    const res = await fetch(`${AI_CORE_BACKEND_URL}/api/v1/ai/ocr`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        base64_data: buffer.toString("base64"),
        mime_type: mimeType,
      }),
      signal: AbortSignal.timeout(28000),
    });
    if (!res.ok) return "";
    const json = await res.json();
    return String(json?.text || "");
  } catch {
    return "";
  }
}
