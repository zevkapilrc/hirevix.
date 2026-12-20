import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function POST(
  req: NextRequest,
  context: { params: { sessionId: string } }
) {
  try {
    const body = await req.json();
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const auth = req.headers.get("authorization");
    if (auth) headers["Authorization"] = auth;

    const upstream = await fetch(
      `${BACKEND_URL}/api/v1/resume/builder/polish/${encodeURIComponent(context.params.sessionId)}/decision`,
      {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
      }
    );
    const data = await upstream.json().catch(() => ({ success: false }));
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json({ success: false, offline: true }, { status: 200 });
  }
}
