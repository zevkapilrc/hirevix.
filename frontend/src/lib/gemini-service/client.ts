// ═══════════════════════════════════════════════════════════════
// Hirevix. Unified AI Service Client (delegates via Centralized AI Core 2.0)
// Keeps identical TypeScript interface while routing all requests to backend AI Core.
// ═══════════════════════════════════════════════════════════════

import { callBackendAICore } from "@/src/lib/ai/aiCoreClient";

export interface GeminiCallOptions {
  contents: GeminiMessage[];
  systemPrompt?: string;
  responseSchema?: Record<string, unknown>;
  responseJson?: boolean;
  modelName?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface GeminiMessage {
  role: "user" | "model" | "assistant";
  parts: Array<{
    text?: string;
    inlineData?: { data: string; mimeType: string };
  }>;
}

export async function callGemini({
  contents,
  systemPrompt,
  responseSchema,
  responseJson = false,
  temperature = 0.2,
  maxTokens = 4096,
}: GeminiCallOptions): Promise<string> {
  const prompt = contents
    .map((msg) => {
      const role = msg.role === "user" ? "USER" : "ASSISTANT";
      const text = msg.parts.map((p) => p.text || "").filter(Boolean).join("\n");
      return `${role}: ${text}`;
    })
    .join("\n\n");

  const expectJson = Boolean(responseJson || responseSchema);
  const res = await callBackendAICore({
    task_id: "helix_copilot",
    prompt,
    system_instruction: systemPrompt,
    mode: "fallback",
    expect_json: expectJson,
    temperature,
    max_tokens: maxTokens,
    timeout_seconds: 20,
  });

  if (!res.success || res.data == null) {
    throw new Error(res.error || "Hirevix AI Core service unavailable");
  }

  return typeof res.data === "string" ? res.data : JSON.stringify(res.data);
}
