"""
Centralized AI Core 2.0 API Router (`/api/v1/ai`).
All frontend Next.js API routes and internal AI consumers invoke this unified backend endpoint
instead of holding raw keys or issuing direct provider calls.
"""

import time
from collections import defaultdict, deque
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Depends, Header, HTTPException, Request
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..core.entitlements import resolve_user_from_request
from ..database import get_db
from ..services.ai_core import ai_core_gateway, ai_evaluation_suite
from ..services.ai_core.types import AIRequest, OperatingMode, ProviderName

router = APIRouter()

_RATE_BUCKETS: Dict[str, deque] = defaultdict(deque)
_RATE_WINDOW_SEC = 60.0
_AUTH_LIMIT_PER_MIN = 30
_ANON_LIMIT_PER_MIN = 6


def _enforce_ai_rate_limit(key: str, limit: int) -> None:
    now = time.monotonic()
    if len(_RATE_BUCKETS) > 4096:
        stale = [k for k, q in _RATE_BUCKETS.items() if not q or now - q[-1] > _RATE_WINDOW_SEC]
        for k in stale:
            _RATE_BUCKETS.pop(k, None)
    bucket = _RATE_BUCKETS[key]
    while bucket and now - bucket[0] > _RATE_WINDOW_SEC:
        bucket.popleft()
    if len(bucket) >= limit:
        raise HTTPException(
            status_code=429,
            detail="Rate limit exceeded. Please wait a minute before retrying.",
        )
    bucket.append(now)


class AICoreExecutePayload(BaseModel):
    task_id: str = Field(..., min_length=2, max_length=100)
    prompt: str = Field(..., min_length=1, max_length=32000)
    system_instruction: Optional[str] = None
    mode: Optional[str] = None
    preferred_provider: Optional[str] = None
    expect_json: Optional[bool] = None
    expected_keys: Optional[List[str]] = None
    source_evidence_text: Optional[str] = None
    temperature: Optional[float] = None
    max_tokens: Optional[int] = None
    timeout_seconds: Optional[float] = None
    bypass_cache: bool = False
    include_user_context: bool = False
    client_context: Optional[Dict[str, Any]] = None


class AIFeedbackPayload(BaseModel):
    trace_id: str = Field(..., min_length=2, max_length=100)
    task_id: str = Field(default="general", max_length=100)
    rating: int = Field(..., ge=-1, le=5)
    comment: str = Field(default="", max_length=500)


@router.get("/health")
async def get_ai_core_health():
    """Return live Gemini & Groq health, circuit breakers, quota ledger, and registered task count."""
    return {
        "status": "operational",
        "providers": ai_core_gateway.providers.get_health_summary(),
        "quota": ai_core_gateway.quota.get_snapshot(),
        "routing_policies": ai_core_gateway.router.get_policy_state(),
        "registered_tasks": len(ai_core_gateway.tasks.list_tasks()),
    }


@router.get("/tasks")
async def list_registered_ai_tasks():
    """Return all registered AI tasks and their active routing metadata."""
    return {"tasks": ai_core_gateway.tasks.list_tasks()}


@router.get("/evaluate")
async def run_ai_quality_evaluation(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Run automated deterministic AI quality, security, and calibration gates."""
    _ = resolve_user_from_request(db, authorization=authorization)
    return ai_evaluation_suite.run_all_gates()


@router.post("/execute")
async def execute_ai_core_task(
    payload: AICoreExecutePayload,
    request: Request,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Unified execution endpoint routing through Gemini x Groq AI Core 2.0."""
    user = resolve_user_from_request(db, authorization=authorization)
    is_authenticated = bool(user and getattr(user, "id", None))
    user_id = str(user.id) if is_authenticated else "anonymous"
    client_ip = (request.client.host if request.client else "unknown")
    _enforce_ai_rate_limit(
        key=f"user:{user_id}" if is_authenticated else f"ip:{client_ip}",
        limit=_AUTH_LIMIT_PER_MIN if is_authenticated else _ANON_LIMIT_PER_MIN,
    )

    parsed_mode: Optional[OperatingMode] = None
    if payload.mode:
        try:
            parsed_mode = OperatingMode(payload.mode.strip().lower())
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Invalid AI operating mode '{payload.mode}'.")

    parsed_provider: Optional[ProviderName] = None
    if payload.preferred_provider:
        try:
            parsed_provider = ProviderName(payload.preferred_provider.strip().lower())
        except ValueError:
            raise HTTPException(status_code=400, detail=f"Invalid preferred_provider '{payload.preferred_provider}'.")

    enriched_prompt = payload.prompt
    if payload.include_user_context and user is not None:
        ctx = ai_core_gateway.context.build_user_context(
            db=db,
            user=user,
            client_context=payload.client_context,
        )
        enriched_prompt = (
            f"VERIFIED USER CONTEXT (Isolated): target_role={ctx.get('target_role')}, "
            f"ats_score={ctx.get('ats_score')}, verified_skills={', '.join(ctx.get('verified_skills', [])[:10])}\n\n"
            f"{payload.prompt}"
        )

    res = await ai_core_gateway.execute(
        AIRequest(
            task_id=payload.task_id,
            prompt=enriched_prompt,
            system_instruction=payload.system_instruction,
            mode=parsed_mode,
            preferred_provider=parsed_provider,
            expect_json=payload.expect_json,
            expected_keys=payload.expected_keys,
            source_evidence_text=payload.source_evidence_text,
            user_id=user_id,
            temperature=payload.temperature,
            max_tokens=payload.max_tokens,
            timeout_seconds=payload.timeout_seconds,
            bypass_cache=payload.bypass_cache,
        )
    )

    if res.service_unavailable:
        return {
            "success": False,
            "service_unavailable": True,
            "error": res.error_message or "AI providers temporarily unavailable.",
            "data": None,
            "meta": res.to_metadata_dict(),
        }

    return {
        "success": res.success,
        "service_unavailable": False,
        "data": res.data,
        "raw_text": res.raw_text,
        "meta": res.to_metadata_dict(),
    }


@router.post("/feedback")
async def submit_ai_feedback(
    payload: AIFeedbackPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Store user quality feedback associated with an AI Core execution trace."""
    user = resolve_user_from_request(db, authorization=authorization)
    user_id = str(user.id) if user and getattr(user, "id", None) else "anonymous"
    saved = ai_core_gateway.observability.record_feedback(
        trace_id=payload.trace_id,
        task_id=payload.task_id,
        rating=payload.rating,
        comment=payload.comment,
        user_id=user_id,
    )
    return {"success": True, "feedback": saved}


class MultimodalOCRPayload(BaseModel):
    base64_data: str = Field(..., min_length=16)
    mime_type: str = Field(default="application/pdf")


@router.post("/ocr")
async def multimodal_ocr_extract(
    payload: MultimodalOCRPayload,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Centralized multimodal Vision/PDF OCR extraction routed through AI Core 2.0."""
    import base64

    user = resolve_user_from_request(db, authorization=authorization)
    user_id = str(user.id) if user and getattr(user, "id", None) else "anonymous"

    try:
        raw_bytes = base64.b64decode(payload.base64_data)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid base64 document payload.")

    prompt = (
        "You are a high-precision document OCR and layout extraction engine.\n"
        "Extract ALL text from this resume image or document verbatim.\n"
        "Preserve complete section headers, full candidate names, contact details, dates, companies, "
        "education credentials, skills, project descriptions, and bullet points.\n"
        "Never hallucinate or summarize. Return only the verbatim extracted text."
    )
    res = await ai_core_gateway.execute(
        AIRequest(
            task_id="resume_parsing_ocr",
            prompt=prompt,
            expect_json=False,
            multimodal_bytes=raw_bytes,
            multimodal_mime=payload.mime_type,
            user_id=user_id,
            timeout_seconds=25.0,
        )
    )
    return {
        "success": res.success,
        "text": str(res.data).strip() if res.success and res.data else "",
        "meta": res.to_metadata_dict(),
    }
