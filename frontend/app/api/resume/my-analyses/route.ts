import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const headers: Record<string, string> = {
    "Cache-Control": "no-store",
  };
  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  try {
    const backendRes = await fetch(`${API_BASE}/api/v1/resume/my-analyses`, {
      method: "GET",
      headers,
    });

    const body = await backendRes.json().catch(() => ({ success: false, data: [] }));
    return NextResponse.json(body, { status: backendRes.status });
  } catch (err: any) {
    console.error("[API /api/resume/my-analyses] Fetch error:", err);
    // Graceful fallback: return empty list with 200 so UI can supplement from localStorage without breaking
    return NextResponse.json({ success: true, count: 0, data: [] }, { status: 200 });
  }
}
