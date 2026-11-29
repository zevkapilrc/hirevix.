import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";

export async function GET() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/privacy/config`, {
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data, {
        status: 200,
        headers: { "Cache-Control": "no-store, max-age=0" },
      });
    }
  } catch {
    // Graceful non-blocking fallback keeps banner functional even if API is restarting
  }

  return NextResponse.json(
    {
      policy_version: "2026.11.1",
      consent_version: 1,
      expiration_days: 180,
      categories: null,
      fallback: true,
    },
    {
      status: 200,
      headers: { "Cache-Control": "no-store, max-age=0" },
    }
  );
}
