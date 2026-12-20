import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function GET(
  req: NextRequest,
  context: { params: { jobId: string } }
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort("STATUS_POLL_TIMEOUT"),
    10000
  );

  try {
    const jobId = encodeURIComponent(context.params.jobId);
    const authHeader = req.headers.get("authorization");
    const headers: Record<string, string> = { "Cache-Control": "no-store" };
    if (authHeader) headers["Authorization"] = authHeader;

    const upstreamRes = await fetch(
      `${BACKEND_URL}/api/v1/resume/jobs/${jobId}/status`,
      {
        method: "GET",
        headers,
        cache: "no-store",
        signal: controller.signal,
      }
    );

    const payload = await upstreamRes.json().catch(() => null);
    if (!payload) {
      return NextResponse.json(
        {
          error_code: "INTERNAL_SERVER_ERROR",
          detail: "Invalid job status response.",
        },
        { status: upstreamRes.status || 502 }
      );
    }

    return NextResponse.json(payload, {
      status: upstreamRes.status,
      headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
    });
  } catch (err: any) {
    const isTimeout =
      controller.signal.aborted || err?.name === "AbortError";
    return NextResponse.json(
      {
        error_code: isTimeout ? "ANALYSIS_TIMEOUT" : "BACKEND_UNREACHABLE",
        detail: isTimeout
          ? "Status check timed out."
          : "Unable to query analysis job status.",
      },
      { status: isTimeout ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
