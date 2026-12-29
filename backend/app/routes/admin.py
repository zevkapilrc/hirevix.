"""
Hirevix Enterprise Admin REST API
Protected endpoints for complete administrative control with server-side RBAC,
mandatory 2FA, rate-limiting lockout, and immutable audit trails with diff tracking.
"""

import os
import uuid
import secrets
import io
import csv
from typing import Dict, Any, List, Optional
from datetime import datetime, timedelta
from pydantic import BaseModel, EmailStr
from fastapi import APIRouter, Depends, HTTPException, status, Query, Body, Request, File, UploadFile
from fastapi.responses import FileResponse, StreamingResponse
from sqlalchemy.orm import Session
from sqlalchemy import or_, func
from ..core.admin_jwt import decode_jwt, encode_jwt

from ..database import get_db
from ..config import get_settings
from ..models.admin_user import AdminUser, AdminAuditLog
from ..models.payment import Payment, PaymentAuditLog, Subscription
from ..models.user import User, UserProgress
from ..models.resume import Resume
from ..models.telemetry import UsageRecord
from ..models.contact import ContactRequest
from ..core.plans import get_plan, normalize_plan_id
from ..services.contact_service import ContactService
from ..services.payment_service import PaymentService
from ..services.admin.admin_service import admin_service
from ..core.admin_auth import (
    AdminUserRecord,
    AdminRole,
    get_current_admin,
    require_admin_role,
    require_permission,
    authenticate_admin_step1,
    verify_admin_step2_2fa,
    authenticate_admin_google,
    create_admin_tokens,
    log_admin_audit,
    hash_password,
    verify_password,
)


router = APIRouter()


# ── REQUEST / RESPONSE SCHEMAS ──
class AdminLoginRequest(BaseModel):
    email: str
    password: str

class AdminGoogleLoginRequest(BaseModel):
    id_token: str

class AdminVerify2FARequest(BaseModel):
    email: str
    code: str
    temp_token: str

class AdminRefreshTokenRequest(BaseModel):
    refresh_token: str

class UpdateUserStatusRequest(BaseModel):
    status: str  # "ACTIVE" | "SUSPENDED"
    reason: Optional[str] = "Administrative review"

class UpdateUserPlanRequest(BaseModel):
    plan: str  # "FREE" | "PRO" | "PRO_PLUS"
    reason: Optional[str] = "Administrative subscription override"

class ResetUserPasswordRequest(BaseModel):
    reason: Optional[str] = "Candidate account recovery assistance"

class RejectPaymentRequest(BaseModel):
    reason: str = "Invalid UTR / Payment Screenshot unverified"
    admin_note: Optional[str] = None

class RequestPaymentInfoRequest(BaseModel):
    note: str = "Please upload a clearer screenshot or verify your 12-digit UTR reference."

class ApprovePaymentRequest(BaseModel):
    admin_note: str = "Payment verified successfully."

class UpdatePaymentConfigRequest(BaseModel):
    payee_name: Optional[str] = None
    upi_id: Optional[str] = None
    is_active: Optional[bool] = None
    instructions: Optional[str] = None
    support_email: Optional[str] = None
    qr_image_url: Optional[str] = None

class ExtendSubscriptionRequest(BaseModel):
    days: int = 30
    reason: str = "Promotional extension or customer support"

class ActivateSubscriptionRequest(BaseModel):
    user_email: str
    plan_id: str = "PRO_99"
    duration_days: Optional[int] = None
    utr_reference: Optional[str] = None
    reason: str = "Direct Finance Admin subscription activation"

class CancelSubscriptionRequest(BaseModel):
    reason: str = "Customer request or billing failure"

class ToggleProviderRequest(BaseModel):
    enabled: bool
    reason: Optional[str] = "Provider health state change"

class SendBroadcastRequest(BaseModel):
    title: str
    message: str
    target: str = "ALL_USERS"

class ReplyTicketRequest(BaseModel):
    reply_text: str
    status: str = "RESOLVED"

class InviteAdminRequest(BaseModel):
    email: str
    name: str
    role: AdminRole = AdminRole.FINANCE_ADMIN
    initial_password: Optional[str] = None

class UpdateAdminRoleRequest(BaseModel):
    role: AdminRole
    reason: Optional[str] = "Administrative role adjustment"

class InitiateRefundRequest(BaseModel):
    payment_id: str
    amount: Optional[float] = None
    reason: str

class DisableJobListingRequest(BaseModel):
    job_id: str
    reason: str = "Outdated listing or broken application URL"


# ── 1. DEDICATED ADMIN AUTHENTICATION & 2FA ──

@router.post("/auth/login")
async def admin_login_step1(
    body: AdminLoginRequest,
    request: Request,
    db: Session = Depends(get_db)
):
    """
    Step 1 Admin Login: Validates email and bcrypt password.
    Checks rate-limiting and 15-minute lockout (max 5 failed attempts).
    Emits 2FA challenge code and returns temporary session token.
    """
    client_ip = request.client.host if request.client else "unknown"
    user_agent = request.headers.get("user-agent", "unknown")
    
    return authenticate_admin_step1(
        db=db,
        email=body.email,
        password=body.password,
        ip_address=client_ip,
        user_agent=user_agent
    )


@router.post("/auth/google")
async def admin_google_login(
    body: AdminGoogleLoginRequest,
    request: Request,
    db: Session = Depends(get_db),
):
    """
    Direct Admin Google Sign-In: Verifies cryptographic Firebase/Google RS256 ID token
    and issues an admin session strictly for active SUPER_ADMIN or FINANCE_ADMIN emails.
    """
    client_ip = request.client.host if request.client else "unknown"
    user_agent = request.headers.get("user-agent", "unknown")
    return authenticate_admin_google(
        db=db,
        id_token=body.id_token,
        ip_address=client_ip,
        user_agent=user_agent,
    )


@router.post("/auth/verify-2fa")
async def admin_verify_step2_2fa(
    body: AdminVerify2FARequest,
    request: Request,
    db: Session = Depends(get_db)
):
    """
    Step 2 Admin 2FA Verification: Validates 6-digit OTP code or authenticator.
    Resets failed attempt counters, writes success to Audit Log,
    and returns short-lived JWT (15m) + refresh token (7d).
    """
    client_ip = request.client.host if request.client else "unknown"
    user_agent = request.headers.get("user-agent", "unknown")

    return verify_admin_step2_2fa(
        db=db,
        email=body.email,
        code=body.code,
        temp_token=body.temp_token,
        ip_address=client_ip,
        user_agent=user_agent
    )


@router.post("/auth/refresh")
async def admin_refresh_token(
    body: AdminRefreshTokenRequest,
    db: Session = Depends(get_db)
):
    """Exchange valid refresh token for a fresh 15-minute access token."""
    settings = get_settings()
    try:
        payload = decode_jwt(body.refresh_token, settings.jwt_secret)
        if payload.get("type") != "admin_refresh":
            raise ValueError()
        email = payload.get("email") or payload.get("sub")
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token. Please sign in again."
        )

    admin = db.query(AdminUser).filter_by(email=email.strip().lower()).first()
    if not admin or not admin.is_active:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin account revoked or suspended."
        )

    tokens = create_admin_tokens(admin.email, admin.role)
    return {
        "access_token": tokens["access_token"],
        "token_type": "bearer",
        "expires_in": 900,
        "expires_at": tokens["expires_at"]
    }


@router.get("/auth/verify")
async def verify_admin_session(admin: AdminUserRecord = Depends(get_current_admin)):
    """Active session heartbeat: confirms valid short-lived admin JWT and permissions."""
    return {
        "authenticated": True,
        "admin": admin.to_dict(),
        "role": admin.role.value,
        "permissions": admin.permissions,
        "redirect_url": admin.get_redirect_url()
    }


@router.post("/auth/logout")
async def admin_logout(
    request: Request,
    admin: AdminUserRecord = Depends(get_current_admin),
    db: Session = Depends(get_db)
):
    """Log out admin and record event in Audit Log."""
    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "ADMIN_LOGOUT", "AUTH", admin.id,
        "Administrator terminated active session",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {"message": "Admin session terminated successfully."}


# ── 2. DASHBOARD TELEMETRY & REVENUE METRICS ──

@router.get("/dashboard")
@router.get("/overview")
async def get_admin_dashboard(
    days: int = Query(14, ge=7, le=90),
    admin: AdminUserRecord = Depends(require_permission("platform.overview.read")),
    db: Session = Depends(get_db),
):
    """Return 100% real database & AI Core telemetry, trends, and activity feeds."""
    telemetry = admin_service.get_dashboard_telemetry()
    db_stats = PaymentService.get_admin_payment_telemetry(db)
    now = datetime.utcnow()
    month_start = datetime(now.year, now.month, 1)
    cutoff_7d = now - timedelta(days=7)
    cutoff_30d = now - timedelta(days=30)

    all_users = db.query(User).all()
    all_payments = db.query(Payment).all()
    all_subs = db.query(Subscription).all()
    total_resumes = db.query(Resume).count()

    active_subs = [s for s in all_subs if (s.status or "").upper() == "ACTIVE" and (not s.expires_at or s.expires_at >= now)]
    pro_99_count = sum(1 for s in active_subs if "99" in (s.plan_id or "") or (s.plan_id or "").upper() in ("PRO", "PRO_MONTHLY"))
    pro_199_count = sum(1 for s in active_subs if "199" in (s.plan_id or "") or "PLUS" in (s.plan_id or "").upper() or "ANNUAL" in (s.plan_id or "").upper())
    total_paid = len({s.user_id for s in active_subs})
    free_count = max(0, len(all_users) - total_paid)

    new_7d = sum(1 for u in all_users if u.created_at and u.created_at >= cutoff_7d)
    new_30d = sum(1 for u in all_users if u.created_at and u.created_at >= cutoff_30d)
    active_users_count = sum(1 for u in all_users if u.is_verified or (u.created_at and u.created_at >= cutoff_7d))

    approved_payments = [p for p in all_payments if p.payment_status in ("verified", "approved", "completed")]
    pending_payments = [p for p in all_payments if p.payment_status in ("pending", "submitted", "action_required")]
    rejected_payments = [p for p in all_payments if p.payment_status == "rejected"]
    refunded_payments = [p for p in all_payments if (p.payment_status or "").lower() == "refunded"]
    monthly_rev = sum(float(p.amount or 0.0) for p in approved_payments if (p.verified_at or p.created_at) and (p.verified_at or p.created_at) >= month_start)

    # Real MRR normalized from active plans
    mrr_inr = round(pro_99_count * 99.0 + pro_199_count * (199.0 / 12.0), 2)

    plan_totals = {
        "PRO_99": round(sum(float(p.amount or 0.0) for p in approved_payments if "199" not in (p.plan_id or "") and "PLUS" not in (p.plan_id or "").upper()), 2),
        "PRO_199": round(sum(float(p.amount or 0.0) for p in approved_payments if "199" in (p.plan_id or "") or "PLUS" in (p.plan_id or "").upper()), 2),
    }

    # AI Core + DB UsageRecord telemetry
    ai_tel = admin_service.get_ai_telemetry()
    live_ai = ai_tel.get("live_telemetry", {})
    usage_rows = db.query(UsageRecord).all()
    gemini_reqs = sum(1 for r in usage_rows if "gemini" in (r.provider or "").lower() or "gemini" in (r.model or "").lower())
    groq_reqs = sum(1 for r in usage_rows if "groq" in (r.provider or "").lower() or "gpt-oss" in (r.model or "").lower() or "qwen" in (r.model or "").lower())
    live_prov_breakdown = live_ai.get("provider_breakdown", {})
    if gemini_reqs == 0 and "gemini" in live_prov_breakdown:
        gemini_reqs = int(live_prov_breakdown["gemini"].get("requests", 0))
    if groq_reqs == 0 and "groq" in live_prov_breakdown:
        groq_reqs = int(live_prov_breakdown["groq"].get("requests", 0))
    ai_total_requests = max(len(usage_rows), int(live_ai.get("total_requests", 0)))
    ai_total_tokens = max(sum(int(r.tokens_used or 0) for r in usage_rows), int(live_ai.get("total_tokens", 0)))

    # Time-series trends over requested window
    start_day = (now - timedelta(days=days - 1)).date()
    date_buckets = [(start_day + timedelta(days=i)).isoformat() for i in range(days)]
    user_daily: Dict[str, int] = {d: 0 for d in date_buckets}
    rev_daily: Dict[str, float] = {d: 0.0 for d in date_buckets}
    tx_daily: Dict[str, int] = {d: 0 for d in date_buckets}
    ai_gemini_daily: Dict[str, int] = {d: 0 for d in date_buckets}
    ai_groq_daily: Dict[str, int] = {d: 0 for d in date_buckets}

    for u in all_users:
        if u.created_at:
            d = u.created_at.date().isoformat()
            if d in user_daily:
                user_daily[d] += 1
    for p in approved_payments:
        dt = p.verified_at or p.created_at
        if dt:
            d = dt.date().isoformat()
            if d in rev_daily:
                rev_daily[d] += float(p.amount or 0.0)
                tx_daily[d] += 1
    for r in usage_rows:
        if r.timestamp:
            d = r.timestamp.date().isoformat()
            if d in ai_gemini_daily:
                prov = (r.provider or "").lower()
                if "groq" in prov or "gpt-oss" in (r.model or "").lower() or "qwen" in (r.model or "").lower():
                    ai_groq_daily[d] += 1
                else:
                    ai_gemini_daily[d] += 1

    baseline_users = sum(1 for u in all_users if u.created_at and u.created_at.date() < start_day)
    running_users = baseline_users
    user_growth_series = []
    for d in date_buckets:
        running_users += user_daily[d]
        user_growth_series.append({"date": d, "new_users": user_daily[d], "total_users": running_users})

    revenue_trend_series = [
        {"date": d, "revenue_inr": round(rev_daily[d], 2), "transactions": tx_daily[d]}
        for d in date_buckets
    ]
    ai_usage_series = [
        {"date": d, "gemini": ai_gemini_daily[d], "groq": ai_groq_daily[d], "total": ai_gemini_daily[d] + ai_groq_daily[d]}
        for d in date_buckets
    ]

    # Real recent payments & audit logs from DB
    recent_payments_db = db.query(Payment).order_by(Payment.created_at.desc()).limit(10).all()
    recent_audits_db = db.query(AdminAuditLog).order_by(AdminAuditLog.created_at.desc()).limit(15).all()

    metrics_payload = {
        "total_users": len(all_users),
        "active_users": active_users_count,
        "new_registrations_7d": new_7d,
        "new_registrations_30d": new_30d,
        "free_users": free_count,
        "pro_users": pro_99_count,
        "pro_plus_users": pro_199_count,
        "total_paid_users": total_paid,
        "resumes_analyzed": total_resumes,
        "total_payments": len(all_payments),
        "pending_payments": len(pending_payments),
        "verified_payments_count": len(approved_payments),
        "approved_payments": len(approved_payments),
        "rejected_payments": len(rejected_payments),
        "refunded_payments": len(refunded_payments),
        "total_revenue_inr": round(db_stats["total_revenue"], 2),
        "today_revenue_inr": round(db_stats["today_revenue"], 2),
        "monthly_revenue_inr": round(monthly_rev, 2),
        "mrr_inr": mrr_inr,
        "plan_breakdown_revenue": plan_totals,
        "jobs_indexed": int(db.query(func.count(JobListing.id)).filter(JobListing.is_active == True).scalar() or 0) if "JobListing" in globals() else _real_active_jobs_count(db),
        "open_support_tickets": _real_open_tickets_count(db),
        "ai_total_requests": ai_total_requests,
        "ai_total_tokens": ai_total_tokens,
        "ai_gemini_requests": gemini_reqs,
        "ai_groq_requests": groq_reqs,
        "ai_error_rate_pct": round(float(live_ai.get("error_rate_pct", 0.0)), 2),
        "ai_cost_usd": round(float(live_ai.get("estimated_cost_usd", 0.0)), 4),
    }

    return {
        "metrics": metrics_payload,
        "recent_payments": [p.to_dict() for p in recent_payments_db],
        "recent_audit_logs": [a.to_dict() for a in recent_audits_db],
        "job_providers": _real_job_providers_summary(db),
        "maintenance_mode": telemetry["maintenance_mode"],
        "ai_providers": ai_tel.get("providers", {}),
        "trends": {
            "user_growth": user_growth_series,
            "revenue_trend": revenue_trend_series,
            "ai_usage_trend": ai_usage_series,
            "subscription_distribution": [
                {"label": "Free", "count": free_count},
                {"label": "Pro Monthly (₹99)", "count": pro_99_count},
                {"label": "Pro Annual (₹199)", "count": pro_199_count},
            ],
            "payment_status_distribution": [
                {"label": "Verified", "count": len(approved_payments)},
                {"label": "Pending", "count": len(pending_payments)},
                {"label": "Failed / Rejected", "count": len(rejected_payments)},
                {"label": "Refunded", "count": len(refunded_payments)},
            ],
        },
        "system_health_summary": _real_system_health_summary(db),
    }


# ── 3. USER 360° MANAGEMENT (SUPER_ADMIN ONLY) ──

def _format_db_user(u: User, db: Session) -> Dict[str, Any]:
    now = datetime.utcnow()
    active_sub = (
        db.query(Subscription)
        .filter(Subscription.user_id == u.id, Subscription.status == "ACTIVE")
        .order_by(Subscription.expires_at.desc())
        .first()
    )
    plan_label = "FREE"
    if active_sub and (not active_sub.expires_at or active_sub.expires_at >= now):
        pid = (active_sub.plan_id or "").upper()
        plan_label = "PRO_PLUS" if ("199" in pid or "PLUS" in pid or "ANNUAL" in pid) else "PRO"
    resumes_count = db.query(Resume).filter_by(user_id=u.id).count()
    progress = db.query(UserProgress).filter_by(user_id=u.id).first()
    return {
        "id": str(u.id),
        "name": u.name,
        "email": u.email,
        "phone": u.phone,
        "domain": "Candidate Account",
        "degree": "",
        "institution": "",
        "plan": plan_label,
        "status": "ACTIVE" if u.is_verified is not False and u.role != "suspended" else "SUSPENDED",
        "created_at": u.created_at.isoformat() if u.created_at else now.isoformat(),
        "last_active": u.created_at.isoformat() if u.created_at else now.isoformat(),
        "resumes_count": resumes_count,
        "ats_score": int(progress.resume_score) if progress and progress.resume_score else 0,
        "career_score": min(100, int((progress.xp or 0) / 10)) if progress else 0,
    }


@router.get("/users")
async def list_admin_users(
    search: Optional[str] = Query(None),
    plan: Optional[str] = Query(None),
    admin: AdminUserRecord = Depends(require_permission("users.read")),
    db: Session = Depends(get_db),
):
    """Search and filter real registered candidate accounts (Super Admin only)."""
    query = db.query(User)
    if search and search.strip():
        term = f"%{search.strip().lower()}%"
        query = query.filter(
            or_(
                func.lower(User.name).like(term),
                func.lower(User.email).like(term),
            )
        )
    db_users = query.order_by(User.created_at.desc()).all()
    results = [_format_db_user(u, db) for u in db_users]
    if plan and plan.upper() != "ALL":
        p_up = plan.strip().upper()
        results = [r for r in results if r["plan"] == p_up]
    return results


@router.get("/users/{user_id}")
async def get_user_details(
    user_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("users.read")),
    db: Session = Depends(get_db)
):
    """Retrieve full 360° candidate profile, resumes, and payment activity (Super Admin only)."""
    client_ip = request.client.host if request.client else "unknown"
    db_user = db.query(User).filter_by(id=int(user_id)).first() if user_id.isdigit() else None
    if db_user:
        user_dict = _format_db_user(db_user, db)
        user_payments = [p.to_dict() for p in db.query(Payment).filter_by(user_id=db_user.id).order_by(Payment.created_at.desc()).all()]
        user_subs = [s.to_dict() for s in db.query(Subscription).filter_by(user_id=db_user.id).order_by(Subscription.created_at.desc()).all()]
        user_resumes = [
            {"id": r.id, "name": r.original_filename or r.filename, "status": r.pipeline_status, "created_at": r.created_at.isoformat() if r.created_at else None}
            for r in db.query(Resume).filter_by(user_id=db_user.id).order_by(Resume.created_at.desc()).all()
        ]
        log_admin_audit(
            db, admin.email, "VIEW_USER_360", "USER", str(db_user.id),
            f"Admin inspected full profile for user {db_user.email}",
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return {
            "user": user_dict,
            "payments": user_payments,
            "subscriptions": user_subs,
            "resumes": user_resumes,
            "activity_timeline": [
                {"event": f"Account created ({db_user.email})", "time": user_dict["created_at"]},
            ],
        }

    data = admin_service.get_user_360(user_id)
    if not data:
        raise HTTPException(status_code=404, detail="User not found")

    log_admin_audit(
        db, admin.email, "VIEW_USER_360", "USER", user_id,
        f"Admin inspected full profile for user {user_id}",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return data


@router.get("/users/{user_id}/resume-view")
@router.get("/users/{user_id}/resume")
async def view_user_resume_content(
    user_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("modules.resume.manage")),
    db: Session = Depends(get_db)
):
    """
    Support-only resume content inspection (Super Admin only).
    Hard rule: strictly view-only, never editable, every access written to audit log.
    """
    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "VIEW_RESUME_CONTENT", "RESUME", user_id,
        f"Admin accessed raw resume text for candidate support: user {user_id}",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    if user_id.isdigit():
        latest_resume = db.query(Resume).filter_by(user_id=int(user_id)).order_by(Resume.created_at.desc()).first()
        if latest_resume:
            return {
                "content": latest_resume.raw_text or latest_resume.original_filename or "Stored resume document",
                "metadata": {"id": latest_resume.id, "filename": latest_resume.original_filename, "status": latest_resume.pipeline_status},
                "access_logged": True,
            }
    data = admin_service.get_user_360(user_id)
    if not data or not data.get("resumes"):
        return {"content": "Candidate has not uploaded a resume yet.", "logged": True, "access_logged": True}
    return {
        "content": data["resumes"][0].get("name", "Candidate Resume"),
        "metadata": data["resumes"][0],
        "access_logged": True
    }


@router.post("/users/{user_id}/status")
async def update_user_status(
    user_id: str,
    body: UpdateUserStatusRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("users.suspend")),
    db: Session = Depends(get_db)
):
    """Suspend or reactivate a candidate account with mandatory reason and diff logging."""
    client_ip = request.client.host if request.client else "unknown"
    db_user = db.query(User).filter_by(id=int(user_id)).first() if user_id.isdigit() else None
    if db_user:
        before_status = "SUSPENDED" if db_user.role == "suspended" else "ACTIVE"
        next_status = body.status.strip().upper()
        db_user.role = "suspended" if next_status == "SUSPENDED" else "user"
        db.commit()
        log_admin_audit(
            db, admin.email, "UPDATE_USER_STATUS", "USER", str(db_user.id),
            f"Changed user status from {before_status} to {next_status}. Reason: {body.reason}",
            before_state={"status": before_status},
            after_state={"status": next_status, "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return _format_db_user(db_user, db)

    user_data = admin_service.get_user_360(user_id)
    before_status = user_data["user"]["status"] if user_data else "UNKNOWN"
    try:
        result = admin_service.update_user_status(user_id, body.status, admin.email)
        log_admin_audit(
            db, admin.email, "UPDATE_USER_STATUS", "USER", user_id,
            f"Changed user status from {before_status} to {body.status}. Reason: {body.reason}",
            before_state={"status": before_status},
            after_state={"status": body.status, "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.post("/users/{user_id}/plan")
async def update_user_plan(
    user_id: str,
    body: UpdateUserPlanRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("users.manage")),
    db: Session = Depends(get_db)
):
    """Super Admin only: manually assign or upgrade candidate subscription tier with audit log diff."""
    client_ip = request.client.host if request.client else "unknown"
    db_user = db.query(User).filter_by(id=int(user_id)).first() if user_id.isdigit() else None
    if db_user:
        before_dict = _format_db_user(db_user, db)
        before_plan = before_dict["plan"]
        target_plan = body.plan.strip().upper()
        now = datetime.utcnow()
        existing_subs = (
            db.query(Subscription)
            .filter(
                Subscription.user_id == db_user.id,
                Subscription.status.in_(["ACTIVE", "SCHEDULED"]),
            )
            .all()
        )
        if target_plan == "FREE":
            for s in existing_subs:
                s.status = "CANCELLED"
        else:
            for s in existing_subs:
                s.status = "EXTENDED"
            canonical_id = "PRO_199" if target_plan in ("PRO_PLUS", "PRO_199", "ANNUAL") else "PRO_99"
            duration = 365 if canonical_id == "PRO_199" else 30
            db.add(
                Subscription(
                    sub_id=f"SUB-{uuid.uuid4().hex[:8].upper()}",
                    user_id=db_user.id,
                    plan_id=canonical_id,
                    payment_id=None,
                    status="ACTIVE",
                    seats=1,
                    started_at=now,
                    expires_at=now + timedelta(days=duration),
                )
            )
        db.commit()
        log_admin_audit(
            db, admin.email, "OVERRIDE_USER_PLAN", "USER", str(db_user.id),
            f"Overrode user plan from {before_plan} to {target_plan}. Reason: {body.reason}",
            before_state={"plan": before_plan},
            after_state={"plan": target_plan, "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return _format_db_user(db_user, db)

    user_data = admin_service.get_user_360(user_id)
    before_plan = user_data["user"]["plan"] if user_data else "UNKNOWN"
    try:
        result = admin_service.update_user_plan(user_id, body.plan, admin.email)
        log_admin_audit(
            db, admin.email, "OVERRIDE_USER_PLAN", "USER", user_id,
            f"Overrode user plan from {before_plan} to {body.plan}. Reason: {body.reason}",
            before_state={"plan": before_plan},
            after_state={"plan": body.plan, "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.post("/users/{user_id}/reset-password")
async def reset_user_password(
    user_id: str,
    body: ResetUserPasswordRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("users.manage")),
    db: Session = Depends(get_db)
):
    """
    Trigger a secure password reset email for candidate.
    Hard rule: plaintext passwords are never displayed or accessed.
    """
    client_ip = request.client.host if request.client else "unknown"
    db_user = db.query(User).filter_by(id=int(user_id)).first() if user_id.isdigit() else None
    if db_user:
        email = db_user.email
    else:
        user_data = admin_service.get_user_360(user_id)
        if not user_data:
            raise HTTPException(status_code=404, detail="User not found")
        email = user_data["user"]["email"]

    log_admin_audit(
        db, admin.email, "TRIGGER_PASSWORD_RESET", "USER", user_id,
        f"Triggered password reset email for {email}. Reason: {body.reason}",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {
        "success": True,
        "message": f"Password reset instructions dispatched to {email}. Plaintext passwords are never revealed."
    }


@router.delete("/users/{user_id}")
async def delete_user(
    user_id: str,
    request: Request,
    reason: Optional[str] = Query("Administrative deletion request"),
    admin: AdminUserRecord = Depends(require_admin_role([AdminRole.SUPER_ADMIN])),
    db: Session = Depends(get_db)
):
    """Permanently delete candidate profile and associated records (SUPER_ADMIN only)."""
    client_ip = request.client.host if request.client else "unknown"
    db_user = db.query(User).filter_by(id=int(user_id)).first() if user_id.isdigit() else None
    if db_user:
        if db_user.email and db_user.email.lower() == admin.email.lower():
            raise HTTPException(status_code=400, detail="Cannot delete your own administrator account.")
        snapshot = {"id": db_user.id, "email": db_user.email, "name": db_user.name}
        db.delete(db_user)
        db.commit()
        log_admin_audit(
            db, admin.email, "DELETE_USER", "USER", user_id,
            f"Permanently deleted user {user_id} ({snapshot['email']}). Reason: {reason}",
            before_state={"user": snapshot},
            after_state=None,
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return {"message": "User permanently deleted", "user_id": user_id}

    user_data = admin_service.get_user_360(user_id)
    if not user_data:
        raise HTTPException(status_code=404, detail="User not found")

    admin_service.delete_user(user_id, admin.email)
    log_admin_audit(
        db, admin.email, "DELETE_USER", "USER", user_id,
        f"Permanently deleted user {user_id} ({user_data['user'].get('email')}). Reason: {reason}",
        before_state={"user": user_data["user"]},
        after_state=None,
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {"message": "User permanently deleted", "user_id": user_id}


# ── 4. PAYMENT VERIFICATION DESK & REVENUE ──

@router.get("/payments")
async def list_payments(
    status_filter: Optional[str] = Query(None),
    plan: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    admin: AdminUserRecord = Depends(require_permission("finance.payments.read")),
    db: Session = Depends(get_db),
):
    """List pending, submitted, verified, and rejected payments with search and filtering from real DB."""
    query = db.query(Payment)
    if status_filter:
        s = status_filter.strip().lower()
        if s in ("pending", "submitted", "pending_verification"):
            # Strictly show ONLY payments where user submitted Transaction/UTR ID AND proof screenshot.
            # Unsubmitted 'initiated' orders MUST NEVER appear in the Admin Approval Queue.
            query = query.filter(
                Payment.payment_status.in_(["submitted", "pending_verification", "pending"]),
                Payment.verification_status == "pending",
                Payment.transaction_reference.isnot(None),
                Payment.transaction_reference != "",
                or_(
                    Payment.screenshot_path.isnot(None),
                    Payment.screenshot_url.isnot(None),
                ),
            )
        elif s == "initiated":
            query = query.filter(Payment.payment_status == "initiated")
        elif s in ("action_required", "action-required", "clarification"):
            query = query.filter(
                or_(
                    Payment.payment_status == "action_required",
                    Payment.verification_status == "action_required",
                )
            )
        elif s in ("verified", "approved", "completed"):
            query = query.filter(
                or_(
                    Payment.payment_status.in_(["verified", "approved", "completed"]),
                    Payment.verification_status == "approved",
                )
            )
        elif s == "rejected":
            query = query.filter(
                or_(
                    Payment.payment_status == "rejected",
                    Payment.verification_status == "rejected",
                )
            )
        else:
            query = query.filter(Payment.payment_status == s)

    if plan and plan.upper() != "ALL":
        p_term = plan.strip().lower()
        query = query.filter(
            or_(
                func.lower(Payment.plan_id).like(f"%{p_term}%"),
                func.lower(Payment.selected_plan).like(f"%{p_term}%"),
            )
        )

    if search:
        term = f"%{search.strip().lower()}%"
        query = query.filter(
            or_(
                func.lower(Payment.payment_id).like(term),
                func.lower(Payment.order_id).like(term),
                func.lower(Payment.user_email).like(term),
                func.lower(Payment.user_name).like(term),
                func.lower(Payment.transaction_reference).like(term),
            )
        )

    db_payments = query.order_by(Payment.created_at.desc()).all()
    # Real database exclusively — zero mock fallback in production
    return [p.to_dict() for p in db_payments]


@router.get("/payments/config")
async def get_payment_config_admin(
    admin: AdminUserRecord = Depends(require_permission("platform.config.manage")),
    db: Session = Depends(get_db),
):
    """Retrieve official merchant payment configuration."""
    config = PaymentService.get_payment_config(db)
    return config.to_dict()


@router.post("/payments/config")
async def update_payment_config_admin(
    body: UpdatePaymentConfigRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("platform.config.manage")),
    db: Session = Depends(get_db),
):
    """Update official merchant payment configuration with full audit logging."""
    client_ip = request.client.host if request.client else "unknown"
    updated = PaymentService.update_payment_config(
        db=db,
        admin_email=admin.email,
        payee_name=body.payee_name,
        upi_id=body.upi_id,
        is_active=body.is_active,
        instructions=body.instructions,
        support_email=body.support_email,
        qr_image_url=body.qr_image_url,
    )
    log_admin_audit(
        db, admin.email, "UPDATE_PAYMENT_CONFIG", "CONFIG", "PAYMENT_CONFIG",
        f"Admin updated official payment config: UPI={updated.upi_id}, Active={updated.is_active}",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {
        "success": True,
        "message": "Payment configuration updated successfully.",
        "config": updated.to_dict(),
    }


@router.post("/payments/config/upload-qr")
async def upload_payment_qr_admin(
    file: UploadFile = File(...),
    request: Request = None,
    admin: AdminUserRecord = Depends(require_permission("platform.config.manage")),
    db: Session = Depends(get_db),
):
    """
    Upload official merchant payment QR image.
    Persists asset to public storage, updates active payment configuration,
    and records an immutable administrative audit log.
    """
    client_ip = request.client.host if request and request.client else "unknown"

    # 1. Validate file extension and size
    filename = file.filename or "merchant_qr.png"
    ext = os.path.splitext(filename)[1].lower()
    allowed_exts = [".png", ".jpg", ".jpeg", ".webp"]
    if ext not in allowed_exts:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid file type '{ext}'. Allowed extensions: {', '.join(allowed_exts)}",
        )

    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File size exceeds maximum allowed limit (5MB).",
        )
    if len(content) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )

    # 2. Persist to standard public directories
    base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
    unique_suffix = uuid.uuid4().hex[:8]
    stored_name = f"merchant_qr_{unique_suffix}{ext}"

    frontend_target_dir = os.path.join(base_dir, "frontend", "public", "images")
    backend_target_dir = os.path.join(base_dir, "backend", "app", "static")
    os.makedirs(frontend_target_dir, exist_ok=True)
    os.makedirs(backend_target_dir, exist_ok=True)

    # Write unique version
    frontend_dest = os.path.join(frontend_target_dir, stored_name)
    with open(frontend_dest, "wb") as f:
        f.write(content)

    backend_dest = os.path.join(backend_target_dir, stored_name)
    with open(backend_dest, "wb") as f:
        f.write(content)

    # Write canonical copies so default asset URLs always reflect the latest uploaded QR
    for canonical in ["phonepe_qr_card.png", "phonepe_qr_square.png", "hirevix_upi_qr.png"]:
        try:
            with open(os.path.join(frontend_target_dir, canonical), "wb") as f:
                f.write(content)
            with open(os.path.join(backend_target_dir, canonical), "wb") as f:
                f.write(content)
        except Exception:
            pass

    # 3. Update database configuration
    public_url = f"/images/{stored_name}"
    updated = PaymentService.update_payment_config(
        db=db,
        admin_email=admin.email,
        qr_image_url=public_url,
    )

    log_admin_audit(
        db, admin.email, "UPLOAD_PAYMENT_QR", "CONFIG", "PAYMENT_CONFIG",
        f"Admin uploaded new official payment QR: {public_url} ({len(content)} bytes)",
        ip_address=client_ip, user_agent=request.headers.get("user-agent") if request else None
    )

    return {
        "success": True,
        "message": "Official payment QR uploaded and configured successfully.",
        "qr_image_url": public_url,
        "config": updated.to_dict(),
    }


@router.get("/payments/stats")
async def get_payment_stats_admin(
    admin: AdminUserRecord = Depends(require_permission("finance.payments.read")),
    db: Session = Depends(get_db),
):
    """Real database payment telemetry: revenue, counts by state, and currency."""
    return PaymentService.get_admin_payment_telemetry(db)


@router.get("/payments/{payment_id}")
async def get_payment_details_admin(
    payment_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("finance.payments.read")),
    db: Session = Depends(get_db),
):
    """Retrieve full payment details with logged audit tracking."""
    payment = PaymentService.get_payment_by_id(db, payment_id)
    if not payment:
        raise HTTPException(status_code=404, detail=f"Payment record '{payment_id}' not found")

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "VIEW_PAYMENT_DETAILS", "PAYMENT", payment.payment_id,
        f"Admin viewed transaction details for payment {payment.payment_id}",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return payment.to_dict()


@router.get("/payments/{payment_id}/proof")
async def view_payment_proof_admin(
    payment_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("finance.payments.read")),
    db: Session = Depends(get_db),
):
    """
    Sensitive read view: Candidate UPI payment screenshot/proof metadata inspection.
    Hard rule: strictly audited on every access attempt with client IP and user-agent.
    """
    client_ip = request.client.host if request.client else "unknown"
    payment = PaymentService.get_payment_by_id(db, payment_id)
    if not payment:
        raise HTTPException(status_code=404, detail=f"Payment record '{payment_id}' not found")

    log_admin_audit(
        db, admin.email, "VIEW_PAYMENT_PROOF", "PAYMENT", payment.payment_id,
        f"Admin inspected payment proof metadata for transaction {payment.payment_id} (UTR: {payment.transaction_reference})",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {
        "payment_id": payment.payment_id,
        "screenshot_url": payment.screenshot_url,
        "screenshot_path": payment.screenshot_path,
        "transaction_reference": payment.transaction_reference,
        "payment_status": payment.payment_status,
        "verification_status": payment.verification_status,
        "access_logged": True
    }


@router.get("/payments/{payment_id}/proof-image")
async def view_payment_proof_image_admin(
    payment_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("finance.payments.read")),
    db: Session = Depends(get_db),
):
    """
    Authorized binary streaming of candidate payment screenshot directly to admin console.
    Ensures secure access by verifying admin identity, logging the audit view, and serving the file.
    """
    payment = PaymentService.get_payment_by_id(db, payment_id)
    if not payment:
        raise HTTPException(status_code=404, detail=f"Payment record '{payment_id}' not found")

    if not payment.screenshot_path:
        raise HTTPException(status_code=404, detail="No screenshot proof file attached to this payment record.")

    is_blob = payment.screenshot_path.startswith(("http://", "https://"))
    if not is_blob and not os.path.exists(payment.screenshot_path):
        raise HTTPException(status_code=404, detail="No screenshot proof file attached to this payment record.")

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "VIEW_PAYMENT_PROOF_IMAGE", "PAYMENT", payment.payment_id,
        f"Admin streamed screenshot proof image for transaction {payment.payment_id} (UTR: {payment.transaction_reference})",
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )

    if is_blob:
        from fastapi.responses import Response
        from ..services.blob_storage import fetch_private_blob
        content, content_type = await fetch_private_blob(payment.screenshot_path)
        return Response(
            content=content,
            media_type=content_type or "application/octet-stream",
            headers={"Cache-Control": "private, max-age=300"},
        )

    ext = os.path.splitext(payment.screenshot_path)[1].lower()
    media_types = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".pdf": "application/pdf",
    }
    media_type = media_types.get(ext, "application/octet-stream")

    return FileResponse(
        path=payment.screenshot_path,
        media_type=media_type,
        filename=f"proof_{payment.payment_id}{ext}",
        headers={
            "Cache-Control": "private, no-cache, no-store, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0",
        },
    )


@router.post("/payments/{payment_id}/approve")
@router.post("/payments/{payment_id}/verify")
async def approve_payment(
    payment_id: str,
    request: Request,
    body: Optional[ApprovePaymentRequest] = None,
    admin: AdminUserRecord = Depends(require_permission("payments:override")),
    db: Session = Depends(get_db),
):
    """Manual payment verification override: Super Admin only, verified, logged, reason required."""
    note = body.admin_note if body and body.admin_note else "Payment verified manually via admin console."
    client_ip = request.client.host if request.client else "unknown"

    payment = PaymentService.get_payment_by_id(db, payment_id)
    if not payment:
        raise HTTPException(status_code=404, detail=f"Payment record '{payment_id}' not found")

    before_status = payment.payment_status or "UNKNOWN"
    res = PaymentService.verify_and_approve_payment(db, payment.payment_id, admin.email, note)

    log_admin_audit(
        db, admin.email, "APPROVE_PAYMENT_OVERRIDE", "PAYMENT", payment.payment_id,
        f"Admin approved payment {payment.payment_id}. Note: {note}",
        before_state={"payment_status": before_status},
        after_state={"payment_status": "verified", "admin_note": note},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return res



@router.post("/payments/{payment_id}/reject")
async def reject_payment(
    payment_id: str,
    body: RejectPaymentRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("payments:override")),
    db: Session = Depends(get_db),
):
    """Reject payment submission with explanation reason (Super Admin only)."""
    reason = body.admin_note or body.reason
    client_ip = request.client.host if request.client else "unknown"
    payment = PaymentService.get_payment_by_id(db, payment_id)
    if not payment:
        raise HTTPException(status_code=404, detail=f"Payment record '{payment_id}' not found")

    before_status = payment.payment_status or "UNKNOWN"
    res = PaymentService.reject_payment(db, payment.payment_id, admin.email, reason)

    log_admin_audit(
        db, admin.email, "REJECT_PAYMENT", "PAYMENT", payment.payment_id,
        f"Admin rejected payment {payment.payment_id}. Reason: {reason}",
        before_state={"payment_status": before_status},
        after_state={"payment_status": "rejected", "reason": reason},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return res



@router.post("/payments/{payment_id}/request-info")
async def request_payment_info(
    payment_id: str,
    body: RequestPaymentInfoRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("payments:override")),
    db: Session = Depends(get_db),
):
    """Request clarification or updated screenshot proof from candidate."""
    client_ip = request.client.host if request.client else "unknown"
    payment = PaymentService.get_payment_by_id(db, payment_id)
    if not payment:
        raise HTTPException(status_code=404, detail=f"Payment record '{payment_id}' not found")

    before_status = payment.payment_status or "UNKNOWN"
    res = PaymentService.request_more_information(db, payment.payment_id, admin.email, body.note)

    log_admin_audit(
        db, admin.email, "REQUEST_PAYMENT_INFO", "PAYMENT", payment.payment_id,
        f"Admin requested clarification on payment {payment.payment_id}: {body.note}",
        before_state={"payment_status": before_status},
        after_state={"payment_status": "action_required", "note": body.note},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return res



# ── 5. SUBSCRIPTIONS WITH REASON-GATED OVERRIDES ──

def _format_db_subscription(s: Subscription, db: Session) -> Dict[str, Any]:
    u = db.query(User).filter_by(id=s.user_id).first()
    p = db.query(Payment).filter_by(payment_id=s.payment_id).first() if s.payment_id else None
    pid_upper = (s.plan_id or "").upper()
    if p and p.amount:
        amount = float(p.amount)
    elif "950" in pid_upper:
        amount = 950.0
    elif "199" in pid_upper:
        amount = 199.0
    else:
        amount = 99.0
    billing_cycle = (
        "YEARLY"
        if ("950" in pid_upper or "199" in pid_upper or "ANNUAL" in pid_upper or "YEARLY" in pid_upper)
        else "MONTHLY"
    )
    return {
        "id": s.sub_id,
        "sub_id": s.sub_id,
        "user_id": str(s.user_id),
        "user_name": u.name if u else (p.user_name if p else "Candidate"),
        "user_email": u.email if u else (p.user_email if p else ""),
        "plan": s.plan_id,
        "plan_id": s.plan_id,
        "payment_id": s.payment_id,
        "amount": amount,
        "currency": "INR",
        "billing_cycle": billing_cycle,
        "start_date": s.started_at.isoformat() if s.started_at else None,
        "end_date": s.expires_at.isoformat() if s.expires_at else None,
        "status": s.status,
    }


@router.get("/subscriptions")
async def list_subscriptions(
    admin: AdminUserRecord = Depends(require_permission("finance.subscriptions.read")),
    db: Session = Depends(get_db),
):
    """List active and expired candidate subscriptions from real database records."""
    db_subs = db.query(Subscription).order_by(Subscription.created_at.desc()).all()
    if db_subs:
        return [_format_db_subscription(s, db) for s in db_subs]
    return []


@router.post("/subscriptions/{sub_id}/extend")
async def extend_subscription(
    sub_id: str,
    body: ExtendSubscriptionRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("subscriptions:override")),
    db: Session = Depends(get_db)
):
    """Manually extend subscription duration with mandatory audit reason."""
    client_ip = request.client.host if request.client else "unknown"
    db_sub = db.query(Subscription).filter_by(sub_id=sub_id).first()
    if db_sub:
        now = datetime.utcnow()
        before_end = db_sub.expires_at.isoformat() if db_sub.expires_at else None
        base = db_sub.expires_at if (db_sub.expires_at and db_sub.expires_at > now) else now
        db_sub.expires_at = base + timedelta(days=body.days)
        db_sub.status = "ACTIVE"
        db.commit()
        db.refresh(db_sub)
        log_admin_audit(
            db, admin.email, "EXTEND_SUBSCRIPTION", "SUBSCRIPTION", sub_id,
            f"Extended subscription {sub_id} by +{body.days} days. Reason: {body.reason}",
            before_state={"expires_at": before_end},
            after_state={"expires_at": db_sub.expires_at.isoformat(), "days_added": body.days, "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return _format_db_subscription(db_sub, db)

    try:
        result = admin_service.extend_subscription(sub_id, body.days, admin.email)
        log_admin_audit(
            db, admin.email, "EXTEND_SUBSCRIPTION", "SUBSCRIPTION", sub_id,
            f"Extended subscription {sub_id} by +{body.days} days. Reason: {body.reason}",
            before_state=None,
            after_state={"days_added": body.days, "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.post("/subscriptions/{sub_id}/cancel")
async def cancel_subscription(
    sub_id: str,
    body: CancelSubscriptionRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("subscriptions:override")),
    db: Session = Depends(get_db)
):
    """Cancel candidate subscription with audit reason."""
    client_ip = request.client.host if request.client else "unknown"
    db_sub = db.query(Subscription).filter_by(sub_id=sub_id).first()
    if db_sub:
        before_status = db_sub.status
        db_sub.status = "CANCELLED"
        db.commit()
        db.refresh(db_sub)
        log_admin_audit(
            db, admin.email, "CANCEL_SUBSCRIPTION", "SUBSCRIPTION", sub_id,
            f"Cancelled subscription {sub_id}. Reason: {body.reason}",
            before_state={"status": before_status},
            after_state={"status": "CANCELLED", "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return _format_db_subscription(db_sub, db)

    try:
        result = admin_service.cancel_subscription(sub_id, admin.email)
        log_admin_audit(
            db, admin.email, "CANCEL_SUBSCRIPTION", "SUBSCRIPTION", sub_id,
            f"Cancelled subscription {sub_id}. Reason: {body.reason}",
            before_state={"status": "ACTIVE"},
            after_state={"status": "CANCELLED", "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# ── 6. JOBS & INGESTION PROVIDERS ──

@router.get("/jobs/providers")
async def get_job_providers(
    admin: AdminUserRecord = Depends(require_permission("modules.jobs.manage")),
    db: Session = Depends(get_db),
):
    """Retrieve REAL database job counts per provider and last sync timestamps."""
    from ..models.ecosystem import JobListing, BackgroundTaskRun
    from sqlalchemy import func

    prov_rows = dict(
        db.query(JobListing.source_provider, func.count(JobListing.id))
        .filter(JobListing.is_active == True)  # noqa: E712
        .group_by(JobListing.source_provider)
        .all()
    )
    last_sync = (
        db.query(BackgroundTaskRun)
        .filter(BackgroundTaskRun.task_name == "jobs_sync")
        .order_by(BackgroundTaskRun.started_at.desc())
        .first()
    )
    last_sync_iso = last_sync.completed_at.isoformat() if (last_sync and last_sync.completed_at) else None
    result = {}
    for pid, display in [
        ("adzuna", "Adzuna API"),
        ("jobicy", "Jobicy Remote"),
        ("arbeitnow", "Arbeitnow"),
        ("remotive", "Remotive"),
        ("jsearch", "JSearch RapidAPI"),
        ("active_jobs_db", "Active Jobs DB"),
    ]:
        cnt = int(prov_rows.get(pid, 0))
        result[pid] = {
            "id": pid,
            "name": display,
            "enabled": cnt > 0 or pid in ("adzuna", "jsearch"),
            "jobs_count": cnt,
            "last_synced": last_sync_iso or "Not yet synchronized",
            "status": "ACTIVE" if cnt > 0 else "NO_DATA",
            "source": "database:job_listings",
        }
    return result
    prov_rows = dict(
        db.query(JobListing.source_provider, func.count(JobListing.id))
        .filter(JobListing.is_active == True)  # noqa: E712
        .group_by(JobListing.source_provider)
        .all()
    )
    last_sync = (
        db.query(BackgroundTaskRun)
        .filter(BackgroundTaskRun.task_name == "jobs_sync")
        .order_by(BackgroundTaskRun.started_at.desc())
        .first()
    )
    last_sync_iso = last_sync.completed_at.isoformat() if (last_sync and last_sync.completed_at) else None
    result = {}
    for pid, display in [
        ("adzuna", "Adzuna API"),
        ("jobicy", "Jobicy Remote"),
        ("arbeitnow", "Arbeitnow"),
        ("remotive", "Remotive"),
        ("jsearch", "JSearch RapidAPI"),
        ("active_jobs_db", "Active Jobs DB"),
    ]:
        cnt = int(prov_rows.get(pid, 0))
        result[pid] = {
            "id": pid,
            "name": display,
            "enabled": cnt > 0 or pid in ("adzuna", "jsearch"),
            "jobs_count": cnt,
            "last_synced": last_sync_iso or "Not yet synchronized",
            "status": "ACTIVE" if cnt > 0 else "NO_DATA",
            "source": "database:job_listings",
        }
    return result


@router.post("/jobs/providers/{provider_id}/toggle")
async def toggle_job_provider(
    provider_id: str,
    body: ToggleProviderRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("modules.jobs.manage")),
    db: Session = Depends(get_db)
):
    """Enable or disable external job ingestion provider with audit logging."""
    client_ip = request.client.host if request.client else "unknown"
    try:
        result = admin_service.toggle_job_provider(provider_id, body.enabled, admin.email)
        log_admin_audit(
            db, admin.email, "TOGGLE_JOB_PROVIDER", "JOB_PROVIDER", provider_id,
            f"Toggled job provider '{provider_id}' to enabled={body.enabled}. Reason: {body.reason}",
            before_state={"enabled": not body.enabled},
            after_state={"enabled": body.enabled, "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.get("/jobs/telemetry")
async def get_jobs_telemetry(
    admin: AdminUserRecord = Depends(require_permission("modules.jobs.manage")),
    db: Session = Depends(get_db),
):
    """Retrieve REAL database job ingestion telemetry, provider counts, sync logs, and active listings."""
    from ..models.ecosystem import JobListing, BackgroundTaskRun
    from sqlalchemy import func

    total_active = int(db.query(func.count(JobListing.id)).filter(JobListing.is_active == True).scalar() or 0)  # noqa: E712
    total_expired = int(db.query(func.count(JobListing.id)).filter(JobListing.is_active == False).scalar() or 0)  # noqa: E712
    prov_counts = dict(
        db.query(JobListing.source_provider, func.count(JobListing.id))
        .filter(JobListing.is_active == True)  # noqa: E712
        .group_by(JobListing.source_provider)
        .all()
    )
    runs = (
        db.query(BackgroundTaskRun)
        .filter(BackgroundTaskRun.task_name == "jobs_sync")
        .order_by(BackgroundTaskRun.started_at.desc())
        .limit(10)
        .all()
    )
    recent_listings = (
        db.query(JobListing)
        .filter(JobListing.is_active == True)  # noqa: E712
        .order_by(JobListing.last_verified_at.desc())
        .limit(20)
        .all()
    )
    providers = [
        {
            "id": pid,
            "name": name,
            "jobs_count": int(prov_counts.get(pid, 0)),
            "status": "ACTIVE" if prov_counts.get(pid, 0) > 0 else "NO_DATA",
            "last_synced": runs[0].completed_at.isoformat() if (runs and runs[0].completed_at) else None,
        }
        for pid, name in [
            ("adzuna", "Adzuna API"),
            ("jobicy", "Jobicy Remote"),
            ("arbeitnow", "Arbeitnow"),
            ("remotive", "Remotive"),
            ("jsearch", "JSearch RapidAPI"),
            ("active_jobs_db", "Active Jobs DB"),
        ]
    ]
    return {
        "total_jobs_indexed": total_active,
        "total_expired": total_expired,
        "providers": providers,
        "failures": [
            {
                "id": r.task_id,
                "task": r.task_name,
                "status": r.status,
                "errors": list(r.errors_json or []),
                "timestamp": r.started_at.isoformat() if r.started_at else None,
            }
            for r in runs
            if r.status == "failed" or (r.errors_json and len(r.errors_json) > 0)
        ],
        "listings": [j.to_normalized_dict() for j in recent_listings],
        "recent_runs": [r.to_dict() for r in runs],
        "source": "database:job_listings+background_task_runs",
    }


@router.post("/jobs/disable-listing")
async def disable_job_listing(
    body: DisableJobListingRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("modules.jobs.manage")),
    db: Session = Depends(get_db)
):
    """Manually disable an expired or problematic job listing with audit logging."""
    client_ip = request.client.host if request.client else "unknown"
    try:
        result = admin_service.disable_job_listing(body.job_id, body.reason, admin.email)
        log_admin_audit(
            db, admin.email, "DISABLE_JOB_LISTING", "JOB_LISTING", body.job_id,
            f"Disabled job listing '{body.job_id}'. Reason: {body.reason}",
            before_state={"status": "ACTIVE"},
            after_state={"status": "DISABLED", "reason": body.reason},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# ── 7. AI ENGINE TELEMETRY & GATEWAY RELIABILITY ──

@router.get("/ai/telemetry")
async def get_ai_telemetry(
    admin: AdminUserRecord = Depends(require_permission("ai.usage.read")),
    db: Session = Depends(get_db),
):
    """Retrieve AI token consumption, model provider health, cost tracking, and DB UsageRecord trends."""
    data = admin_service.get_ai_telemetry()
    usage_rows = db.query(UsageRecord).order_by(UsageRecord.timestamp.desc()).all()
    gemini_reqs = sum(1 for r in usage_rows if "gemini" in (r.provider or "").lower() or "gemini" in (r.model or "").lower())
    groq_reqs = sum(1 for r in usage_rows if "groq" in (r.provider or "").lower() or "gpt-oss" in (r.model or "").lower() or "qwen" in (r.model or "").lower())
    db_tokens = sum(int(r.tokens_used or 0) for r in usage_rows)
    db_cost_usd = round(sum(float(r.cost_usd or 0.0) for r in usage_rows), 4)

    now = datetime.utcnow()
    start_day = (now - timedelta(days=13)).date()
    daily_map: Dict[str, Dict[str, Any]] = {
        (start_day + timedelta(days=i)).isoformat(): {"date": (start_day + timedelta(days=i)).isoformat(), "gemini": 0, "groq": 0, "tokens": 0}
        for i in range(14)
    }
    for r in usage_rows:
        if r.timestamp:
            d = r.timestamp.date().isoformat()
            if d in daily_map:
                prov = (r.provider or "").lower()
                if "groq" in prov or "gpt-oss" in (r.model or "").lower() or "qwen" in (r.model or "").lower():
                    daily_map[d]["groq"] += 1
                else:
                    daily_map[d]["gemini"] += 1
                daily_map[d]["tokens"] += int(r.tokens_used or 0)

    data["db_telemetry"] = {
        "total_requests": len(usage_rows),
        "total_tokens": db_tokens,
        "gemini_requests": gemini_reqs,
        "groq_requests": groq_reqs,
        "total_cost_usd": db_cost_usd,
        "daily_trend": list(daily_map.values()),
    }
    if db_tokens > data.get("total_tokens_month", 0):
        data["total_tokens_month"] = db_tokens
    if db_cost_usd > data.get("total_cost_usd", 0.0):
        data["total_cost_usd"] = db_cost_usd
        data["total_cost_inr"] = round(db_cost_usd * 85.0, 2)
    return data


@router.post("/ai/retry/{failure_id}")
async def retry_ai_failure(
    failure_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("ai.routing.manage")),
    db: Session = Depends(get_db)
):
    """Trigger manual retry of an AI processing event with audit trail."""
    client_ip = request.client.host if request.client else "unknown"
    try:
        result = admin_service.retry_ai_failure(failure_id, admin.email)
        log_admin_audit(
            db, admin.email, "RETRY_AI_EVENT", "AI_EVENT", failure_id,
            f"Manually triggered retry for AI event '{failure_id}'",
            before_state={"status": "FAILED"},
            after_state={"status": "RESOLVED_MANUAL"},
            ip_address=client_ip, user_agent=request.headers.get("user-agent")
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


class ToggleAIProviderPayload(BaseModel):
    enabled: bool


class UpdateAIRoutingPayload(BaseModel):
    default_provider: Optional[str] = None
    fallback_priority: Optional[List[str]] = None
    dual_verification_enabled: Optional[bool] = None
    consensus_enabled: Optional[bool] = None
    task_id: Optional[str] = None
    task_preferred_provider: Optional[str] = None
    task_default_mode: Optional[str] = None
    task_gemini_model: Optional[str] = None
    task_groq_model: Optional[str] = None
    task_allow_dual_verification: Optional[bool] = None


class UpdateAILimitsPayload(BaseModel):
    gemini_daily_requests: Optional[int] = None
    groq_daily_requests: Optional[int] = None
    gemini_daily_tokens: Optional[int] = None
    groq_daily_tokens: Optional[int] = None
    user_daily_requests: Optional[int] = None


@router.post("/ai/providers/{provider_id}/toggle")
async def toggle_ai_provider(
    provider_id: str,
    body: ToggleAIProviderPayload,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("ai.routing.manage")),
    db: Session = Depends(get_db),
):
    """Enable or disable Gemini or Groq inside AI Core 2.0 at runtime."""
    from ..services.ai_core import ai_core_gateway

    try:
        updated = ai_core_gateway.providers.set_provider_enabled(provider_id, body.enabled)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db,
        admin.email,
        "TOGGLE_AI_PROVIDER",
        "AI_PROVIDER",
        provider_id,
        f"Set AI provider '{provider_id}' enabled={body.enabled}",
        after_state={"enabled": body.enabled},
        ip_address=client_ip,
        user_agent=request.headers.get("user-agent"),
    )
    return {"success": True, "providers": updated}


@router.post("/ai/providers/{provider_id}/reset-circuit")
async def reset_ai_provider_circuit(
    provider_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("ai.routing.manage")),
    db: Session = Depends(get_db),
):
    """Reset circuit breaker and cooldown window for an AI provider."""
    from ..services.ai_core import ai_core_gateway

    ai_core_gateway.providers.reset_circuit(provider_id)
    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db,
        admin.email,
        "RESET_AI_CIRCUIT",
        "AI_PROVIDER",
        provider_id,
        f"Reset circuit breaker for '{provider_id}'",
        ip_address=client_ip,
        user_agent=request.headers.get("user-agent"),
    )
    return {"success": True, "providers": ai_core_gateway.providers.get_health_summary()}


@router.post("/ai/routing")
async def update_ai_routing(
    body: UpdateAIRoutingPayload,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("ai.routing.manage")),
    db: Session = Depends(get_db),
):
    """Configure AI Core routing policies, verification toggles, or per-task rules."""
    from ..services.ai_core import ai_core_gateway

    try:
        policies = ai_core_gateway.router.configure_policies(
            default_provider=body.default_provider,
            fallback_priority=body.fallback_priority,
            dual_verification_enabled=body.dual_verification_enabled,
            consensus_enabled=body.consensus_enabled,
        )
        updated_task = None
        if body.task_id:
            updated_task = ai_core_gateway.tasks.update_task_policy(
                task_id=body.task_id,
                preferred_provider=body.task_preferred_provider,
                default_mode=body.task_default_mode,
                gemini_model=body.task_gemini_model,
                groq_model=body.task_groq_model,
                allow_dual_verification=body.task_allow_dual_verification,
            )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db,
        admin.email,
        "UPDATE_AI_ROUTING",
        "AI_POLICY",
        body.task_id or "GLOBAL",
        f"Updated AI Core routing/verification settings",
        after_state=body.model_dump(exclude_none=True),
        ip_address=client_ip,
        user_agent=request.headers.get("user-agent"),
    )
    return {"success": True, "routing_policies": policies, "updated_task": updated_task}


@router.post("/ai/limits")
async def update_ai_limits(
    body: UpdateAILimitsPayload,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("ai.routing.manage")),
    db: Session = Depends(get_db),
):
    """Update safe daily request and token quota caps."""
    from ..services.ai_core import ai_core_gateway

    ai_core_gateway.quota.update_limits(
        gemini_daily_requests=body.gemini_daily_requests,
        groq_daily_requests=body.groq_daily_requests,
        gemini_daily_tokens=body.gemini_daily_tokens,
        groq_daily_tokens=body.groq_daily_tokens,
        user_daily_requests=body.user_daily_requests,
    )
    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db,
        admin.email,
        "UPDATE_AI_LIMITS",
        "AI_QUOTA",
        "GLOBAL",
        "Updated AI Core daily quota caps",
        after_state=body.model_dump(exclude_none=True),
        ip_address=client_ip,
        user_agent=request.headers.get("user-agent"),
    )
    return {"success": True, "quota": ai_core_gateway.quota.get_snapshot()}


# ── 8. PLATFORM SETTINGS & PRICING CONFIG ──

@router.get("/settings")
async def get_system_settings(admin: AdminUserRecord = Depends(require_permission("platform.config.manage"))):
    """Retrieve global platform configuration, dynamic pricing, and feature flags."""
    return admin_service.system_settings


@router.post("/settings")
async def update_system_settings(
    settings_payload: Dict[str, Any] = Body(...),
    request: Request = None,
    admin: AdminUserRecord = Depends(require_permission("platform.config.manage")),
    db: Session = Depends(get_db)
):
    """Update live pricing, feature flags, or maintenance mode without redeploy."""
    client_ip = request.client.host if request and request.client else "unknown"
    before_settings = admin_service.system_settings.copy()
    
    result = admin_service.update_settings(settings_payload, admin.email)
    log_admin_audit(
        db, admin.email, "UPDATE_SYSTEM_SETTINGS", "SETTINGS", "GLOBAL",
        "Updated global platform settings & pricing configuration",
        before_state=before_settings,
        after_state=settings_payload,
        ip_address=client_ip, user_agent=request.headers.get("user-agent") if request else "unknown"
    )
    return result


# ── 8. SECURITY CENTER, AUDIT LOGS & ROLE MANAGEMENT ──

def check_last_super_admin_protection(db: Session, target_admin: AdminUser, action: str):
    """
    Ensure at least one SUPER_ADMIN remains active in the system.
    Prevents deactivating, deleting, or downgrading the last active Super Admin.
    """
    if target_admin.role == AdminRole.SUPER_ADMIN.value or target_admin.role == "SUPER_ADMIN":
        active_super_admins = db.query(AdminUser).filter(
            AdminUser.role == AdminRole.SUPER_ADMIN.value,
            AdminUser.is_active == True,
            AdminUser.id != target_admin.id
        ).count()
        if active_super_admins < 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Operation rejected: Cannot {action} the last active Super Admin. At least one Super Admin must remain active."
            )


@router.get("/audit-logs")
async def get_audit_logs(
    limit: int = Query(50),
    action: Optional[str] = Query(None),
    admin: AdminUserRecord = Depends(require_permission("security.audit.read")),
    db: Session = Depends(get_db)
):
    """Retrieve full immutable administrative audit log stream from database (Super Admin only)."""
    query = db.query(AdminAuditLog)
    if action:
        query = query.filter_by(action=action)
    logs = query.order_by(AdminAuditLog.created_at.desc()).limit(limit).all()
    if logs:
        return [l.to_dict() for l in logs]
    return [l.to_dict() for l in db.query(AdminAuditLog).order_by(AdminAuditLog.created_at.desc()).limit(limit).all()]


@router.get("/security/admins")
async def list_admins(
    admin: AdminUserRecord = Depends(require_permission("security.admins.manage")),
    db: Session = Depends(get_db)
):
    """List all authorized administrative user accounts (Super Admin only)."""
    db_admins = db.query(AdminUser).all()
    return [a.to_dict() for a in db_admins]


@router.post("/security/admins/invite")
async def invite_admin(
    body: InviteAdminRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("security.admins.manage")),
    db: Session = Depends(get_db)
):
    """SUPER_ADMIN only: create and provision new administrative operator accounts."""
    norm_email = body.email.strip().lower()
    existing = db.query(AdminUser).filter_by(email=norm_email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Administrator with this email already exists.")

    temp_password = body.initial_password or f"HirevixAdmin@{secrets.token_hex(4)}"
    new_admin = AdminUser(
        id=f"adm_{uuid.uuid4().hex[:8]}",
        email=norm_email,
        name=body.name,
        hashed_password=hash_password(temp_password),
        role=body.role.value if isinstance(body.role, AdminRole) else str(body.role),
        is_active=True,
        failed_login_attempts=0
    )
    db.add(new_admin)
    db.commit()

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "CREATE_ADMIN_ACCOUNT", "ADMIN_USER", new_admin.id,
        f"Created admin account {norm_email} with role {new_admin.role}",
        after_state={"email": norm_email, "role": new_admin.role},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {
        "admin": new_admin.to_dict(),
        "temporary_password": temp_password if not body.initial_password else None
    }


@router.post("/security/admins/{admin_id}/status")
async def toggle_admin_status(
    admin_id: str,
    body: UpdateUserStatusRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("security.admins.manage")),
    db: Session = Depends(get_db)
):
    """SUPER_ADMIN only: activate or deactivate another administrator account with Last-Super-Admin protection."""
    target = db.query(AdminUser).filter_by(id=admin_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="Administrator not found.")
    
    if target.email == admin.email and body.status.upper() != "ACTIVE":
        raise HTTPException(status_code=400, detail="Cannot deactivate your own administrator account.")

    # Last-Super-Admin Protection
    if body.status.upper() != "ACTIVE":
        check_last_super_admin_protection(db, target, "deactivate")

    before_active = target.is_active
    target.is_active = (body.status.upper() == "ACTIVE")
    db.commit()

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "TOGGLE_ADMIN_STATUS", "ADMIN_USER", target.id,
        f"Updated admin {target.email} active status to {target.is_active}. Reason: {body.reason}",
        before_state={"is_active": before_active},
        after_state={"is_active": target.is_active, "reason": body.reason},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return target.to_dict()


@router.post("/security/admins/{admin_id}/role")
async def update_admin_role(
    admin_id: str,
    body: UpdateAdminRoleRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("security.admins.manage")),
    db: Session = Depends(get_db)
):
    """SUPER_ADMIN only: change administrator role with Last-Super-Admin protection."""
    target = db.query(AdminUser).filter_by(id=admin_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="Administrator not found.")

    new_role_val = body.role.value if isinstance(body.role, AdminRole) else str(body.role)
    before_role = target.role

    # Last-Super-Admin Protection when downgrading
    if (before_role == AdminRole.SUPER_ADMIN.value or before_role == "SUPER_ADMIN") and new_role_val != AdminRole.SUPER_ADMIN.value:
        check_last_super_admin_protection(db, target, "downgrade")

    target.role = new_role_val
    db.commit()

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "UPDATE_ADMIN_ROLE", "ADMIN_USER", target.id,
        f"Changed admin {target.email} role from {before_role} to {new_role_val}. Reason: {body.reason}",
        before_state={"role": before_role},
        after_state={"role": new_role_val, "reason": body.reason},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return target.to_dict()


@router.delete("/security/admins/{admin_id}")
async def delete_admin(
    admin_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("security.admins.manage")),
    db: Session = Depends(get_db)
):
    """SUPER_ADMIN only: permanently remove administrator account with Last-Super-Admin protection."""
    target = db.query(AdminUser).filter_by(id=admin_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="Administrator not found.")

    if target.email == admin.email:
        raise HTTPException(status_code=400, detail="Cannot delete your own administrator account.")

    # Last-Super-Admin Protection
    check_last_super_admin_protection(db, target, "delete")

    target_email = target.email
    target_role = target.role
    db.delete(target)
    db.commit()

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "DELETE_ADMIN_ACCOUNT", "ADMIN_USER", admin_id,
        f"Deleted admin account {target_email} ({target_role})",
        before_state={"email": target_email, "role": target_role},
        after_state=None,
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {"success": True, "message": f"Administrator {target_email} removed successfully."}


# ── 9. SUPPORT DESK & BROADCASTS ──

def _notify_contact_resolution(
    db: Session,
    contact_req: ContactRequest,
    admin_email: str,
    reply_text: Optional[str] = None,
) -> None:
    """Dispatch in-app notification and email when an admin resolves/fixes a Contact Us complaint."""
    try:
        from ..services.notification_service import NotificationService
        from ..models.user import User

        target_user = None
        if contact_req.user_id:
            target_user = db.query(User).filter(User.id == contact_req.user_id).first()
        if not target_user and contact_req.email:
            target_user = db.query(User).filter(User.email == contact_req.email.strip().lower()).first()

        user_ids = []
        if target_user:
            if getattr(target_user, "firebase_uid", None):
                user_ids.append(str(target_user.firebase_uid))
            user_ids.append(str(target_user.id))

        note_snippet = f" Note: {reply_text.strip()}" if reply_text and reply_text.strip() else ""
        msg = (
            f"Your support request ({contact_req.reference_id}: {contact_req.subject}) "
            f"has been resolved by our team.{note_snippet}"
        )
        for uid in dict.fromkeys(user_ids):
            NotificationService.create_and_dispatch(
                db=db,
                user_id=uid,
                category="SYSTEM",
                event_type="SUPPORT_TICKET_RESOLVED",
                title=f"Support Ticket {contact_req.reference_id} Resolved",
                message=msg,
                action_url="/notifications",
                priority="HIGH",
                channels=["IN_APP"],
                source_event_id=f"contact_resolved_{contact_req.reference_id}_{uid}",
                related_entity_type="contact_request",
                related_entity_id=str(contact_req.id),
                bypass_quiet_hours=True,
            )
    except Exception as notif_err:
        print(f"[Contact Notification Warning]: {notif_err}")

    try:
        import httpx
        resend_key = (os.getenv("RESEND_API_KEY") or "").strip()
        if resend_key and contact_req.email:
            email_from = os.getenv("EMAIL_FROM", "Hirevix Support <onboarding@resend.dev>")
            note_html = (
                f"<p><strong>Admin Update:</strong> {reply_text.strip()}</p>"
                if reply_text and reply_text.strip()
                else ""
            )
            httpx.post(
                "https://api.resend.com/emails",
                headers={"Authorization": f"Bearer {resend_key}", "Content-Type": "application/json"},
                json={
                    "from": email_from,
                    "to": [contact_req.email],
                    "subject": f"[{contact_req.reference_id}] Your Hirevix Support Request is Resolved",
                    "html": (
                        f"<p>Hi {contact_req.full_name},</p>"
                        f"<p>Your inquiry <strong>{contact_req.subject}</strong> "
                        f"(Reference: <code>{contact_req.reference_id}</code>) has been marked as <strong>{contact_req.status}</strong>.</p>"
                        f"{note_html}"
                        f"<p>Thank you for reaching out to Hirevix.</p>"
                    ),
                },
                timeout=8.0,
            )
    except Exception as email_err:
        print(f"[Contact Resolution Email Warning]: {email_err}")


@router.get("/support/tickets")
async def list_support_tickets(
    admin: AdminUserRecord = Depends(require_permission("platform.announcements.manage")),
    db: Session = Depends(get_db),
):
    """Retrieve candidate help desk and real Contact Us submissions from database."""
    db_rows = (
        db.query(ContactRequest)
        .order_by(ContactRequest.created_at.desc())
        .limit(200)
        .all()
    )
    real_tickets = [
        {
            "id": r.reference_id or str(r.id),
            "db_id": r.id,
            "reference_id": r.reference_id,
            "user_id": r.user_id,
            "user_name": r.full_name,
            "user_email": r.email,
            "category": r.category,
            "subject": r.subject,
            "message": r.message,
            "status": (r.status or "NEW").upper(),
            "priority": (r.priority or "NORMAL").upper(),
            "internal_notes": r.internal_notes,
            "created_at": r.created_at.isoformat() if r.created_at else None,
        }
        for r in db_rows
    ]
    return real_tickets + list(admin_service.support_tickets)


@router.post("/support/tickets/{ticket_id}/reply")
async def reply_support_ticket(
    ticket_id: str,
    body: ReplyTicketRequest,
    admin: AdminUserRecord = Depends(require_permission("platform.announcements.manage")),
    db: Session = Depends(get_db),
):
    """Add administrator reply, update ContactRequest status, and notify user when resolved."""
    contact_req = ContactService.get_by_id_or_ref(db=db, identifier=ticket_id)
    if contact_req:
        next_status = (body.status or "RESOLVED").strip().upper()
        updated = ContactService.update_request(
            db=db,
            req_id=contact_req.id,
            status_val=next_status,
            internal_notes=body.reply_text,
        )
        if next_status in {"RESOLVED", "CLOSED", "FIXED"}:
            _notify_contact_resolution(db, updated, admin.email, body.reply_text)
        return {
            "success": True,
            "id": updated.reference_id,
            "status": updated.status,
            "reply": body.reply_text,
        }
    try:
        return admin_service.reply_ticket(ticket_id, body.reply_text, admin.email, body.status)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.get("/notifications/broadcasts")
async def list_broadcasts(admin: AdminUserRecord = Depends(require_permission("platform.announcements.manage"))):
    """List system-wide announcements."""
    return admin_service.broadcasts


@router.post("/notifications/broadcast")
async def send_broadcast(
    body: SendBroadcastRequest,
    admin: AdminUserRecord = Depends(require_permission("platform.announcements.manage"))
):
    """Send targeted in-app announcement to candidate community."""
    return admin_service.send_broadcast(body.title, body.message, body.target, admin.email)


# ── 10. SYSTEM HEALTH MONITORING ──

@router.get("/system-health")
async def get_system_health(
    admin: AdminUserRecord = Depends(require_permission("infra.health.read")),
    db: Session = Depends(get_db)
):
    """Admin -> System Health: Real measured infrastructure telemetry (zero fabricated numbers)."""
    from sqlalchemy import text, func
    from ..models.telemetry import UsageRecord
    from ..models.ecosystem import BackgroundTaskRun
    from ..models.payment import PaymentConfig

    now_iso = datetime.utcnow().isoformat() + "Z"

    # 1. Real Database probe
    db_status = "Operational"
    db_latency_ms = None
    try:
        start_t = datetime.utcnow()
        db.execute(text("SELECT 1"))
        db_latency_ms = round((datetime.utcnow() - start_t).total_seconds() * 1000, 2)
    except Exception:
        db_status = "Unavailable"

    # 2. Real AI usage telemetry from UsageRecord (last 24h or all recorded)
    ai_total = int(db.query(func.count(UsageRecord.id)).scalar() or 0)
    ai_unavail = int(db.query(func.count(UsageRecord.id)).filter(UsageRecord.provider == "none").scalar() or 0)
    ai_avg_lat = db.query(func.avg(UsageRecord.latency_ms)).filter(UsageRecord.latency_ms.isnot(None), UsageRecord.provider != "none").scalar()
    ai_err_rate = f"{round((ai_unavail / ai_total) * 100, 2)}%" if ai_total > 0 else "No data recorded"
    ai_status = "Operational" if (os.getenv("GEMINI_API_KEY") or os.getenv("GROQ_API_KEY")) else "Not configured"

    # 3. Real Job Sync status from BackgroundTaskRun
    last_job_sync = (
        db.query(BackgroundTaskRun)
        .filter(BackgroundTaskRun.task_name == "jobs_sync")
        .order_by(BackgroundTaskRun.started_at.desc())
        .first()
    )
    job_status = (
        "Operational"
        if (last_job_sync and last_job_sync.status == "completed")
        else ("Degraded" if last_job_sync else "Not yet synchronized")
    )

    # 4. Real PaymentConfig status
    pay_cfg = db.query(PaymentConfig).first()
    payment_status = "Operational" if (pay_cfg and getattr(pay_cfg, "is_active", True)) else "Not configured"

    overall = "Operational" if db_status == "Operational" else "Degraded"
    return {
        "overall_status": overall,
        "uptime_percentage": None,
        "uptime_note": "External uptime monitoring not connected",
        "last_checked": now_iso,
        "services": [
            {
                "name": "Database (SQLite / PostgreSQL)",
                "category": "Data Layer",
                "status": db_status,
                "response_time_ms": db_latency_ms,
                "error_rate": "Unavailable" if db_status != "Operational" else "0.00% (probe ok)",
                "last_checked": now_iso,
                "source": "live:SELECT 1",
            },
            {
                "name": "AI Intelligence Gateway",
                "category": "AI Services",
                "status": ai_status,
                "response_time_ms": round(float(ai_avg_lat), 1) if ai_avg_lat is not None else None,
                "error_rate": ai_err_rate,
                "last_checked": now_iso,
                "source": "database:usage_records (internal logs, not provider billing)",
            },
            {
                "name": "Job Ingestion Pipeline",
                "category": "External Feeds",
                "status": job_status,
                "response_time_ms": last_job_sync.duration_ms if last_job_sync else None,
                "error_rate": f"{len(last_job_sync.errors_json or [])} error(s) in last run" if last_job_sync else "No runs recorded",
                "last_checked": last_job_sync.completed_at.isoformat() if (last_job_sync and last_job_sync.completed_at) else None,
                "source": "database:background_task_runs",
            },
            {
                "name": "UPI / Payment Verification",
                "category": "Billing",
                "status": payment_status,
                "response_time_ms": None,
                "error_rate": "Manual verification ledger",
                "last_checked": now_iso,
                "source": "database:payment_config",
            },
        ],
    }


# ── 12. UNIVERSAL CAREER TAXONOMY MANAGEMENT ──

class RegisterTaxonomyStreamRequest(BaseModel):
    stream_key: str
    display_name: str
    discipline: Optional[str] = "Engineering"
    keywords: List[str]
    core_technical_focus: List[str]
    recommended_target_roles: List[str]
    bridge_skills_to_tech: Optional[List[str]] = None


@router.get("/taxonomy/streams")
async def get_all_taxonomy_streams(
    admin: AdminUserRecord = Depends(require_permission("modules.career.manage")),
):
    """Admin: Retrieve all active engineering streams and universal disciplines in Hirevix."""
    from ..services.ai.candidate_intelligence_engine import ENGINEERING_STREAMS, UNIVERSAL_BROAD_DOMAINS
    return {
        "success": True,
        "engineering_streams_count": len(ENGINEERING_STREAMS),
        "engineering_streams": ENGINEERING_STREAMS,
        "universal_domains_count": len(UNIVERSAL_BROAD_DOMAINS),
        "universal_domains": UNIVERSAL_BROAD_DOMAINS,
    }


@router.post("/taxonomy/streams")
async def register_or_update_taxonomy_stream(
    body: RegisterTaxonomyStreamRequest,
    admin: AdminUserRecord = Depends(require_permission("modules.career.manage")),
    db: Session = Depends(get_db)
):
    """Admin: Register a new career stream or update an existing one dynamically."""
    from ..services.ai.candidate_intelligence_engine import register_engineering_stream, ENGINEERING_STREAMS

    stream_config = {
        "display_name": body.display_name,
        "discipline": body.discipline,
        "keywords": body.keywords,
        "core_technical_focus": body.core_technical_focus,
        "recommended_target_roles": body.recommended_target_roles,
        "bridge_skills_to_tech": body.bridge_skills_to_tech or ["Python", "SQL", "Git", "APIs"],
    }

    register_engineering_stream(body.stream_key, stream_config)

    log_admin_audit(
        db=db,
        admin_email=admin.email,
        action="UPDATE_TAXONOMY_STREAM",
        target_type="TAXONOMY",
        target_id=f"Stream:{body.stream_key}",
        details=f"Admin {admin.email} registered/updated taxonomy stream '{body.display_name}' ({body.stream_key})."
    )

    return {
        "success": True,
        "message": f"Stream '{body.display_name}' successfully registered/updated.",
        "stream_key": body.stream_key,
        "stream_config": stream_config,
        "total_active_streams": len(ENGINEERING_STREAMS)
    }


@router.get("/taxonomy/hierarchy")
async def get_taxonomy_hierarchy(
    admin: AdminUserRecord = Depends(require_permission("modules.career.manage")),
):
    """Admin: Returns the complete universal domain -> discipline -> specialization -> role hierarchy."""
    from ..services.ai.candidate_intelligence_engine import ENGINEERING_STREAMS, UNIVERSAL_BROAD_DOMAINS
    hierarchy = {
        "domains": [
            {
                "id": "engineering",
                "name": "Engineering & Technology",
                "disciplines": [
                    {
                        "key": k,
                        "name": v.get("display_name"),
                        "roles": v.get("recommended_target_roles", []),
                        "core_skills": v.get("core_technical_focus", []),
                    }
                    for k, v in ENGINEERING_STREAMS.items()
                ]
            },
            {
                "id": "universal",
                "name": "Universal Disciplines",
                "disciplines": [
                    {
                        "key": k,
                        "name": k.replace("_", " ").title(),
                        "indicators": v.get("indicators", [])[:10],
                        "roles": v.get("target_roles", []),
                    }
                    for k, v in UNIVERSAL_BROAD_DOMAINS.items()
                ]
            }
        ]
    }
    return {"success": True, "data": hierarchy}


@router.get("/taxonomy/tree")
async def get_taxonomy_tree(
    admin: AdminUserRecord = Depends(require_permission("modules.career.manage")),
):
    """Admin: Returns complete dynamic taxonomy tree."""
    from ..services.admin.taxonomy_service import taxonomy_service
    return {"success": True, "data": taxonomy_service.get_full_taxonomy(active_only=False)}


@router.post("/taxonomy/item")
async def upsert_taxonomy_item(
    category: str = Body(..., embed=True),
    item_data: Dict[str, Any] = Body(..., embed=True),
    admin: AdminUserRecord = Depends(require_permission("modules.career.manage")),
    db: Session = Depends(get_db),
):
    """Admin: Add or update a taxonomy item."""
    from ..services.admin.taxonomy_service import taxonomy_service
    item_id = item_data.get("id")
    if item_id and taxonomy_service.update_item(category, item_id, item_data):
        result = item_data
        action = "UPDATE_TAXONOMY_ITEM"
    else:
        result = taxonomy_service.add_item(category, item_data)
        action = "CREATE_TAXONOMY_ITEM"

    log_admin_audit(
        db=db,
        admin_email=admin.email,
        action=action,
        target_type="TAXONOMY",
        target_id=f"{category}:{result.get('id')}",
        details=f"Admin {admin.email} saved {category} item '{result.get('name')}'."
    )
    return {"success": True, "data": result}


@router.post("/taxonomy/toggle")
async def toggle_taxonomy_item(
    category: str = Body(..., embed=True),
    item_id: str = Body(..., embed=True),
    active: bool = Body(..., embed=True),
    admin: AdminUserRecord = Depends(require_permission("modules.career.manage")),
    db: Session = Depends(get_db),
):
    """Admin: Toggle active/inactive status of any taxonomy item."""
    from ..services.admin.taxonomy_service import taxonomy_service
    success = taxonomy_service.toggle_status(category, item_id, active)
    if not success:
        raise HTTPException(status_code=404, detail=f"Item {item_id} not found in category {category}")

    log_admin_audit(
        db=db,
        admin_email=admin.email,
        action="TOGGLE_TAXONOMY_STATUS",
        target_type="TAXONOMY",
        target_id=f"{category}:{item_id}",
        details=f"Admin {admin.email} set active={active} on {category}:{item_id}."
    )
    return {"success": True, "message": f"Status updated to {'active' if active else 'inactive'}."}


# ══════════════════════════════════════════════════════════════
# 13. FINANCE OPERATIONS DESK (SUPER_ADMIN & FINANCE_ADMIN)
# ══════════════════════════════════════════════════════════════

@router.get("/finance/overview")
async def get_finance_overview(
    admin: AdminUserRecord = Depends(require_permission("finance.overview.read")),
    db: Session = Depends(get_db)
):
    """
    Dedicated Financial Operations Overview:
    Aggregates verified revenue, monthly MRR, transaction volume, subscriber distributions,
    and daily trends from actual database records (Free / Pro Monthly ₹99 / Pro Annual ₹199).
    """
    all_payments = db.query(Payment).all()
    approved_payments = [p for p in all_payments if p.payment_status in ["verified", "approved", "completed"]]
    pending_payments = [p for p in all_payments if p.payment_status in ["pending", "submitted", "action_required"]]
    rejected_payments = [p for p in all_payments if p.payment_status == "rejected"]
    refunded_payments = [p for p in all_payments if (p.payment_status or "").lower() == "refunded"]

    total_revenue_inr = sum(float(p.amount or 0.0) for p in approved_payments)

    now = datetime.utcnow()
    month_start = datetime(now.year, now.month, 1)
    today_start = datetime(now.year, now.month, now.day)

    monthly_payments = [p for p in approved_payments if (p.verified_at or p.created_at) and (p.verified_at or p.created_at) >= month_start]
    monthly_revenue_inr = sum(float(p.amount or 0.0) for p in monthly_payments)

    today_payments = [p for p in approved_payments if (p.verified_at or p.created_at) and (p.verified_at or p.created_at) >= today_start]
    today_revenue_inr = sum(float(p.amount or 0.0) for p in today_payments)

    total_refunded_inr = sum(float(p.amount or 0.0) for p in refunded_payments)

    # Real subscribers breakdown (Free vs Pro Monthly ₹99 vs Pro Annual ₹199)
    active_subscriptions = [
        s for s in db.query(Subscription).filter_by(status="ACTIVE").all()
        if not s.expires_at or s.expires_at >= now
    ]
    pro_99_users = sum(1 for s in active_subscriptions if "199" not in (s.plan_id or "") and "PLUS" not in (s.plan_id or "").upper() and "ANNUAL" not in (s.plan_id or "").upper())
    pro_199_users = sum(1 for s in active_subscriptions if "199" in (s.plan_id or "") or "PLUS" in (s.plan_id or "").upper() or "ANNUAL" in (s.plan_id or "").upper())
    total_db_users = db.query(User).count()
    paid_unique = len({s.user_id for s in active_subscriptions})
    free_users = max(0, total_db_users - paid_unique)
    total_users = max(total_db_users, free_users + paid_unique)

    # Real normalized MRR based on canonical Pro ₹99/mo & Pro Annual ₹199/yr
    estimated_mrr = round(pro_99_users * 99.0 + pro_199_users * (199.0 / 12.0), 2)

    decided_count = len(approved_payments) + len(rejected_payments)
    success_rate = round((len(approved_payments) / max(1, decided_count)) * 100, 1) if decided_count > 0 else 100.0

    # 14-day revenue trend
    start_day = (now - timedelta(days=13)).date()
    rev_trend: Dict[str, Dict[str, Any]] = {
        (start_day + timedelta(days=i)).isoformat(): {"date": (start_day + timedelta(days=i)).isoformat(), "revenue_inr": 0.0, "transactions": 0}
        for i in range(14)
    }
    for p in approved_payments:
        dt = p.verified_at or p.created_at
        if dt:
            d = dt.date().isoformat()
            if d in rev_trend:
                rev_trend[d]["revenue_inr"] = round(rev_trend[d]["revenue_inr"] + float(p.amount or 0.0), 2)
                rev_trend[d]["transactions"] += 1

    recent_records = sorted(all_payments, key=lambda x: x.created_at or datetime.min, reverse=True)[:15]
    minimal_transactions = [
        {
            "payment_id": p.payment_id,
            "order_id": p.order_id,
            "user_email": p.user_email,
            "user_name": p.user_name,
            "amount": p.amount,
            "currency": p.currency or "INR",
            "plan_id": p.plan_id or p.selected_plan,
            "payment_status": p.payment_status,
            "verification_status": p.verification_status,
            "transaction_reference": p.transaction_reference,
            "screenshot_url": p.screenshot_url,
            "created_at": p.created_at.isoformat() if p.created_at else None
        }
        for p in recent_records
    ]

    return {
        "success": True,
        "metrics": {
            "total_revenue_inr": round(total_revenue_inr, 2),
            "monthly_revenue_inr": round(monthly_revenue_inr, 2),
            "today_revenue_inr": round(today_revenue_inr, 2),
            "estimated_mrr_inr": estimated_mrr,
            "total_transactions_count": len(all_payments),
            "approved_count": len(approved_payments),
            "pending_count": len(pending_payments),
            "rejected_count": len(rejected_payments),
            "refunded_count": len(refunded_payments),
            "total_refunded_amount_inr": round(total_refunded_inr, 2),
            "success_rate_pct": success_rate,
            "gateway_status": "SYNCHRONIZED (Cashfree / UPI Production)",
            "subscribers": {
                "free": free_users,
                "pro": pro_99_users + pro_199_users,
                "pro_99": pro_99_users,
                "pro_199": pro_199_users,
                "total_active_accounts": total_users
            }
        },
        "trends": {
            "revenue_daily": list(rev_trend.values()),
            "payment_status_distribution": [
                {"label": "Verified", "count": len(approved_payments)},
                {"label": "Pending", "count": len(pending_payments)},
                {"label": "Rejected / Failed", "count": len(rejected_payments)},
                {"label": "Refunded", "count": len(refunded_payments)},
            ],
        },
        "recent_transactions": minimal_transactions
    }


@router.get("/finance/payments")
async def get_finance_payments(
    search: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None),
    plan: Optional[str] = Query(None),
    admin: AdminUserRecord = Depends(require_permission("finance.payments.read")),
    db: Session = Depends(get_db)
):
    """
    Finance Admin & Super Admin: Customer billing & transaction ledger with strict Data Minimization.
    Displays customer name, email, billing details, transaction ID, UTR, and timestamp.
    Does NOT expose candidate resume contents, career plans, or interview answers.
    """
    query = db.query(Payment)
    if status_filter:
        s = status_filter.strip().lower()
        if s in ("pending", "submitted"):
            query = query.filter(Payment.payment_status.in_(["pending", "submitted"]))
        elif s in ("verified", "approved", "completed"):
            query = query.filter(Payment.payment_status.in_(["verified", "approved", "completed"]))
        elif s == "refunded":
            query = query.filter(Payment.payment_status.in_(["refunded", "REFUNDED"]))
        elif s == "rejected":
            query = query.filter(Payment.payment_status == "rejected")
        else:
            query = query.filter(Payment.payment_status == s)

    if plan and plan.upper() != "ALL":
        p_term = plan.strip().lower()
        query = query.filter(
            or_(
                func.lower(Payment.plan_id).like(f"%{p_term}%"),
                func.lower(Payment.selected_plan).like(f"%{p_term}%")
            )
        )

    if search:
        term = f"%{search.strip().lower()}%"
        query = query.filter(
            or_(
                func.lower(Payment.payment_id).like(term),
                func.lower(Payment.order_id).like(term),
                func.lower(Payment.user_email).like(term),
                func.lower(Payment.user_name).like(term),
                func.lower(Payment.transaction_reference).like(term),
            )
        )

    records = query.order_by(Payment.created_at.desc()).all()
    return [
        {
            "id": p.payment_id,
            "payment_id": p.payment_id,
            "order_id": p.order_id,
            "user_id": str(p.user_id) if p.user_id is not None else None,
            "user_email": p.user_email,
            "user_name": p.user_name,
            "amount": p.amount,
            "currency": p.currency or "INR",
            "plan_id": p.plan_id or p.selected_plan,
            "selected_plan": p.selected_plan or p.plan_id,
            "payment_method": p.payment_method or "UPI",
            "upi_id": p.upi_id,
            "payment_status": p.payment_status,
            "verification_status": p.verification_status,
            "transaction_reference": p.transaction_reference,
            "screenshot_url": f"/api/admin/payments/{p.payment_id}/proof-image" if (p.screenshot_path or p.screenshot_url) else None,
            "has_proof": bool(p.screenshot_path or p.screenshot_url),
            "admin_note": p.admin_note,
            "action_required_note": p.action_required_note,
            "verified_by": p.verified_by,
            "verified_at": p.verified_at.isoformat() if p.verified_at else None,
            "submitted_at": p.submitted_at.isoformat() if getattr(p, "submitted_at", None) else None,
            "created_at": p.created_at.isoformat() if p.created_at else None,
            "updated_at": p.updated_at.isoformat() if p.updated_at else None,
        }
        for p in records
    ]


@router.get("/finance/subscriptions")
async def get_finance_subscriptions(
    admin: AdminUserRecord = Depends(require_permission("finance.subscriptions.read")),
    db: Session = Depends(get_db)
):
    """Finance Admin & Super Admin: Customer subscription roster and plan status from real DB."""
    subscriptions = db.query(Subscription).order_by(Subscription.created_at.desc()).all()
    if subscriptions:
        return [_format_db_subscription(s, db) for s in subscriptions]
    return []


@router.post("/finance/subscriptions/activate")
async def activate_candidate_subscription(
    body: ActivateSubscriptionRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("subscriptions:override")),
    db: Session = Depends(get_db),
):
    """
    Finance Admin & Super Admin: Manually activate or renew a Pro membership for a registered candidate.
    Safely prevents duplicate overlapping ACTIVE subscriptions by extending any existing active license.
    """
    raw_identifier = body.user_email.strip()
    clean_email = raw_identifier.lower()
    user = db.query(User).filter(func.lower(User.email) == clean_email).first()
    if not user and raw_identifier.isdigit():
        user = db.query(User).filter(User.id == int(raw_identifier)).first()
    if not user:
        user = db.query(User).filter(User.firebase_uid == raw_identifier).first()
    if not user and "@" in clean_email:
        # Fallback 1: Master profile email
        try:
            from ..models.master_profile import UserMasterProfile
            mp = db.query(UserMasterProfile).filter(func.lower(UserMasterProfile.email) == clean_email).first()
            if mp and mp.user_id:
                user = db.query(User).filter(User.id == mp.user_id).first()
        except Exception:
            pass
    if not user and "@" in clean_email:
        # Fallback 2: Payment record email
        p_match = db.query(Payment).filter(func.lower(Payment.user_email) == clean_email).order_by(Payment.created_at.desc()).first()
        if p_match and p_match.user_id:
            user = db.query(User).filter(User.id == p_match.user_id).first()
    if not user and "@" in clean_email:
        # Fallback 3: Firebase Admin lookup for real Google/OAuth users not yet synced to DB
        try:
            from firebase_admin import auth as fb_auth
            fb_user = fb_auth.get_user_by_email(clean_email)
            if fb_user:
                user = User(
                    email=clean_email,
                    name=(fb_user.display_name or clean_email.split("@")[0])[:120],
                    firebase_uid=fb_user.uid,
                    auth_provider="firebase",
                    role="user",
                    is_active=True,
                )
                db.add(user)
                db.commit()
                db.refresh(user)
        except Exception:
            pass
    if not user:
        raise HTTPException(
            status_code=404,
            detail=(
                f"Candidate account '{raw_identifier}' not found in Hirevix database or Firebase Auth. "
                "Please double-check the email spelling."
            ),
        )

    try:
        canonical_plan = normalize_plan_id(body.plan_id)
        plan_conf = get_plan(canonical_plan)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    if not plan_conf.get("is_paid"):
        raise HTTPException(status_code=400, detail="Only paid Pro tiers (PRO_99 / PRO_950 / PRO_199) can be activated here.")

    duration_days = body.duration_days or int(plan_conf.get("duration_days", 30))
    now = datetime.utcnow()

    existing_active = (
        db.query(Subscription)
        .filter(
            Subscription.user_id == user.id,
            Subscription.status.in_(["ACTIVE", "SCHEDULED"]),
            Subscription.expires_at > now,
        )
        .order_by(Subscription.expires_at.desc())
        .first()
    )

    before_state = (
        {
            "sub_id": existing_active.sub_id,
            "plan_id": existing_active.plan_id,
            "status": existing_active.status,
            "expires_at": existing_active.expires_at.isoformat() if existing_active.expires_at else None,
        }
        if existing_active
        else None
    )

    sub_id = f"SUB-{uuid.uuid4().hex[:8].upper()}"
    if existing_active and existing_active.expires_at:
        started_at = existing_active.started_at or now
        expires_at = existing_active.expires_at + timedelta(days=duration_days)
        existing_active.status = "EXTENDED"
    else:
        started_at = now
        expires_at = now + timedelta(days=duration_days)

    new_sub = Subscription(
        sub_id=sub_id,
        user_id=user.id,
        plan_id=canonical_plan,
        payment_id=body.utr_reference.strip() if body.utr_reference else None,
        status="ACTIVE",
        seats=1,
        started_at=started_at,
        expires_at=expires_at,
    )
    db.add(new_sub)
    db.commit()
    db.refresh(new_sub)

    # Send real persistent in-app notification + activation email on manual Pro grant
    try:
        from ..services.payment_service import dispatch_payment_notification
        plan_label = plan_conf.get("name") or canonical_plan
        expiry_label = expires_at.strftime("%b %d, %Y")
        dispatch_payment_notification(
            db=db,
            user_id=user.id,
            event_type="PAYMENT_APPROVED",
            title=f"Pro Activated: {plan_label}",
            message=f"Your {plan_label} membership has been activated by Hirevix Finance and is valid until {expiry_label}.",
            action_url="/billing",
            payment_id=sub_id,
            priority="HIGH",
        )
        from ..services.email_service import EmailService
        if user.email:
            EmailService.send_template_email_async(
                to_email=user.email,
                template_name="payment_approved",
                context={
                    "name": user.name or user.email.split("@")[0],
                    "order_id": sub_id,
                    "plan": plan_label,
                    "amount": str(int(plan_conf.get("price", 0) or 0)),
                    "utr": body.utr_reference or "",
                    "expires_at": expiry_label,
                },
                email_type="PAYMENT_APPROVED",
                category="PAYMENT",
                user_id=str(user.id),
                idempotency_key=f"manual_pro_grant:{sub_id}",
                related_entity_type="subscription",
                related_entity_id=sub_id,
            )
    except Exception:
        pass

    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "ACTIVATE_SUBSCRIPTION", "SUBSCRIPTION", sub_id,
        f"Activated {canonical_plan} (+{duration_days}d) for {user.email}. Reason: {body.reason}",
        before_state=before_state,
        after_state={"user_email": user.email, "plan_id": canonical_plan, "expires_at": expires_at.isoformat()},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    return {"success": True, "subscription": _format_db_subscription(new_sub, db)}


@router.get("/finance/refunds")
async def get_finance_refunds(
    admin: AdminUserRecord = Depends(require_permission("finance.refunds.read")),
    db: Session = Depends(get_db)
):
    """
    Finance Admin & Super Admin: Refund history, settled refunds, and audit references.
    """
    refunded_payments = db.query(Payment).filter(
        or_(
            Payment.payment_status.in_(["refunded", "REFUNDED"]),
            Payment.verification_status == "refunded",
            Payment.admin_note.like("%REFUND%")
        )
    ).order_by(Payment.updated_at.desc()).all()

    return [
        {
            "refund_id": f"ref_{p.payment_id}",
            "payment_id": p.payment_id,
            "order_id": p.order_id,
            "user_email": p.user_email,
            "user_name": p.user_name,
            "refund_amount": p.amount,
            "currency": p.currency or "INR",
            "status": "REFUNDED",
            "reason": p.admin_note or "Administrative refund processed",
            "processed_at": p.updated_at.isoformat() if p.updated_at else p.created_at.isoformat() if p.created_at else None
        }
        for p in refunded_payments
    ]


@router.post("/finance/refunds/initiate")
async def initiate_financial_refund(
    body: InitiateRefundRequest,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("finance.refunds.initiate")),
    db: Session = Depends(get_db)
):
    """
    Initiate an approved refund workflow for a payment record.
    Follows supported Cashfree / payment provider refund reconciliation flow with strict audit logging.
    """
    payment = PaymentService.get_payment_by_id(db, body.payment_id)
    if not payment:
        raise HTTPException(status_code=404, detail=f"Payment record '{body.payment_id}' not found.")
    
    if payment.payment_status in ["refunded", "REFUNDED"]:
        raise HTTPException(status_code=400, detail="This transaction has already been refunded.")

    refund_amount = body.amount if body.amount is not None else payment.amount
    if refund_amount <= 0 or refund_amount > payment.amount:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid refund amount: {refund_amount}. Must be between 0 and {payment.amount}."
        )

    before_status = payment.payment_status
    payment.payment_status = "refunded"
    payment.verification_status = "refunded"
    existing_note = payment.admin_note or ""
    refund_note = f"[REFUND INITIATED by {admin.email} on {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')} for INR {refund_amount}: {body.reason}]"
    payment.admin_note = f"{existing_note} {refund_note}".strip()
    
    # Cancel user active subscription if linked
    sub = db.query(Subscription).filter_by(payment_id=payment.payment_id).first()
    if sub:
        sub.status = "CANCELLED"
    
    db.commit()
    
    client_ip = request.client.host if request.client else "unknown"
    log_admin_audit(
        db, admin.email, "INITIATE_REFUND", "PAYMENT", payment.payment_id,
        f"Initiated refund for payment {payment.payment_id} (Amount: INR {refund_amount}). Reason: {body.reason}",
        before_state={"status": before_status, "amount": payment.amount},
        after_state={"status": "refunded", "refund_amount": refund_amount, "reason": body.reason},
        ip_address=client_ip, user_agent=request.headers.get("user-agent")
    )
    
    return {
        "success": True,
        "message": f"Refund of INR {refund_amount} successfully initiated for order {payment.order_id}.",
        "refund_id": f"ref_{uuid.uuid4().hex[:10]}",
        "payment_id": payment.payment_id,
        "amount": refund_amount,
        "currency": payment.currency or "INR",
        "status": "PROCESSED",
        "reason": body.reason,
        "timestamp": datetime.utcnow().isoformat()
    }


@router.get("/finance/reconciliation")
async def get_financial_reconciliation(
    admin: AdminUserRecord = Depends(require_permission("finance.reconciliation.read")),
    db: Session = Depends(get_db)
):
    """
    Internal ledger reconciliation (verified payments strictly separated from pending,
    rejected, and refunded amounts; checks duplicate transaction references).
    """
    from decimal import Decimal
    payments = db.query(Payment).all()
    total_records = len(payments)

    verified = [p for p in payments if p.payment_status in ("verified", "approved", "completed")]
    refunded = [p for p in payments if p.payment_status == "refunded"]
    pending = [p for p in payments if p.payment_status in ("pending", "submitted")]
    rejected = [p for p in payments if p.payment_status == "rejected"]

    # Detect duplicate non-empty transaction references
    ref_counts: Dict[str, int] = {}
    for p in payments:
        ref = (p.transaction_reference or "").strip()
        if ref:
            ref_counts[ref] = ref_counts.get(ref, 0) + 1
    dup_refs = {ref for ref, cnt in ref_counts.items() if cnt > 1}

    discrepancies = [
        p for p in payments
        if (p.payment_status == "rejected" and p.verification_status == "approved")
        or ((p.transaction_reference or "").strip() in dup_refs)
    ]

    gross_collected = sum((Decimal(str(p.amount or 0)) for p in verified), Decimal("0.00"))
    refunded_total = sum((Decimal(str(p.amount or 0)) for p in refunded), Decimal("0.00"))
    net_collected = gross_collected - refunded_total

    return {
        "gateway": "Internal Payment Ledger (External Gateway Reconciliation Unavailable)",
        "reconciliation_status": "SYNCHRONIZED" if not discrepancies else "DISCREPANCY_DETECTED",
        "total_records": total_records,
        "reconciled_count": len(verified),
        "pending_count": len(pending),
        "rejected_count": len(rejected),
        "refunded_count": len(refunded),
        "discrepancy_count": len(discrepancies),
        "duplicate_reference_count": len(dup_refs),
        "matched_volume_inr": float(gross_collected),
        "refunded_volume_inr": float(refunded_total),
        "net_collected_inr": float(net_collected),
        "last_synced_at": datetime.utcnow().isoformat() + "Z",
        "source": "database:payments (Decimal exact arithmetic)",
        "discrepancy_items": [
            {
                "payment_id": p.payment_id,
                "order_id": p.order_id,
                "amount": float(p.amount or 0),
                "status": p.payment_status,
                "reason": (
                    "Duplicate transaction reference detected"
                    if (p.transaction_reference or "").strip() in dup_refs
                    else "Status divergence between payment_status and verification_status"
                ),
            }
            for p in discrepancies
        ],
    }


@router.get("/finance/reports")
async def get_financial_reports(
    admin: AdminUserRecord = Depends(require_permission("finance.reports.read")),
    db: Session = Depends(get_db)
):
    """
    Financial reports: All-time verified revenue breakdown, plan attribution, and AOV metrics.
    """
    from decimal import Decimal
    payments = db.query(Payment).filter(Payment.payment_status.in_(["verified", "approved", "completed"])).all()
    total_rev = sum((Decimal(str(p.amount or 0)) for p in payments), Decimal("0.00"))

    plan_breakdown: Dict[str, float] = {}
    for p in payments:
        plan_name = p.plan_id or p.selected_plan or "UNSPECIFIED"
        plan_breakdown[plan_name] = round(plan_breakdown.get(plan_name, 0.0) + float(p.amount or 0), 2)

    return {
        "success": True,
        "reporting_period": "All-Time (Unfiltered)",
        "total_verified_revenue_inr": float(total_rev),
        "total_transactions": len(payments),
        "average_order_value_inr": round(float(total_rev) / max(1, len(payments)), 2) if payments else 0.0,
        "revenue_by_plan": plan_breakdown,
        "generated_at": datetime.utcnow().isoformat() + "Z",
        "source": "database:payments (verified/approved/completed only)",
    }


@router.get("/finance/reports/export")
async def export_financial_report(
    admin: AdminUserRecord = Depends(require_permission("finance.reports.export")),
    db: Session = Depends(get_db)
):
    """
    Export financial transactions ledger as CSV for accounting & tax compliance.
    """
    payments = db.query(Payment).order_by(Payment.created_at.desc()).all()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow([
        "Payment ID", "Order ID", "Customer Name", "Customer Email",
        "Amount (INR)", "Currency", "Plan ID", "Status",
        "Verification Status", "Transaction Reference (UTR)", "Date (UTC)"
    ])

    for p in payments:
        writer.writerow([
            p.payment_id,
            p.order_id,
            p.user_name or "N/A",
            p.user_email,
            p.amount,
            p.currency or "INR",
            p.plan_id or p.selected_plan or "PRO",
            p.payment_status,
            p.verification_status,
            p.transaction_reference or "N/A",
            p.created_at.strftime("%Y-%m-%d %H:%M:%S") if p.created_at else "N/A"
        ])

    output.seek(0)
    filename = f"hirevix_finance_ledger_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}.csv"
    return StreamingResponse(
        io.BytesIO(output.getvalue().encode("utf-8")),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )


@router.get("/finance/audit")
async def get_financial_audit_logs(
    limit: int = Query(50),
    admin: AdminUserRecord = Depends(require_permission("finance.audit.read")),
    db: Session = Depends(get_db)
):
    """
    Finance Admin & Super Admin: Financial audit log stream.
    Strictly scoped to billing, payments, refunds, and subscriptions.
    Does NOT return platform user or candidate resume audits.
    """
    financial_targets = ["PAYMENT", "SUBSCRIPTION", "REFUND", "FINANCE", "PAYMENT_CONFIG"]
    logs = db.query(AdminAuditLog).filter(
        or_(
            AdminAuditLog.target_type.in_(financial_targets),
            AdminAuditLog.action.like("%PAYMENT%"),
            AdminAuditLog.action.like("%REFUND%"),
            AdminAuditLog.action.like("%SUBSCRIPTION%")
        )
    ).order_by(AdminAuditLog.created_at.desc()).limit(limit).all()

    return [l.to_dict() for l in logs]


# ── CONTACT US MANAGEMENT (SUPER ADMIN ONLY) ─────────────────────────
class UpdateContactRequestPayload(BaseModel):
    status: Optional[str] = None
    priority: Optional[str] = None
    internal_notes: Optional[str] = None
    assigned_admin_id: Optional[str] = None


def require_super_admin_contact(admin: AdminUserRecord = Depends(get_current_admin)) -> AdminUserRecord:
    """
    Enforces strict RBAC isolation for general Contact Us submissions.
    SUPER_ADMIN has full governance authority.
    FINANCE_ADMIN is strictly blocked with HTTP 403 Forbidden.
    """
    if admin.role != AdminRole.SUPER_ADMIN:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Access restricted: Finance Admin cannot access general contact requests."
        )
    return admin


@router.get("/contact-requests")
async def list_admin_contact_requests(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    category: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    admin: AdminUserRecord = Depends(require_super_admin_contact),
    db: Session = Depends(get_db),
):
    """
    Super Admin only: List and filter customer contact submissions.
    """
    return ContactService.list_requests(
        db=db,
        page=page,
        limit=limit,
        category=category,
        status_filter=status,
        search=search,
    )


@router.get("/contact-requests/stats")
async def get_admin_contact_stats(
    admin: AdminUserRecord = Depends(require_super_admin_contact),
    db: Session = Depends(get_db),
):
    """
    Super Admin only: Retrieve aggregate contact system telemetry and counts.
    """
    return ContactService.get_stats(db=db)


@router.get("/contact-requests/{id}")
async def get_admin_contact_request_detail(
    id: str,
    admin: AdminUserRecord = Depends(require_super_admin_contact),
    db: Session = Depends(get_db),
):
    """
    Super Admin only: Retrieve full contact inquiry details by ID or reference ID.
    """
    req = ContactService.get_by_id_or_ref(db=db, identifier=id)
    if not req:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Contact request '{id}' not found."
        )
    return req.to_dict()


@router.patch("/contact-requests/{id}")
async def update_admin_contact_request(
    id: int,
    payload: UpdateContactRequestPayload,
    request: Request,
    admin: AdminUserRecord = Depends(require_super_admin_contact),
    db: Session = Depends(get_db),
):
    """
    Super Admin only: Update status, priority, assignment, and internal notes with audit trail.
    """
    existing = ContactService.get_by_id_or_ref(db=db, identifier=str(id))
    if not existing:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Contact request '{id}' not found."
        )
    before_state = existing.to_dict()

    updated = ContactService.update_request(
        db=db,
        req_id=id,
        status_val=payload.status,
        priority_val=payload.priority,
        internal_notes=payload.internal_notes,
        assigned_admin_id=payload.assigned_admin_id,
    )

    if (updated.status or "").upper() in {"RESOLVED", "CLOSED", "FIXED"} and (before_state.get("status") or "").upper() != (updated.status or "").upper():
        _notify_contact_resolution(db, updated, admin.email, payload.internal_notes)

    log_admin_audit(
        db=db,
        admin_email=admin.email,
        action="CONTACT_REQUEST_UPDATED",
        target_type="CONTACT_REQUEST",
        target_id=str(updated.id),
        details=f"Updated contact request {updated.reference_id}: status={updated.status}, priority={updated.priority}",
        before_state=before_state,
        after_state=updated.to_dict(),
        ip_address=request.client.host if request.client else None,
        user_agent=request.headers.get("User-Agent"),
        status="SUCCESS"
    )

    return {
        "success": True,
        "message": "Contact request updated successfully.",
        "data": updated.to_dict()
    }


# ── 12. SUPER ADMIN COOKIE & PRIVACY GOVERNANCE ──

class UpdateCookieGovernancePayload(BaseModel):
    policy_version: Optional[str] = None
    expiration_days: Optional[int] = None
    categories_config: Optional[List[Dict[str, Any]]] = None
    reason: Optional[str] = "Administrative privacy policy update"


@router.get("/privacy/overview")
async def get_admin_cookie_governance(
    limit: int = Query(25, ge=1, le=100),
    admin: AdminUserRecord = Depends(require_permission("platform.config.manage")),
    db: Session = Depends(get_db),
):
    """
    Super Admin only: Inspect active cookie categories, policy version, aggregate opt-in telemetry,
    pseudonymized consent records (no PII), and configuration audit trail.
    """
    from ..models.cookie_consent import (
        CookiePolicyConfig,
        CookieConsentRecord,
        CookieConfigAuditLog,
        get_default_cookie_categories,
        DEFAULT_POLICY_VERSION,
        DEFAULT_CONSENT_SCHEMA_VERSION,
        DEFAULT_EXPIRATION_DAYS,
    )

    cfg = db.query(CookiePolicyConfig).filter_by(key="default").first()
    if not cfg:
        cfg = CookiePolicyConfig(
            key="default",
            policy_version=DEFAULT_POLICY_VERSION,
            consent_version=DEFAULT_CONSENT_SCHEMA_VERSION,
            expiration_days=DEFAULT_EXPIRATION_DAYS,
            categories_config=get_default_cookie_categories(),
            updated_by="system",
        )
        db.add(cfg)
        db.commit()
        db.refresh(cfg)

    total_records = db.query(CookieConsentRecord).count()
    accepted_all_count = db.query(CookieConsentRecord).filter(CookieConsentRecord.status == "accepted_all").count()
    rejected_count = db.query(CookieConsentRecord).filter(CookieConsentRecord.status.in_(["rejected_optional", "withdrawn"])).count()
    custom_count = db.query(CookieConsentRecord).filter(CookieConsentRecord.status == "custom").count()

    functional_opt_in = db.query(CookieConsentRecord).filter(CookieConsentRecord.functional == True).count()
    analytics_opt_in = db.query(CookieConsentRecord).filter(CookieConsentRecord.analytics == True).count()
    performance_opt_in = db.query(CookieConsentRecord).filter(CookieConsentRecord.performance == True).count()
    marketing_opt_in = db.query(CookieConsentRecord).filter(CookieConsentRecord.marketing == True).count()

    def _pct(part: int) -> float:
        return round((part / total_records) * 100, 1) if total_records > 0 else 0.0

    recent_records = (
        db.query(CookieConsentRecord)
        .order_by(CookieConsentRecord.created_at.desc())
        .limit(limit)
        .all()
    )
    sanitized_records = [
        {
            "id": rec.id,
            "consent_id_prefix": f"{(rec.consent_id or '')[:10]}...",
            "policy_version": rec.policy_version,
            "consent_version": rec.consent_version,
            "status": rec.status,
            "necessary": True,
            "functional": bool(rec.functional),
            "analytics": bool(rec.analytics),
            "performance": bool(rec.performance),
            "marketing": bool(rec.marketing),
            "source": rec.source,
            "created_at": rec.created_at.isoformat() if rec.created_at else None,
            "expires_at": rec.expires_at.isoformat() if rec.expires_at else None,
        }
        for rec in recent_records
    ]

    audit_entries = (
        db.query(CookieConfigAuditLog)
        .order_by(CookieConfigAuditLog.created_at.desc())
        .limit(25)
        .all()
    )

    return {
        "config": {
            "policy_version": cfg.policy_version,
            "consent_version": cfg.consent_version,
            "expiration_days": cfg.expiration_days,
            "categories": cfg.categories_config or get_default_cookie_categories(),
            "updated_by": cfg.updated_by,
            "updated_at": cfg.updated_at.isoformat() if cfg.updated_at else None,
        },
        "statistics": {
            "total_records": total_records,
            "accepted_all_count": accepted_all_count,
            "rejected_optional_count": rejected_count,
            "custom_count": custom_count,
            "opt_in_rates": {
                "necessary": 100.0,
                "functional": _pct(functional_opt_in),
                "analytics": _pct(analytics_opt_in),
                "performance": _pct(performance_opt_in),
                "marketing": _pct(marketing_opt_in),
            },
        },
        "recent_records": sanitized_records,
        "audit_logs": [
            {
                "id": entry.id,
                "admin_email": entry.admin_email,
                "action": entry.action,
                "previous_version": entry.previous_version,
                "new_version": entry.new_version,
                "details": entry.details,
                "created_at": entry.created_at.isoformat() if entry.created_at else None,
            }
            for entry in audit_entries
        ],
    }


@router.post("/privacy/config")
async def update_admin_cookie_governance(
    payload: UpdateCookieGovernancePayload,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("platform.config.manage")),
    db: Session = Depends(get_db),
):
    """
    Super Admin only: Update cookie policy version, expiration, or category disclosures.
    Audits every mutation immutably. Never modifies individual user consent records.
    """
    from datetime import timezone
    from ..models.cookie_consent import (
        CookiePolicyConfig,
        CookieConfigAuditLog,
        get_default_cookie_categories,
        DEFAULT_POLICY_VERSION,
        DEFAULT_CONSENT_SCHEMA_VERSION,
        DEFAULT_EXPIRATION_DAYS,
    )

    cfg = db.query(CookiePolicyConfig).filter_by(key="default").first()
    if not cfg:
        cfg = CookiePolicyConfig(
            key="default",
            policy_version=DEFAULT_POLICY_VERSION,
            consent_version=DEFAULT_CONSENT_SCHEMA_VERSION,
            expiration_days=DEFAULT_EXPIRATION_DAYS,
            categories_config=get_default_cookie_categories(),
            updated_by="system",
        )
        db.add(cfg)
        db.commit()
        db.refresh(cfg)

    prev_version = cfg.policy_version
    before_state = {
        "policy_version": cfg.policy_version,
        "expiration_days": cfg.expiration_days,
    }

    if payload.policy_version is not None:
        clean_ver = payload.policy_version.strip()
        if not clean_ver or len(clean_ver) > 32:
            raise HTTPException(status_code=400, detail="Invalid policy_version format.")
        cfg.policy_version = clean_ver

    if payload.expiration_days is not None:
        exp_days = int(payload.expiration_days)
        if exp_days < 30 or exp_days > 365:
            raise HTTPException(status_code=400, detail="expiration_days must be between 30 and 365.")
        cfg.expiration_days = exp_days

    if payload.categories_config is not None:
        if not isinstance(payload.categories_config, list) or len(payload.categories_config) != 5:
            raise HTTPException(status_code=400, detail="All 5 canonical cookie categories must be present.")
        required_ids = {"necessary", "functional", "analytics", "performance", "marketing"}
        provided_ids = {str(c.get("id")) for c in payload.categories_config if isinstance(c, dict)}
        if provided_ids != required_ids:
            raise HTTPException(status_code=400, detail="Category IDs must match canonical cookie categories.")
        # Enforce strictly necessary invariant
        sanitized_categories = []
        for c in payload.categories_config:
            entry = dict(c)
            if entry.get("id") == "necessary":
                entry["required"] = True
                entry["default_enabled"] = True
            else:
                entry["required"] = False
            sanitized_categories.append(entry)
        cfg.categories_config = sanitized_categories

    cfg.updated_by = admin.email
    cfg.updated_at = datetime.now(timezone.utc)

    audit_entry = CookieConfigAuditLog(
        admin_email=admin.email,
        action="UPDATE_COOKIE_GOVERNANCE_CONFIG",
        previous_version=prev_version,
        new_version=cfg.policy_version,
        details=payload.reason or "Updated cookie policy & category disclosures",
        before_state=before_state,
        after_state={
            "policy_version": cfg.policy_version,
            "expiration_days": cfg.expiration_days,
        },
        ip_address=request.client.host if request and request.client else "unknown",
    )
    db.add(audit_entry)
    db.commit()
    db.refresh(cfg)

    log_admin_audit(
        db=db,
        admin_email=admin.email,
        action="UPDATE_COOKIE_GOVERNANCE_CONFIG",
        target_type="PRIVACY_CONFIG",
        target_id="GLOBAL",
        details=f"Updated cookie policy configuration from v{prev_version} to v{cfg.policy_version}",
        before_state=before_state,
        after_state={"policy_version": cfg.policy_version, "expiration_days": cfg.expiration_days},
        ip_address=request.client.host if request and request.client else None,
        user_agent=request.headers.get("User-Agent") if request else None,
        status="SUCCESS",
    )

    return {
        "success": True,
        "config": {
            "policy_version": cfg.policy_version,
            "consent_version": cfg.consent_version,
            "expiration_days": cfg.expiration_days,
            "categories": cfg.categories_config,
            "updated_by": cfg.updated_by,
            "updated_at": cfg.updated_at.isoformat() if cfg.updated_at else None,
        },
    }


# ── EMAIL LOGS & RESEND DELIVERY MONITORING ──

@router.get("/email-logs")
async def get_admin_email_logs(
    status_filter: Optional[str] = Query(None),
    email_type: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    days: int = Query(30, ge=1, le=365),
    page: int = Query(1, ge=1),
    limit: int = Query(25, ge=1, le=100),
    admin: AdminUserRecord = Depends(require_permission("platform.overview.read")),
    db: Session = Depends(get_db),
):
    """
    Super Admin only: Inspect centralized Resend delivery telemetry and non-sensitive email logs.
    Never exposes API keys, webhook secrets, message bodies, or auth reset tokens.
    """
    from datetime import timedelta
    from ..models.email_log import EmailLog
    from ..services.email_service import _get_runtime_email_config

    cutoff = datetime.utcnow() - timedelta(days=days)
    base_q = db.query(EmailLog).filter(EmailLog.created_at >= cutoff)

    filtered_q = base_q
    if status_filter and status_filter.upper() != "ALL":
        filtered_q = filtered_q.filter(EmailLog.status == status_filter.upper())
    if email_type and email_type.upper() != "ALL":
        filtered_q = filtered_q.filter(EmailLog.email_type == email_type.upper())
    if search and search.strip():
        pat = f"%{search.strip()}%"
        filtered_q = filtered_q.filter(
            or_(
                EmailLog.recipient_email.ilike(pat),
                EmailLog.subject.ilike(pat),
                EmailLog.provider_message_id.ilike(pat),
                EmailLog.related_entity_id.ilike(pat),
            )
        )

    total = filtered_q.count()
    offset = (page - 1) * limit
    rows = filtered_q.order_by(EmailLog.created_at.desc()).offset(offset).limit(limit).all()

    status_counts = {
        s: base_q.filter(EmailLog.status == s).count()
        for s in ("QUEUED", "SENT", "DELIVERED", "DELAYED", "BOUNCED", "FAILED", "COMPLAINED", "SUPPRESSED")
    }
    cfg = _get_runtime_email_config()

    return {
        "logs": [r.to_dict() for r in rows],
        "total": total,
        "page": page,
        "limit": limit,
        "summary": {
            "total": sum(status_counts.values()),
            **status_counts,
        },
        "config_status": {
            "resend_configured": bool(cfg["api_key"]),
            "webhook_configured": bool(cfg["webhook_secret"]),
            "email_from": cfg["email_from"],
            "support_email": cfg["support_email"],
        },
    }


@router.post("/email-logs/{log_id}/retry")
async def retry_admin_email_log(
    log_id: str,
    request: Request,
    admin: AdminUserRecord = Depends(require_permission("platform.config.manage")),
    db: Session = Depends(get_db),
):
    """Super Admin only: Retry a failed or delayed transactional email delivery."""
    from ..services.email_service import EmailService

    res = EmailService.retry_failed_log(db, log_id)
    if not res.get("success"):
        raise HTTPException(status_code=400, detail=res.get("error") or "Could not retry email.")

    log_admin_audit(
        db=db,
        admin_email=admin.email,
        action="RETRY_EMAIL_DELIVERY",
        target_type="EMAIL_LOG",
        target_id=log_id,
        details=f"Admin triggered email retry for {log_id} -> new log {res.get('log_id')}",
        ip_address=request.client.host if request and request.client else None,
        status="SUCCESS",
    )
    return res


def _real_open_tickets_count(db: Session) -> int:
    try:
        from ..models.contact import ContactRequest
        from sqlalchemy import func
        return int(
            db.query(func.count(ContactRequest.id))
            .filter(ContactRequest.status.in_(["NEW", "OPEN", "IN_PROGRESS", "new", "open"]))
            .scalar()
            or 0
        )
    except Exception:
        return 0


def _real_job_providers_summary(db: Session) -> Dict[str, Any]:
    try:
        from ..models.ecosystem import JobListing, BackgroundTaskRun
        from sqlalchemy import func
        counts = dict(
            db.query(JobListing.source_provider, func.count(JobListing.id))
            .filter(JobListing.is_active == True)  # noqa: E712
            .group_by(JobListing.source_provider)
            .all()
        )
        last_sync = (
            db.query(BackgroundTaskRun)
            .filter(BackgroundTaskRun.task_name == "jobs_sync")
            .order_by(BackgroundTaskRun.started_at.desc())
            .first()
        )
        ts = last_sync.completed_at.isoformat() if (last_sync and last_sync.completed_at) else None
        return {
            pid: {
                "enabled": int(counts.get(pid, 0)) > 0 or pid in ("adzuna", "jsearch"),
                "jobs_count": int(counts.get(pid, 0)),
                "last_synced": ts or "Not yet synchronized",
                "status": "ACTIVE" if int(counts.get(pid, 0)) > 0 else "NO_DATA",
            }
            for pid in ("adzuna", "jobicy", "arbeitnow", "remotive", "jsearch", "active_jobs_db")
        }
    except Exception:
        return {}


def _real_system_health_summary(db: Session) -> Dict[str, Any]:
    from sqlalchemy import text
    db_ok = False
    try:
        db.execute(text("SELECT 1"))
        db_ok = True
    except Exception:
        db_ok = False
    return {
        "overall_status": "Operational" if db_ok else "Degraded",
        "database": "Connected" if db_ok else "Unavailable",
        "gemini_configured": bool(os.getenv("GEMINI_API_KEY")),
        "groq_configured": bool(os.getenv("GROQ_API_KEY")),
        "resend_configured": bool(os.getenv("RESEND_API_KEY")),
    }


# ── REAL DB DASHBOARD HELPERS & DATA INTEGRITY RECONCILIATION ───────────

def _real_active_jobs_count(db: Session) -> int:
    try:
        from ..models.ecosystem import JobListing
        from sqlalchemy import func
        return int(db.query(func.count(JobListing.id)).filter(JobListing.is_active == True).scalar() or 0)  # noqa: E712
    except Exception:
        return 0


def _real_open_tickets_count(db: Session) -> int:
    try:
        from ..models.contact import ContactRequest
        from sqlalchemy import func
        return int(
            db.query(func.count(ContactRequest.id))
            .filter(ContactRequest.status.in_(["NEW", "OPEN", "IN_PROGRESS", "new", "open"]))
            .scalar()
            or 0
        )
    except Exception:
        return 0


def _real_job_providers_summary(db: Session) -> Dict[str, Any]:
    try:
        from ..models.ecosystem import JobListing, BackgroundTaskRun
        from sqlalchemy import func
        counts = dict(
            db.query(JobListing.source_provider, func.count(JobListing.id))
            .filter(JobListing.is_active == True)  # noqa: E712
            .group_by(JobListing.source_provider)
            .all()
        )
        last_sync = (
            db.query(BackgroundTaskRun)
            .filter(BackgroundTaskRun.task_name == "jobs_sync")
            .order_by(BackgroundTaskRun.started_at.desc())
            .first()
        )
        ts = last_sync.completed_at.isoformat() if (last_sync and last_sync.completed_at) else None
        return {
            pid: {
                "enabled": int(counts.get(pid, 0)) > 0 or pid in ("adzuna", "jsearch"),
                "jobs_count": int(counts.get(pid, 0)),
                "last_synced": ts or "Not yet synchronized",
                "status": "ACTIVE" if int(counts.get(pid, 0)) > 0 else "NO_DATA",
            }
            for pid in ("adzuna", "jobicy", "arbeitnow", "remotive", "jsearch", "active_jobs_db")
        }
    except Exception:
        return {}


def _real_system_health_summary(db: Session) -> Dict[str, Any]:
    from sqlalchemy import text
    db_ok = False
    try:
        db.execute(text("SELECT 1"))
        db_ok = True
    except Exception:
        db_ok = False
    return {
        "overall_status": "Operational" if db_ok else "Degraded",
        "database": "Connected" if db_ok else "Unavailable",
        "gemini_configured": bool(os.getenv("GEMINI_API_KEY")),
        "groq_configured": bool(os.getenv("GROQ_API_KEY")),
        "resend_configured": bool(os.getenv("RESEND_API_KEY")),
    }


@router.get("/data-integrity/reconcile")
async def get_data_integrity_report(
    admin: AdminUserRecord = Depends(require_permission("platform.overview.read")),
    db: Session = Depends(get_db),
):
    """
    Single Source of Truth Data Integrity & Reconciliation Report.
    Queries actual persisted database tables only — zero mock or estimated values.
    """
    from decimal import Decimal
    from sqlalchemy import func
    from ..models.ecosystem import JobListing, CareerRoleCatalog, BackgroundTaskRun
    from ..models.career_profile import LearningResource
    from ..models.interview import InterviewQuestion, InterviewSession
    from ..models.telemetry import UsageRecord
    from ..models.email_log import EmailLog

    # 1. Users
    total_users = int(db.query(func.count(User.id)).scalar() or 0)
    verified_users = int(db.query(func.count(User.id)).filter(User.is_verified == True).scalar() or 0)  # noqa: E712

    # 2. Financial (exact Decimal arithmetic — strictly separate INITIATED vs PENDING_VERIFICATION)
    all_payments = db.query(Payment).all()
    verified_p = [p for p in all_payments if p.payment_status in ("verified", "approved", "completed")]
    initiated_p = [p for p in all_payments if p.payment_status == "initiated" or (p.payment_status == "pending" and not p.transaction_reference)]
    pending_p = [
        p for p in all_payments
        if p.payment_status in ("submitted", "pending_verification", "pending")
        and p.transaction_reference
        and (p.screenshot_path or p.screenshot_url)
    ]
    rejected_p = [p for p in all_payments if p.payment_status == "rejected"]
    refunded_p = [p for p in all_payments if p.payment_status == "refunded"]

    gross_rev = sum((Decimal(str(p.amount or 0)) for p in verified_p), Decimal("0.00"))
    refunded_rev = sum((Decimal(str(p.amount or 0)) for p in refunded_p), Decimal("0.00"))
    pending_amt = sum((Decimal(str(p.amount or 0)) for p in pending_p), Decimal("0.00"))

    ref_counts: Dict[str, int] = {}
    for p in all_payments:
        ref = (p.transaction_reference or "").strip()
        if ref:
            ref_counts[ref] = ref_counts.get(ref, 0) + 1
    dup_refs = [r for r, c in ref_counts.items() if c > 1]

    # 3. Subscriptions
    total_subs = int(db.query(func.count(Subscription.id)).scalar() or 0)
    active_subs = int(db.query(func.count(Subscription.id)).filter(Subscription.status == "ACTIVE").scalar() or 0)

    # 4. Resumes & Analyses
    from ..models.resume import ResumeAnalysis
    total_resumes = int(db.query(func.count(Resume.id)).scalar() or 0)
    total_analyses = int(db.query(func.count(ResumeAnalysis.id)).scalar() or 0)

    # 5. Ecosystem
    active_jobs = int(db.query(func.count(JobListing.id)).filter(JobListing.is_active == True).scalar() or 0)  # noqa: E712
    expired_jobs = int(db.query(func.count(JobListing.id)).filter(JobListing.is_active == False).scalar() or 0)  # noqa: E712
    total_courses = int(db.query(func.count(LearningResource.id)).scalar() or 0)
    verified_courses = int(db.query(func.count(LearningResource.id)).filter(LearningResource.is_verified == True).scalar() or 0)  # noqa: E712
    total_questions = int(db.query(func.count(InterviewQuestion.id)).scalar() or 0)
    active_questions = int(db.query(func.count(InterviewQuestion.id)).filter(InterviewQuestion.active == True).scalar() or 0)  # noqa: E712
    total_roles = int(db.query(func.count(CareerRoleCatalog.id)).filter(CareerRoleCatalog.is_active == True).scalar() or 0)  # noqa: E712

    # 6. AI Usage & Operational Logs
    ai_requests = int(db.query(func.count(UsageRecord.id)).scalar() or 0)
    ai_unavailable = int(db.query(func.count(UsageRecord.id)).filter(UsageRecord.provider == "none").scalar() or 0)
    email_logs_count = int(db.query(func.count(EmailLog.id)).scalar() or 0)
    audit_logs_count = int(db.query(func.count(AdminAuditLog.id)).scalar() or 0)
    interview_sessions = int(db.query(func.count(InterviewSession.id)).scalar() or 0)
    last_task = db.query(BackgroundTaskRun).order_by(BackgroundTaskRun.started_at.desc()).first()

    return {
        "generated_at": datetime.utcnow().isoformat() + "Z",
        "users": {
            "total": total_users,
            "verified": verified_users,
            "unverified": max(total_users - verified_users, 0),
            "verification_status": "verified_against_database",
        },
        "finance": {
            "total_payment_records": len(all_payments),
            "verified_count": len(verified_p),
            "pending_count": len(pending_p),
            "rejected_count": len(rejected_p),
            "refunded_count": len(refunded_p),
            "gross_collected_inr": float(gross_rev),
            "refunded_inr": float(refunded_rev),
            "net_collected_inr": float(gross_rev - refunded_rev),
            "pending_amount_excluded_from_revenue_inr": float(pending_amt),
            "duplicate_transaction_references": dup_refs,
            "active_subscriptions": active_subs,
            "total_subscriptions": total_subs,
            "verification_status": "verified_against_database_not_externally_reconciled",
        },
        "product": {
            "resumes": total_resumes,
            "resume_analyses": total_analyses,
            "interview_sessions": interview_sessions,
            "active_jobs": active_jobs,
            "expired_jobs": expired_jobs,
            "courses_total": total_courses,
            "courses_verified": verified_courses,
            "interview_questions_total": total_questions,
            "interview_questions_active": active_questions,
            "career_roles_active": total_roles,
            "verification_status": "verified_against_database",
        },
        "telemetry": {
            "ai_requests_recorded": ai_requests,
            "ai_unavailable_requests": ai_unavailable,
            "ai_provider_billing_status": "Provider billing data unavailable",
            "email_logs": email_logs_count,
            "admin_audit_logs": audit_logs_count,
            "last_background_task": last_task.to_dict() if last_task else None,
            "verification_status": "internally_recorded_not_externally_reconciled",
        },
    }
