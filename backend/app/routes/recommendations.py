"""
Hirevix Centralized Recommendation Intelligence Engine API Router V1.0
Unified endpoints for personalized career recommendations, next best actions, category filtering,
saved items, feedback tracking, preferences, and pipeline refresh.
"""

from typing import Dict, Any, List, Optional
from fastapi import APIRouter, Depends, Query, HTTPException, status, Body, Header
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.user import User
from ..core.auth_resolver import decode_and_authenticate_token
from ..services.recommendation.orchestrator import RecommendationOrchestrator
from ..services.recommendation.models import (
    ScoredRecommendation,
    RecommendationFeedbackRequest,
    RecommendationPreferencesUpdate,
)

router = APIRouter(prefix="/api/recommendations", tags=["Recommendation Engine"])


def resolve_request_user(
    authorization: Optional[str] = Header(None),
    userId: Optional[str] = Query(None),
    db: Session = Depends(get_db),
) -> User:
    """
    Resolve active user from Bearer JWT token, or fallback gracefully for local testing.
    """
    if authorization and authorization.startswith("Bearer "):
        token = authorization[7:].strip()
        try:
            return decode_and_authenticate_token(token, db)
        except Exception:
            pass

    # If userId query parameter is passed
    if userId:
        # Check if integer ID
        try:
            u_id = int(userId)
            found = db.query(User).filter(User.id == u_id).first()
            if found:
                return found
        except ValueError:
            # Check by email or firebase_uid
            found = db.query(User).filter(
                (User.email == userId) | (User.firebase_uid == userId)
            ).first()
            if found:
                return found

    # Fallback to primary default user in database
    default_user = db.query(User).first()
    if not default_user:
        default_user = User(
            email="candidate@hirevix.com",
            name="Alex Morgan",
            role="user",
            is_verified=True,
        )
        db.add(default_user)
        db.commit()
        db.refresh(default_user)

    return default_user


@router.get("", response_model=Dict[str, Any])
@router.get("/for-you", response_model=Dict[str, Any])
def get_for_you_recommendations(
    limit: int = Query(10, ge=1, le=50),
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Retrieve top personalized recommendations for the authenticated user,
    spanning Career, Skills, Learning, Projects, Resume, Interview, and Jobs.
    """
    try:
        recs = RecommendationOrchestrator.get_for_you(db, user, limit=limit)
        nba = RecommendationOrchestrator.get_next_best_action(db, user)

        return {
            "userId": user.id,
            "nextBestAction": nba.dict() if nba else None,
            "items": [r.dict() for r in recs],
            "total": len(recs),
            "limit": limit,
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/next-actions", response_model=Dict[str, Any])
def get_next_actions(
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Retrieve highest-leverage Next Best Action (NBA) for the user.
    """
    nba = RecommendationOrchestrator.get_next_best_action(db, user)
    return {
        "userId": user.id,
        "nextBestAction": nba.dict() if nba else None,
    }


@router.get("/categories/{category}", response_model=Dict[str, Any])
def get_recommendations_by_category(
    category: str,
    limit: int = Query(20, ge=1, le=50),
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Filter recommendations by category:
    career, skills, learning, projects, resume, interview, jobs, tools, or all.
    """
    recs = RecommendationOrchestrator.get_by_category(db, user, category=category, limit=limit)
    return {
        "userId": user.id,
        "category": category,
        "items": [r.dict() for r in recs],
        "total": len(recs),
        "limit": limit,
    }


@router.get("/saved", response_model=Dict[str, Any])
def get_saved_recommendations(
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Retrieve user's saved recommendations across all modules.
    """
    saved = RecommendationOrchestrator.get_saved(db, user)
    return {
        "userId": user.id,
        "items": [r.dict() for r in saved],
        "total": len(saved),
    }


@router.post("/refresh", response_model=Dict[str, Any])
def force_refresh_recommendations(
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Force re-evaluation of the recommendation pipeline across all domain adapters.
    """
    recs = RecommendationOrchestrator.get_recommendations_pipeline(db, user, force_refresh=True)
    nba = RecommendationOrchestrator.get_next_best_action(db, user)
    return {
        "userId": user.id,
        "message": "Recommendations refreshed successfully.",
        "nextBestAction": nba.dict() if nba else None,
        "total": len(recs),
    }


@router.post("/{recommendation_id}/save", response_model=Dict[str, Any])
def save_recommendation(
    recommendation_id: int,
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Mark a recommendation as saved.
    """
    updated = RecommendationOrchestrator.save_recommendation(db, user, recommendation_id)
    if not updated:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Recommendation {recommendation_id} not found.",
        )
    return {
        "success": True,
        "recommendation": updated.dict(),
    }


@router.post("/{recommendation_id}/dismiss", response_model=Dict[str, Any])
def dismiss_recommendation(
    recommendation_id: int,
    reason: Optional[str] = Body(None, embed=True),
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Dismiss a recommendation and trigger suppression.
    """
    success = RecommendationOrchestrator.dismiss_recommendation(db, user, recommendation_id, reason)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Recommendation {recommendation_id} not found.",
        )
    return {
        "success": True,
        "message": "Recommendation dismissed and suppressed.",
    }


@router.post("/{recommendation_id}/complete", response_model=Dict[str, Any])
def complete_recommendation(
    recommendation_id: int,
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Mark a recommendation as completed following verified user outcome.
    """
    success = RecommendationOrchestrator.complete_recommendation(db, user, recommendation_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Recommendation {recommendation_id} not found.",
        )
    return {
        "success": True,
        "message": "Recommendation marked completed.",
    }


@router.post("/{recommendation_id}/feedback", response_model=Dict[str, Any])
def submit_recommendation_feedback(
    recommendation_id: int,
    payload: RecommendationFeedbackRequest,
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Submit explicit feedback (e.g. not_relevant, more_like_this, report_inaccurate).
    """
    success = RecommendationOrchestrator.record_feedback(
        db, user, recommendation_id, payload.feedback_type, payload.user_comment, payload.metadata
    )
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Recommendation {recommendation_id} not found.",
        )
    return {
        "success": True,
        "message": "Feedback captured for model calibration.",
    }


@router.get("/preferences", response_model=Dict[str, Any])
def get_preferences(
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Fetch user-managed recommendation preferences.
    """
    return RecommendationOrchestrator.get_preferences(db, user)


@router.patch("/preferences", response_model=Dict[str, Any])
def update_preferences(
    payload: RecommendationPreferencesUpdate,
    user: User = Depends(resolve_request_user),
    db: Session = Depends(get_db),
):
    """
    Update user recommendation preferences.
    """
    return RecommendationOrchestrator.update_preferences(db, user, payload)
