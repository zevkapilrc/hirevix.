"""
Hirevix Recommendation Intelligence Engine — Diversity & Deduplication Service
"""

from typing import List, Dict
from .models import ScoredRecommendation


class RecommendationDiversityService:
    @staticmethod
    def apply_diversity_and_deduplication(
        ranked: List[ScoredRecommendation],
        max_per_category: int = 3,
        total_limit: int = 15,
        exploration_rate: float = 0.2,
    ) -> List[ScoredRecommendation]:
        """
        Deduplicates identical items and enforces balanced cross-module representation.
        Prevents displaying ten items from the same category while preserving high relevance.
        """
        seen_ids = set()
        category_counts: Dict[str, int] = {}
        primary_pool: List[ScoredRecommendation] = []
        exploration_pool: List[ScoredRecommendation] = []

        for item in ranked:
            # Deduplication
            if item.candidate_id in seen_ids:
                continue
            seen_ids.add(item.candidate_id)

            cat = item.category
            count = category_counts.get(cat, 0)

            # Next actions bypass category caps
            if cat == "next_action":
                primary_pool.append(item)
                continue

            if count < max_per_category:
                category_counts[cat] = count + 1
                primary_pool.append(item)
            else:
                exploration_pool.append(item)

        # Exploration injection: reserve a small slot for novel discovery
        num_exploration = int(total_limit * exploration_rate)
        final_list = primary_pool[: total_limit - num_exploration]
        if exploration_pool and num_exploration > 0:
            final_list.extend(exploration_pool[:num_exploration])

        # Always re-sort so next actions or top scores are prominent
        final_list.sort(key=lambda x: x.relevance_score, reverse=True)
        return final_list[:total_limit]
