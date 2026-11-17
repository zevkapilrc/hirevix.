import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const analysisId = params.id;
  if (!analysisId) {
    return NextResponse.json({ error: "Missing analysis ID" }, { status: 400 });
  }

  const authHeader = req.headers.get("authorization");
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
  };
  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  try {
    const backendRes = await fetch(
      `${API_BASE}/api/v1/resume/analysis/${encodeURIComponent(analysisId)}`,
      {
        method: "GET",
        headers,
      }
    );

    const body = await backendRes.json().catch(() => ({}));
    return NextResponse.json(body, { status: backendRes.status });
  } catch (err: any) {
    console.error(`[API /resume/analysis/${analysisId}] Fetch error:`, err);
    return NextResponse.json(
      { error: "Backend service unreachable", detail: err.message },
      { status: 502 }
    );
  }
}
