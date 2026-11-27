"""
Helix AI Persistent Conversation & Tool Audit Models.
Enforces strict user_id ownership for multi-turn career copilot continuity.
"""

from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship

from ..database import Base


class HelixConversation(Base):
    __tablename__ = "helix_conversations"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    title = Column(String(200), default="New Career Session")
    context_page = Column(String(120), nullable=True)
    target_role = Column(String(150), nullable=True)
    summary = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, index=True)

    messages = relationship(
        "HelixMessageRecord",
        back_populates="conversation",
        cascade="all, delete-orphan",
        order_by="HelixMessageRecord.created_at",
    )


class HelixMessageRecord(Base):
    __tablename__ = "helix_messages"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(
        String(64),
        ForeignKey("helix_conversations.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    role = Column(String(20), nullable=False)  # user | assistant
    content = Column(Text, nullable=False)
    intent = Column(String(64), nullable=True)
    confidence = Column(Float, default=0.85)
    evidence_json = Column(JSON, nullable=True)
    action_links_json = Column(JSON, nullable=True)
    proposed_change_json = Column(JSON, nullable=True)
    tool_suggestion_json = Column(JSON, nullable=True)
    provider = Column(String(64), nullable=True)
    model = Column(String(100), nullable=True)
    tokens_used = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    conversation = relationship("HelixConversation", back_populates="messages")


class HelixToolAudit(Base):
    __tablename__ = "helix_tool_audits"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    conversation_id = Column(String(64), nullable=True, index=True)
    tool_name = Column(String(100), nullable=False, index=True)
    arguments_json = Column(JSON, nullable=True)
    status = Column(String(32), default="executed")  # executed | rejected | pending_confirmation
    result_summary = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
