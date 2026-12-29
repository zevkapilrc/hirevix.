import { NextRequest } from "next/server";
import { forwardAuthenticatedRequest } from "@/src/lib/server/proxyBackend";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  return forwardAuthenticatedRequest(request, "/api/v1/notifications/preferences", {
    method: "GET",
  });
}

export async function PUT(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  // Strip any client-supplied userId/user_id before forwarding
  const { userId: _u1, user_id: _u2, ...cleanUpdates } = body || {};
  return forwardAuthenticatedRequest(request, "/api/v1/notifications/preferences", {
    method: "PUT",
    body: cleanUpdates,
  });
}
