"""
Hirevix Admin User & Immutable System-Wide Audit Log Models
Provides persistence for platform administrators, mandatory 2FA, rate-limiting lockout, and audit trails.
"""

from datetime import datetime
from typing import Optional, Dict, Any
from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    DateTime,
    Text,
    JSON,
    Index,
)
from ..database import Base


class AdminUser(Base):
    __tablename__ = "admin_users"

    id = Column(String(64), primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    name = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(32), default="SUPER_ADMIN", nullable=False)  # Exactly two roles: SUPER_ADMIN, FINANCE_ADMIN
    
    # Mandatory 2FA Attributes
    totp_secret = Column(String(128), nullable=True)
    otp_code = Column(String(16), nullable=True)
    otp_expires_at = Column(DateTime, nullable=True)
    
    # Rate Limiting & Account Security
    failed_login_attempts = Column(Integer, default=0, nullable=False)
    locked_until = Column(DateTime, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)
    
    # Session & Access Telemetry
    last_login_at = Column(DateTime, nullable=True)
    last_login_ip = Column(String(64), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    def is_locked(self) -> bool:
        if self.locked_until and datetime.utcnow() < self.locked_until:
            return True
        return False

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "email": self.email,
            "name": self.name,
            "role": self.role,
            "is_active": self.is_active,
            "failed_login_attempts": self.failed_login_attempts,
            "is_locked": self.is_locked(),
            "locked_until": self.locked_until.isoformat() if self.locked_until else None,
            "last_login_at": self.last_login_at.isoformat() if self.last_login_at else None,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class AdminAuditLog(Base):
    """
    Immutable System-Wide Administrative Audit Log
    Records every administrative action, including login attempts (success/fail),
    sensitive data views, and before/after diffs for changes to subscriptions,
    payments, roles, users, and platform settings.
    """
    __tablename__ = "admin_audit_logs"

    id = Column(String(64), primary_key=True, index=True)
    admin_email = Column(String(255), index=True, nullable=False)
    action = Column(String(64), index=True, nullable=False)
    target_type = Column(String(64), nullable=False)
    target_id = Column(String(64), nullable=True, index=True)
    details = Column(Text, nullable=True)
    before_state = Column(JSON, nullable=True)
    after_state = Column(JSON, nullable=True)
    ip_address = Column(String(64), nullable=True)
    user_agent = Column(String(255), nullable=True)
    status = Column(String(32), default="SUCCESS", nullable=False)  # SUCCESS | FAILED | BLOCKED
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "admin": self.admin_email,
            "action": self.action,
            "target_type": self.target_type,
            "target_id": self.target_id,
            "details": self.details,
            "before_state": self.before_state,
            "after_state": self.after_state,
            "ip_address": self.ip_address,
            "user_agent": self.user_agent,
            "status": self.status,
            "timestamp": self.created_at.isoformat() if self.created_at else None,
        }
