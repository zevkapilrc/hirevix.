"""
Hirevix Guest Access & Weekly Quota API Routes
Provides server-authoritative status and atomic consumption for the
5-activities-per-week guest experience.
"""

from typing import Optional
from fastapi import APIRouter, Header, Request
from pydantic import BaseModel

from ..core.guest_access import (
    BILLABLE_GUEST_ACTIVITIES,
    FREE_PUBLIC_ACTIVITIES,
    GUEST_WEEKLY_ACTIVITY_LIMIT,
    consume_guest_activity,
    get_guest_status,
)

router = APIRouter()


class GuestConsumeRequest(BaseModel):
    activity: str


def _resolve_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


@router.get("/status")
async def guest_activity_status(
    request: Request,
    x_guest_id: Optional[str] = Header(None),
):
    """Returns remaining weekly guest activities without exposing PII."""
    client_ip = _resolve_client_ip(request)
    status_info = get_guest_status(x_guest_id, client_ip)
    return {
        "success": True,
        **status_info,
        "billable_activities": sorted(BILLABLE_GUEST_ACTIVITIES),
        "free_public_activities": sorted(FREE_PUBLIC_ACTIVITIES),
        "policy": f"Guests can perform up to {GUEST_WEEKLY_ACTIVITY_LIMIT} activities per week before signing in.",
    }


@router.post("/consume")
async def guest_activity_consume(
    payload: GuestConsumeRequest,
    request: Request,
    x_guest_id: Optional[str] = Header(None),
):
    """Atomically consumes 1 guest activity credit; returns 401 when exhausted."""
    client_ip = _resolve_client_ip(request)
    result = consume_guest_activity(x_guest_id, client_ip, payload.activity)
    return {"success": True, **result}
