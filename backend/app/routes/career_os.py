"""
Hirevix Career Operating System API Router (/api/v1/career-os)
Provides the unified Career Intelligence Hub across Career, Jobs, Interview, Learning & Resume:
- Strict user isolation via authenticated Bearer JWT (never leaks user A into user B)
- Unified context snapshot
- Chronological filterable CareerActivityEvent log
- Persistent Career Goals & Milestones CRUD
- Skill confirmation (user_confirmed vs resume_extracted)
- Grounded AI Career Assistant (via ai_core_gateway)
- Persistent Learning Roadmap State & Job Alerts Preferences
"""

from typing import Any, Dict, List, Optional
from fastapi import APIRouter, Body, Depends, Header, HTTPException, Query, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..core.entitlements import resolve_user_from_request
from ..database import get_db
from ..models.user import User
from ..services.career_os_service import CareerOSService

router = APIRouter(tags=["Career Operating System"])


def _require_user(db: Session, authorization: Optional[str]) -> User:
    user = resolve_user_from_request(db, authorization=authorization)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required to access your personal Career Operating System.",
        )
    return user


class ActivityLogRequest(BaseModel):
    event_type: str = Field(..., min_length=2, max_length=64)
    source_page: str = Field(..., min_length=2, max_length=32)
    title: str = Field(..., min_length=2, max_length=250)
    summary: Optional[str] = ""
    entity_type: Optional[str] = None
    entity_id: Optional[str] = None
    metadata: Optional[Dict[str, Any]] = None


class SkillConfirmRequest(BaseModel):
    skill_name: str = Field(..., min_length=1, max_length=140)
    category: str = "technical"
    proficiency_level: str = "intermediate"
    years_of_experience: Optional[float] = None


class CareerAssistantRequest(BaseModel):
    question: str = Field(..., min_length=2, max_length=1500)
    target_role: Optional[str] = None


@router.get("/context")
def get_unified_career_os_context(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    """Unified Career OS context strictly isolated to the authenticated user."""
    user = _require_user(db, authorization)
    return {
        "success": True,
        "data": CareerOSService.get_unified_context(db, user),
    }


@router.get("/activity")
def list_career_activities(
    source_page: Optional[str] = Query(None),
    event_type: Optional[str] = Query(None),
    limit: int = Query(40, ge=1, le=100),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    return {
        "success": True,
        "items": CareerOSService.list_activities(
            db, user.id, source_page=source_page, event_type=event_type, limit=limit
        ),
    }


@router.post("/activity")
def record_career_activity(
    payload: ActivityLogRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    ev = CareerOSService.record_activity(
        db=db,
        user_id=user.id,
        event_type=payload.event_type,
        source_page=payload.source_page,
        title=payload.title,
        summary=payload.summary or "",
        entity_type=payload.entity_type,
        entity_id=payload.entity_id,
        metadata=payload.metadata,
    )
    return {
        "success": ev is not None,
        "activity_id": ev.id if ev else None,
    }


@router.get("/goals")
def list_career_goals(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    return {"success": True, "goals": CareerOSService.list_goals(db, user.id)}


@router.post("/goals")
def create_career_goal(
    payload: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    try:
        goal = CareerOSService.create_goal(db, user, payload)
        return {"success": True, "goal": goal}
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))


@router.patch("/goals/{goal_id}")
def update_career_goal(
    goal_id: int,
    payload: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    try:
        goal = CareerOSService.update_goal(db, user, goal_id, payload)
        return {"success": True, "goal": goal}
    except ValueError as ve:
        raise HTTPException(status_code=404, detail=str(ve))


@router.delete("/goals/{goal_id}")
def delete_career_goal(
    goal_id: int,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    ok = CareerOSService.delete_goal(db, user.id, goal_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Career goal not found.")
    return {"success": True}


@router.post("/skills/confirm")
def confirm_career_skill(
    payload: SkillConfirmRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    try:
        skill = CareerOSService.confirm_user_skill(
            db,
            user,
            skill_name=payload.skill_name,
            category=payload.category,
            proficiency_level=payload.proficiency_level,
            years_of_experience=payload.years_of_experience,
        )
        return {"success": True, "skill": skill}
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))


@router.post("/assistant")
async def career_intelligence_assistant(
    payload: CareerAssistantRequest,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    try:
        return await CareerOSService.ask_career_assistant(
            db, user, question=payload.question, target_role_override=payload.target_role
        )
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))


@router.get("/learning-state")
def get_persisted_learning_state(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    return {"success": True, "state": CareerOSService.get_learning_state(db, user)}


@router.put("/learning-state")
def update_persisted_learning_state(
    payload: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    return {"success": True, "state": CareerOSService.update_learning_state(db, user, payload)}


@router.get("/job-alerts")
def get_user_job_alerts(
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    return {"success": True, "alerts": CareerOSService.get_job_alerts(db, user)}


@router.put("/job-alerts")
def update_user_job_alerts(
    payload: Dict[str, Any] = Body(...),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = _require_user(db, authorization)
    return {"success": True, "alerts": CareerOSService.update_job_alerts(db, user, payload)}
