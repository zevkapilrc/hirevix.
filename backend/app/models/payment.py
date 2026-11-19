"""
Hirevix Payment, Subscription, and Payment Audit Log SQLAlchemy Models
Provides structured, auditable persistence for UPI QR payments, UTR verification, and subscriptions.
"""

from datetime import datetime
from typing import Optional

from sqlalchemy import (
    Boolean,
    Column,
    Integer,
    String,
    Float,
    Text,
    DateTime,
    ForeignKey,
    JSON,
    Index,
)
from sqlalchemy.orm import relationship

from ..database import Base


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    
    # Unique Business Identifiers
    payment_id = Column(String(64), unique=True, index=True, nullable=False)
    order_id = Column(String(64), unique=True, index=True, nullable=False)
    
    # User Identity (Foreign Key & Denormalized metadata for immutable audit trails)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    user_name = Column(String(255), nullable=False)
    user_email = Column(String(255), nullable=False, index=True)
    
    # Plan & Financial Attributes
    plan_id = Column(String(64), nullable=False)       # e.g. "PRO_99", "PRO_199"
    selected_plan = Column(String(128), nullable=False) # e.g. "Pro", "Pro Advanced"
    amount = Column(Float, nullable=False)             # In INR
    currency = Column(String(10), default="INR", nullable=False)
    payment_method = Column(String(32), default="UPI", nullable=False)
    upi_id = Column(String(128), nullable=True)        # Merchant / Receiver UPI ID
    
    # Verification & Reference Attributes
    transaction_reference = Column(String(128), unique=True, index=True, nullable=True) # UTR number
    screenshot_path = Column(String(512), nullable=True) # Local filesystem storage path
    screenshot_url = Column(String(512), nullable=True)  # Authenticated API stream endpoint
    seats = Column(Integer, default=1, nullable=False)   # Multiplier for Enterprise seat billing
    expiry_at = Column(DateTime, nullable=True)          # Payment validity window (2 hours)
    action_required_note = Column(Text, nullable=True)   # Operator clarification request note
    
    # Lifecycle Statuses
    # payment_status: pending | submitted | action_required | verified | rejected | expired | cancelled
    payment_status = Column(String(32), default="pending", nullable=False, index=True)
    
    # verification_status: pending | action_required | approved | rejected
    verification_status = Column(String(32), default="pending", nullable=False, index=True)
    
    # Administrative Actions & Audit Data
    admin_note = Column(Text, nullable=True)
    verified_by = Column(String(255), nullable=True)   # Admin email / identifier
    verified_at = Column(DateTime, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    # Relationships
    user = relationship("User", back_populates="payments")

    def to_dict(self) -> dict:
        is_annual = "199" in str(self.plan_id) or "annual" in str(self.plan_id).lower() or "yearly" in str(self.plan_id).lower()
        billing_interval = "yearly" if is_annual else "monthly"
        duration_days = 365 if is_annual else 30
        formatted_status = self.payment_status.upper()
        if self.payment_status == "action_required" or self.verification_status == "action_required":
            formatted_status = "ACTION_REQUIRED"
        elif self.payment_status == "submitted" or (self.payment_status == "pending" and self.transaction_reference):
            formatted_status = "UNDER_REVIEW"

        return {
            "id": self.payment_id,
            "internal_id": self.id,
            "payment_id": self.payment_id,
            "order_id": self.order_id,
            "user_id": str(self.user_id),
            "user_name": self.user_name,
            "user_email": self.user_email,
            "plan_id": self.plan_id,
            "plan": self.selected_plan,
            "selected_plan": self.selected_plan,
            "billing_interval": billing_interval,
            "duration_days": duration_days,
            "amount": self.amount,
            "currency": self.currency,
            "payment_method": self.payment_method,
            "upi_id": self.upi_id,
            "transaction_reference": self.transaction_reference,
            "utr": self.transaction_reference,
            "screenshot_url": self.screenshot_url,
            "seats": self.seats or 1,
            "expiry_at": self.expiry_at.isoformat() if self.expiry_at else None,
            "action_required_note": self.action_required_note,
            "payment_status": self.payment_status,
            "verification_status": self.verification_status,
            "status": formatted_status,
            "admin_note": self.admin_note,
            "verified_by": self.verified_by,
            "verified_at": self.verified_at.isoformat() if self.verified_at else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "submitted_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }


class Subscription(Base):
    """
    Candidate Subscription Entity.
    Establishes the foundation for future entitlement management.
    (Restrictions and feature gates will be attached in a subsequent phase).
    """
    __tablename__ = "subscriptions"

    id = Column(Integer, primary_key=True, index=True)
    sub_id = Column(String(64), unique=True, index=True, nullable=False)
    
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    plan_id = Column(String(64), nullable=False)
    payment_id = Column(String(64), nullable=True, index=True) # Linked payment_id
    
    # status: ACTIVE | EXPIRED | CANCELLED
    status = Column(String(32), default="ACTIVE", nullable=False, index=True)
    seats = Column(Integer, default=1, nullable=False) # Multiplier for Enterprise seat billing
    
    started_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    expires_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User", back_populates="subscriptions")

    def to_dict(self) -> dict:
        return {
            "id": self.sub_id,
            "sub_id": self.sub_id,
            "user_id": str(self.user_id),
            "plan_id": self.plan_id,
            "payment_id": self.payment_id,
            "status": self.status,
            "seats": self.seats or 1,
            "started_at": self.started_at.isoformat() if self.started_at else None,
            "expires_at": self.expires_at.isoformat() if self.expires_at else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class PaymentAuditLog(Base):
    """
    Immutable Audit Log for Administrative Actions on Payments.
    Tracks: PAYMENT_APPROVED, PAYMENT_REJECTED, PAYMENT_VIEWED, PAYMENT_CREATED, PAYMENT_SUBMITTED.
    """
    __tablename__ = "payment_audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    log_id = Column(String(64), unique=True, index=True, nullable=False)
    admin_id = Column(String(255), nullable=False, index=True) # Admin email or user identifier
    action = Column(String(64), nullable=False, index=True)     # PAYMENT_APPROVED, PAYMENT_REJECTED, etc.
    target_type = Column(String(32), default="PAYMENT", nullable=False)
    target_id = Column(String(64), nullable=False, index=True) # payment_id
    details = Column(Text, nullable=True)
    metadata_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)

    def to_dict(self) -> dict:
        return {
            "id": self.log_id,
            "admin": self.admin_id,
            "action": self.action,
            "target_type": self.target_type,
            "target_id": self.target_id,
            "details": self.details,
            "metadata": self.metadata_json,
            "timestamp": self.created_at.isoformat() if self.created_at else None,
        }


class PaymentConfig(Base):
    """
    Official Payment Gateway & UPI Destination Configuration.
    Stores merchant UPI ID, payee display name, payment instructions,
    acceptance status, and official QR code asset.
    """
    __tablename__ = "payment_config"

    id = Column(Integer, primary_key=True)
    key = Column(String(64), unique=True, default="default", nullable=False, index=True)
    payee_name = Column(String(255), default="KAPIL DEV C", nullable=False)
    upi_id = Column(String(128), default="zevkapil@axl", nullable=False)
    currency = Column(String(10), default="INR", nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)  # Payment acceptance toggle
    qr_image_url = Column(String(512), nullable=True)          # Official merchant uploaded QR asset
    instructions = Column(Text, nullable=True)
    support_email = Column(String(255), default="support@hirevix.ai", nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    updated_by = Column(String(255), nullable=True)

    def to_dict(self) -> dict:
        return {
            "payee_name": self.payee_name,
            "upi_id": self.upi_id,
            "currency": self.currency,
            "is_active": self.is_active,
            "qr_image_url": self.qr_image_url,
            "instructions": self.instructions or "Scan the official UPI QR code with any UPI app (Google Pay, PhonePe, Paytm, BHIM) and enter the exact amount. Copy and paste the 12-digit UTR transaction reference number and upload the screenshot receipt below.",
            "support_email": self.support_email or "support@hirevix.ai",
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
            "updated_by": self.updated_by,
        }

