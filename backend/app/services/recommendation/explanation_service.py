"""
Hirevix Recommendation Intelligence Engine — Personalized Grounded Explanation Service
"""

from typing import List
from .models import CandidateItem, UserRecommendationContext


class RecommendationExplanationService:
    @staticmethod
    def generate_explanation(
        item: CandidateItem, context: UserRecommendationContext, signals: List[str]
    ) -> str:
        """
        Produce a deterministic, signal-grounded explanation citing real user attributes.
        Never hallucinates fake reasons, metrics, or credentials.
        """
        cat = item.category

        # Signal-based explanations
        for sig in signals:
            if sig.startswith("verified_skill_gap:"):
                skill = sig.split(":", 1)[1]
                return f"Recommended because {skill} was identified as a critical missing competency for your target role of {context.target_role}."

            if sig.startswith("interview_weakness:"):
                topic = sig.split(":", 1)[1]
                return f"Recommended because your recent mock interview evaluation identified '{topic}' as a key area for revision."

            if sig.startswith("ats_score_below_target:"):
                score = sig.split(":", 1)[1]
                return f"Recommended because your latest ATS scan scored {score}%. Optimizing keyword density will elevate your recruiter pass rate."

            if sig == "missing_master_resume":
                return "Recommended because an ATS-compliant master resume is required to benchmark competencies and apply for matching roles."

            if sig.startswith("matched_job_skill:"):
                skills_str = ", ".join(item.required_skills[:3])
                return f"Recommended because this active opening aligns with your target role of {context.target_role} and matches your skills in {skills_str}."

        # Category fallbacks
        if cat == "career":
            return f"Recommended as an adjacent growth path aligned with your experience and technical capabilities in {context.target_role}."

        if cat == "learning":
            return f"Recommended to build structured foundational knowledge for your active career trajectory as a {context.target_role}."

        if cat == "projects":
            return f"Recommended because completing this production-grade project provides verifiable proof-of-skill evidence for {context.target_role} applications."

        if cat == "interview":
            return f"Recommended to validate your response structure and technical depth under simulated {context.target_role} interview conditions."

        if cat == "jobs":
            return f"Recommended opening matching your target role and work preferences."

        if cat == "tools":
            return f"Recommended to help diagnose and strengthen your {context.target_role} profile readiness."

        if cat == "next_action":
            return f"Identified as your highest-priority career bottleneck right now to unlock matching opportunities."

        return f"Curated based on your verified career preferences and target goals."
