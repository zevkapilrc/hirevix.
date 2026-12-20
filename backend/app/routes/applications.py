"""
Hirevix Job Applications Router — Production CRUD & Analytics
Enforces authenticated multi-user isolation via JWT tokens.
"""

from datetime import datetime
from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status, Header, Query
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from sqlalchemy import func, desc, or_

from ..database import get_db
from ..models.application import JobApplication
from ..models.user import User
from ..core.entitlements import resolve_user_from_request
from ..services.career_os_service import CareerOSService

router = APIRouter(tags=["Job Applications"])


# ── Pydantic Request & Response Schemas ──────────────────────────────────────────

class ApplicationBase(BaseModel):
    company: str = Field(..., min_length=1, max_length=200)
    role: str = Field(..., min_length=1, max_length=200)
    job_id: Optional[str] = None
    job_url: Optional[str] = None
    source: Optional[str] = "Manual"
    status: str = Field(default="Applied", max_length=30)
    date_found: Optional[datetime] = None
    date_applied: Optional[datetime] = None
    location: Optional[str] = None
    salary: Optional[str] = None
    match_score: Optional[float] = None
    resume_version_id: Optional[int] = None
    resume_version_name: Optional[str] = None
    cover_letter_text: Optional[str] = None
    interview_session_id: Optional[int] = None
    job_description: Optional[str] = None
    notes: Optional[str] = None
    next_action: Optional[str] = None
    deadline: Optional[datetime] = None


class ApplicationCreate(ApplicationBase):
    pass


class ApplicationUpdate(BaseModel):
    company: Optional[str] = None
    role: Optional[str] = None
    job_url: Optional[str] = None
    source: Optional[str] = None
    status: Optional[str] = None
    date_applied: Optional[datetime] = None
    location: Optional[str] = None
    salary: Optional[str] = None
    match_score: Optional[float] = None
    resume_version_id: Optional[int] = None
    resume_version_name: Optional[str] = None
    cover_letter_text: Optional[str] = None
    interview_session_id: Optional[int] = None
    job_description: Optional[str] = None
    notes: Optional[str] = None
    next_action: Optional[str] = None
    deadline: Optional[datetime] = None


class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: Optional[str] = None
    company: str
    role: str
    job_url: Optional[str] = None
    source: Optional[str] = None
    status: str
    date_found: Optional[datetime] = None
    date_applied: Optional[datetime] = None
    location: Optional[str] = None
    salary: Optional[str] = None
    match_score: Optional[float] = None
    resume_version_id: Optional[int] = None
    resume_version_name: Optional[str] = None
    cover_letter_text: Optional[str] = None
    interview_session_id: Optional[int] = None
    job_description: Optional[str] = None
    notes: Optional[str] = None
    next_action: Optional[str] = None
    deadline: Optional[datetime] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class StageCount(BaseModel):
    stage: str
    count: int


class ApplicationAnalytics(BaseModel):
    total_applications: int
    active_pipeline: int
    stage_breakdown: Dict[str, int]
    interview_rate_percent: float
    offer_rate_percent: float
    upcoming_deadlines_count: int


# ── Dependency: Authenticate User ──────────────────────────────────────────────

def get_authenticated_user(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
) -> User:
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required. Please provide a valid Bearer token.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


# ── Endpoints ──────────────────────────────────────────────────────────────────

@router.get("", response_model=List[ApplicationResponse])
def list_applications(
    status: Optional[str] = Query(None, description="Filter by application stage"),
    search: Optional[str] = Query(None, description="Search company or role"),
    current_user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    List all job applications belonging to the authenticated user.
    Multi-tenant isolation strictly enforced by user_id filter.
    """
    query = db.query(JobApplication).filter(JobApplication.user_id == current_user.id)

    if status:
        query = query.filter(func.lower(JobApplication.status) == status.lower())

    if search:
        pattern = f"%{search.strip()}%"
        query = query.filter(
            or_(
                JobApplication.company.ilike(pattern),
                JobApplication.role.ilike(pattern),
                JobApplication.location.ilike(pattern),
                JobApplication.notes.ilike(pattern),
            )
        )

    return query.order_by(desc(JobApplication.updated_at)).all()


@router.get("/analytics/summary", response_model=ApplicationAnalytics)
def get_application_analytics(
    current_user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Returns pipeline analytics: count by stage, interview rate, offer rate, deadlines.
    """
    apps = db.query(JobApplication).filter(JobApplication.user_id == current_user.id).all()
    total = len(apps)

    stages = {
        "saved": 0,
        "applied": 0,
        "assessment": 0,
        "interview": 0,
        "offer": 0,
        "rejected": 0,
        "withdrawn": 0,
    }

    now = datetime.utcnow()
    upcoming_deadlines = 0

    for a in apps:
        s_key = (a.status or "applied").lower()
        if s_key in stages:
            stages[s_key] += 1
        elif "interview" in s_key:
            stages["interview"] += 1
        elif "offer" in s_key:
            stages["offer"] += 1
        elif "reject" in s_key:
            stages["rejected"] += 1
        else:
            stages["applied"] += 1

        if a.deadline and a.deadline >= now:
            upcoming_deadlines += 1

    active = stages["saved"] + stages["applied"] + stages["assessment"] + stages["interview"]
    interview_or_better = stages["interview"] + stages["offer"]
    interview_rate = round((interview_or_better / total * 100), 1) if total > 0 else 0.0
    offer_rate = round((stages["offer"] / total * 100), 1) if total > 0 else 0.0

    return ApplicationAnalytics(
        total_applications=total,
        active_pipeline=active,
        stage_breakdown=stages,
        interview_rate_percent=interview_rate,
        offer_rate_percent=offer_rate,
        upcoming_deadlines_count=upcoming_deadlines,
    )


@router.post("", response_model=ApplicationResponse, status_code=status.HTTP_201_CREATED)
def create_application(
    payload: ApplicationCreate,
    current_user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Create a new job application for the authenticated user.
    """
    app_data = payload.dict()
    if not app_data.get("date_applied") and app_data.get("status", "").lower() in ("applied", "interview", "assessment", "offer"):
        app_data["date_applied"] = datetime.utcnow()

    application = JobApplication(
        user_id=current_user.id,
        **app_data
    )
    db.add(application)
    db.commit()
    db.refresh(application)
    CareerOSService.record_activity(
        db,
        user_id=current_user.id,
        event_type="application_submitted" if (application.status or "").lower() != "saved" else "job_saved",
        source_page="jobs",
        entity_type="application",
        entity_id=str(application.job_id or application.id),
        title=f"{'Applied to' if (application.status or '').lower() != 'saved' else 'Saved'} {application.role} at {application.company}",
        summary=f"Stage: {application.status}",
    )
    return application


@router.get("/{app_id}", response_model=ApplicationResponse)
def get_application(
    app_id: int,
    current_user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Retrieve single job application with multi-user boundary check.
    """
    application = (
        db.query(JobApplication)
        .filter(JobApplication.id == app_id, JobApplication.user_id == current_user.id)
        .first()
    )
    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job application not found or access denied."
        )
    return application


@router.patch("/{app_id}", response_model=ApplicationResponse)
def update_application(
    app_id: int,
    payload: ApplicationUpdate,
    current_user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Update fields of an application (e.g., stage progression, notes, match score).
    """
    application = (
        db.query(JobApplication)
        .filter(JobApplication.id == app_id, JobApplication.user_id == current_user.id)
        .first()
    )
    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job application not found or access denied."
        )

    updates = payload.dict(exclude_unset=True)
    for field, value in updates.items():
        setattr(application, field, value)

    application.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(application)
    CareerOSService.record_activity(
        db,
        user_id=current_user.id,
        event_type="application_updated",
        source_page="jobs",
        entity_type="application",
        entity_id=str(application.job_id or application.id),
        title=f"Updated {application.role} at {application.company} → {application.status}",
        summary=application.notes or f"Stage changed to {application.status}",
        dedupe_minutes=0,
    )
    return application


@router.delete("/{app_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_application(
    app_id: int,
    current_user: User = Depends(get_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Delete a job application belonging to the authenticated user.
    """
    application = (
        db.query(JobApplication)
        .filter(JobApplication.id == app_id, JobApplication.user_id == current_user.id)
        .first()
    )
    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job application not found or access denied."
        )

    db.delete(application)
    db.commit()
    return None
