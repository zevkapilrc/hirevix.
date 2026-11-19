# HIREVIX CROSS-MODULE NOTIFICATION EVENTS
## Domain Event Dispatches, Trigger Conditions & Routing Registry

**Pillars Integrated:** Career, Resume, Interview, Jobs, Learning, Admin & Finance  
**Channel Matrix:** In-App, Push, Email  

---

## 1. Domain Event Registry

| Module | Event Name | Notification Type | Trigger Condition | Priority | Default Channels | Action Destination |
| :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| **Career** | `MILESTONE_COMPLETED` | `GROWTH_PATH_UPDATE` | Candidate checks off roadmap milestone in `CareerWorkspaceHub.tsx` | NORMAL | IN_APP, PUSH | `/career` |
| **Career** | `SKILL_PASSPORT_VERIFIED` | `CAREER_RECOMMENDATION` | New level unlocked or endorsement earned in Skill Passport | HIGH | IN_APP, PUSH | `/career?tab=passport` |
| **Resume** | `ATS_AUDIT_COMPLETED` | `RESUME_ANALYSIS_COMPLETE` | 28-point compliance audit completes in `/api/analyze-resume` | HIGH | IN_APP, PUSH, EMAIL | `/resume` |
| **Resume** | `ATS_AUDIT_FAILED` | `RESUME_ANALYSIS_FAILED` | Unparseable or corrupt document uploaded | HIGH | IN_APP | `/resume/analyze` |
| **Interview** | `SIMULATION_COMPLETED` | `INTERVIEW_RESULT` | Final round submitted in `MockInterviewWorkspace.tsx` | HIGH | IN_APP, PUSH | `/interview` |
| **Interview** | `PRACTICE_REMINDER` | `INTERVIEW_REMINDER` | Scheduled mock interview session reminder (30m prior) | HIGH | IN_APP, PUSH, EMAIL | `/interview` |
| **Jobs** | `STAGE_ADVANCED` | `NEW_JOB_MATCH` | Application moved in Kanban in `ApplicationTrackerWorkspace.tsx` | NORMAL | IN_APP, PUSH | `/jobs/tracker` |
| **Jobs** | `HIGH_MATCH_FOUND` | `URGENT_JOB_MATCH` | AI discovers job with > 85% match score | HIGH | IN_APP, PUSH | `/jobs` |
| **Jobs** | `DEADLINE_APPROACHING` | `JOB_DEADLINE` | Saved opportunity closing within 48 hours | HIGH | IN_APP, PUSH | `/jobs/tracker` |
| **Learning** | `MODULE_COMPLETED` | `SKILL_GAP_UPDATE` | Competency module finished in `useLearningStore.ts` | NORMAL | IN_APP, PUSH | `/learning` |
| **Learning** | `STUDY_PLAN_REMINDER` | `SKILL_GAP_UPDATE` | Weekly learning goal pace reminder | LOW | IN_APP | `/learning` |
| **Billing** | `PAYMENT_CONFIRMED` | `PAYMENT_VERIFIED` | Cashfree webhook or UTR verified by Finance Admin | CRITICAL | IN_APP, PUSH, EMAIL | `/account/billing` |
| **Billing** | `SUBSCRIPTION_RENEWAL` | `SUBSCRIPTION_STARTED` | Pro or Pro Plus plan activated | CRITICAL | IN_APP, PUSH, EMAIL | `/account/billing` |
| **Admin** | `BROADCAST_ALERT` | `SYSTEM_ANNOUNCEMENT` | Super Admin platform broadcast | HIGH | IN_APP, PUSH | `/dashboard` |

---

## 2. Event Payload Schema

```typescript
export interface DomainNotificationEvent {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  actionUrl: string;
  priority: "LOW" | "NORMAL" | "HIGH" | "CRITICAL";
  channels: ("IN_APP" | "PUSH" | "EMAIL")[];
  metadata?: {
    entityId?: string;
    entityType?: "job" | "resume" | "interview" | "course" | "order";
    matchScore?: number;
    stage?: string;
    provider?: string;
  };
}
```
