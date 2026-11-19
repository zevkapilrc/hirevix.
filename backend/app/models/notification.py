"""
SQLAlchemy Data Models for Hirevix Unified Notification Intelligence System.
Supports multi-channel lifecycle delivery tracking (IN_APP, PUSH, EMAIL),
persistent user preferences, push subscription device management, and domain idempotency.
"""

from datetime import datetime
from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    Text,
    ForeignKey,
    Index,
)
from sqlalchemy.orm import relationship
from ..database import Base


class Notification(Base):
    __tablename__ = "notifications"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(String(64), nullable=False, index=True)
    category = Column(String(32), nullable=False, index=True)  # CAREER, RESUME, INTERVIEW, JOBS, LEARNING, ACCOUNT, BILLING, SYSTEM
    type = Column(String(64), nullable=False, index=True)      # Specific event type (e.g. RESUME_ANALYSIS_COMPLETE)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    action_url = Column(String(512), nullable=False, default="/dashboard")
    priority = Column(String(16), nullable=False, default="NORMAL")  # LOW, NORMAL, HIGH, CRITICAL
    
    is_read = Column(Boolean, default=False, nullable=False, index=True)
    read_at = Column(DateTime, nullable=True)
    dismissed_at = Column(DateTime, nullable=True)
    expires_at = Column(DateTime, nullable=True)
    
    source_event_id = Column(String(128), nullable=True, index=True) # Domain idempotency key
    related_entity_type = Column(String(32), nullable=True)          # e.g. "resume", "job", "interview"
    related_entity_id = Column(String(64), nullable=True)
    
    meta_data = Column(Text, nullable=True) # JSON-encoded metadata
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)

    # Relationships
    deliveries = relationship("NotificationDelivery", back_populates="notification", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_notifications_user_created", "user_id", "created_at"),
        Index("ix_notifications_user_unread", "user_id", "is_read"),
    )


class NotificationDelivery(Base):
    __tablename__ = "notification_deliveries"

    id = Column(Integer, primary_key=True, autoincrement=True)
    notification_id = Column(String(64), ForeignKey("notifications.id", ondelete="CASCADE"), nullable=False, index=True)
    channel = Column(String(16), nullable=False)  # IN_APP, PUSH, EMAIL
    status = Column(String(24), nullable=False, default="CREATED", index=True) # CREATED, QUEUED, PROCESSING, DELIVERED, READ, FAILED, DISMISSED
    
    attempt_count = Column(Integer, default=0, nullable=False)
    provider_ref = Column(String(128), nullable=True)
    failure_reason = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    last_attempt_at = Column(DateTime, nullable=True)
    delivered_at = Column(DateTime, nullable=True)

    # Relationships
    notification = relationship("Notification", back_populates="deliveries")

    __table_args__ = (
        Index("ix_deliveries_notif_channel", "notification_id", "channel"),
        Index("ix_deliveries_status", "status"),
    )


class NotificationPreference(Base):
    __tablename__ = "notification_preferences"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(64), unique=True, nullable=False, index=True)
    
    push_enabled = Column(Boolean, default=True, nullable=False)
    email_enabled = Column(Boolean, default=False, nullable=False)
    in_app_enabled = Column(Boolean, default=True, nullable=False)
    
    # Category preferences
    job_alerts = Column(Boolean, default=True, nullable=False)
    resume_updates = Column(Boolean, default=True, nullable=False)
    career_updates = Column(Boolean, default=True, nullable=False)
    interview_reminders = Column(Boolean, default=True, nullable=False)
    learning_updates = Column(Boolean, default=True, nullable=False)
    subscription_updates = Column(Boolean, default=True, nullable=False)
    system_announcements = Column(Boolean, default=True, nullable=False)
    re_engagement = Column(Boolean, default=True, nullable=False)
    
    # Quiet hours
    quiet_hours_enabled = Column(Boolean, default=True, nullable=False)
    quiet_hours_start = Column(String(8), default="22:00", nullable=False)
    quiet_hours_end = Column(String(8), default="07:00", nullable=False)
    timezone = Column(String(64), default="Asia/Kolkata", nullable=False)
    
    # Frequency
    frequency = Column(String(16), default="Daily", nullable=False) # Instant, Daily, Weekly, Off
    privacy_mode = Column(String(16), default="FULL", nullable=False) # FULL or MASKED (generic on lock screen)
    
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class PushSubscription(Base):
    __tablename__ = "push_subscriptions"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(String(64), nullable=False, index=True)
    endpoint = Column(Text, nullable=False, unique=True)
    p256dh = Column(String(255), nullable=False)
    auth = Column(String(255), nullable=False)
    
    device_type = Column(String(32), default="Desktop", nullable=False) # Desktop, Mobile, Tablet, Unknown
    browser = Column(String(32), default="Browser", nullable=False)
    os = Column(String(32), default="OS", nullable=False)
    user_agent = Column(Text, nullable=True)
    
    is_active = Column(Boolean, default=True, nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    last_active_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    __table_args__ = (
        Index("ix_push_subs_user_active", "user_id", "is_active"),
    )
