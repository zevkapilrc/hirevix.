import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function POST(req: NextRequest) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort("BACKEND_START_TIMEOUT"),
    30000
  );

  try {
    const formData = await req.formData();
    const authHeader = req.headers.get("authorization");
    const headers: Record<string, string> = { "Cache-Control": "no-store" };
    if (authHeader) headers["Authorization"] = authHeader;

    const upstreamRes = await fetch(`${BACKEND_URL}/api/v1/resume/jobs/start`, {
      method: "POST",
      body: formData,
      headers,
      signal: controller.signal,
    });

    const payload = await upstreamRes.json().catch(() => null);
    if (!payload) {
      return NextResponse.json(
        {
          error_code: "INTERNAL_SERVER_ERROR",
          detail: "Upstream job starter returned an invalid payload.",
        },
        { status: upstreamRes.status || 502 }
      );
    }

    return NextResponse.json(payload, {
      status: upstreamRes.status,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err: any) {
    const isTimeout =
      controller.signal.aborted ||
      err?.name === "TimeoutError" ||
      err?.name === "AbortError";
    return NextResponse.json(
      {
        error_code: isTimeout ? "PARSER_TIMEOUT" : "BACKEND_UNREACHABLE",
        detail: isTimeout
          ? "Upload validation exceeded 30 seconds."
          : "Primary FastAPI service is unreachable.",
      },
      { status: isTimeout ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
