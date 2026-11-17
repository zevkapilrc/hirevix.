import { NextRequest, NextResponse } from "next/server";
import { NotificationRepository } from "@/src/lib/notifications/notificationRepository";
import { NotificationService } from "@/src/lib/notifications/notificationService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || "default_user";

    const notifications = NotificationRepository.getNotifications(userId);
    const unreadCount = notifications.filter((n) => !n.isRead).length;

    return NextResponse.json({
      success: true,
      notifications,
      unreadCount,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to fetch notifications" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = "default_user", type, title, message, actionUrl = "/dashboard", priority, channels, metadata } = body;

    if (!title || !message) {
      return NextResponse.json(
        { success: false, error: "Title and message are required." },
        { status: 400 }
      );
    }

    const result = await NotificationService.send({
      userId,
      type: type || "SYSTEM_ANNOUNCEMENT",
      title,
      message,
      actionUrl,
      priority: priority || "NORMAL",
      channels: channels || ["IN_APP", "PUSH"],
      metadata,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to send notification" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId = "default_user", notificationId, markAll } = body;

    if (markAll) {
      const count = NotificationRepository.markAllAsRead(userId);
      return NextResponse.json({ success: true, markedCount: count });
    }

    if (notificationId) {
      const success = NotificationRepository.markAsRead(notificationId, userId);
      return NextResponse.json({ success });
    }

    return NextResponse.json({ success: false, error: "Invalid action parameter" }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to update notification status" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId") || "default_user";
    const notificationId = searchParams.get("notificationId");

    if (!notificationId) {
      return NextResponse.json({ success: false, error: "notificationId required" }, { status: 400 });
    }

    const success = NotificationRepository.deleteNotification(notificationId, userId);
    return NextResponse.json({ success });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to delete notification" },
      { status: 500 }
    );
  }
}
