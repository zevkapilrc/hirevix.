import {
  AppNotification,
  NotificationChannel,
  NotificationPriority,
  NotificationType,
  PushSubscriptionRecord,
} from "@/src/types/notifications";
import { NotificationRepository } from "./notificationRepository";
import { VAPID_KEYS } from "./vapidKeys";

// Lazy-load web-push to guarantee zero server crash if dependencies are loading
let webPushClient: any = null;
try {
  webPushClient = require("web-push");
  if (webPushClient && webPushClient.setVapidDetails) {
    webPushClient.setVapidDetails(
      VAPID_KEYS.subject,
      VAPID_KEYS.publicKey,
      VAPID_KEYS.privateKey
    );
  }
} catch (e) {
  // Web push will fallback gracefully
}

/**
 * Check if the current time falls within user's configured quiet hours
 */
function isQuietHours(
  quietHoursStart: string = "22:00",
  quietHoursEnd: string = "07:00",
  timezone: string = "Asia/Kolkata"
): boolean {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = formatter.format(now).split(":");
    const currentMinutes = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);

    const [startH, startM] = quietHoursStart.split(":").map((v) => parseInt(v, 10));
    const [endH, endM] = quietHoursEnd.split(":").map((v) => parseInt(v, 10));

    const startMinutes = startH * 60 + (startM || 0);
    const endMinutes = endH * 60 + (endM || 0);

    if (startMinutes > endMinutes) {
      // Crosses midnight, e.g. 22:00 -> 07:00
      return currentMinutes >= startMinutes || currentMinutes <= endMinutes;
    } else {
      return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
    }
  } catch {
    return false;
  }
}

export interface SendNotificationParams {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  actionUrl: string;
  priority?: NotificationPriority;
  channels?: NotificationChannel[];
  metadata?: Record<string, any>;
  bypassQuietHours?: boolean;
}

export const NotificationService = {
  /**
   * Main unified entry point for sending notifications across Push, In-App, and Email
   */
  async send(params: SendNotificationParams): Promise<{
    success: boolean;
    notification?: AppNotification;
    pushedDevicesCount: number;
    droppedReason?: string;
  }> {
    const {
      userId,
      type,
      title,
      message,
      actionUrl,
      priority = "NORMAL",
      channels = ["IN_APP", "PUSH"],
      metadata = {},
      bypassQuietHours = false,
    } = params;

    // 1. Fetch User Preferences
    const prefs = NotificationRepository.getPreferences(userId);

    // 2. Category Level Preference Validation
    if ((type.includes("JOB") || type === "DAILY_JOB_DIGEST") && !prefs.jobAlerts) {
      return { success: false, pushedDevicesCount: 0, droppedReason: "User disabled Job Alerts" };
    }
    if (type.includes("RESUME") && !prefs.resumeUpdates) {
      return { success: false, pushedDevicesCount: 0, droppedReason: "User disabled Resume Updates" };
    }
    if (
      (type === "CAREER_RECOMMENDATION" || type === "SKILL_GAP_UPDATE" || type === "GROWTH_PATH_UPDATE") &&
      !prefs.careerUpdates
    ) {
      return { success: false, pushedDevicesCount: 0, droppedReason: "User disabled Career Updates" };
    }
    if (type.includes("INTERVIEW") && !prefs.interviewReminders) {
      return { success: false, pushedDevicesCount: 0, droppedReason: "User disabled Interview Reminders" };
    }
    if ((type.includes("SUBSCRIPTION") || type.includes("PAYMENT")) && !prefs.subscriptionUpdates) {
      return { success: false, pushedDevicesCount: 0, droppedReason: "User disabled Subscription Updates" };
    }
    if (type === "REENGAGEMENT" && !prefs.reEngagement) {
      return { success: false, pushedDevicesCount: 0, droppedReason: "User disabled Re-engagement" };
    }

    // 3. Deduplication Check (Window: 30 minutes for identical type/title)
    const existing = NotificationRepository.getNotifications(userId);
    const recentDuplicate = existing.find(
      (n) =>
        n.type === type &&
        n.title === title &&
        Date.now() - new Date(n.sentAt).getTime() < 1000 * 60 * 30
    );

    if (recentDuplicate) {
      return { success: false, pushedDevicesCount: 0, droppedReason: "Deduplicated recent identical notification" };
    }

    // 4. Create In-App Notification Record
    const notification: AppNotification = {
      id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      userId,
      type,
      title,
      message,
      actionUrl,
      priority,
      channels,
      isRead: false,
      sentAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      metadata,
    };

    if (channels.includes("IN_APP")) {
      NotificationRepository.addNotification(notification);
    }

    // 5. Web Push Dispatch
    let pushedDevicesCount = 0;
    const shouldSendPush = channels.includes("PUSH") && prefs.pushEnabled;

    if (shouldSendPush) {
      const inQuietHours = isQuietHours(prefs.quietHoursStart, prefs.quietHoursEnd, prefs.timezone);

      if (inQuietHours && priority !== "CRITICAL" && !bypassQuietHours) {
        // Drop/Queue push during quiet hours to respect candidate sleep
        return {
          success: true,
          notification,
          pushedDevicesCount: 0,
          droppedReason: "Push skipped during quiet hours (saved to In-App)",
        };
      }

      const activeSubscriptions = NotificationRepository.getSubscriptions(userId);

      const pushPayload = JSON.stringify({
        id: notification.id,
        title,
        body: message,
        actionUrl,
        type,
        priority,
        icon: "/favicon.ico",
        badge: "/favicon.ico",
      });

      const pushPromises = activeSubscriptions.map(async (sub: PushSubscriptionRecord) => {
        if (!webPushClient) {
          pushedDevicesCount++;
          return;
        }

        try {
          const pushConfig = {
            endpoint: sub.endpoint,
            keys: {
              p256dh: sub.keys.p256dh,
              auth: sub.keys.auth,
            },
          };

          await webPushClient.sendNotification(pushConfig, pushPayload);
          pushedDevicesCount++;
        } catch (err: any) {
          // Status 410 or 404 indicates subscription expired/uninstalled in browser
          if (err.statusCode === 410 || err.statusCode === 404) {
            NotificationRepository.deactivateSubscription(sub.endpoint);
          }
        }
      });

      await Promise.allSettled(pushPromises);
    }

    return {
      success: true,
      notification,
      pushedDevicesCount,
    };
  },

  // ════════════════════════════════════════════════════════════════════════════
  // DOMAIN EVENT DISPATCHERS
  // ════════════════════════════════════════════════════════════════════════════

  async notifyResumeAnalysisComplete(userId: string, atsScore: number, candidateName: string) {
    return this.send({
      userId,
      type: "RESUME_ANALYSIS_COMPLETE",
      title: "📄 Resume Analysis Ready",
      message: `Your ATS audit is complete with a ${atsScore}/100 score. STAR metrics and recruiter scans are ready.`,
      actionUrl: "/resume-ai",
      priority: "NORMAL",
      metadata: { atsScore, candidateName },
    });
  },

  async notifyResumeAnalysisFailed(userId: string, reason?: string) {
    return this.send({
      userId,
      type: "RESUME_ANALYSIS_FAILED",
      title: "⚠️ Resume Analysis Needs Attention",
      message: reason || "We couldn't extract text from your document. Please verify your PDF format and retry.",
      actionUrl: "/resume-ai",
      priority: "HIGH",
    });
  },

  async notifyJobMatches(userId: string, matchCount: number, targetRole: string, domainStream?: string) {
    return this.send({
      userId,
      type: "NEW_JOB_MATCH",
      title: `💼 ${matchCount} New Verified Roles Match Your Stack`,
      message: `${matchCount} new ${targetRole} positions in ${domainStream || "your sector"} match your verified skills.`,
      actionUrl: `/jobs?q=${encodeURIComponent(targetRole)}`,
      priority: "NORMAL",
      metadata: { matchCount, targetRole, domainStream },
    });
  },

  async notifyCareerRecommendationUpdated(userId: string, newTrackName: string) {
    return this.send({
      userId,
      type: "CAREER_RECOMMENDATION",
      title: "🎯 Career Radar Blueprint Updated",
      message: `Hirevix. identified a strong growth pathway: "${newTrackName}". View your 90-day milestone guide.`,
      actionUrl: "/career-path",
      priority: "NORMAL",
      metadata: { newTrackName },
    });
  },

  async notifySkillGapDetected(userId: string, missingSkill: string, targetRole: string) {
    return this.send({
      userId,
      type: "SKILL_GAP_UPDATE",
      title: `📈 Skill Gap Detected for ${targetRole}`,
      message: `Adding practical experience in "${missingSkill}" can significantly boost your interview shortlist rate.`,
      actionUrl: "/career-path",
      priority: "NORMAL",
      metadata: { missingSkill, targetRole },
    });
  },

  async notifyInterviewReady(userId: string, targetRole: string) {
    return this.send({
      userId,
      type: "INTERVIEW_READY",
      title: "🎤 Practice Your AI Mock Interview",
      message: `Simulate a 10-minute real-time technical & behavioral session for ${targetRole}.`,
      actionUrl: "/interview",
      priority: "NORMAL",
      metadata: { targetRole },
    });
  },

  async notifyPaymentVerified(userId: string, planName: string = "Pro") {
    return this.send({
      userId,
      type: "PAYMENT_VERIFIED",
      title: `🎉 Welcome to Hirevix. ${planName}!`,
      message: `Your ${planName} subscription is active. Unlimited ATS audits, Career Radar & AI Arena are unlocked.`,
      actionUrl: "/dashboard",
      priority: "HIGH",
      bypassQuietHours: true,
    });
  },

  async notifyPaymentSubmitted(userId: string) {
    return this.send({
      userId,
      type: "PAYMENT_RECEIVED",
      title: "💳 Payment Submitted for Verification",
      message: "Your transaction details were received. We are verifying your Pro activation.",
      actionUrl: "/pricing",
      priority: "NORMAL",
    });
  },

  async notifySubscriptionExpiring(userId: string, daysLeft: number) {
    return this.send({
      userId,
      type: "SUBSCRIPTION_EXPIRING",
      title: `⏳ Hirevix. Pro Renews in ${daysLeft} Days`,
      message: "Keep your AI Career Operating System, verified radars, and resume optimizers active.",
      actionUrl: "/pricing",
      priority: "HIGH",
      metadata: { daysLeft },
    });
  },

  async notifyProfileIncomplete(userId: string, completeness: number) {
    return this.send({
      userId,
      type: "PROFILE_INCOMPLETE",
      title: `⚡ Complete Your Profile (${completeness}% Done)`,
      message: "Adding your target roles and education stream unlocks hyper-accurate job matching.",
      actionUrl: "/profile",
      priority: "LOW",
    });
  },
};
