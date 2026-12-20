"""
Hirevix Contact Us System - Service Layer
Handles validation, spam protection, rate limiting, reference ID generation,
persistence, email dispatch, and administrative workflows.
"""

import os
import random
import string
import logging
from datetime import datetime, timedelta
from typing import Dict, Any, List, Optional, Tuple
from sqlalchemy.orm import Session
from sqlalchemy import func, or_, and_, desc
from fastapi import HTTPException, status

from ..models.contact import ContactRequest
from ..config import get_settings

logger = logging.getLogger(__name__)

VALID_CATEGORIES = {"GENERAL", "TECHNICAL", "BILLING", "ENTERPRISE"}
VALID_STATUSES = {"NEW", "OPEN", "IN_PROGRESS", "WAITING_FOR_USER", "RESOLVED", "CLOSED"}
VALID_PRIORITIES = {"LOW", "NORMAL", "HIGH", "URGENT"}
SUPPORT_EMAIL = os.environ.get("SUPPORT_EMAIL", "hirevixai@gmail.com")


def generate_reference_id(db: Session) -> str:
    """
    Generate unique reference ID formatted as HVX-CT-YYYYMMDD-XXXX.
    Ensures collision avoidance across high concurrency.
    """
    date_str = datetime.utcnow().strftime("%Y%m%d")
    chars = string.ascii_uppercase + string.digits
    
    for _ in range(20):
        suffix = "".join(random.choices(chars, k=4))
        ref_id = f"HVX-CT-{date_str}-{suffix}"
        exists = db.query(ContactRequest.id).filter(ContactRequest.reference_id == ref_id).first()
        if not exists:
            return ref_id
            
    # Fallback with timestamp microsecond
    micro = datetime.utcnow().strftime("%f")[:4]
    return f"HVX-CT-{date_str}-{micro}"


class ContactService:

    @staticmethod
    def check_rate_limit(db: Session, ip_address: Optional[str], email: str, max_requests: int = 5, window_minutes: int = 10) -> None:
        """
        Enforce rate limits per IP and Email address (5 submissions / 10 minutes).
        """
        cutoff = datetime.utcnow() - timedelta(minutes=window_minutes)
        clean_email = email.strip().lower()
        
        # Check by email
        email_count = db.query(func.count(ContactRequest.id)).filter(
            ContactRequest.email == clean_email,
            ContactRequest.created_at >= cutoff
        ).scalar() or 0
        
        if email_count >= max_requests:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Too many contact submissions from this email. Please wait a few minutes before submitting another request."
            )
            
        # Check by IP if available
        if ip_address:
            ip_count = db.query(func.count(ContactRequest.id)).filter(
                ContactRequest.ip_address == ip_address,
                ContactRequest.created_at >= cutoff
            ).scalar() or 0
            
            if ip_count >= (max_requests * 2):
                raise HTTPException(
                    status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                    detail="Submission rate limit exceeded. Please wait a few minutes before submitting again."
                )

    @staticmethod
    def check_spam(honeypot: Optional[str] = None) -> None:
        """
        Honeypot field verification. If populated, request is rejected.
        """
        if honeypot and honeypot.strip():
            logger.warning("[SPAM SHIELD] Honeypot field was triggered.")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Spam detection triggered. Your submission could not be processed."
            )

    @staticmethod
    def create_request(
        db: Session,
        full_name: str,
        email: str,
        category: str,
        subject: str,
        message: str,
        attachment_url: Optional[str] = None,
        honeypot: Optional[str] = None,
        user_id: Optional[int] = None,
        ip_address: Optional[str] = None,
        user_agent: Optional[str] = None,
    ) -> ContactRequest:
        """
        Validate, create, persist, and trigger dispatch for a new contact request.
        """
        # 1. Spam shield
        ContactService.check_spam(honeypot)
        
        # 2. Input normalization & validation
        clean_name = full_name.strip()
        clean_email = email.strip().lower()
        clean_subject = subject.strip()
        clean_message = message.strip()
        clean_cat = category.strip().upper()
        
        if not clean_name or len(clean_name) < 2:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Please provide a valid full name.")
            
        if "@" not in clean_email or "." not in clean_email.split("@")[-1]:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Please provide a valid email address.")
            
        if clean_cat not in VALID_CATEGORIES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid category '{category}'. Must be one of: {', '.join(sorted(VALID_CATEGORIES))}."
            )
            
        if not clean_subject or len(clean_subject) < 3:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Subject must be at least 3 characters.")
            
        if not clean_message or len(clean_message) < 10:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Message must be at least 10 characters long.")

        # 3. Rate limiting
        ContactService.check_rate_limit(db, ip_address, clean_email)

        # 4. Reference ID & Priority assignment
        ref_id = generate_reference_id(db)
        priority = "NORMAL"
        if clean_cat in ("BILLING", "ENTERPRISE"):
            priority = "HIGH"

        # 5. Persist to Database
        contact_req = ContactRequest(
            reference_id=ref_id,
            user_id=user_id,
            full_name=clean_name,
            email=clean_email,
            category=clean_cat,
            subject=clean_subject,
            message=clean_message,
            attachment_url=attachment_url.strip() if attachment_url else None,
            status="NEW",
            priority=priority,
            ip_address=ip_address,
            user_agent=user_agent[:250] if user_agent else None,
            created_at=datetime.utcnow(),
            updated_at=datetime.utcnow(),
        )
        
        db.add(contact_req)
        db.commit()
        db.refresh(contact_req)
        logger.info(f"[CONTACT CREATED] Reference {contact_req.reference_id} created for {contact_req.email}")

        # 6. Resilient Background Email Dispatch
        import threading
        threading.Thread(target=ContactService._dispatch_emails, args=(contact_req,), daemon=True).start()

        return contact_req

    @staticmethod
    def _dispatch_emails(req: ContactRequest) -> None:
        """
        Dispatch notification email to support team and auto-acknowledgment to sender
        via the centralized Hirevix Resend EmailService with XSS escaping & idempotency.
        Fails safely without raising so the DB transaction remains persisted.
        """
        try:
            from .email_service import EmailService

            EmailService.send_template_email(
                None,
                to_email=SUPPORT_EMAIL,
                template_name="admin_support_alert",
                context={
                    "reference_id": req.reference_id,
                    "category": req.category,
                    "subject_line": req.subject,
                    "full_name": req.full_name,
                    "sender_email": req.email,
                    "message": req.message,
                },
                email_type="ADMIN_SUPPORT_ALERT",
                category="SUPPORT",
                reply_to=req.email,
                idempotency_key=f"contact_admin:{req.reference_id}",
                related_entity_type="contact_request",
                related_entity_id=req.reference_id,
            )

            EmailService.send_template_email(
                None,
                to_email=req.email,
                template_name="support_confirmation",
                context={
                    "name": req.full_name,
                    "reference_id": req.reference_id,
                    "category": req.category,
                    "subject_line": req.subject,
                },
                email_type="SUPPORT_CONFIRMATION",
                category="SUPPORT",
                idempotency_key=f"contact_user:{req.reference_id}",
                related_entity_type="contact_request",
                related_entity_id=req.reference_id,
            )
        except Exception as e:
            logger.warning(f"[EMAIL DISPATCH EXCEPTION]: {e}")

    @staticmethod
    def list_requests(
        db: Session,
        page: int = 1,
        limit: int = 20,
        category: Optional[str] = None,
        status_filter: Optional[str] = None,
        search: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        List contact inquiries with pagination and filters for Super Admin.
        """
        query = db.query(ContactRequest)

        if category and category.upper() in VALID_CATEGORIES:
            query = query.filter(ContactRequest.category == category.upper())

        if status_filter and status_filter.upper() in VALID_STATUSES:
            query = query.filter(ContactRequest.status == status_filter.upper())

        if search and search.strip():
            term = f"%{search.strip()}%"
            query = query.filter(
                or_(
                    ContactRequest.reference_id.ilike(term),
                    ContactRequest.email.ilike(term),
                    ContactRequest.full_name.ilike(term),
                    ContactRequest.subject.ilike(term),
                )
            )

        total = query.count()
        offset = (max(1, page) - 1) * max(1, limit)
        items = query.order_by(desc(ContactRequest.created_at)).offset(offset).limit(limit).all()

        return {
            "items": [item.to_dict() for item in items],
            "total": total,
            "page": page,
            "limit": limit,
            "pages": (total + limit - 1) // limit if limit > 0 else 1,
        }

    @staticmethod
    def get_by_id_or_ref(db: Session, identifier: str) -> Optional[ContactRequest]:
        """
        Retrieve request by numeric ID or reference ID.
        """
        if identifier.isdigit():
            req = db.query(ContactRequest).filter(ContactRequest.id == int(identifier)).first()
            if req:
                return req
        return db.query(ContactRequest).filter(ContactRequest.reference_id == identifier.strip()).first()

    @staticmethod
    def update_request(
        db: Session,
        req_id: int,
        status_val: Optional[str] = None,
        priority_val: Optional[str] = None,
        internal_notes: Optional[str] = None,
        assigned_admin_id: Optional[str] = None,
    ) -> ContactRequest:
        """
        Update status, priority, assignment, and internal notes.
        """
        req = db.query(ContactRequest).filter(ContactRequest.id == req_id).first()
        if not req:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Contact request not found.")

        if status_val:
            s_clean = status_val.strip().upper()
            if s_clean not in VALID_STATUSES:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Invalid status '{status_val}'.")
            req.status = s_clean
            if s_clean in ("RESOLVED", "CLOSED") and not req.resolved_at:
                req.resolved_at = datetime.utcnow()

        if priority_val:
            p_clean = priority_val.strip().upper()
            if p_clean not in VALID_PRIORITIES:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"Invalid priority '{priority_val}'.")
            req.priority = p_clean

        if internal_notes is not None:
            req.internal_notes = internal_notes.strip()

        if assigned_admin_id is not None:
            req.assigned_admin_id = assigned_admin_id.strip() if assigned_admin_id.strip() else None

        req.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(req)
        return req

    @staticmethod
    def get_stats(db: Session) -> Dict[str, Any]:
        """
        Aggregate overview metrics for Super Admin.
        """
        total = db.query(func.count(ContactRequest.id)).scalar() or 0
        new_count = db.query(func.count(ContactRequest.id)).filter(ContactRequest.status == "NEW").scalar() or 0
        in_progress = db.query(func.count(ContactRequest.id)).filter(ContactRequest.status == "IN_PROGRESS").scalar() or 0
        resolved = db.query(func.count(ContactRequest.id)).filter(ContactRequest.status.in_(["RESOLVED", "CLOSED"])).scalar() or 0

        # By Category
        by_category = {}
        for cat in sorted(VALID_CATEGORIES):
            cnt = db.query(func.count(ContactRequest.id)).filter(ContactRequest.category == cat).scalar() or 0
            by_category[cat] = cnt

        return {
            "total": total,
            "new": new_count,
            "in_progress": in_progress,
            "resolved": resolved,
            "by_category": by_category,
        }
