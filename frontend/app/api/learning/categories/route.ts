import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL =
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

export async function GET(req: NextRequest) {
  try {
    const backendUrl = `${BACKEND_URL}/api/v1/learning/categories`;

    const res = await fetch(backendUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: `Backend responded with ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("[Learning Categories Proxy Error]:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch categories from backend",
        categories: [],
        total: 0,
      },
      { status: 500 }
    );
  }
}
