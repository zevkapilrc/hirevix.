import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function POST(
  req: NextRequest,
  context: { params: { jobId: string } }
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort("CANCEL_TIMEOUT"), 6000);
  try {
    const jobId = encodeURIComponent(context.params.jobId);
    const authHeader = req.headers.get("authorization");
    const headers: Record<string, string> = { "Cache-Control": "no-store" };
    if (authHeader) headers["Authorization"] = authHeader;

    const upstreamRes = await fetch(
      `${BACKEND_URL}/api/v1/resume/jobs/${jobId}/cancel`,
      {
        method: "POST",
        headers,
        signal: controller.signal,
      }
    );
    const payload = await upstreamRes.json().catch(() => ({
      success: true,
      errorCode: "USER_CANCELLED",
    }));
    return NextResponse.json(payload, { status: upstreamRes.status });
  } catch {
    return NextResponse.json(
      { success: true, errorCode: "USER_CANCELLED" },
      { status: 200 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
