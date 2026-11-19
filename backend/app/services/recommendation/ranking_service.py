"""
Hirevix Recommendation Intelligence Engine — Relevance Scoring & Ranking Service
"""

from typing import List, Tuple
from .models import CandidateItem, UserRecommendationContext, ScoredRecommendation
from .explanation_service import RecommendationExplanationService


class RecommendationRankingService:
    @staticmethod
    def score_and_rank(
        candidates: List[CandidateItem], context: UserRecommendationContext
    ) -> List[ScoredRecommendation]:
        """
        Evaluate multi-signal relevance, confidence, and priority for each eligible candidate.
        Sorts descending by relevance score.
        """
        scored_list: List[ScoredRecommendation] = []
        user_skills_lower = set([s.lower() for s in context.core_skills])
        target_lower = context.target_role.lower()

        for item in candidates:
            score, confidence, priority, signals = RecommendationRankingService._compute_candidate_score(
                item, context, user_skills_lower, target_lower
            )

            explanation = RecommendationExplanationService.generate_explanation(item, context, signals)

            scored = ScoredRecommendation(
                candidate_id=item.candidate_id,
                category=item.category,
                source_module=item.source_module,
                source_record_id=item.source_record_id,
                title=item.title,
                subtitle=item.subtitle,
                description=item.description,
                relevance_score=round(score, 1),
                confidence_score=round(confidence, 2),
                priority=priority,
                explanation=explanation,
                explanation_signals=signals,
                action_label=item.action_label,
                action_url=item.action_url,
                action_type=item.action_type,
                metadata=item.metadata,
                lifecycle_state="active",
            )
            scored_list.append(scored)

        # Sort descending by relevance score
        scored_list.sort(key=lambda x: x.relevance_score, reverse=True)
        return scored_list

    @staticmethod
    def _compute_candidate_score(
        item: CandidateItem,
        context: UserRecommendationContext,
        user_skills_lower: set,
        target_lower: str,
    ) -> Tuple[float, float, str, List[str]]:
        score = 60.0
        confidence = 0.75
        priority = "medium"
        signals: List[str] = []

        cat = item.category

        # ── 1. NEXT ACTION ──
        if cat == "next_action":
            score = 98.0
            confidence = 0.95
            priority = "critical"
            signals.append("critical_journey_bottleneck")
            return score, confidence, priority, signals

        # ── 2. RESUME RECOMMENDATIONS ──
        if cat == "resume":
            if not context.has_resume:
                score = 95.0
                confidence = 0.98
                priority = "critical"
                signals.append("missing_master_resume")
            elif context.latest_resume_score is not None and context.latest_resume_score < 75:
                score = 90.0
                confidence = 0.92
                priority = "high"
                signals.append(f"ats_score_below_target:{context.latest_resume_score}")
            else:
                score = 78.0
                confidence = 0.85
                priority = "medium"
                signals.append("star_metric_polish")

        # ── 3. INTERVIEW RECOMMENDATIONS ──
        elif cat == "interview":
            weakness_match = False
            for t in context.interview_weakness_topics:
                if t.lower() in item.title.lower() or t.lower() in item.description.lower():
                    weakness_match = True
                    signals.append(f"interview_weakness:{t}")
                    break

            if weakness_match:
                score = 92.0
                confidence = 0.90
                priority = "high"
            elif context.total_interviews_completed == 0:
                score = 86.0
                confidence = 0.88
                priority = "high"
                signals.append("unvalidated_interview_readiness")
            else:
                score = 74.0
                confidence = 0.80
                signals.append("role_interview_practice")

        # ── 4. LEARNING & SKILLS ──
        elif cat in ["learning", "skills"]:
            gap_match = False
            for gap in context.missing_skills:
                if gap.lower() in item.title.lower() or gap.lower() in [s.lower() for s in item.required_skills]:
                    gap_match = True
                    signals.append(f"verified_skill_gap:{gap}")
                    break

            if gap_match:
                score = 89.0
                confidence = 0.88
                priority = "high"
            else:
                score = 76.0
                confidence = 0.78
                signals.append(f"target_role_skill:{context.target_role}")

        # ── 5. PROJECTS ──
        elif cat == "projects":
            score = 84.0
            confidence = 0.82
            priority = "high" if len(context.core_skills) >= 2 else "medium"
            signals.append("proof_of_skill_portfolio")

        # ── 6. JOBS ──
        elif cat == "jobs":
            skill_overlap = 0
            for r_skill in item.required_skills:
                if r_skill.lower() in user_skills_lower:
                    skill_overlap += 1
                    signals.append(f"matched_job_skill:{r_skill}")

            score = 75.0 + min(skill_overlap * 7.0, 20.0)
            confidence = 0.85
            priority = "high" if skill_overlap >= 2 else "medium"
            signals.append(f"target_role_match:{context.target_role}")

        # ── 7. CAREER & TOOLS ──
        else:
            score = 72.0
            confidence = 0.80
            signals.append(f"career_exploration:{context.target_role}")

        return min(score, 100.0), confidence, priority, signals
