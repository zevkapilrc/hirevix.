import { NotificationRepository } from "./notificationRepository";
import { NotificationService } from "./notificationService";
import { InactivityState, UserActivityRecord } from "@/src/types/notifications";

export const ReEngagementEngine = {
  /**
   * Log a meaningful user activity event
   */
  trackActivity(
    userId: string,
    actionType: string,
    metadata?: { careerDomain?: string; targetRole?: string }
  ): UserActivityRecord {
    return NotificationRepository.recordUserAction(userId, actionType, metadata);
  },

  /**
   * Calculate inactivity state based on days since last action
   */
  calculateInactivityState(lastActionDate: string): InactivityState {
    const diffMs = Date.now() - new Date(lastActionDate).getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays <= 6) return "ACTIVE";
    if (diffDays <= 13) return "AT_RISK";
    if (diffDays <= 29) return "INACTIVE";
    return "DORMANT";
  },

  /**
   * Generate personalized, non-manipulative re-engagement content based on candidate profile
   */
  generateReEngagementContent(activity: UserActivityRecord): {
    title: string;
    message: string;
    actionUrl: string;
    tier: InactivityState;
  } | null {
    const state = this.calculateInactivityState(activity.lastMeaningfulActionAt);
    if (state === "ACTIVE") return null;

    const role = activity.targetRole || "Your Target Roles";
    const domain = activity.careerDomain || "Career Ecosystem";

    // ── 1. AT RISK (7-13 DAYS) ──────────────────────────────────────────────
    if (state === "AT_RISK") {
      return {
        tier: "AT_RISK",
        title: `💼 Fresh Verified ${role} Opportunities`,
        message: `We've detected new high-signal opportunities matching your verified ${domain} skill matrix.`,
        actionUrl: `/jobs?q=${encodeURIComponent(role)}`,
      };
    }

    // ── 2. INACTIVE (14-29 DAYS) ────────────────────────────────────────────
    if (state === "INACTIVE") {
      return {
        tier: "INACTIVE",
        title: `🎯 Updated Career Radar & Skill Blueprint`,
        message: `New market compensation benchmarks and 90-day growth milestones are ready for ${role}.`,
        actionUrl: "/career-path",
      };
    }

    // ── 3. DORMANT (30+ DAYS) ───────────────────────────────────────────────
    return {
      tier: "DORMANT",
      title: `📈 Your Hirevix. Career Radar Has Fresh Insights`,
      message: `Explore recent shifts in employer requirements and interview prep modules tailored to your background.`,
      actionUrl: "/dashboard",
    };
  },

  /**
   * Evaluate all registered users and dispatch smart re-engagement where appropriate
   */
  async runReEngagementBatch(): Promise<{
    evaluatedCount: number;
    dispatchedCount: number;
    skippedCount: number;
  }> {
    const allActivities = NotificationRepository.getAllUserActivities();
    let dispatchedCount = 0;
    let skippedCount = 0;

    const now = Date.now();

    for (const activity of allActivities) {
      const content = this.generateReEngagementContent(activity);
      if (!content) {
        skippedCount++;
        continue;
      }

      // Check re-engagement frequency limit (max 1 re-engagement per 7 days)
      if (activity.lastReEngagementSentAt) {
        const daysSinceLast = (now - new Date(activity.lastReEngagementSentAt).getTime()) / (1000 * 60 * 60 * 24);
        if (daysSinceLast < 7) {
          skippedCount++;
          continue;
        }
      }

      // Send personalized re-engagement
      const res = await NotificationService.send({
        userId: activity.userId,
        type: "REENGAGEMENT",
        title: content.title,
        message: content.message,
        actionUrl: content.actionUrl,
        priority: "NORMAL",
        metadata: {
          tier: content.tier,
          targetRole: activity.targetRole,
        },
      });

      if (res.success) {
        dispatchedCount++;
        activity.reEngagementSentCount = (activity.reEngagementSentCount || 0) + 1;
        activity.lastReEngagementSentAt = new Date().toISOString();
        activity.inactivityState = content.tier;
        NotificationRepository.recordUserAction(activity.userId, "REENGAGEMENT_SENT");
      } else {
        skippedCount++;
      }
    }

    return {
      evaluatedCount: allActivities.length,
      dispatchedCount,
      skippedCount,
    };
  },
};
