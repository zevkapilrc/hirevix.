import { NextRequest, NextResponse } from "next/server";
import { forwardAuthenticatedRequest } from "@/src/lib/server/proxyBackend";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const notificationId = body?.notificationId;
  if (!notificationId || typeof notificationId !== "string") {
    return NextResponse.json({ success: false, error: "notificationId is required." }, { status: 400 });
  }
  return forwardAuthenticatedRequest(
    request,
    `/api/v1/notifications/${encodeURIComponent(notificationId)}/read`,
    { method: "PATCH" }
  );
}
