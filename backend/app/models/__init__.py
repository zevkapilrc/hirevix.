# Models package init — imports models so declarative Base creates all tables
from .user import User, OtpCode, UserProgress, Interview, Badge
from .resume import (
    Resume,
    ResumeVersion,
    ResumeAnalysis,
    ResumePolishHistory,
    BuilderATSReportHistory,
)
from .ats import ATSResult
from .career import CareerReport, JobMatch, SkillGapReport
from .interview import (
    InterviewReport, InterviewSession, InterviewQuestion,
    QuestionAttempt, AnswerEvaluation, QuestionRelationship,
    InterviewWeakness, InterviewStrength, InterviewFeedback,
    InterviewProfile, JobInterviewPlan, InterviewBlueprint,
    InterviewTopic, InterviewResource, InterviewProgress,
    ResumeClaim, ProjectInterviewProfile, InterviewMemory,
    InterviewAnswer, InterviewEvaluation,
)
from .career_profile import (
    CareerProfile,
    CareerGoal,
    SkillAssessment,
    LearningResource,
    UserLearningProgress,
    Application,
)
from .telemetry import UsageRecord, AuditEvent
from .payment import Payment, Subscription, PaymentAuditLog, PaymentConfig
from .admin_user import AdminUser, AdminAuditLog
from .career_intelligence_system import (
    PassportEvidence,
    CareerPassportConfig,
    CareerMission,
    CareerTwinTarget,
    TailoringSessionRecord,
)
from .application import JobApplication
from .notification import (
    Notification,
    NotificationDelivery,
    NotificationPreference,
    PushSubscription,
)
from .recommendation import (
    RecommendationItem,
    RecommendationFeedback,
    RecommendationPreferences,
)
from .contact import ContactRequest
from .master_profile import (
    UserMasterProfile,
    UserEducation,
    UserSkill,
    UserExperience,
    UserProject,
    UserCertification,
    UserPreference,
    OnboardingProgress,
    ProfileChangeLog,
)
from .career_activity import (
    CareerActivityEvent,
    JobAlertPreference,
    LearningRoadmapState,
)
from .email_log import (
    EmailLog,
    EmailSuppression,
    EmailWebhookEvent,
)
from .ecosystem import (
    JobListing,
    BackgroundTaskRun,
    CareerRoleCatalog,
    AdminSetting,
)

__all__ = [
    # User
    "User",
    "OtpCode",
    "UserProgress",
    "Interview",
    "Badge",
    # Resume
    "Resume",
    "ResumeVersion",
    "ResumeAnalysis",
    "ResumePolishHistory",
    "BuilderATSReportHistory",
    "ATSResult",
    # Career
    "CareerReport",
    "JobMatch",
    "SkillGapReport",
    # Interview Arena & Intelligence OS
    "InterviewReport",
    "InterviewSession",
    "InterviewQuestion",
    "QuestionAttempt",
    "AnswerEvaluation",
    "QuestionRelationship",
    "InterviewWeakness",
    "InterviewStrength",
    "InterviewFeedback",
    "InterviewProfile",
    "JobInterviewPlan",
    "InterviewBlueprint",
    "InterviewTopic",
    "InterviewResource",
    "InterviewProgress",
    "ResumeClaim",
    "ProjectInterviewProfile",
    "InterviewMemory",
    "InterviewAnswer",
    "InterviewEvaluation",
    # Career Profile (Universal)
    "CareerProfile",
    "CareerGoal",
    "SkillAssessment",
    "LearningResource",
    "UserLearningProgress",
    "Application",
    # Telemetry & Audit
    "UsageRecord",
    "AuditEvent",
    # Payments & Subscriptions
    "Payment",
    "Subscription",
    "PaymentAuditLog",
    # Application Tracker
    "JobApplication",
    # Career Intelligence System
    "PassportEvidence",
    "CareerPassportConfig",
    "CareerMission",
    "CareerTwinTarget",
    "TailoringSessionRecord",
    # Notification Intelligence System
    "Notification",
    "NotificationDelivery",
    "NotificationPreference",
    "PushSubscription",
    # Recommendation Intelligence Engine
    "RecommendationItem",
    "RecommendationFeedback",
    "RecommendationPreferences",
    # Contact Us System
    "ContactRequest",
    # Master User Profile & Onboarding System
    "UserMasterProfile",
    "UserEducation",
    "UserSkill",
    "UserExperience",
    "UserProject",
    "UserCertification",
    "UserPreference",
    "OnboardingProgress",
    "ProfileChangeLog",
    # Career OS Activity, Alerts & Learning Roadmap
    "CareerActivityEvent",
    "JobAlertPreference",
    "LearningRoadmapState",
    # Ecosystem Persistence (Jobs, Scheduler Runs, Roles Catalog, Settings)
    "JobListing",
    "BackgroundTaskRun",
    "CareerRoleCatalog",
    "AdminSetting",
]
