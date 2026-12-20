import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function GET(
  req: NextRequest,
  context: { params: { id: string } }
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort("ORIGINAL_FILE_TIMEOUT"),
    15000
  );

  try {
    const id = encodeURIComponent(context.params.id);
    const authHeader = req.headers.get("authorization");
    const headers: Record<string, string> = {};
    if (authHeader) headers["Authorization"] = authHeader;

    const upstreamRes = await fetch(
      `${BACKEND_URL}/api/v1/resume/analysis/${id}/original-file`,
      {
        method: "GET",
        headers,
        cache: "no-store",
        signal: controller.signal,
      }
    );

    if (!upstreamRes.ok) {
      const errJson = await upstreamRes.json().catch(() => ({
        detail: "Original uploaded file is not available.",
      }));
      return NextResponse.json(errJson, { status: upstreamRes.status });
    }

    const buf = await upstreamRes.arrayBuffer();
    const contentType =
      upstreamRes.headers.get("content-type") || "application/octet-stream";
    const disp =
      upstreamRes.headers.get("content-disposition") || "inline";

    return new NextResponse(buf, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": disp,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { detail: "Failed to retrieve original document stream." },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
