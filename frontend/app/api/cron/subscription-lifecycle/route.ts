import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BACKEND_URL = (
  process.env.BACKEND_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000"
).replace(/\/$/, "");

/**
 * Vercel Cron Route Handler: /api/cron/subscription-lifecycle
 * Secured by Authorization: Bearer <CRON_SECRET> (auto-sent by Vercel Cron).
 * Triggers the idempotent backend IST subscription activation, expiry, and reminder pass.
 */
export async function GET(req: NextRequest) {
  const cronSecret = (process.env.CRON_SECRET || "").trim();
  if (!cronSecret) {
    return NextResponse.json(
      { success: false, error: "CRON_SECRET is not configured." },
      { status: 503 }
    );
  }

  const authHeader = (req.headers.get("authorization") || "").trim();
  if (authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { success: false, error: "Unauthorized cron invocation." },
      { status: 401 }
    );
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/payments/lifecycle/reconcile`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-internal-secret": cronSecret,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });

    const data = await res.json().catch(() => ({}));
    return NextResponse.json(
      { success: res.ok, ...data },
      { status: res.status }
    );
  } catch (err) {
    console.error("[Vercel Cron] subscription-lifecycle error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to reach backend lifecycle endpoint." },
      { status: 502 }
    );
  }
}
