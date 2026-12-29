"""
FastAPI Route Handlers for Hirevix Notification Intelligence System.
Supports user notifications, preferences, device management, Web Push subscriptions,
domain event dispatching, and administrative delivery telemetry.
"""

import hmac
import os
from fastapi import APIRouter, Depends, HTTPException, Query, Request, WebSocket, WebSocketDisconnect, status
from sqlalchemy.orm import Session
from typing import Optional, Dict, Any, List
from pydantic import BaseModel, Field

from ..database import get_db
from ..models.user import User
from ..services.notification_service import NotificationService
from ..core.admin_auth import require_admin_role, AdminRole
from ..core.auth_resolver import get_current_authenticated_user


def _verified_notif_uid(user: User) -> str:
    return str(user.firebase_uid or user.id)

router = APIRouter()


# ── Pydantic Request & Response Schemas ────────────────────────────────────────

class NotificationDispatchPayload(BaseModel):
    userId: str = Field(..., description="Target user identifier")
    category: str = Field("CAREER", description="Category: CAREER, RESUME, INTERVIEW, JOBS, LEARNING, ACCOUNT, BILLING, SYSTEM")
    type: str = Field(..., description="Specific event type code")
    title: str = Field(..., min_length=1, max_length=255)
    message: str = Field(..., min_length=1)
    actionUrl: str = Field("/dashboard", description="Deep link")
    priority: str = Field("NORMAL", description="LOW, NORMAL, HIGH, CRITICAL")
    channels: Optional[List[str]] = Field(default=["IN_APP", "PUSH"])
    sourceEventId: Optional[str] = None
    relatedEntityType: Optional[str] = None
    relatedEntityId: Optional[str] = None
    metadata: Optional[Dict[str, Any]] = None
    bypassQuietHours: bool = False


class PreferencesUpdatePayload(BaseModel):
    push_enabled: Optional[bool] = None
    email_enabled: Optional[bool] = None
    in_app_enabled: Optional[bool] = None
    job_alerts: Optional[bool] = None
    resume_updates: Optional[bool] = None
    career_updates: Optional[bool] = None
    interview_reminders: Optional[bool] = None
    learning_updates: Optional[bool] = None
    subscription_updates: Optional[bool] = None
    system_announcements: Optional[bool] = None
    re_engagement: Optional[bool] = None
    quiet_hours_enabled: Optional[bool] = None
    quiet_hours_start: Optional[str] = None
    quiet_hours_end: Optional[str] = None
    timezone: Optional[str] = None
    frequency: Optional[str] = None
    privacy_mode: Optional[str] = None


class PushSubscriptionPayload(BaseModel):
    userId: str
    endpoint: str
    keys: Dict[str, str] = Field(..., description="p256dh and auth keys")
    deviceType: Optional[str] = "Desktop"
    browser: Optional[str] = "Browser"
    os: Optional[str] = "OS"
    userAgent: Optional[str] = None


class PushRevocationPayload(BaseModel):
    userId: str
    endpoint: str


# ── User Notification Endpoints ────────────────────────────────────────────────

@router.get("", response_model=Dict[str, Any])
def list_notifications(
    category: Optional[str] = Query(None, description="Filter category"),
    unreadOnly: bool = Query(False, description="Filter only unread"),
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Retrieve authenticated user's notifications list, unread counts, and priority markers."""
    return NotificationService.get_user_notifications(
        db, user_id=_verified_notif_uid(current_user), category=category, unread_only=unreadOnly, limit=limit, offset=offset
    )


@router.post("/dispatch", response_model=Dict[str, Any], status_code=status.HTTP_201_CREATED)
def dispatch_notification(
    payload: NotificationDispatchPayload,
    request: Request,
    db: Session = Depends(get_db),
):
    """Internal/Domain dispatch endpoint for cross-module notifications (requires internal secret or admin Bearer token)."""
    expected_secret = (
        os.getenv("INTERNAL_WEBHOOK_SECRET")
        or os.getenv("CASHFREE_SECRET_KEY")
        or os.getenv("JWT_SECRET")
        or ""
    ).strip()
    provided_secret = (request.headers.get("x-internal-secret") or "").strip()
    auth_header = (request.headers.get("authorization") or "").strip()

    authorized = False
    if expected_secret and provided_secret and hmac.compare_digest(provided_secret, expected_secret):
        authorized = True
    elif auth_header.lower().startswith("bearer "):
        try:
            from ..core.admin_auth import decode_admin_token
            token_data = decode_admin_token(auth_header.split(" ", 1)[1].strip())
            if token_data:
                authorized = True
        except Exception:
            authorized = False

    if not authorized:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Forbidden: notification dispatch requires internal secret or admin authentication.",
        )

    result = NotificationService.create_and_dispatch(
        db=db,
        user_id=payload.userId,
        category=payload.category,
        event_type=payload.type,
        title=payload.title,
        message=payload.message,
        action_url=payload.actionUrl,
        priority=payload.priority,
        channels=payload.channels,
        source_event_id=payload.sourceEventId,
        related_entity_type=payload.relatedEntityType,
        related_entity_id=payload.relatedEntityId,
        meta_data=payload.metadata,
        bypass_quiet_hours=payload.bypassQuietHours,
    )
    return result


@router.patch("/{notification_id}/read", response_model=Dict[str, Any])
def mark_notification_read(
    notification_id: str,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Mark a specific notification owned by the authenticated user as read."""
    success = NotificationService.mark_as_read(db, notification_id, _verified_notif_uid(current_user))
    if not success:
        raise HTTPException(status_code=404, detail="Notification not found")
    return {"success": True, "notificationId": notification_id, "status": "READ"}


@router.post("/mark-all-read", response_model=Dict[str, Any])
def mark_all_notifications_read(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Mark all unread notifications of the authenticated user as read."""
    count = NotificationService.mark_all_as_read(db, _verified_notif_uid(current_user))
    return {"success": True, "markedCount": count}


@router.delete("/{notification_id}", response_model=Dict[str, Any])
def dismiss_notification(
    notification_id: str,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Dismiss/soft-delete a notification owned by the authenticated user."""
    success = NotificationService.dismiss_notification(db, notification_id, _verified_notif_uid(current_user))
    if not success:
        raise HTTPException(status_code=404, detail="Notification not found")
    return {"success": True, "notificationId": notification_id, "status": "DISMISSED"}


# ── User Preferences Endpoints ─────────────────────────────────────────────────

@router.get("/preferences", response_model=Dict[str, Any])
def get_preferences(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Retrieve authenticated user's notification channels, categories, quiet hours and frequency preferences."""
    prefs = NotificationService.get_or_create_preferences(db, _verified_notif_uid(current_user))
    return {
        "success": True,
        "preferences": {
            "userId": prefs.user_id,
            "pushEnabled": prefs.push_enabled,
            "emailEnabled": prefs.email_enabled,
            "inAppEnabled": prefs.in_app_enabled,
            "jobAlerts": prefs.job_alerts,
            "resumeUpdates": prefs.resume_updates,
            "careerUpdates": prefs.career_updates,
            "interviewReminders": prefs.interview_reminders,
            "learningUpdates": prefs.learning_updates,
            "subscriptionUpdates": prefs.subscription_updates,
            "systemAnnouncements": prefs.system_announcements,
            "reEngagement": prefs.re_engagement,
            "quietHoursEnabled": prefs.quiet_hours_enabled,
            "quietHoursStart": prefs.quiet_hours_start,
            "quietHoursEnd": prefs.quiet_hours_end,
            "timezone": prefs.timezone,
            "frequency": prefs.frequency,
            "privacyMode": prefs.privacy_mode,
            "updatedAt": prefs.updated_at.isoformat(),
        },
    }


@router.put("/preferences", response_model=Dict[str, Any])
def update_preferences(
    payload: PreferencesUpdatePayload,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Persist authenticated user's notification preferences server-side."""
    updates = payload.dict(exclude_unset=True)
    prefs = NotificationService.update_preferences(db, _verified_notif_uid(current_user), updates)
    return {"success": True, "updatedAt": prefs.updated_at.isoformat()}


# ── Push Subscriptions & Device Management ─────────────────────────────────────

@router.get("/devices", response_model=Dict[str, Any])
def list_user_devices(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """List authenticated candidate's registered Web Push devices and subscription health."""
    devices = NotificationService.get_user_devices(db, _verified_notif_uid(current_user))
    return {"success": True, "devices": devices, "deviceCount": len(devices)}


@router.post("/subscriptions", response_model=Dict[str, Any], status_code=status.HTTP_201_CREATED)
def register_push_subscription(
    payload: PushSubscriptionPayload,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Register or refresh browser Web Push subscription strictly for authenticated user."""
    p256dh = payload.keys.get("p256dh", "")
    auth = payload.keys.get("auth", "")
    if not p256dh or not auth:
        raise HTTPException(status_code=400, detail="Missing p256dh or auth keys")

    sub = NotificationService.register_push_subscription(
        db=db,
        user_id=_verified_notif_uid(current_user),
        endpoint=payload.endpoint,
        p256dh=p256dh,
        auth=auth,
        device_type=payload.deviceType or "Desktop",
        browser=payload.browser or "Browser",
        os=payload.os or "OS",
        user_agent=payload.userAgent,
    )
    return {"success": True, "subscriptionId": sub.id, "active": sub.is_active}


@router.delete("/subscriptions", response_model=Dict[str, Any])
def revoke_push_subscription(
    payload: PushRevocationPayload,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Revoke and deactivate a device Web Push subscription owned by authenticated user."""
    success = NotificationService.revoke_push_subscription(db, payload.endpoint, _verified_notif_uid(current_user))
    return {"success": success}


# ── Admin Telemetry Endpoints ──────────────────────────────────────────────────

@router.get("/admin/stats", response_model=Dict[str, Any])
def get_admin_notification_stats(
    admin_ctx=Depends(require_admin_role(AdminRole.SUPER_ADMIN)),
    db: Session = Depends(get_db),
):
    """Super Admin delivery statistics, success rates, and active subscriptions."""
    stats = NotificationService.get_admin_stats(db)
    return {"success": True, "stats": stats}


# ── Real-Time Streaming WebSocket ──────────────────────────────────────────────

@router.websocket("/ws")
async def notifications_ws(websocket: WebSocket):
    """Real-time live notification stream."""
    await websocket.accept()
    try:
        await websocket.send_json({
            "type": "CONNECTION_ESTABLISHED",
            "message": "Connected to Hirevix Notification Stream.",
        })
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        return
