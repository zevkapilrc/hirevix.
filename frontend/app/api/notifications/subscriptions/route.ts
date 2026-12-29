import { NextRequest } from "next/server";
import { forwardAuthenticatedRequest } from "@/src/lib/server/proxyBackend";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  return forwardAuthenticatedRequest(request, "/api/v1/notifications/devices", {
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { userId: _u1, user_id: _u2, ...cleanBody } = body || {};
  return forwardAuthenticatedRequest(request, "/api/v1/notifications/subscriptions", {
    method: "POST",
    body: cleanBody,
  });
}

export async function DELETE(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const { userId: _u1, user_id: _u2, ...cleanBody } = body || {};
  return forwardAuthenticatedRequest(request, "/api/v1/notifications/subscriptions", {
    method: "DELETE",
    body: cleanBody,
  });
}
