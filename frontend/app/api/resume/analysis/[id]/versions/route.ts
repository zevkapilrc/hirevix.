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
    () => controller.abort("VERSIONS_GET_TIMEOUT"),
    10000
  );
  try {
    const id = encodeURIComponent(context.params.id);
    const headers: Record<string, string> = {};
    const auth = req.headers.get("authorization");
    if (auth) headers["Authorization"] = auth;

    const upstreamRes = await fetch(
      `${BACKEND_URL}/api/v1/resume/analysis/${id}/versions`,
      { method: "GET", headers, cache: "no-store", signal: controller.signal }
    );
    const payload = await upstreamRes.json().catch(() => ({ versions: [] }));
    return NextResponse.json(payload, { status: upstreamRes.status });
  } catch {
    return NextResponse.json(
      { detail: "Unable to load resume version history." },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function POST(
  req: NextRequest,
  context: { params: { id: string } }
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort("VERSIONS_POST_TIMEOUT"),
    10000
  );
  try {
    const id = encodeURIComponent(context.params.id);
    const body = await req.json();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    const auth = req.headers.get("authorization");
    if (auth) headers["Authorization"] = auth;

    const upstreamRes = await fetch(
      `${BACKEND_URL}/api/v1/resume/analysis/${id}/versions`,
      {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      }
    );
    const payload = await upstreamRes.json().catch(() => ({}));
    return NextResponse.json(payload, { status: upstreamRes.status });
  } catch {
    return NextResponse.json(
      { detail: "Unable to persist resume version snapshot." },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
