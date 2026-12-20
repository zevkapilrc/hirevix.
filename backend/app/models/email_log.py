"""
SQLAlchemy Data Models for Hirevix Centralized Resend Email Infrastructure.
Tracks email delivery states (QUEUED, SENT, DELIVERED, DELAYED, BOUNCED, FAILED, COMPLAINED),
idempotency keys, webhook event deduplication, and recipient suppressions/marketing unsubscribes.
"""

from datetime import datetime
from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    Text,
    Index,
)
from ..database import Base


class EmailLog(Base):
    __tablename__ = "email_logs"

    id = Column(String(64), primary_key=True, index=True)
    idempotency_key = Column(String(160), unique=True, nullable=True, index=True)
    email_type = Column(String(64), nullable=False, index=True)
    category = Column(String(32), nullable=False, default="TRANSACTIONAL", index=True)  # AUTH, PAYMENT, RESUME, SUPPORT, ADMIN, CAREER, MARKETING
    recipient_email = Column(String(255), nullable=False, index=True)
    recipient_user_id = Column(String(64), nullable=True, index=True)
    subject = Column(String(255), nullable=False)
    status = Column(String(24), nullable=False, default="QUEUED", index=True)  # QUEUED, SENT, DELIVERED, DELAYED, BOUNCED, FAILED, COMPLAINED, SUPPRESSED
    provider = Column(String(32), nullable=False, default="resend")
    provider_message_id = Column(String(128), nullable=True, index=True)
    attempt_count = Column(Integer, nullable=False, default=0)
    failure_reason = Column(Text, nullable=True)
    related_entity_type = Column(String(48), nullable=True)
    related_entity_id = Column(String(96), nullable=True, index=True)
    meta_json = Column(Text, nullable=True)  # Safe non-sensitive metadata (never tokens/secrets/body)

    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    sent_at = Column(DateTime, nullable=True)
    delivered_at = Column(DateTime, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    __table_args__ = (
        Index("ix_email_logs_type_status", "email_type", "status"),
        Index("ix_email_logs_recipient_created", "recipient_email", "created_at"),
    )

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "email_type": self.email_type,
            "category": self.category,
            "recipient_email": self.recipient_email,
            "recipient_user_id": self.recipient_user_id,
            "subject": self.subject,
            "status": self.status,
            "provider": self.provider,
            "provider_message_id": self.provider_message_id,
            "attempt_count": self.attempt_count,
            "failure_reason": self.failure_reason,
            "related_entity_type": self.related_entity_type,
            "related_entity_id": self.related_entity_id,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "sent_at": self.sent_at.isoformat() if self.sent_at else None,
            "delivered_at": self.delivered_at.isoformat() if self.delivered_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }


class EmailSuppression(Base):
    __tablename__ = "email_suppressions"

    id = Column(Integer, primary_key=True, autoincrement=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    hard_bounced = Column(Boolean, default=False, nullable=False)
    complained = Column(Boolean, default=False, nullable=False)
    marketing_unsubscribed = Column(Boolean, default=False, nullable=False)
    reason = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)


class EmailWebhookEvent(Base):
    __tablename__ = "email_webhook_events"

    id = Column(Integer, primary_key=True, autoincrement=True)
    svix_id = Column(String(128), unique=True, nullable=False, index=True)
    event_type = Column(String(64), nullable=False, index=True)
    provider_message_id = Column(String(128), nullable=True, index=True)
    processed_at = Column(DateTime, default=datetime.utcnow, nullable=False)
