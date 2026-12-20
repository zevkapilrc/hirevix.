"""
Hirevix Helix AI — Complete Intelligence Router V3.0
Endpoints:
  POST   /api/v1/chatbot/query               — Grounded structured AI query + persistence
  POST   /api/v1/chatbot/stream              — SSE streaming response with final verified metadata
  GET    /api/v1/chatbot/conversations       — List authenticated user's persistent sessions
  POST   /api/v1/chatbot/conversations       — Create a new conversation
  GET    /api/v1/chatbot/conversations/{id}  — Retrieve messages (user-isolated)
  DELETE /api/v1/chatbot/conversations/{id}  — Delete conversation (user-isolated)
  POST   /api/v1/chatbot/tools/execute       — Execute schema-validated tool with confirmation
  GET    /api/v1/chatbot/usage               — Server-side plan & daily quota telemetry
  GET    /api/v1/chatbot/health              — Provider health & model diagnostics
"""

import asyncio
import json
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Request, status
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..core.auth_resolver import get_current_authenticated_user
from ..core.entitlements import (
    check_entitlement,
    record_entitlement_consumption,
    resolve_user_from_request,
)
from ..database import SessionLocal, get_db
from ..models.helix import HelixConversation
from ..models.user import User
from ..services.ai.ai_gateway import ai_gateway
from ..services.ai.cost_tracker import cost_tracker
from ..services.ai.helix_orchestrator import (
    append_conversation_turns,
    execute_helix_tool,
    get_or_create_conversation,
    run_helix_query,
)

router = APIRouter()


class HelixQueryRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000)
    context: Optional[Dict[str, Any]] = None
    conversation_id: Optional[str] = None
    history: Optional[List[Dict[str, str]]] = None


class CreateConversationRequest(BaseModel):
    title: Optional[str] = Field(default="New Career Session", max_length=200)
    context_page: Optional[str] = Field(default="/", max_length=120)
    target_role: Optional[str] = Field(default="Software Engineer", max_length=150)


class ExecuteToolRequest(BaseModel):
    tool_name: str = Field(..., min_length=2, max_length=100)
    arguments: Dict[str, Any] = Field(default_factory=dict)
    confirmed: bool = False
    conversation_id: Optional[str] = None


def _resolve_quota_identifier(user: Optional[User], request: Request) -> str:
    if user and getattr(user, "id", None):
        return str(user.id)
    client_host = request.client.host if request.client else "guest"
    return f"guest:{client_host}"


def _enforce_or_return_usage(db: Session, user: Optional[User], request: Request) -> Dict[str, Any]:
    ident = _resolve_quota_identifier(user, request)
    entitlement = check_entitlement(db, user, "helix_messages", user_identifier=ident)
    if not entitlement["allowed"]:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail={
                "error": "HELIX_QUOTA_EXCEEDED",
                "feature": "helix_messages",
                "state": entitlement["state"],
                "limit": entitlement["limit"],
                "used": entitlement["used"],
                "remaining": 0,
                "upgrade_required": True,
                "message": entitlement["message"],
            },
        )
    return entitlement


@router.post("/query")
async def helix_query(
    payload: HelixQueryRequest,
    request: Request,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = resolve_user_from_request(db, authorization=authorization)
    entitlement = _enforce_or_return_usage(db, user, request)
    ident = _resolve_quota_identifier(user, request)

    conv = None
    db_history: List[Dict[str, str]] = list(payload.history or [])
    if user:
        ctx = payload.context or {}
        conv = get_or_create_conversation(
            db=db,
            user=user,
            conversation_id=payload.conversation_id,
            initial_title=payload.message[:60],
            context_page=str(ctx.get("current_page") or "/"),
            target_role=str(ctx.get("target_role") or "Software Engineer"),
        )
        if conv and conv.messages:
            db_history = [{"role": m.role, "content": m.content} for m in conv.messages[-8:]]

    result = await run_helix_query(
        db=db,
        user=user,
        message=payload.message,
        client_context=payload.context,
        conversation_history=db_history,
    )

    if conv:
        append_conversation_turns(db, conv, payload.message, result)

    used_after = record_entitlement_consumption(user, "helix_messages", user_identifier=ident)
    limit = entitlement["limit"]
    remaining = 999999 if limit >= 999999 else max(0, limit - used_after)

    result["conversation_id"] = conv.id if conv else payload.conversation_id
    result["usage"] = {
        "state": entitlement["state"],
        "is_pro": entitlement["is_pro"],
        "limit": limit,
        "used": used_after,
        "remaining": remaining,
    }
    return result


@router.post("/stream")
async def helix_stream(
    payload: HelixQueryRequest,
    request: Request,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """SSE endpoint streaming grounded response tokens/chunks plus verified metadata."""
    user = resolve_user_from_request(db, authorization=authorization)
    entitlement = _enforce_or_return_usage(db, user, request)
    ident = _resolve_quota_identifier(user, request)

    conv_id: Optional[str] = None
    db_history: List[Dict[str, str]] = list(payload.history or [])
    user_id: Optional[int] = user.id if user and getattr(user, "id", None) else None
    if user_id is not None:
        ctx = payload.context or {}
        conv = get_or_create_conversation(
            db=db,
            user=user,
            conversation_id=payload.conversation_id,
            initial_title=payload.message[:60],
            context_page=str(ctx.get("current_page") or "/"),
            target_role=str(ctx.get("target_role") or "Software Engineer"),
        )
        if conv:
            conv_id = conv.id
            if conv.messages:
                db_history = [{"role": m.role, "content": m.content} for m in conv.messages[-8:]]
    elif payload.conversation_id:
        conv_id = payload.conversation_id

    quota_state = entitlement["state"]
    quota_is_pro = entitlement["is_pro"]
    quota_limit = entitlement["limit"]

    async def event_generator():
        yield f"data: {json.dumps({'type': 'status', 'text': 'Verifying profile context...'})}\n\n"
        with SessionLocal() as stream_db:
            stream_user = (
                stream_db.query(User).filter(User.id == user_id).first()
                if user_id is not None
                else None
            )
            stream_conv = (
                stream_db.query(HelixConversation)
                .filter(HelixConversation.id == conv_id, HelixConversation.user_id == user_id)
                .first()
                if (conv_id and user_id is not None)
                else None
            )
            result = await run_helix_query(
                db=stream_db,
                user=stream_user,
                message=payload.message,
                client_context=payload.context,
                conversation_history=db_history,
            )
            if stream_conv:
                append_conversation_turns(stream_db, stream_conv, payload.message, result)

            used_after = record_entitlement_consumption(None, "helix_messages", user_identifier=ident)
            remaining = 999999 if quota_limit >= 999999 else max(0, quota_limit - used_after)
            result["conversation_id"] = conv_id
            result["usage"] = {
                "state": quota_state,
                "is_pro": quota_is_pro,
                "limit": quota_limit,
                "used": used_after,
                "remaining": remaining,
            }

        reply = result.get("reply", "")
        words = reply.split(" ")
        chunk_size = 5
        for i in range(0, len(words), chunk_size):
            chunk = (" " if i > 0 else "") + " ".join(words[i : i + chunk_size])
            yield f"data: {json.dumps({'type': 'chunk', 'text': chunk})}\n\n"
            await asyncio.sleep(0.015)

        yield f"data: {json.dumps({'type': 'done', 'payload': result})}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@router.get("/conversations")
def list_conversations(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(HelixConversation)
        .filter(HelixConversation.user_id == user.id)
        .order_by(HelixConversation.updated_at.desc())
        .limit(25)
        .all()
    )
    return {
        "conversations": [
            {
                "id": c.id,
                "title": c.title,
                "context_page": c.context_page,
                "target_role": c.target_role,
                "message_count": len(c.messages),
                "updated_at": c.updated_at.isoformat() if c.updated_at else None,
            }
            for c in rows
        ]
    }


@router.post("/conversations")
def create_conversation(
    payload: CreateConversationRequest,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    conv = get_or_create_conversation(
        db=db,
        user=user,
        conversation_id=None,
        initial_title=payload.title or "New Career Session",
        context_page=payload.context_page or "/",
        target_role=payload.target_role or "Software Engineer",
    )
    return {
        "id": conv.id,
        "title": conv.title,
        "context_page": conv.context_page,
        "target_role": conv.target_role,
        "messages": [],
    }


@router.get("/conversations/{conversation_id}")
def get_conversation(
    conversation_id: str,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    conv = (
        db.query(HelixConversation)
        .filter(HelixConversation.id == conversation_id, HelixConversation.user_id == user.id)
        .first()
    )
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found.")
    return {
        "id": conv.id,
        "title": conv.title,
        "context_page": conv.context_page,
        "target_role": conv.target_role,
        "messages": [
            {
                "id": f"db-{m.id}",
                "role": m.role,
                "content": m.content,
                "intent": m.intent,
                "confidence": m.confidence,
                "evidence": m.evidence_json,
                "action_links": m.action_links_json,
                "proposed_change": m.proposed_change_json,
                "tool_suggestion": m.tool_suggestion_json,
                "timestamp": m.created_at.isoformat() if m.created_at else None,
            }
            for m in conv.messages
        ],
    }


@router.delete("/conversations/{conversation_id}")
def delete_conversation(
    conversation_id: str,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    conv = (
        db.query(HelixConversation)
        .filter(HelixConversation.id == conversation_id, HelixConversation.user_id == user.id)
        .first()
    )
    if not conv:
        raise HTTPException(status_code=404, detail="Conversation not found.")
    db.delete(conv)
    db.commit()
    return {"deleted": True, "conversation_id": conversation_id}


@router.post("/tools/execute")
async def execute_tool_endpoint(
    payload: ExecuteToolRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = resolve_user_from_request(db, authorization=authorization)
    try:
        res = await execute_helix_tool(
            db=db,
            user=user,
            tool_name=payload.tool_name,
            arguments=payload.arguments,
            confirmed=payload.confirmed,
            conversation_id=payload.conversation_id,
        )
        return res
    except PermissionError as pe:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=str(pe))
    except ValueError as ve:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(ve))


@router.get("/usage")
def get_helix_usage(
    request: Request,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = resolve_user_from_request(db, authorization=authorization)
    ident = _resolve_quota_identifier(user, request)
    entitlement = check_entitlement(db, user, "helix_messages", user_identifier=ident)
    return {
        "entitlement": entitlement,
        "ai_telemetry": cost_tracker.get_summary_metrics(),
    }


@router.get("/health")
def get_helix_health():
    return {
        "status": "operational",
        "version": "3.0",
        "providers": ai_gateway.get_provider_health(),
    }


@router.get("/test")
def helix_test():
    return {
        "message": "Helix AI Complete Intelligence Router V3.0 active.",
        "version": "3.0",
        "providers": ai_gateway.get_provider_health(),
    }
