import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function getBackendUrl(): string {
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

async function proxyPaymentRequest(
  req: NextRequest,
  context: { params: { path: string[] } }
) {
  const backendBase = getBackendUrl();
  if (!backendBase) {
    return NextResponse.json(
      {
        detail:
          "Payment backend URL is not configured on the server. Set BACKEND_API_URL in your Vercel environment variables.",
      },
      { status: 503 }
    );
  }

  const subPath = (context.params.path || []).map(encodeURIComponent).join("/");
  const search = req.nextUrl.search || "";
  const targetUrl = `${backendBase}/api/payments/${subPath}${search}`;

  const forwardHeaders = new Headers();
  const auth = req.headers.get("authorization");
  if (auth) forwardHeaders.set("authorization", auth);
  const userEmail = req.headers.get("x-user-email");
  if (userEmail) forwardHeaders.set("x-user-email", userEmail);
  const userName = req.headers.get("x-user-name");
  if (userName) forwardHeaders.set("x-user-name", userName);
  const contentType = req.headers.get("content-type");
  if (contentType) forwardHeaders.set("content-type", contentType);
  const accept = req.headers.get("accept");
  if (accept) forwardHeaders.set("accept", accept);

  const init: RequestInit = {
    method: req.method,
    headers: forwardHeaders,
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  };

  if (req.method !== "GET" && req.method !== "HEAD") {
    // Buffer raw bytes so both JSON and multipart/form-data (with exact boundary) forward cleanly
    const rawBody = await req.arrayBuffer();
    if (rawBody.byteLength > 0) {
      init.body = rawBody;
    }
  }

  try {
    const upstream = await fetch(targetUrl, init);
    const respHeaders = new Headers();
    const upstreamType = upstream.headers.get("content-type");
    if (upstreamType) respHeaders.set("content-type", upstreamType);
    const cacheControl = upstream.headers.get("cache-control");
    if (cacheControl) respHeaders.set("cache-control", cacheControl);
    const disposition = upstream.headers.get("content-disposition");
    if (disposition) respHeaders.set("content-disposition", disposition);

    const bodyBytes = await upstream.arrayBuffer();
    return new NextResponse(bodyBytes, {
      status: upstream.status,
      headers: respHeaders,
    });
  } catch (err: any) {
    console.error(`[Payments Proxy] Failed forwarding ${req.method} ${targetUrl}:`, err);
    return NextResponse.json(
      {
        detail: "Unable to reach the payment server right now. Please try again in a moment.",
      },
      { status: 502 }
    );
  }
}

export async function GET(req: NextRequest, context: { params: { path: string[] } }) {
  return proxyPaymentRequest(req, context);
}

export async function POST(req: NextRequest, context: { params: { path: string[] } }) {
  return proxyPaymentRequest(req, context);
}

export async function PUT(req: NextRequest, context: { params: { path: string[] } }) {
  return proxyPaymentRequest(req, context);
}

export async function PATCH(req: NextRequest, context: { params: { path: string[] } }) {
  return proxyPaymentRequest(req, context);
}

export async function DELETE(req: NextRequest, context: { params: { path: string[] } }) {
  return proxyPaymentRequest(req, context);
}
