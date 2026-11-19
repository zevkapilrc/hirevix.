"""
Hirevix Recommendation Intelligence Engine — Eligibility & Filtering Service
"""

from typing import List, Set
from .models import CandidateItem, UserRecommendationContext


class RecommendationEligibilityService:
    @staticmethod
    def filter_eligible(
        candidates: List[CandidateItem], context: UserRecommendationContext
    ) -> List[CandidateItem]:
        """
        Apply deterministic business rules, prerequisite checks, and suppression filters.
        """
        eligible: List[CandidateItem] = []
        dismissed_set = set(context.dismissed_candidate_ids)
        completed_courses = set(context.completed_course_ids)
        completed_missions = set([f"mission_{m_id}" for m_id in context.completed_mission_ids])

        preferred_categories = context.preferences.get("preferred_categories")
        category_filter = set(preferred_categories) if preferred_categories else None

        for item in candidates:
            # 1. Suppression Check (User dismissed item within active suppression window)
            if item.candidate_id in dismissed_set:
                continue

            # 2. Already completed check
            if item.category == "learning" and item.source_record_id in completed_courses:
                continue
            if item.candidate_id in completed_missions:
                continue

            # 3. User Category Preference Filter
            if category_filter and item.category not in category_filter:
                continue

            # 4. Prerequisite Skill Check
            if item.prerequisite_skills:
                user_skills_lower = set([s.lower() for s in context.core_skills])
                prereqs_met = all(p.lower() in user_skills_lower for p in item.prerequisite_skills)
                if not prereqs_met:
                    # Do not recommend advanced item if core prerequisites are missing
                    continue

            eligible.append(item)

        return eligible
