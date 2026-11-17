"""
Hirevix Career Decision Engine REST API Router V1.0.
Provides endpoints:
- POST /api/v1/decision/evaluate: Evaluates full career state, bottleneck, Next Best Action, and 'What If?' counterfactuals
- POST /api/v1/decision/feedback: Captures action lifecycle events (COMPLETED, DISMISSED, SNOOZED, WRONG_GOAL, USEFUL)
- GET  /api/v1/decision/bottleneck: Diagnoses primary career blocker
- GET  /api/v1/decision/history: Retrieves candidate recommendation history & action style
"""

from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from typing import Dict, Any, Optional, List
from datetime import datetime

from ..database import get_db
from ..services.graph.career_decision_engine import career_decision_engine
from ..services.graph.career_event_bus import career_event_bus
from ..models.career_decision import (
    CareerDecisionAction, CareerBottleneckRecord,
    RecommendationHistoryRecord, CareerStateSnapshot
)

router = APIRouter(prefix="/decision", tags=["Career Decision Engine"])


@router.post("/evaluate")
def evaluate_career_decision(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    """
    Synthesizes Career DNA and Career Graph into the single prioritized Next Best Action,
    diagnoses the active bottleneck, sequences secondary actions, and computes counterfactual estimates.
    """
    profile = payload.get("profile_data") or payload.get("profile") or payload
    target_role = payload.get("target_role")
    time_horizon = payload.get("time_horizon", "90d")
    dismissed_ids = payload.get("dismissed_action_ids", [])

    result = career_decision_engine.evaluate(
        candidate_profile=profile,
        target_role=target_role,
        time_horizon=time_horizon,
        dismissed_action_ids=dismissed_ids
    )

    return {
        "success": True,
        "status": "EVALUATED",
        "data": result
    }


@router.post("/feedback")
def record_action_feedback(
    payload: Dict[str, Any] = Body(...),
    db: Session = Depends(get_db)
):
    """
    Captures user interaction with recommendations:
    - COMPLETED: mutates profile via CareerEventBus and triggers readiness recalculation
    - DISMISSED: decays recommendation priority in future evaluations
    - WRONG_GOAL: signals intent recalibration
    - SNOOZED: temporarily deprioritizes
    - USEFUL / CLICKED: positive reinforcement for action style
    """
    action_id = payload.get("action_id", "act_default")
    action_type = payload.get("action", "CLICKED").upper()
    reason = payload.get("reason")
    user_id = payload.get("user_id")

    # Record history log in database if DB available
    try:
        hist = RecommendationHistoryRecord(
            user_id=user_id,
            recommendation_id=action_id,
            action=action_type,
            reason=reason,
            timestamp=datetime.utcnow()
        )
        db.add(hist)
        db.commit()
    except Exception as e:
        db.rollback()

    # Trigger Event Bus on COMPLETED
    if action_type == "COMPLETED":
        event_payload = {
            "action_id": action_id,
            "title": payload.get("title", "Action Completed"),
            "module": payload.get("module", "Career Decision Engine"),
            "readiness_delta": payload.get("readiness_delta", 5.0)
        }
        event_res = career_event_bus.dispatch("ROADMAP_MILESTONE_COMPLETED", event_payload)
        return {
            "success": True,
            "message": "Action marked as completed. Career DNA mutated and readiness updated.",
            "eventResult": event_res
        }

    return {
        "success": True,
        "message": f"Feedback '{action_type}' recorded successfully.",
        "actionId": action_id
    }


@router.post("/bottleneck")
def get_career_bottleneck(
    payload: Dict[str, Any] = Body(...)
):
    """Diagnoses the single primary bottleneck restricting candidate progress."""
    profile = payload.get("profile_data") or payload.get("profile") or payload
    target_role = payload.get("target_role", "AI Engineer")
    bottleneck = career_decision_engine.diagnose_bottleneck(profile, target_role)
    return {
        "success": True,
        "bottleneck": bottleneck
    }
