"""
Hirevix Email API Routes & Verified Resend Webhook Receiver.
Handles Resend webhooks, signed one-click marketing unsubscribes,
user email preference controls, authenticated document delivery, and idempotent auth emails.
"""

from __future__ import annotations

import base64
import html as html_lib
import os
from datetime import datetime
from typing import Any, Dict, Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Query, Request, status
from fastapi.responses import HTMLResponse
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..authentication import oauth2_scheme
from ..core.auth_resolver import get_current_authenticated_user
from ..database import get_db
from ..models.email_log import EmailSuppression
from ..models.notification import NotificationPreference
from ..models.resume import Resume, ResumeAnalysis
from ..models.user import User
from ..services.email_service import (
    EmailService,
    MAX_ATTACHMENT_BYTES,
    normalize_valid_email,
    verify_resend_webhook_signature,
    verify_unsubscribe_token,
)

router = APIRouter()


class EmailPreferencesUpdate(BaseModel):
    email_enabled: Optional[bool] = None
    job_alerts: Optional[bool] = None
    resume_updates: Optional[bool] = None
    career_updates: Optional[bool] = None
    interview_reminders: Optional[bool] = None
    learning_updates: Optional[bool] = None
    marketing_emails: Optional[bool] = None


class ResumeDeliveryRequest(BaseModel):
    document_type: str = Field(default="Resume", max_length=48)
    document_title: str = Field(default="Hirevix Resume", max_length=160)
    resume_id: Optional[str] = None
    analysis_id: Optional[str] = None
    download_url: Optional[str] = Field(default=None, max_length=512)
    pdf_base64: Optional[str] = None
    filename: Optional[str] = Field(default="Hirevix-Resume.pdf", max_length=120)


class PasswordResetNoticeRequest(BaseModel):
    email: str


@router.post("/webhooks/resend", status_code=status.HTTP_200_OK)
async def resend_webhook_receiver(
    request: Request,
    db: Session = Depends(get_db),
):
    """
    Verified Resend webhook endpoint (Svix HMAC-SHA256).
    Tracks email.sent, email.delivered, email.delivery_delayed, email.bounced,
    email.complained, and email.failed idempotently.
    """
    raw_body = await request.body()
    headers = {k: v for k, v in request.headers.items()}
    ok, msg = verify_resend_webhook_signature(raw_body, headers)
    if not ok:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=msg,
        )

    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="Malformed webhook JSON payload.")

    svix_id = headers.get("svix-id") or headers.get("Svix-Id") or ""
    result = EmailService.process_resend_webhook(db, payload, svix_id)
    return {"success": True, **result}


@router.get("/unsubscribe", response_class=HTMLResponse)
async def unsubscribe_marketing_emails(
    token: str = Query(..., min_length=8),
    db: Session = Depends(get_db),
):
    """
    One-click signed unsubscribe for optional marketing & digest emails.
    Never disables essential security, authentication, or payment notifications.
    """
    email = verify_unsubscribe_token(token)
    if not email:
        raise HTTPException(status_code=400, detail="Invalid or expired unsubscribe link.")

    supp = db.query(EmailSuppression).filter_by(email=email).first()
    if not supp:
        supp = EmailSuppression(email=email, marketing_unsubscribed=True, reason="user_unsubscribe")
        db.add(supp)
    else:
        supp.marketing_unsubscribed = True
        supp.reason = "user_unsubscribe"

    # Also update NotificationPreference if matching user exists
    user = db.query(User).filter(User.email == email).first()
    if user:
        pref = db.query(NotificationPreference).filter_by(user_id=str(user.id)).first()
        if pref:
            pref.re_engagement = False
            pref.frequency = "Off"

    db.commit()
    safe_email = html_lib.escape(email)
    return HTMLResponse(
        content=f"""<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Email Preferences Updated — Hirevix</title></head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#FAF8F5;color:#252124;padding:48px 16px;">
  <div style="max-width:520px;margin:0 auto;background:#FFFFFF;border:1px solid #EAE5E7;border-radius:16px;padding:32px;text-align:center;">
    <div style="font-size:20px;font-weight:700;color:#174C3C;margin-bottom:8px;">hirevix.</div>
    <h1 style="font-size:22px;margin:12px 0;">Optional updates paused</h1>
    <p style="font-size:14px;color:#5C575B;line-height:1.6;">
      <strong>{safe_email}</strong> has been unsubscribed from optional career digest and promotional emails.
    </p>
    <p style="font-size:12px;color:#969094;line-height:1.5;margin-top:16px;">
      Essential account security, verification, and payment transaction notices remain enabled to protect your account.
    </p>
  </div>
</body>
</html>""",
        status_code=200,
    )


@router.get("/preferences")
async def get_email_preferences(
    authorization: Optional[str] = Header(None),
    token: Optional[str] = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
):
    user = await get_current_authenticated_user(authorization=authorization, token=token, db=db)
    pref = db.query(NotificationPreference).filter_by(user_id=str(user.id)).first()
    supp = db.query(EmailSuppression).filter_by(email=user.email.lower()).first()
    return {
        "email": user.email,
        "email_enabled": bool(pref.email_enabled) if pref else True,
        "job_alerts": bool(pref.job_alerts) if pref else True,
        "resume_updates": bool(pref.resume_updates) if pref else True,
        "career_updates": bool(pref.career_updates) if pref else True,
        "interview_reminders": bool(pref.interview_reminders) if pref else True,
        "learning_updates": bool(pref.learning_updates) if pref else True,
        "marketing_emails": not bool(supp.marketing_unsubscribed) if supp else True,
        "essential_security_and_payment_emails": True,
    }


@router.put("/preferences")
async def update_email_preferences(
    body: EmailPreferencesUpdate,
    authorization: Optional[str] = Header(None),
    token: Optional[str] = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
):
    user = await get_current_authenticated_user(authorization=authorization, token=token, db=db)
    pref = db.query(NotificationPreference).filter_by(user_id=str(user.id)).first()
    if not pref:
        pref = NotificationPreference(user_id=str(user.id))
        db.add(pref)

    for field in (
        "email_enabled",
        "job_alerts",
        "resume_updates",
        "career_updates",
        "interview_reminders",
        "learning_updates",
    ):
        val = getattr(body, field)
        if val is not None:
            setattr(pref, field, bool(val))

    if body.marketing_emails is not None:
        supp = db.query(EmailSuppression).filter_by(email=user.email.lower()).first()
        if not supp:
            supp = EmailSuppression(email=user.email.lower())
            db.add(supp)
        supp.marketing_unsubscribed = not bool(body.marketing_emails)
        if not body.marketing_emails:
            supp.reason = "user_preference_opt_out"

    db.commit()
    return {"success": True, "message": "Email notification preferences updated."}


@router.post("/auth/welcome")
async def send_authenticated_welcome_email(
    authorization: Optional[str] = Header(None),
    token: Optional[str] = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
):
    """Idempotently send the branded welcome email to a newly registered authenticated user."""
    user = await get_current_authenticated_user(authorization=authorization, token=token, db=db)
    if not normalize_valid_email(user.email):
        raise HTTPException(status_code=400, detail="Valid user email is not registered on this account.")

    result = EmailService.send_template_email(
        db,
        to_email=user.email,
        template_name="welcome",
        context={"name": user.name or user.email.split("@")[0]},
        email_type="WELCOME",
        category="AUTH",
        user_id=str(user.id),
        idempotency_key=f"welcome:{user.id}",
        related_entity_type="user",
        related_entity_id=str(user.id),
    )
    return {"success": bool(result.get("success")), "status": result.get("status"), "log_id": result.get("log_id")}


@router.post("/auth/password-reset-notice")
async def send_password_reset_confirmation(
    body: PasswordResetNoticeRequest,
    db: Session = Depends(get_db),
):
    """
    Anti-enumeration safe endpoint: always returns identical generic success response
    regardless of whether the email exists in database.
    """
    valid_email = normalize_valid_email(body.email)
    if valid_email:
        user = db.query(User).filter(User.email == valid_email).first()
        if user:
            EmailService.send_template_email_async(
                to_email=valid_email,
                template_name="security_alert",
                context={
                    "name": user.name or valid_email.split("@")[0],
                    "email": valid_email,
                    "event_title": "Password Reset Requested",
                    "event_detail": "A password reset request was submitted for your Hirevix account. If this was you, follow the Firebase reset link sent to your inbox.",
                    "timestamp": datetime.utcnow().strftime("%d %b %Y, %H:%M UTC"),
                },
                email_type="PASSWORD_RESET_NOTICE",
                category="AUTH",
                user_id=str(user.id),
            )
    return {
        "success": True,
        "message": "If an account exists for that email address, password reset guidance has been initiated.",
    }


@router.post("/send-resume")
async def deliver_resume_document_email(
    body: ResumeDeliveryRequest,
    authorization: Optional[str] = Header(None),
    token: Optional[str] = Depends(oauth2_scheme),
    db: Session = Depends(get_db),
):
    """
    Deliver user's own Resume, Cover Letter, or Analysis Report strictly to their authenticated email.
    Validates ownership of referenced resume/analysis records and caps PDF attachments at 8MB.
    """
    user = await get_current_authenticated_user(authorization=authorization, token=token, db=db)
    if not normalize_valid_email(user.email):
        raise HTTPException(status_code=400, detail="Your account does not have a valid verified email.")

    # Enforce ownership on referenced entities
    if body.resume_id:
        res_rec = None
        if str(body.resume_id).isdigit():
            res_rec = db.query(Resume).filter_by(id=int(body.resume_id)).first()
        if res_rec and str(res_rec.user_id) != str(user.id):
            raise HTTPException(status_code=403, detail="Access denied: cannot send another user's resume.")

    if body.analysis_id:
        ana_rec = db.query(ResumeAnalysis).filter_by(id=body.analysis_id).first()
        if ana_rec and ana_rec.user_id and str(ana_rec.user_id) != str(user.id):
            raise HTTPException(status_code=403, detail="Access denied: cannot send another user's analysis.")

    attachments = None
    if body.pdf_base64:
        try:
            raw_pdf = base64.b64decode(body.pdf_base64, validate=True)
        except Exception:
            raise HTTPException(status_code=400, detail="Invalid base64 PDF payload.")
        if len(raw_pdf) > MAX_ATTACHMENT_BYTES:
            raise HTTPException(
                status_code=413,
                detail="PDF attachment exceeds the 8MB limit. Use the secure workspace download link instead.",
            )
        safe_fn = os.path.basename(body.filename or "Hirevix-Document.pdf")
        if not safe_fn.lower().endswith(".pdf"):
            safe_fn = f"{safe_fn}.pdf"
        attachments = [{"filename": safe_fn, "content": body.pdf_base64}]

    result = EmailService.send_template_email(
        db,
        to_email=user.email,
        template_name="resume_delivery",
        context={
            "name": user.name or user.email.split("@")[0],
            "document_type": body.document_type,
            "document_title": body.document_title,
            "download_url": body.download_url,
            "has_attachment": bool(attachments),
        },
        email_type="RESUME_DELIVERY",
        category="RESUME",
        user_id=str(user.id),
        related_entity_type="resume" if body.resume_id else ("analysis" if body.analysis_id else "document"),
        related_entity_id=body.resume_id or body.analysis_id,
        attachments=attachments,
    )
    if not result.get("success"):
        raise HTTPException(status_code=502, detail=result.get("error") or "Document email dispatch failed.")
    return result
