"""
Hirevix Contact Us System - Contact Request Database Model
Stores visitor and candidate inquiries, support requests, enterprise leads, and billing tickets.
"""

from datetime import datetime
from typing import Dict, Any, Optional
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey,
    Index,
)
from ..database import Base


class ContactRequest(Base):
    __tablename__ = "contact_requests"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    reference_id = Column(String(32), unique=True, index=True, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    
    # Contact Information
    full_name = Column(String(150), nullable=False)
    email = Column(String(255), nullable=False, index=True)
    
    # Inquiry Classification
    # Exactly four verified categories:
    # 1. GENERAL (General Enquiries)
    # 2. TECHNICAL (Technical Support)
    # 3. BILLING (Billing & Payments)
    # 4. ENTERPRISE (Business & Enterprise)
    category = Column(String(64), nullable=False, index=True)
    subject = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    attachment_url = Column(String(500), nullable=True)
    
    # Lifecycle & Status
    # NEW | OPEN | IN_PROGRESS | WAITING_FOR_USER | RESOLVED | CLOSED
    status = Column(String(32), default="NEW", nullable=False, index=True)
    priority = Column(String(32), default="NORMAL", nullable=False)  # LOW | NORMAL | HIGH | URGENT
    
    # Internal Admin Handling (SUPER_ADMIN only)
    assigned_admin_id = Column(String(64), ForeignKey("admin_users.id"), nullable=True)
    internal_notes = Column(Text, nullable=True)
    
    # Telemetry
    ip_address = Column(String(64), nullable=True)
    user_agent = Column(String(255), nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)
    resolved_at = Column(DateTime, nullable=True)

    def to_dict(self) -> Dict[str, Any]:
        return {
            "id": self.id,
            "reference_id": self.reference_id,
            "user_id": self.user_id,
            "full_name": self.full_name,
            "email": self.email,
            "category": self.category,
            "subject": self.subject,
            "message": self.message,
            "attachment_url": self.attachment_url,
            "status": self.status,
            "priority": self.priority,
            "assigned_admin_id": self.assigned_admin_id,
            "internal_notes": self.internal_notes,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
            "resolved_at": self.resolved_at.isoformat() if self.resolved_at else None,
        }
