export type NotificationChannel = "PUSH" | "IN_APP" | "EMAIL";

export type NotificationType =
  | "RESUME_ANALYSIS_COMPLETE"
  | "RESUME_ANALYSIS_FAILED"
  | "NEW_JOB_MATCH"
  | "URGENT_JOB_MATCH"
  | "JOB_DEADLINE"
  | "DAILY_JOB_DIGEST"
  | "CAREER_RECOMMENDATION"
  | "SKILL_GAP_UPDATE"
  | "GROWTH_PATH_UPDATE"
  | "INTERVIEW_READY"
  | "INTERVIEW_REMINDER"
  | "INTERVIEW_RESULT"
  | "PAYMENT_RECEIVED"
  | "PAYMENT_VERIFIED"
  | "PAYMENT_REJECTED"
  | "SUBSCRIPTION_STARTED"
  | "SUBSCRIPTION_EXPIRING"
  | "SUBSCRIPTION_EXPIRED"
  | "PROFILE_INCOMPLETE"
  | "SYSTEM_ANNOUNCEMENT"
  | "FEATURE_UPDATE"
  | "REENGAGEMENT";

export type NotificationPriority = "LOW" | "NORMAL" | "HIGH" | "CRITICAL";

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  actionUrl: string;
  priority: NotificationPriority;
  channels: NotificationChannel[];
  isRead: boolean;
  sentAt: string;
  deliveredAt?: string;
  openedAt?: string;
  clickedAt?: string;
  createdAt: string;
  expiresAt?: string;
  metadata?: Record<string, any>;
}

export interface PushSubscriptionKeys {
  p256dh: string;
  auth: string;
}

export interface PushSubscriptionRecord {
  id: string;
  userId: string;
  endpoint: string;
  keys: PushSubscriptionKeys;
  deviceType: "Desktop" | "Laptop" | "Mobile" | "Tablet" | "Unknown";
  browser: string;
  os: string;
  createdAt: string;
  lastActiveAt: string;
  isActive: boolean;
}

export interface NotificationPreferences {
  userId: string;
  pushEnabled: boolean;
  emailEnabled: boolean;
  jobAlerts: boolean;
  jobDigest: boolean;
  jobDigestFrequency: "Instant" | "Daily" | "Weekly" | "Off";
  resumeUpdates: boolean;
  careerUpdates: boolean;
  interviewReminders: boolean;
  subscriptionUpdates: boolean;
  systemAnnouncements: boolean;
  reEngagement: boolean;
  quietHoursStart: string; // e.g. "22:00"
  quietHoursEnd: string;   // e.g. "07:00"
  preferredTime: string;   // e.g. "19:30"
  timezone: string;        // e.g. "Asia/Kolkata"
  minMatchScoreThreshold: number; // e.g. 80
  maxDailyJobAlerts: number;      // e.g. 3
  updatedAt: string;
}

export type InactivityState = "ACTIVE" | "AT_RISK" | "INACTIVE" | "DORMANT";

export interface UserActivityRecord {
  userId: string;
  lastLoginAt: string;
  lastSessionAt: string;
  lastJobViewAt?: string;
  lastResumeActivityAt?: string;
  lastInterviewActivityAt?: string;
  lastMeaningfulActionAt: string;
  lastActionType?: string;
  careerDomain?: string;
  targetRole?: string;
  inactivityState: InactivityState;
  reEngagementSentCount: number;
  lastReEngagementSentAt?: string;
  updatedAt: string;
}

export interface NotificationCampaign {
  id: string;
  title: string;
  message: string;
  actionUrl: string;
  targetAudience: "ALL" | "FREE" | "PRO" | "PRO_PLUS" | "INACTIVE_7D" | "INACTIVE_14D" | "DOMAIN_TECH" | "DOMAIN_HEALTH" | "DOMAIN_LEGAL";
  channels: NotificationChannel[];
  priority: NotificationPriority;
  scheduledAt?: string;
  sentAt?: string;
  recipientCount: number;
  deliveredCount: number;
  openedCount: number;
  clickedCount: number;
  status: "DRAFT" | "SCHEDULED" | "SENDING" | "COMPLETED" | "FAILED";
  createdBy: string;
  createdAt: string;
}

export interface NotificationAnalyticsSummary {
  totalSent: number;
  delivered: number;
  opened: number;
  clicked: number;
  deliveryRate: number;
  openRate: number;
  clickRate: number;
  activePushSubscribers: number;
  activeDevicesCount: number;
  categoryBreakdown: Record<string, number>;
  inactivityBreakdown: {
    activeUsers: number;
    atRisk7Days: number;
    inactive14Days: number;
    dormant30Days: number;
    reEngagedThisMonth: number;
  };
}
