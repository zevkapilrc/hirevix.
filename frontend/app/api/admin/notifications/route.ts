import { NextRequest } from "next/server";
import { forwardAuthenticatedRequest } from "@/src/lib/server/proxyBackend";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  return forwardAuthenticatedRequest(request, "/api/v1/notifications/admin/stats", {
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  return forwardAuthenticatedRequest(request, "/api/v1/notifications/dispatch", {
    method: "POST",
    body,
  });
}
