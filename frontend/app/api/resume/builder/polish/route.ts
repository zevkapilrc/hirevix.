import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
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
    const errPayload = await upstream.json().catch(() => ({}));
    return NextResponse.json(
      {
        success: false,
        service_unavailable: true,
        error:
          (errPayload as { detail?: string })?.detail ||
          "AI providers (Groq / Gemini) failed or timed out. Never fabricating a result.",
      },
      { status: upstream.status >= 400 ? upstream.status : 503 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        service_unavailable: true,
        error:
          "AI backend unreachable (Groq and Gemini unavailable). Your deterministic ATS Check still works offline.",
      },
      { status: 503 }
    );
  } finally {
    clearTimeout(timeout);
  }
}
