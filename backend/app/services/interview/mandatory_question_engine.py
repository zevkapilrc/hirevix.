"""
Hirevix Mandatory Question Engine V1.0

Evidence-triggered question queue. Certain questions MUST be asked
when relevant evidence exists in the candidate's profile.

Triggers:
- resume_contains_project      → ask project deep-dive
- resume_contains_skill        → verify skill with question
- resume_contains_experience   → ask experience validation
- job_requires_skill           → prioritize skill question
- skill_gap_detected           → ask gap diagnostic
- previous_answer_is_weak      → ask follow-up or retest
- candidate_claims_high_prof   → verify depth
- career_switch_detected       → ask transition questions

The engine maintains a priority-sorted mandatory queue per session.
"""

import logging
from typing import Dict, List, Any, Optional

from sqlalchemy.orm import Session
from sqlalchemy import and_

from ...models.interview import InterviewQuestion, InterviewWeakness

logger = logging.getLogger("mandatory_question_engine")


# ── Mandatory Trigger Definitions ──
MANDATORY_TRIGGERS = [
    {
        "trigger_id": "resume_contains_project",
        "priority": 90,
        "question_types": ["project_based", "technical"],
        "description": "Candidate has projects on resume — deep-dive required",
    },
    {
        "trigger_id": "resume_contains_skill",
        "priority": 85,
        "question_types": ["technical", "domain_specific"],
        "description": "Resume claims a skill — verification required",
    },
    {
        "trigger_id": "resume_contains_experience",
        "priority": 80,
        "question_types": ["experience_based"],
        "description": "Resume lists work experience — validation required",
    },
    {
        "trigger_id": "job_requires_skill",
        "priority": 95,
        "question_types": ["technical", "domain_specific", "role_specific"],
        "description": "Target job requires this skill — prioritized",
    },
    {
        "trigger_id": "skill_gap_detected",
        "priority": 88,
        "question_types": ["technical", "domain_specific"],
        "description": "Skill gap identified — diagnostic question required",
    },
    {
        "trigger_id": "previous_answer_weak",
        "priority": 92,
        "question_types": ["follow_up", "technical"],
        "description": "Previous answer scored poorly — follow-up or retest required",
    },
    {
        "trigger_id": "claims_high_proficiency",
        "priority": 87,
        "question_types": ["technical", "domain_specific"],
        "description": "Candidate claims advanced proficiency — depth verification required",
    },
    {
        "trigger_id": "career_switch_detected",
        "priority": 82,
        "question_types": ["career_transition", "behavioral"],
        "description": "Career switch detected — transition reasoning required",
    },
]


class MandatoryQuestionEngine:
    """
    Evaluates candidate evidence and produces a priority-sorted
    mandatory question queue for the interview session.
    """

    def build_mandatory_queue(
        self,
        db: Session,
        user_id: int,
        resume_data: Optional[Dict[str, Any]] = None,
        projects: Optional[List[Dict[str, Any]]] = None,
        experience: Optional[List[Dict[str, Any]]] = None,
        target_job: Optional[Dict[str, Any]] = None,
        skill_gaps: Optional[List[str]] = None,
        weak_answers: Optional[List[Dict[str, Any]]] = None,
        career_dna: Optional[Dict[str, Any]] = None,
        already_asked_ids: Optional[List[str]] = None,
    ) -> List[Dict[str, Any]]:
        """
        Analyze candidate evidence and return a priority-sorted
        list of mandatory question entries.

        Each entry:
        {
            "question_id": str or None,
            "trigger": str,
            "priority": int,
            "context": str,
            "question_text": str or None,
            "skill": str or None,
        }
        """
        queue = []
        asked = set(already_asked_ids or [])

        # 1. Resume contains projects
        if projects:
            for proj in projects[:5]:  # Cap at 5 projects
                p_name = proj.get("name") or proj.get("title") or ""
                if p_name:
                    q = self._find_matching_question(
                        db, question_types=["project_based", "technical"],
                        keywords=[p_name], exclude_ids=asked,
                    )
                    queue.append({
                        "question_id": q.id if q else None,
                        "trigger": "resume_contains_project",
                        "priority": 90,
                        "context": f"Project: {p_name}",
                        "question_text": q.question_text if q else None,
                        "skill": None,
                    })

        # 2. Resume contains skills
        resume_skills = (resume_data or {}).get("skills", [])
        if isinstance(resume_skills, list):
            for skill in resume_skills[:8]:  # Cap at 8 skills
                skill_name = skill.get("name", skill) if isinstance(skill, dict) else str(skill)
                q = self._find_question_for_skill(db, skill_name, exclude_ids=asked)
                if q:
                    queue.append({
                        "question_id": q.id,
                        "trigger": "resume_contains_skill",
                        "priority": 85,
                        "context": f"Resume claims: {skill_name}",
                        "question_text": q.question_text,
                        "skill": skill_name,
                    })

        # 3. Job requires skill (highest priority)
        if target_job:
            jd_skills = target_job.get("requiredSkills") or target_job.get("skills") or []
            for skill in (jd_skills[:6] if isinstance(jd_skills, list) else []):
                skill_name = skill.get("name", skill) if isinstance(skill, dict) else str(skill)
                q = self._find_question_for_skill(db, skill_name, exclude_ids=asked)
                if q:
                    queue.append({
                        "question_id": q.id,
                        "trigger": "job_requires_skill",
                        "priority": 95,
                        "context": f"Required by target job: {skill_name}",
                        "question_text": q.question_text,
                        "skill": skill_name,
                    })

        # 4. Skill gaps detected
        if skill_gaps:
            for gap in skill_gaps[:5]:
                q = self._find_question_for_skill(db, gap, exclude_ids=asked, prefer_easy=True)
                if q:
                    queue.append({
                        "question_id": q.id,
                        "trigger": "skill_gap_detected",
                        "priority": 88,
                        "context": f"Skill gap: {gap}",
                        "question_text": q.question_text,
                        "skill": gap,
                    })

        # 5. Previous weak answers — load from DB
        user_weaknesses = db.query(InterviewWeakness).filter(
            InterviewWeakness.user_id == user_id,
            InterviewWeakness.resolved == False,
        ).order_by(InterviewWeakness.last_detected_at.desc()).limit(5).all()

        for w in user_weaknesses:
            q = self._find_matching_question(
                db, question_types=["technical", "domain_specific"],
                keywords=[w.topic], exclude_ids=asked,
            )
            if q:
                queue.append({
                    "question_id": q.id,
                    "trigger": "previous_answer_weak",
                    "priority": 92,
                    "context": f"Unresolved weakness: {w.topic} (avg score: {w.average_score:.0f})",
                    "question_text": q.question_text,
                    "skill": w.skill_id,
                })

        # 6. Career switch
        if career_dna:
            current_domain = (career_dna.get("degree_family") or "").lower()
            target_domain = (career_dna.get("target_role") or "").lower()
            if current_domain and target_domain and current_domain != target_domain:
                q = self._find_matching_question(
                    db, question_types=["career_transition", "behavioral"],
                    keywords=["career", "transition", "switch"], exclude_ids=asked,
                )
                if q:
                    queue.append({
                        "question_id": q.id,
                        "trigger": "career_switch_detected",
                        "priority": 82,
                        "context": f"Career transition: {current_domain} → {target_domain}",
                        "question_text": q.question_text,
                        "skill": None,
                    })

        # Sort by priority descending
        queue.sort(key=lambda x: x["priority"], reverse=True)

        # Remove entries without question_id (we couldn't find a matching question)
        queue = [q for q in queue if q.get("question_id")]

        logger.info(f"[Mandatory Queue] Built {len(queue)} mandatory questions for user {user_id}")
        return queue

    def _find_question_for_skill(
        self,
        db: Session,
        skill_name: str,
        exclude_ids: set,
        prefer_easy: bool = False,
    ) -> Optional[InterviewQuestion]:
        """Find a question that tests a specific skill."""
        skill_lower = skill_name.lower()

        # Try skill_ids JSON contains
        questions = db.query(InterviewQuestion).filter(
            InterviewQuestion.active == True,
        ).limit(100).all()

        matching = []
        for q in questions:
            if q.id in exclude_ids:
                continue
            q_skills = q.skill_ids or []
            q_text = (q.question_text or "").lower()
            q_topic = (q.topic or "").lower()

            if any(skill_lower in (s or "").lower() for s in q_skills):
                matching.append(q)
            elif skill_lower in q_text or skill_lower in q_topic:
                matching.append(q)

        if not matching:
            return None

        if prefer_easy:
            matching.sort(key=lambda q: DIFFICULTY_SORT.get((q.difficulty or "medium").lower(), 1))
        else:
            matching.sort(key=lambda q: DIFFICULTY_SORT.get((q.difficulty or "medium").lower(), 1), reverse=True)

        return matching[0]

    def _find_matching_question(
        self,
        db: Session,
        question_types: List[str],
        keywords: List[str],
        exclude_ids: set,
    ) -> Optional[InterviewQuestion]:
        """Find a question matching types and keywords."""
        query = db.query(InterviewQuestion).filter(
            InterviewQuestion.active == True,
            InterviewQuestion.question_type.in_(question_types),
        ).limit(100)

        results = query.all()
        for q in results:
            if q.id in exclude_ids:
                continue
            q_text = (q.question_text or "").lower()
            for kw in keywords:
                if kw.lower() in q_text:
                    return q

        # Fallback: return first unasked
        for q in results:
            if q.id not in exclude_ids:
                return q

        return None


DIFFICULTY_SORT = {"easy": 0, "medium": 1, "hard": 2, "expert": 3}


# ── Singleton ──
mandatory_question_engine = MandatoryQuestionEngine()
