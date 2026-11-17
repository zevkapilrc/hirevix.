import { NextRequest, NextResponse } from "next/server";
import { NotificationRepository } from "@/src/lib/notifications/notificationRepository";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { notificationId, event } = body;

    if (notificationId && event) {
      NotificationRepository.trackEvent(notificationId, event);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error?.message }, { status: 500 });
  }
}
