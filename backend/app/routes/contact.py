"""
Hirevix Contact Us System - Public REST API Router
Provides public endpoints for submitting inquiries, support tickets, and enterprise contact requests.
"""

from typing import Optional, Dict, Any
from pydantic import BaseModel, Field
from fastapi import APIRouter, Depends, Request, HTTPException, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..services.contact_service import ContactService
from ..core.admin_jwt import decode_jwt
from ..core.entitlements import resolve_user_from_request

router = APIRouter()


class ContactSubmitRequest(BaseModel):
    fullName: str = Field(..., min_length=2, max_length=150, description="Sender's full name")
    email: str = Field(..., max_length=255, description="Sender's email address")
    category: str = Field(..., description="Category: GENERAL, TECHNICAL, BILLING, or ENTERPRISE")
    subject: str = Field(..., min_length=3, max_length=255, description="Brief subject")
    message: str = Field(..., min_length=10, max_length=5000, description="Detailed inquiry message")
    attachmentUrl: Optional[str] = Field(None, max_length=500, description="Optional document or screenshot link")
    honeypot: Optional[str] = Field(None, description="Anti-bot honeypot field")
    website: Optional[str] = Field(None, description="Alternative anti-bot honeypot field")


def extract_optional_user_id(request: Request, db: Session) -> Optional[int]:
    """
    Safely resolve authenticated user ID from Firebase ID token or backend JWT.
    Allows both authenticated candidates and unauthenticated visitors to submit.
    """
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        return None
    try:
        user = resolve_user_from_request(db, authorization=auth_header)
        if user and getattr(user, "id", None):
            return int(user.id)
    except Exception:
        pass
    token = auth_header.split(" ", 1)[1].strip()
    try:
        payload = decode_jwt(token)
        sub = payload.get("sub")
        if sub and str(sub).isdigit():
            return int(sub)
    except Exception:
        pass
    return None


@router.post("", status_code=status.HTTP_201_CREATED)
@router.post("/", status_code=status.HTTP_201_CREATED)
async def submit_contact_form(
    payload: ContactSubmitRequest,
    request: Request,
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """
    Public contact form submission endpoint.
    Includes spam shield, rate limiting, persistence, and email notification.
    """
    # Extract client metadata
    client_ip = request.client.host if request.client else None
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        client_ip = forwarded.split(",")[0].strip()
        
    user_agent = request.headers.get("User-Agent", "")
    user_id = extract_optional_user_id(request, db)

    # Honeypot shield
    honeypot_val = payload.honeypot or payload.website

    contact_req = ContactService.create_request(
        db=db,
        full_name=payload.fullName,
        email=payload.email,
        category=payload.category,
        subject=payload.subject,
        message=payload.message,
        attachment_url=payload.attachmentUrl,
        honeypot=honeypot_val,
        user_id=user_id,
        ip_address=client_ip,
        user_agent=user_agent,
    )

    return {
        "success": True,
        "reference_id": contact_req.reference_id,
        "message": "Your inquiry has been received. Our team will review your request and get back to you.",
        "data": {
            "reference_id": contact_req.reference_id,
            "full_name": contact_req.full_name,
            "email": contact_req.email,
            "category": contact_req.category,
            "subject": contact_req.subject,
            "status": contact_req.status,
            "created_at": contact_req.created_at.isoformat() if contact_req.created_at else None,
        }
    }
