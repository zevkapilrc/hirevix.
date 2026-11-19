"""
Hirevix Recommendation Intelligence Engine — Central Recommendation Orchestrator
"""

from datetime import datetime, timezone
from typing import List, Dict, Any, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc, and_

from ...models.user import User
from ...models.recommendation import (
    RecommendationItem,
    RecommendationFeedback,
    RecommendationPreferences,
)
from .models import (
    ScoredRecommendation,
    UserRecommendationContext,
    RecommendationPreferencesUpdate,
)
from .context_service import RecommendationContextService
from .candidate_service import RecommendationCandidateService
from .eligibility_service import RecommendationEligibilityService
from .ranking_service import RecommendationRankingService
from .diversity_service import RecommendationDiversityService
from ..notification_service import NotificationService


class RecommendationOrchestrator:
    @staticmethod
    def get_recommendations_pipeline(
        db: Session, user: User, force_refresh: bool = False
    ) -> List[ScoredRecommendation]:
        """
        Execute end-to-end recommendation pipeline:
        Context → Generation → Eligibility → Ranking → Diversity → Database Sync
        """
        context = RecommendationContextService.build_user_context(db, user)

        # Check existing active recommendations with matching context hash unless forced
        if not force_refresh:
            existing = (
                db.query(RecommendationItem)
                .filter(
                    RecommendationItem.user_id == user.id,
                    RecommendationItem.lifecycle_state.in_(["active", "saved"]),
                    RecommendationItem.generation_context_hash == context.context_hash,
                )
                .order_by(desc(RecommendationItem.relevance_score))
                .all()
            )
            if existing and len(existing) >= 6:
                return [RecommendationOrchestrator._to_scored_model(item) for item in existing]

        # 1. Candidate Generation across all 9 domains
        raw_candidates = RecommendationCandidateService.generate_all_candidates(context, db)

        # 2. Eligibility & Filtering
        eligible_candidates = RecommendationEligibilityService.filter_eligible(raw_candidates, context)

        # 3. Relevance Scoring & Ranking
        ranked_candidates = RecommendationRankingService.score_and_rank(eligible_candidates, context)

        # 4. Diversity & Deduplication
        exploration_rate = context.preferences.get("exploration_rate", 0.2)
        diverse_recommendations = RecommendationDiversityService.apply_diversity_and_deduplication(
            ranked_candidates,
            max_per_category=3,
            total_limit=25,
            exploration_rate=exploration_rate,
        )

        # 5. Database Persistence / Sync
        synced_results = RecommendationOrchestrator._persist_and_sync(
            db, user, diverse_recommendations, context.context_hash
        )

        return synced_results

    @staticmethod
    def get_for_you(db: Session, user: User, limit: int = 10) -> List[ScoredRecommendation]:
        """Retrieve top curated recommendations for the user."""
        all_recs = RecommendationOrchestrator.get_recommendations_pipeline(db, user)
        # Exclude pure next_action items from the general 'For You' list
        for_you_items = [r for r in all_recs if r.category != "next_action" and r.lifecycle_state != "dismissed"]
        return for_you_items[:limit]

    @staticmethod
    def get_next_best_action(db: Session, user: User) -> Optional[ScoredRecommendation]:
        """Retrieve the single highest-priority next best action."""
        all_recs = RecommendationOrchestrator.get_recommendations_pipeline(db, user)
        for r in all_recs:
            if r.category == "next_action" and r.lifecycle_state != "dismissed":
                return r

        # Fallback to top scored active item if no explicit next_action category
        active_items = [r for r in all_recs if r.lifecycle_state != "dismissed"]
        return active_items[0] if active_items else None

    @staticmethod
    def get_by_category(
        db: Session, user: User, category: str, limit: int = 20
    ) -> List[ScoredRecommendation]:
        """Retrieve recommendations for a specific category tab."""
        all_recs = RecommendationOrchestrator.get_recommendations_pipeline(db, user)
        if category == "all":
            return [r for r in all_recs if r.category != "next_action" and r.lifecycle_state != "dismissed"][:limit]

        matched = [
            r for r in all_recs
            if r.category == category and r.lifecycle_state != "dismissed"
        ]
        return matched[:limit]

    @staticmethod
    def get_saved(db: Session, user: User) -> List[ScoredRecommendation]:
        """Retrieve all recommendations saved by the user."""
        saved_items = (
            db.query(RecommendationItem)
            .filter(
                RecommendationItem.user_id == user.id,
                RecommendationItem.lifecycle_state == "saved",
            )
            .order_by(desc(RecommendationItem.saved_at))
            .all()
        )
        return [RecommendationOrchestrator._to_scored_model(item) for item in saved_items]

    @staticmethod
    def save_recommendation(
        db: Session, user: User, rec_id: int
    ) -> Optional[ScoredRecommendation]:
        """Mark a recommendation as saved and track in feedback."""
        item = (
            db.query(RecommendationItem)
            .filter(RecommendationItem.id == rec_id, RecommendationItem.user_id == user.id)
            .first()
        )
        if not item:
            return None

        now = datetime.now(timezone.utc)
        item.lifecycle_state = "saved"
        item.saved_at = now
        item.updated_at = now

        feedback = RecommendationFeedback(
            user_id=user.id,
            recommendation_id=item.id,
            candidate_id=item.candidate_id,
            feedback_type="save",
            created_at=now,
        )
        db.add(feedback)
        db.commit()
        db.refresh(item)
        return RecommendationOrchestrator._to_scored_model(item)

    @staticmethod
    def dismiss_recommendation(
        db: Session, user: User, rec_id: int, reason: Optional[str] = None
    ) -> bool:
        """Dismiss a recommendation, triggering suppression and feedback."""
        item = (
            db.query(RecommendationItem)
            .filter(RecommendationItem.id == rec_id, RecommendationItem.user_id == user.id)
            .first()
        )
        if not item:
            return False

        now = datetime.now(timezone.utc)
        item.lifecycle_state = "dismissed"
        item.dismissed_reason = reason or "dismissed_by_user"
        item.dismissed_at = now
        item.updated_at = now

        feedback = RecommendationFeedback(
            user_id=user.id,
            recommendation_id=item.id,
            candidate_id=item.candidate_id,
            feedback_type="dismiss",
            user_comment=reason,
            created_at=now,
        )
        db.add(feedback)
        db.commit()
        return True

    @staticmethod
    def complete_recommendation(
        db: Session, user: User, rec_id: int
    ) -> bool:
        """Mark a recommendation completed following verified user action."""
        item = (
            db.query(RecommendationItem)
            .filter(RecommendationItem.id == rec_id, RecommendationItem.user_id == user.id)
            .first()
        )
        if not item:
            return False

        now = datetime.now(timezone.utc)
        item.lifecycle_state = "completed"
        item.completed_at = now
        item.updated_at = now

        feedback = RecommendationFeedback(
            user_id=user.id,
            recommendation_id=item.id,
            candidate_id=item.candidate_id,
            feedback_type="complete",
            created_at=now,
        )
        db.add(feedback)
        db.commit()
        return True

    @staticmethod
    def record_feedback(
        db: Session,
        user: User,
        rec_id: int,
        feedback_type: str,
        user_comment: Optional[str] = None,
        metadata: Optional[Dict[str, Any]] = None,
    ) -> bool:
        """Record explicit user feedback (not_relevant, more_like_this, report_inaccurate)."""
        item = (
            db.query(RecommendationItem)
            .filter(RecommendationItem.id == rec_id, RecommendationItem.user_id == user.id)
            .first()
        )
        if not item:
            return False

        now = datetime.now(timezone.utc)
        if feedback_type in ["not_relevant", "already_completed", "not_interested"]:
            item.lifecycle_state = "dismissed"
            item.dismissed_reason = feedback_type
            item.dismissed_at = now

        feedback = RecommendationFeedback(
            user_id=user.id,
            recommendation_id=item.id,
            candidate_id=item.candidate_id,
            feedback_type=feedback_type,
            user_comment=user_comment,
            feedback_metadata=metadata,
            created_at=now,
        )
        db.add(feedback)
        db.commit()
        return True

    @staticmethod
    def get_preferences(db: Session, user: User) -> Dict[str, Any]:
        """Fetch or initialize user recommendation preferences."""
        pref = (
            db.query(RecommendationPreferences)
            .filter(RecommendationPreferences.user_id == user.id)
            .first()
        )
        if not pref:
            pref = RecommendationPreferences(
                user_id=user.id,
                preferred_categories=["career", "skills", "learning", "projects", "resume", "interview", "jobs", "tools"],
                preferred_learning_formats=["courses", "projects", "documentation"],
                preferred_difficulty="all",
                weekly_learning_hours=5,
                exploration_rate=0.2,
                suppress_dismissed_days=14,
            )
            db.add(pref)
            db.commit()
            db.refresh(pref)

        return {
            "target_role_override": pref.target_role_override,
            "preferred_categories": pref.preferred_categories or [],
            "preferred_learning_formats": pref.preferred_learning_formats or [],
            "preferred_difficulty": pref.preferred_difficulty or "all",
            "weekly_learning_hours": pref.weekly_learning_hours or 5,
            "exploration_rate": pref.exploration_rate or 0.2,
            "suppress_dismissed_days": pref.suppress_dismissed_days or 14,
        }

    @staticmethod
    def update_preferences(
        db: Session, user: User, updates: RecommendationPreferencesUpdate
    ) -> Dict[str, Any]:
        """Update user recommendation preferences."""
        pref = (
            db.query(RecommendationPreferences)
            .filter(RecommendationPreferences.user_id == user.id)
            .first()
        )
        if not pref:
            pref = RecommendationPreferences(user_id=user.id)
            db.add(pref)

        if updates.target_role_override is not None:
            pref.target_role_override = updates.target_role_override
        if updates.preferred_categories is not None:
            pref.preferred_categories = updates.preferred_categories
        if updates.preferred_learning_formats is not None:
            pref.preferred_learning_formats = updates.preferred_learning_formats
        if updates.preferred_difficulty is not None:
            pref.preferred_difficulty = updates.preferred_difficulty
        if updates.weekly_learning_hours is not None:
            pref.weekly_learning_hours = updates.weekly_learning_hours
        if updates.exploration_rate is not None:
            pref.exploration_rate = updates.exploration_rate
        if updates.suppress_dismissed_days is not None:
            pref.suppress_dismissed_days = updates.suppress_dismissed_days

        pref.updated_at = datetime.now(timezone.utc)
        db.commit()
        db.refresh(pref)
        return RecommendationOrchestrator.get_preferences(db, user)

    # ── INTERNAL HELPERS ──
    @staticmethod
    def _persist_and_sync(
        db: Session,
        user: User,
        recommendations: List[ScoredRecommendation],
        context_hash: str,
    ) -> List[ScoredRecommendation]:
        """Save generated recommendations to database while preserving user saved states."""
        now = datetime.now(timezone.utc)
        output_list: List[ScoredRecommendation] = []

        # Find existing active/saved records for this user to update rather than duplicate
        existing_records = (
            db.query(RecommendationItem)
            .filter(RecommendationItem.user_id == user.id)
            .all()
        )
        existing_map = {rec.candidate_id: rec for rec in existing_records}

        for item in recommendations:
            if item.candidate_id in existing_map:
                rec = existing_map[item.candidate_id]
                # If user already saved it, preserve saved state
                if rec.lifecycle_state != "saved":
                    rec.lifecycle_state = "active"
                rec.title = item.title
                rec.subtitle = item.subtitle
                rec.description = item.description
                rec.relevance_score = item.relevance_score
                rec.confidence_score = item.confidence_score
                rec.priority = item.priority
                rec.explanation = item.explanation
                rec.explanation_signals = item.explanation_signals
                rec.action_label = item.action_label
                rec.action_url = item.action_url
                rec.item_metadata = item.metadata
                rec.generation_context_hash = context_hash
                rec.updated_at = now
            else:
                rec = RecommendationItem(
                    user_id=user.id,
                    candidate_id=item.candidate_id,
                    category=item.category,
                    source_module=item.source_module,
                    source_record_id=item.source_record_id,
                    title=item.title,
                    subtitle=item.subtitle,
                    description=item.description,
                    relevance_score=item.relevance_score,
                    confidence_score=item.confidence_score,
                    priority=item.priority,
                    explanation=item.explanation,
                    explanation_signals=item.explanation_signals,
                    action_label=item.action_label,
                    action_url=item.action_url,
                    action_type=item.action_type,
                    item_metadata=item.metadata,
                    lifecycle_state="active",
                    generation_context_hash=context_hash,
                    created_at=now,
                    updated_at=now,
                )
                db.add(rec)

        db.commit()

        # Query back saved/active records to ensure proper database IDs
        refreshed = (
            db.query(RecommendationItem)
            .filter(
                RecommendationItem.user_id == user.id,
                RecommendationItem.lifecycle_state.in_(["active", "saved"]),
            )
            .order_by(desc(RecommendationItem.relevance_score))
            .all()
        )
        return [RecommendationOrchestrator._to_scored_model(r) for r in refreshed]

    @staticmethod
    def _to_scored_model(item: RecommendationItem) -> ScoredRecommendation:
        return ScoredRecommendation(
            id=item.id,
            candidate_id=item.candidate_id,
            category=item.category,
            source_module=item.source_module,
            source_record_id=item.source_record_id,
            title=item.title,
            subtitle=item.subtitle,
            description=item.description,
            relevance_score=float(item.relevance_score or 0.0),
            confidence_score=float(item.confidence_score or 0.0),
            priority=item.priority or "medium",
            explanation=item.explanation or "",
            explanation_signals=item.explanation_signals or [],
            action_label=item.action_label,
            action_url=item.action_url,
            action_type=item.action_type or "internal_route",
            metadata=item.item_metadata or {},
            lifecycle_state=item.lifecycle_state or "active",
            saved_at=item.saved_at,
            created_at=item.created_at,
        )
