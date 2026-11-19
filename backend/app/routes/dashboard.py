"""
Hirevix Authenticated Dashboard API Router
Unified endpoints providing consolidated personal career operating system data.
Strictly authenticated; user identity derived securely from verified Bearer token.
"""

from typing import Dict, Any, Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from ..database import get_db
from ..models.user import User
from ..core.auth_resolver import get_current_authenticated_user
from ..services.dashboard_service import DashboardAggregationService

router = APIRouter()


@router.get("/overview", status_code=status.HTTP_200_OK)
async def get_dashboard_overview(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """
    Retrieve unified, authenticated dashboard overview aggregating Career, Resume,
    Interview, Jobs, and Learning states, along with Career Journey stages,
    contextual Next Best Actions, and Chronological Activities.
    """
    return DashboardAggregationService.get_dashboard_overview(db, user)


@router.get("/activity", status_code=status.HTTP_200_OK)
async def get_dashboard_activities(
    limit: int = Query(20, ge=1, le=100),
    offset: int = Query(0, ge=0),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """
    Retrieve paginated chronological activity feed for the authenticated user.
    """
    overview = DashboardAggregationService.get_dashboard_overview(db, user)
    all_activities = overview.get("recent_activities", [])
    paginated = all_activities[offset : offset + limit]
    return {
        "items": paginated,
        "total": len(all_activities),
        "limit": limit,
        "offset": offset,
    }


@router.get("/saved-items", status_code=status.HTTP_200_OK)
async def get_dashboard_saved_items(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """
    Retrieve consolidated saved items (Jobs, Courses, Resources) for the user.
    """
    overview = DashboardAggregationService.get_dashboard_overview(db, user)
    return overview.get("saved_and_upcoming", {})
