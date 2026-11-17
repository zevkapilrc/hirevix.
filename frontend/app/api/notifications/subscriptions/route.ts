import { NextRequest, NextResponse } from "next/server";
import { NotificationRepository } from "@/src/lib/notifications/notificationRepository";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || "default_user";

    const subscriptions = NotificationRepository.getSubscriptions(userId);
    return NextResponse.json({ success: true, subscriptions });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to fetch subscriptions" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = "default_user", endpoint, keys, deviceType = "Desktop", browser = "Chrome", os = "Windows" } = body;

    if (!endpoint || !keys?.p256dh || !keys?.auth) {
      return NextResponse.json(
        { success: false, error: "Push endpoint and encryption keys are required." },
        { status: 400 }
      );
    }

    const saved = NotificationRepository.saveSubscription({
      userId,
      endpoint,
      keys,
      deviceType,
      browser,
      os,
    });

    return NextResponse.json({ success: true, subscription: saved });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to save push subscription" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { endpoint } = body;

    if (!endpoint) {
      return NextResponse.json({ success: false, error: "Endpoint required" }, { status: 400 });
    }

    const success = NotificationRepository.deactivateSubscription(endpoint);
    return NextResponse.json({ success });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to deactivate subscription" },
      { status: 500 }
    );
  }
}
