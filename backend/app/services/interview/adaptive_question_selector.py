"""
Hirevix Adaptive Question Selection Engine V1.0

The core intelligence engine that determines:
"What is the highest-value question to ask this candidate right now?"

Selection Pipeline:
1. Load candidate state (Career DNA, resume, projects, experience, target role, JD, skills, gaps, history)
2. Evaluate mandatory question queue
3. Generate eligible question pool (unanswered, active, domain-relevant)
4. Score each candidate question using deterministic weighted formula
5. Select highest-scoring question
6. Return with context (why this question was selected)

Scoring Weights:
  role_relevance      = 20%
  resume_relevance    = 15%
  jd_relevance        = 15%
  skill_gap_relevance = 15%
  weakness_relevance  = 10%
  project_relevance   = 10%
  difficulty_fit      = 5%
  unasked_value       = 5%
  career_goal_align   = 5%

RULE: random_selection_allowed = False
Every question must have a reason.
"""

import logging
import random
from typing import Dict, List, Any, Optional, Tuple
from datetime import datetime

from sqlalchemy.orm import Session
from sqlalchemy import and_, or_, not_

from ...models.interview import (
    InterviewQuestion, InterviewSession, QuestionAttempt,
    InterviewWeakness, InterviewStrength,
)

logger = logging.getLogger("adaptive_question_selector")


# ── Scoring Weights ──
SCORING_WEIGHTS = {
    "role_relevance": 0.20,
    "resume_relevance": 0.15,
    "jd_relevance": 0.15,
    "skill_gap_relevance": 0.15,
    "weakness_relevance": 0.10,
    "project_relevance": 0.10,
    "difficulty_fit": 0.05,
    "unasked_value": 0.05,
    "career_goal_alignment": 0.05,
}

# ── Difficulty Progression ──
DIFFICULTY_ORDER = ["easy", "medium", "hard", "expert"]
DIFFICULTY_INDEX = {d: i for i, d in enumerate(DIFFICULTY_ORDER)}


class CandidateState:
    """Aggregated candidate context for question selection."""

    def __init__(
        self,
        user_id: int,
        session: InterviewSession,
        career_dna: Optional[Dict[str, Any]] = None,
        resume_data: Optional[Dict[str, Any]] = None,
        projects: Optional[List[Dict[str, Any]]] = None,
        experience: Optional[List[Dict[str, Any]]] = None,
        target_role: Optional[str] = None,
        target_job: Optional[Dict[str, Any]] = None,
        required_skills: Optional[List[str]] = None,
        skill_gaps: Optional[List[str]] = None,
        weaknesses: Optional[List[Dict[str, Any]]] = None,
        strengths: Optional[List[Dict[str, Any]]] = None,
        questions_asked_ids: Optional[List[str]] = None,
        previous_scores: Optional[List[float]] = None,
        interview_mode: str = "mock_interview",
        candidate_level: str = "mid_level",
        domain: Optional[str] = None,
        discipline: Optional[str] = None,
    ):
        self.user_id = user_id
        self.session = session
        self.career_dna = career_dna or {}
        self.resume_data = resume_data or {}
        self.projects = projects or []
        self.experience = experience or []
        self.target_role = target_role or session.target_role or ""
        self.target_job = target_job or {}
        self.required_skills = required_skills or []
        self.skill_gaps = skill_gaps or []
        self.weaknesses = weaknesses or []
        self.strengths = strengths or []
        self.questions_asked_ids = questions_asked_ids or (session.questions_asked_ids or [])
        self.previous_scores = previous_scores or []
        self.interview_mode = interview_mode or session.mode
        self.candidate_level = candidate_level or session.candidate_level or "mid_level"
        self.domain = domain or session.domain or ""
        self.discipline = discipline or session.discipline or ""

        # Derived
        self.resume_skills = self._extract_resume_skills()
        self.resume_project_names = self._extract_project_names()
        self.jd_skills = self._extract_jd_skills()
        self.average_score = sum(self.previous_scores) / max(1, len(self.previous_scores)) if self.previous_scores else 50.0
        self.current_difficulty = self._determine_difficulty()

    def _extract_resume_skills(self) -> List[str]:
        skills = self.resume_data.get("skills", [])
        if isinstance(skills, list):
            return [s.get("name", s) if isinstance(s, dict) else str(s) for s in skills]
        return []

    def _extract_project_names(self) -> List[str]:
        return [
            p.get("name", "") or p.get("title", "")
            for p in self.projects if isinstance(p, dict)
        ]

    def _extract_jd_skills(self) -> List[str]:
        jd = self.target_job
        skills = jd.get("requiredSkills", []) or jd.get("skills", [])
        if isinstance(skills, list):
            return [s.get("name", s) if isinstance(s, dict) else str(s) for s in skills]
        return []

    def _determine_difficulty(self) -> str:
        """Adaptive difficulty based on recent performance."""
        if len(self.previous_scores) < 2:
            return "medium"

        recent = self.previous_scores[-3:]  # Look at last 3
        avg = sum(recent) / len(recent)

        if avg >= 85:
            return "hard" if self.current_difficulty_index < 2 else "expert"
        elif avg >= 70:
            return "medium" if self.current_difficulty_index < 1 else "hard"
        elif avg >= 50:
            return "medium"
        else:
            return "easy"

    @property
    def current_difficulty_index(self) -> int:
        session_diff = (self.session.current_difficulty or "medium").lower()
        return DIFFICULTY_INDEX.get(session_diff, 1)


class AdaptiveQuestionSelector:
    """
    Deterministic question selection engine.
    Never selects randomly. Every question has a reason.
    """

    def select_next_question(
        self,
        db: Session,
        candidate_state: CandidateState,
        mandatory_queue: Optional[List[Dict[str, Any]]] = None,
    ) -> Optional[Dict[str, Any]]:
        """
        Main entry point: select the highest-value unanswered question.

        Returns:
            {
                "question": InterviewQuestion.to_dict(),
                "selection_reason": str,
                "selection_score": float,
                "score_breakdown": {...},
                "difficulty": str,
            }
        """
        # 1. Check mandatory queue first
        if mandatory_queue:
            mandatory_result = self._check_mandatory_queue(db, mandatory_queue, candidate_state)
            if mandatory_result:
                return mandatory_result

        # 2. Build eligible question pool
        eligible_questions = self._build_eligible_pool(db, candidate_state)

        if not eligible_questions:
            logger.warning(f"[Selector] No eligible questions for user {candidate_state.user_id}")
            return None

        # 3. Score each question
        scored = []
        for q in eligible_questions:
            score, breakdown, reason = self._score_question(q, candidate_state)
            scored.append((q, score, breakdown, reason))

        # 4. Sort by score descending
        scored.sort(key=lambda x: x[1], reverse=True)

        # 5. Pick the highest
        best_q, best_score, best_breakdown, best_reason = scored[0]

        return {
            "question": best_q.to_dict(),
            "selection_reason": best_reason,
            "selection_score": round(best_score, 2),
            "score_breakdown": best_breakdown,
            "difficulty": best_q.difficulty,
        }

    def _check_mandatory_queue(
        self,
        db: Session,
        queue: List[Dict[str, Any]],
        state: CandidateState,
    ) -> Optional[Dict[str, Any]]:
        """Check if any mandatory question should be asked first."""
        for item in queue:
            q_id = item.get("question_id")
            if q_id and q_id not in state.questions_asked_ids:
                q = db.query(InterviewQuestion).filter_by(id=q_id, active=True).first()
                if q:
                    return {
                        "question": q.to_dict(),
                        "selection_reason": f"Mandatory: {item.get('trigger', 'evidence-triggered')}",
                        "selection_score": 100.0,
                        "score_breakdown": {"mandatory": True, "trigger": item.get("trigger")},
                        "difficulty": q.difficulty,
                    }
        return None

    def _build_eligible_pool(
        self,
        db: Session,
        state: CandidateState,
        max_pool: int = 200,
    ) -> List[InterviewQuestion]:
        """
        Build a pool of eligible questions that haven't been asked yet.
        Filters by domain, active status, difficulty band, and mode.
        """
        query = db.query(InterviewQuestion).filter(
            InterviewQuestion.active == True,
        )

        # Filter out already-asked questions
        if state.questions_asked_ids:
            query = query.filter(
                not_(InterviewQuestion.id.in_(state.questions_asked_ids))
            )

        # Domain filter — if we know the candidate's domain
        if state.domain:
            # Get questions for the candidate's domain OR cross-domain questions
            domain_lower = state.domain.lower()
            query = query.filter(
                or_(
                    InterviewQuestion.domain.ilike(f"%{domain_lower}%"),
                    InterviewQuestion.question_type.in_([
                        "behavioral", "hr", "situational", "communication",
                        "leadership", "problem_solving", "aptitude",
                        "logical_reasoning", "career_transition",
                    ]),
                )
            )

        # Interview mode filter
        mode_type_map = {
            "technical_interview": ["technical", "domain_specific", "debugging", "system_design"],
            "hr_interview": ["hr", "behavioral", "situational", "communication"],
            "behavioral_interview": ["behavioral", "situational", "leadership"],
            "coding_interview": ["coding", "debugging", "problem_solving"],
            "resume_interview": ["resume_based", "project_based", "experience_based"],
            "project_interview": ["project_based"],
            "domain_interview": ["domain_specific", "technical"],
            "aptitude": ["aptitude", "logical_reasoning"],
            "rapid_fire": ["technical", "aptitude", "domain_specific"],
            "case_study": ["case_study", "problem_solving"],
        }
        allowed_types = mode_type_map.get(state.interview_mode)
        if allowed_types:
            query = query.filter(InterviewQuestion.question_type.in_(allowed_types))

        # Difficulty band — allow current ± 1 level
        target_diff = state.current_difficulty
        diff_idx = DIFFICULTY_INDEX.get(target_diff, 1)
        allowed_diffs = []
        for i in range(max(0, diff_idx - 1), min(len(DIFFICULTY_ORDER), diff_idx + 2)):
            allowed_diffs.append(DIFFICULTY_ORDER[i])
        if allowed_diffs:
            query = query.filter(InterviewQuestion.difficulty.in_(allowed_diffs))

        # Prefer curated verified questions
        query = query.order_by(
            InterviewQuestion.verified.desc(),
            InterviewQuestion.is_curated.desc(),
            InterviewQuestion.upvotes.desc(),
        )

        return query.limit(max_pool).all()

    def _score_question(
        self,
        question: InterviewQuestion,
        state: CandidateState,
    ) -> Tuple[float, Dict[str, float], str]:
        """
        Score a single question against the candidate state.
        Returns (total_score, breakdown_dict, reason_string).
        """
        breakdown = {}
        reasons = []

        # 1. Role Relevance (20%)
        role_score = self._calc_role_relevance(question, state)
        breakdown["role_relevance"] = role_score
        if role_score > 70:
            reasons.append(f"Relevant to target role '{state.target_role}'")

        # 2. Resume Relevance (15%)
        resume_score = self._calc_resume_relevance(question, state)
        breakdown["resume_relevance"] = resume_score
        if resume_score > 70:
            reasons.append("Tests skills from your resume")

        # 3. JD Relevance (15%)
        jd_score = self._calc_jd_relevance(question, state)
        breakdown["jd_relevance"] = jd_score
        if jd_score > 70:
            reasons.append("Required by target job description")

        # 4. Skill Gap Relevance (15%)
        gap_score = self._calc_skill_gap_relevance(question, state)
        breakdown["skill_gap_relevance"] = gap_score
        if gap_score > 70:
            reasons.append("Targets your identified skill gap")

        # 5. Weakness Relevance (10%)
        weakness_score = self._calc_weakness_relevance(question, state)
        breakdown["weakness_relevance"] = weakness_score
        if weakness_score > 70:
            reasons.append("Addresses a previously identified weakness")

        # 6. Project Relevance (10%)
        project_score = self._calc_project_relevance(question, state)
        breakdown["project_relevance"] = project_score
        if project_score > 70:
            reasons.append("Related to your project experience")

        # 7. Difficulty Fit (5%)
        diff_score = self._calc_difficulty_fit(question, state)
        breakdown["difficulty_fit"] = diff_score

        # 8. Unasked Value (5%)
        unasked_score = 80.0  # All eligible questions are unasked
        breakdown["unasked_value"] = unasked_score

        # 9. Career Goal Alignment (5%)
        goal_score = self._calc_career_goal_alignment(question, state)
        breakdown["career_goal_alignment"] = goal_score
        if goal_score > 70:
            reasons.append("Aligned with your career goals")

        # Weighted total
        total = 0.0
        for key, weight in SCORING_WEIGHTS.items():
            total += breakdown.get(key, 50.0) * weight

        # Build reason string
        if not reasons:
            reasons.append(f"Relevant {question.question_type} question at {question.difficulty} difficulty")
        reason_str = "; ".join(reasons[:3])

        return total, breakdown, reason_str

    # ── Individual Scoring Functions ──

    def _calc_role_relevance(self, q: InterviewQuestion, state: CandidateState) -> float:
        if not state.target_role:
            return 50.0
        role_lower = state.target_role.lower()
        score = 50.0

        # Check role_ids / role_tags
        q_roles = (q.role_ids or []) + (q.role_tags or [])
        for r in q_roles:
            if isinstance(r, str) and (role_lower in r.lower() or r.lower() in role_lower):
                score = max(score, 90.0)
                break

        # Check question topic/domain overlap with role
        if role_lower in (q.topic or "").lower() or role_lower in (q.subtopic or "").lower():
            score = max(score, 80.0)

        return score

    def _calc_resume_relevance(self, q: InterviewQuestion, state: CandidateState) -> float:
        if not state.resume_skills:
            return 40.0
        score = 40.0
        q_skills = q.skill_ids or []
        q_text_lower = (q.question_text or "").lower()

        for skill in state.resume_skills:
            skill_lower = skill.lower()
            if any(skill_lower in (s or "").lower() for s in q_skills):
                score = max(score, 85.0)
                break
            if skill_lower in q_text_lower:
                score = max(score, 75.0)
                break

        return score

    def _calc_jd_relevance(self, q: InterviewQuestion, state: CandidateState) -> float:
        if not state.jd_skills:
            return 40.0
        score = 40.0
        q_skills = q.skill_ids or []
        q_text_lower = (q.question_text or "").lower()

        for skill in state.jd_skills:
            skill_lower = skill.lower()
            if any(skill_lower in (s or "").lower() for s in q_skills):
                score = max(score, 90.0)
                break
            if skill_lower in q_text_lower:
                score = max(score, 80.0)
                break

        return score

    def _calc_skill_gap_relevance(self, q: InterviewQuestion, state: CandidateState) -> float:
        if not state.skill_gaps:
            return 40.0
        score = 40.0
        q_skills = q.skill_ids or []
        q_text_lower = (q.question_text or "").lower()

        for gap in state.skill_gaps:
            gap_lower = gap.lower()
            if any(gap_lower in (s or "").lower() for s in q_skills):
                score = max(score, 95.0)  # High priority
                break
            if gap_lower in q_text_lower:
                score = max(score, 85.0)
                break

        return score

    def _calc_weakness_relevance(self, q: InterviewQuestion, state: CandidateState) -> float:
        if not state.weaknesses:
            return 40.0
        score = 40.0
        q_text_lower = (q.question_text or "").lower()
        q_topic_lower = (q.topic or "").lower()

        for w in state.weaknesses:
            w_topic = (w.get("topic", "") or "").lower()
            if w_topic and (w_topic in q_text_lower or w_topic in q_topic_lower):
                score = max(score, 90.0)
                break

        return score

    def _calc_project_relevance(self, q: InterviewQuestion, state: CandidateState) -> float:
        if not state.projects:
            return 40.0
        score = 40.0
        q_text_lower = (q.question_text or "").lower()

        for proj in state.projects:
            tech = proj.get("techStack") or proj.get("tech") or proj.get("technologies") or []
            if isinstance(tech, list):
                for t in tech:
                    if isinstance(t, str) and t.lower() in q_text_lower:
                        score = max(score, 80.0)
                        break

        return score

    def _calc_difficulty_fit(self, q: InterviewQuestion, state: CandidateState) -> float:
        q_diff = DIFFICULTY_INDEX.get((q.difficulty or "medium").lower(), 1)
        target_diff = DIFFICULTY_INDEX.get(state.current_difficulty, 1)
        diff = abs(q_diff - target_diff)

        if diff == 0:
            return 90.0
        elif diff == 1:
            return 70.0
        else:
            return 40.0

    def _calc_career_goal_alignment(self, q: InterviewQuestion, state: CandidateState) -> float:
        career_dna = state.career_dna
        if not career_dna:
            return 50.0

        target = career_dna.get("target_role", "") or state.target_role or ""
        if not target:
            return 50.0

        target_lower = target.lower()
        q_text_lower = (q.question_text or "").lower()
        q_roles = (q.role_ids or []) + (q.role_tags or [])

        for r in q_roles:
            if isinstance(r, str) and target_lower in r.lower():
                return 85.0

        if target_lower in q_text_lower:
            return 75.0

        return 50.0


# ── Singleton ──
adaptive_question_selector = AdaptiveQuestionSelector()
