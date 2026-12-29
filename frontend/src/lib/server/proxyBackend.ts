import { NextRequest, NextResponse } from "next/server";

export function getServerBackendBase(): string {
  const configured = (
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    ""
  ).replace(/\/+$/, "");

  if (configured) return configured;
  if (process.env.NODE_ENV === "production") return "";
  return "http://127.0.0.1:8000";
}

export async function forwardAuthenticatedRequest(
  req: NextRequest,
  backendPath: string,
  options: {
    method?: string;
    body?: any;
    searchParams?: URLSearchParams;
    timeoutMs?: number;
  } = {}
): Promise<NextResponse> {
  const auth = req.headers.get("authorization") || "";
  if (!auth.toLowerCase().startsWith("bearer ") || auth.trim().length < 15) {
    return NextResponse.json(
      { success: false, error: "Authentication required." },
      { status: 401 }
    );
  }

  const backendBase = getServerBackendBase();
  if (!backendBase) {
    return NextResponse.json(
      {
        success: false,
        error: "Backend API URL is not configured (set BACKEND_API_URL in Vercel).",
      },
      { status: 503 }
    );
  }

  const qs = options.searchParams?.toString();
  const targetUrl = `${backendBase}${backendPath}${qs ? `?${qs}` : ""}`;
  const method = options.method || req.method;

  const headers = new Headers();
  headers.set("authorization", auth);
  headers.set("accept", "application/json");
  if (options.body !== undefined) {
    headers.set("content-type", "application/json");
  }

  try {
    const upstream = await fetch(targetUrl, {
      method,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(options.timeoutMs ?? 12000),
    });

    const text = await upstream.text();
    let parsed: any;
    try {
      parsed = text ? JSON.parse(text) : {};
    } catch {
      parsed = { raw: text };
    }
    return NextResponse.json(parsed, { status: upstream.status });
  } catch (err) {
    console.error(`[Backend Proxy] ${method} ${targetUrl} failed:`, err);
    return NextResponse.json(
      { success: false, error: "Unable to reach backend service." },
      { status: 502 }
    );
  }
}
