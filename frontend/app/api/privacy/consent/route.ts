import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000";
const CONSENT_COOKIE_NAME = "hirevix_cookie_consent";
const DEFAULT_EXPIRATION_DAYS = 180;

const OPTIONAL_TELEMETRY_COOKIES: Record<string, string[]> = {
  functional: ["_hv_func_prefs"],
  analytics: ["_hv_analytics_sid", "_ga", "_gid", "_gat"],
  performance: ["_hv_perf_metrics"],
  marketing: ["_hv_mkt_attr"],
};

function isSecureCookieRequest(req: NextRequest): boolean {
  const forwardedProto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  return forwardedProto === "https" || req.nextUrl.protocol === "https:";
}

function sanitizeCategories(status: string, rawCategories: Record<string, unknown> = {}) {
  if (status === "accepted_all") {
    return {
      necessary: true,
      functional: true,
      analytics: true,
      performance: true,
      marketing: true,
    };
  }
  if (status === "rejected_optional" || status === "withdrawn") {
    return {
      necessary: true,
      functional: false,
      analytics: false,
      performance: false,
      marketing: false,
    };
  }
  return {
    necessary: true,
    functional: Boolean(rawCategories.functional),
    analytics: Boolean(rawCategories.analytics),
    performance: Boolean(rawCategories.performance),
    marketing: Boolean(rawCategories.marketing),
  };
}

function applyCookieHeaders(
  response: NextResponse,
  cookiePayload: {
    v: number;
    pv: string;
    cid: string;
    status: string;
    ts: string;
    exp: number;
    cats: Record<string, boolean>;
  },
  secure: boolean,
  expirationDays: number = DEFAULT_EXPIRATION_DAYS
) {
  // Note: NextResponse.cookies.set automatically URI-encodes the cookie value once
  response.cookies.set({
    name: CONSENT_COOKIE_NAME,
    value: JSON.stringify(cookiePayload),
    maxAge: expirationDays * 86400,
    path: "/",
    httpOnly: false, // Intentionally client-readable for non-PII banner state & telemetry gate
    sameSite: "lax",
    secure,
  });

  // Immediately expire any optional telemetry cookies whose categories are disabled
  for (const [cat, cookieNames] of Object.entries(OPTIONAL_TELEMETRY_COOKIES)) {
    if (!cookiePayload.cats[cat]) {
      for (const cookieName of cookieNames) {
        response.cookies.set({
          name: cookieName,
          value: "",
          maxAge: 0,
          path: "/",
          sameSite: "lax",
          secure,
        });
      }
    }
  }
}

export async function GET(req: NextRequest) {
  const raw = req.cookies.get(CONSENT_COOKIE_NAME)?.value;
  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/privacy/consent/current`, {
      headers: raw ? { Cookie: `${CONSENT_COOKIE_NAME}=${raw}` } : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      return NextResponse.json(data, { status: 200 });
    }
  } catch {
    // Fall back safely to local cookie validation below
  }

  return NextResponse.json({
    valid: false,
    needs_renewal: !raw,
    reason: raw ? "unverified_backend" : "missing",
    policy_version: "2026.11.1",
  });
}

export async function POST(req: NextRequest) {
  const secure = isSecureCookieRequest(req);
  let body: any = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validStatuses = new Set(["accepted_all", "rejected_optional", "custom", "withdrawn"]);
  const validSources = new Set(["banner", "preference_center", "settings", "api"]);
  const status = validStatuses.has(body?.status) ? body.status : "custom";
  const source = validSources.has(body?.source) ? body.source : "banner";
  const categories = sanitizeCategories(status, body?.categories || {});
  const authHeader = req.headers.get("authorization");

  try {
    const res = await fetch(`${BACKEND_URL}/api/v1/privacy/consent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      body: JSON.stringify({
        consent_id: typeof body?.consent_id === "string" ? body.consent_id.slice(0, 64) : undefined,
        policy_version: typeof body?.policy_version === "string" ? body.policy_version.slice(0, 32) : undefined,
        status,
        source,
        categories,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      const data = await res.json();
      const response = NextResponse.json(data, { status: 200 });
      applyCookieHeaders(
        response,
        {
          v: Number(data.consent_version || 1),
          pv: String(data.policy_version || "2026.11.1"),
          cid: String(data.consent_id || ""),
          status: String(data.status || status),
          ts: String(data.timestamp || new Date().toISOString()),
          exp: Number(data.expires_at_ms || Date.now() + DEFAULT_EXPIRATION_DAYS * 86400 * 1000),
          cats: data.categories || categories,
        },
        secure,
        DEFAULT_EXPIRATION_DAYS
      );
      return response;
    }
  } catch {
    // Non-blocking fallback persists validated same-origin cookie cleanly
  }

  const now = new Date();
  const expiresAtMs = now.getTime() + DEFAULT_EXPIRATION_DAYS * 86400 * 1000;
  const fallbackRecord = {
    success: true,
    consent_id:
      typeof body?.consent_id === "string" && body.consent_id.startsWith("hvc_")
        ? body.consent_id
        : `hvc_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}`,
    consent_version: 1,
    policy_version: typeof body?.policy_version === "string" ? body.policy_version : "2026.11.1",
    status,
    timestamp: now.toISOString(),
    expires_at: new Date(expiresAtMs).toISOString(),
    expires_at_ms: expiresAtMs,
    categories,
  };

  const response = NextResponse.json(fallbackRecord, { status: 200 });
  applyCookieHeaders(
    response,
    {
      v: fallbackRecord.consent_version,
      pv: fallbackRecord.policy_version,
      cid: fallbackRecord.consent_id,
      status: fallbackRecord.status,
      ts: fallbackRecord.timestamp,
      exp: fallbackRecord.expires_at_ms,
      cats: fallbackRecord.categories,
    },
    secure,
    DEFAULT_EXPIRATION_DAYS
  );
  return response;
}
