import { NextRequest, NextResponse } from "next/server";
import { NotificationRepository } from "@/src/lib/notifications/notificationRepository";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || "default_user";

    const preferences = NotificationRepository.getPreferences(userId);
    return NextResponse.json({ success: true, preferences });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to fetch notification preferences" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = "default_user", ...updates } = body;

    const updated = NotificationRepository.updatePreferences(userId, updates);
    return NextResponse.json({ success: true, preferences: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to update notification preferences" },
      { status: 500 }
    );
  }
}
