import { NextRequest, NextResponse } from "next/server";
import { forwardAuthenticatedRequest } from "@/src/lib/server/proxyBackend";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  // Strip any client-supplied userId/email — FastAPI derives identity strictly from verified Bearer token
  const cleanParams = new URLSearchParams();
  for (const key of ["category", "unreadOnly", "limit", "offset"]) {
    const val = searchParams.get(key);
    if (val !== null) cleanParams.set(key, val);
  }
  return forwardAuthenticatedRequest(request, "/api/v1/notifications", {
    method: "GET",
    searchParams: cleanParams,
  });
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { notificationId, markAll } = body || {};

    if (markAll) {
      return forwardAuthenticatedRequest(request, "/api/v1/notifications/mark-all-read", {
        method: "POST",
      });
    }
    if (notificationId && typeof notificationId === "string") {
      return forwardAuthenticatedRequest(
        request,
        `/api/v1/notifications/${encodeURIComponent(notificationId)}/read`,
        { method: "PATCH" }
      );
    }
    return NextResponse.json(
      { success: false, error: "notificationId or markAll is required." },
      { status: 400 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || "Invalid request payload." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const notificationId = searchParams.get("notificationId");
  if (!notificationId) {
    return NextResponse.json(
      { success: false, error: "notificationId is required." },
      { status: 400 }
    );
  }
  return forwardAuthenticatedRequest(
    request,
    `/api/v1/notifications/${encodeURIComponent(notificationId)}`,
    { method: "DELETE" }
  );
}
