import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

/**
 * Next.js Same-Origin Proxy: POST /api/resume/upload-and-analyze
 * Forwards multipart resume upload + optional job_description to FastAPI (/api/v1/resume/upload-and-analyze).
 */
export async function POST(req: NextRequest) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort("BACKEND_ANALYSIS_TIMEOUT"),
    115000
  );

  try {
    const formData = await req.formData();
    const authHeader = req.headers.get("authorization");

    const headers: Record<string, string> = {
      "Cache-Control": "no-store",
    };
    if (authHeader) {
      headers["Authorization"] = authHeader;
    }

    const upstreamRes = await fetch(
      `${BACKEND_URL}/api/v1/resume/upload-and-analyze`,
      {
        method: "POST",
        body: formData,
        headers,
        signal: controller.signal,
      }
    );

    const payload = await upstreamRes.json().catch(() => null);
    if (!payload) {
      return NextResponse.json(
        {
          error_code: "INTERNAL_SERVER_ERROR",
          detail: "Upstream resume analyzer returned an invalid response.",
        },
        { status: upstreamRes.status || 502 }
      );
    }

    return NextResponse.json(payload, {
      status: upstreamRes.status,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (err: any) {
    const isTimeout =
      controller.signal.aborted ||
      err?.name === "TimeoutError" ||
      err?.name === "AbortError";
    console.warn("[API /api/resume/upload-and-analyze] Proxy notice:", err?.message || err);
    return NextResponse.json(
      {
        error_code: isTimeout ? "ANALYSIS_TIMEOUT" : "BACKEND_UNREACHABLE",
        detail: isTimeout
          ? "Primary resume analyzer exceeded the 115-second request budget."
          : "Primary FastAPI analyzer is unreachable.",
      },
      { status: isTimeout ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
