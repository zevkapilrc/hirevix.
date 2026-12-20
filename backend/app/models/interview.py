"""
Hirevix Interview Arena — Database Models V2.0

Production-grade adaptive interview intelligence system models.
Supports 10,000+ question bank, session-based interview flow,
answer evaluation, question relationships, weakness/strength tracking,
and structured interview feedback reports.

Models:
1. InterviewReport         — Legacy report (backward compat)
2. InterviewSession        — Session-based interview flow
3. InterviewQuestion       — 10,000+ question bank with full metadata
4. QuestionAttempt         — Per-question answer record within a session
5. AnswerEvaluation        — Structured evaluation per attempt
6. QuestionRelationship    — Skill/role/domain/prerequisite graph edges
7. InterviewWeakness       — Persistent weakness tracking per user
8. InterviewStrength       — Persistent strength tracking per user
9. InterviewFeedback       — End-of-session structured report
"""

from datetime import datetime
from typing import Dict, Any
from sqlalchemy import (
    Column, Integer, Float, String, Text, JSON, DateTime,
    ForeignKey, Boolean, Index
)
from ..database import Base


# ══════════════════════════════════════════════════════════════════════
# 1. LEGACY INTERVIEW REPORT (backward compatible, untouched)
# ══════════════════════════════════════════════════════════════════════

class InterviewReport(Base):
    __tablename__ = "interview_reports"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    resume_id = Column(Integer, ForeignKey("resumes.id"), nullable=False, index=True)

    # Questions by category
    hr_questions = Column(JSON, nullable=True)
    technical_questions = Column(JSON, nullable=True)
    behavioral_questions = Column(JSON, nullable=True)
    star_questions = Column(JSON, nullable=True)
    project_questions = Column(JSON, nullable=True)
    resume_questions = Column(JSON, nullable=True)
    coding_questions = Column(JSON, nullable=True)
    leadership_questions = Column(JSON, nullable=True)

    # Mock sessions
    mock_sessions = Column(JSON, nullable=True)

    target_role = Column(String(100), nullable=True)
    target_company = Column(String(100), nullable=True)
    difficulty_level = Column(String(20), default="medium")

    created_at = Column(DateTime, default=datetime.utcnow)


# ══════════════════════════════════════════════════════════════════════
# 2. INTERVIEW SESSION — Session-based adaptive interview flow
# ══════════════════════════════════════════════════════════════════════

class InterviewSession(Base):
    """
    Stores full session records for adaptive interview flow.
    Tracks state, difficulty progression, mandatory question queue,
    and career DNA snapshot for deterministic question selection.
    """
    __tablename__ = "interview_sessions"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)

    # ── Session Configuration ──
    mode = Column(String(50), nullable=False, index=True)
    # Modes: live_interview, mock_interview, technical_interview, hr_interview,
    # behavioral_interview, role_specific_interview, resume_interview,
    # project_interview, job_description_interview, company_interview,
    # coding_interview, case_study, aptitude, mcq, rapid_fire,
    # communication, domain_interview, career_transition_interview

    target_role = Column(String(150), nullable=True)
    target_company = Column(String(150), nullable=True)
    difficulty = Column(String(30), default="adaptive")
    current_difficulty = Column(String(20), default="medium")  # Current adaptive level
    duration_minutes = Column(Integer, default=30)
    max_questions = Column(Integer, default=25)

    # ── Candidate Context ──
    candidate_level = Column(String(50), nullable=True)
    # student, fresher, entry_level, junior, mid_level, senior, lead, manager, etc.
    domain = Column(String(100), nullable=True)       # Academic/professional domain
    discipline = Column(String(100), nullable=True)   # Specific discipline
    resume_id = Column(Integer, nullable=True)         # Resume used for this session
    job_id = Column(String(100), nullable=True)        # Target job if applicable
    career_dna_snapshot = Column(JSON, nullable=True)  # Snapshot at session start

    # ── Session State ──
    status = Column(String(30), default="in_progress", index=True)
    # in_progress, completed, abandoned, paused
    total_questions_asked = Column(Integer, default=0)
    total_questions_answered = Column(Integer, default=0)
    total_follow_ups = Column(Integer, default=0)

    # ── Scoring ──
    overall_score = Column(Float, default=0.0)
    confidence = Column(Float, default=0.0)

    # ── Structured Results ──
    scores = Column(JSON, nullable=True)         # {category: score} breakdown
    strengths = Column(JSON, nullable=True)      # ["strength1", "strength2"]
    improvements = Column(JSON, nullable=True)   # ["improvement1", "improvement2"]
    weak_topics = Column(JSON, nullable=True)    # ["topic1", "topic2"]

    # ── Session Memory ──
    questions_asked_ids = Column(JSON, nullable=True)    # [question_id, ...]
    topics_covered = Column(JSON, nullable=True)         # ["topic1", "topic2"]
    difficulty_progression = Column(JSON, nullable=True)  # [{q_num, difficulty, score}]
    mandatory_queue = Column(JSON, nullable=True)         # [{question_id, trigger, priority}]

    # ── Legacy field (backward compat) ──
    qa_turns = Column(JSON, nullable=True)  # list of {question, answer, evaluation, followup}

    # ── Timestamps ──
    started_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


# ══════════════════════════════════════════════════════════════════════
# 3. INTERVIEW QUESTION — 10,000+ question bank with full metadata
# ══════════════════════════════════════════════════════════════════════

class InterviewQuestion(Base):
    """
    Production-grade interview question bank model.
    Supports 10,000+ curated records with full taxonomy, metadata,
    relationship pointers, evaluation criteria, and provenance tracking.
    Every question has a reason for being asked.
    """
    __tablename__ = "interview_questions"

    id = Column(String(64), primary_key=True, index=True)
    question_hash = Column(String(64), unique=True, index=True, nullable=False)

    # ── 5-Level Taxonomy ──
    # domain -> topic -> subtopic -> question_type -> difficulty
    domain = Column(String(100), index=True, nullable=False)
    topic = Column(String(100), index=True, nullable=False)
    subtopic = Column(String(150), index=True, nullable=False)
    question_type = Column(String(50), index=True, default="technical", nullable=False)
    # technical, behavioral, hr, situational, resume_based, project_based,
    # experience_based, role_specific, job_description_based, company_specific,
    # coding, debugging, system_design, case_study, aptitude, logical_reasoning,
    # communication, leadership, problem_solving, domain_specific,
    # career_transition, follow_up, pressure_question
    difficulty = Column(String(20), index=True, default="medium", nullable=False)
    # easy, medium, hard, expert

    # ── Extended Classification ──
    category = Column(String(100), index=True, nullable=True)   # Broader grouping
    discipline = Column(String(150), nullable=True)              # Specific discipline
    specialization = Column(String(150), nullable=True)          # Specialization if applicable

    # ── Question Content ──
    question_text = Column(Text, nullable=False)
    ideal_answer_hint = Column(Text, nullable=False)
    expected_concepts = Column(JSON, nullable=True)        # ["concept1", "concept2"]
    ideal_answer_points = Column(JSON, nullable=True)      # ["point1", "point2", ...]
    evaluation_criteria = Column(JSON, nullable=True)      # ["criteria1", "criteria2"]
    common_mistakes = Column(JSON, nullable=True)          # ["mistake1", "mistake2"]

    # ── Relationship Pointers ──
    skill_ids = Column(JSON, nullable=True)                # ["python", "sql", ...]
    role_ids = Column(JSON, nullable=True)                 # ["ai_engineer", "data_scientist"]
    candidate_levels = Column(JSON, nullable=True)         # ["junior", "mid_level", "senior"]
    follow_up_question_ids = Column(JSON, nullable=True)   # [question_id, ...]
    related_question_ids = Column(JSON, nullable=True)     # [question_id, ...]
    prerequisite_question_ids = Column(JSON, nullable=True) # [question_id, ...]

    # ── Relevance Flags ──
    company_tags = Column(JSON, nullable=True)             # ["Google", "Amazon"]
    company_relevance = Column(JSON, nullable=True)        # Company-specific context
    resume_relevance = Column(Boolean, default=False)
    project_relevance = Column(Boolean, default=False)
    jd_relevance = Column(Boolean, default=False)

    # ── Timing & Control ──
    time_estimate_seconds = Column(Integer, default=120)
    is_curated = Column(Boolean, default=True, index=True)
    is_ai_generated = Column(Boolean, default=False, index=True)
    validation_status = Column(String(30), default="validated", index=True)
    # validated, pending, rejected, needs_review
    active = Column(Boolean, default=True, index=True)

    # ── Provenance ──
    source = Column(String(50), default="dataset_import", index=True, nullable=False)
    # dataset_import, generated, crowdsourced, curated, bulk_import
    verified = Column(Boolean, default=False, index=True, nullable=False)
    upvotes = Column(Integer, default=0)
    role_tags = Column(JSON, nullable=True)                # Legacy compat
    submission_metadata = Column(JSON, nullable=True)

    # ── Timestamps ──
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # ── Composite Indexes for fast adaptive queries ──
    __table_args__ = (
        Index("ix_iq_domain_difficulty", "domain", "difficulty"),
        Index("ix_iq_domain_type", "domain", "question_type"),
        Index("ix_iq_active_verified", "active", "verified"),
        Index("ix_iq_domain_topic_active", "domain", "topic", "active"),
    )

    def to_dict(self) -> Dict[str, Any]:
        meta = self.submission_metadata or {}
        if meta.get("provenance_label") in {
            "Verified Interview Experience",
            "Publicly Sourced Question",
            "Original Hirevix Question",
            "AI-Generated Practice Question",
        }:
            provenance_label = meta["provenance_label"]
        elif self.is_ai_generated:
            provenance_label = "AI-Generated Practice Question"
        elif self.source in ("dataset_import", "codeforces_api", "huggingface", "github", "stackexchange"):
            provenance_label = "Publicly Sourced Question"
        elif self.source == "crowdsourced" and self.verified:
            provenance_label = "Verified Interview Experience"
        else:
            provenance_label = "Original Hirevix Question"

        provenance = {
            "provenance_label": provenance_label,
            "source_title": meta.get("source_title") or ("Hirevix Curated Technical Library" if self.is_curated else ("AI Practice Prompt" if self.is_ai_generated else "Public Interview Archive")),
            "source_url": meta.get("source_url") or "",
            "publisher": meta.get("publisher") or ("Hirevix Technical Review Board" if self.is_curated else "Hirevix Role Intelligence"),
            "retrieval_date": meta.get("retrieval_date") or (self.created_at.strftime("%Y-%m-%d") if self.created_at else "2026-09-01"),
            "license": meta.get("license") or ("Public Educational / Fair Use" if self.is_curated else "Original Authored Content"),
            "verification_status": self.validation_status or ("verified" if self.verified else "needs_review"),
        }
        return {
            "id": self.id,
            "question_hash": self.question_hash,
            "domain": self.domain,
            "topic": self.topic,
            "subtopic": self.subtopic,
            "question_type": self.question_type,
            "difficulty": self.difficulty,
            "category": self.category or self.topic,
            "discipline": self.discipline,
            "specialization": self.specialization,
            "question_text": self.question_text,
            "ideal_answer_hint": self.ideal_answer_hint,
            "expected_concepts": self.expected_concepts or [],
            "ideal_answer_points": self.ideal_answer_points or [],
            "evaluation_criteria": self.evaluation_criteria or [],
            "common_mistakes": self.common_mistakes or [],
            "skill_ids": self.skill_ids or [],
            "role_ids": self.role_ids or [],
            "candidate_levels": self.candidate_levels or [],
            "company_tags": self.company_tags or [],
            "role_tags": self.role_tags or [],
            "time_estimate_seconds": self.time_estimate_seconds,
            "is_curated": self.is_curated,
            "is_ai_generated": self.is_ai_generated,
            "validation_status": self.validation_status,
            "active": self.active,
            "source": self.source,
            "verified": self.verified,
            "upvotes": self.upvotes,
            "provenance_label": provenance_label,
            "provenance": provenance,
            "follow_up_candidates": meta.get("follow_up_candidates") or [
                f"How would you apply your answer on {self.topic} to a production system with high traffic?",
                "What was the most difficult trade-off you had to make in this context?",
            ],
            "rubric": meta.get("rubric") or {
                "technical_accuracy": "Covers key concepts correctly without fundamental misconceptions.",
                "practical_reasoning": "Illustrates decisions with real-world examples or architectural rationale.",
                "clarity_and_structure": "Communicates solution in a structured, concise manner.",
            },
            "submission_metadata": meta,
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }



# ══════════════════════════════════════════════════════════════════════
# 4. QUESTION ATTEMPT — Per-question answer record within a session
# ══════════════════════════════════════════════════════════════════════

class QuestionAttempt(Base):
    """
    Records each question-answer pair within an interview session.
    Links to the question asked, the candidate's answer, and the evaluation.
    """
    __tablename__ = "question_attempts"

    id = Column(Integer, primary_key=True, autoincrement=True)
    session_id = Column(String(64), ForeignKey("interview_sessions.id"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    question_id = Column(String(64), ForeignKey("interview_questions.id"), nullable=True, index=True)

    # ── Question Context ──
    question_number = Column(Integer, nullable=False)       # Sequence within session
    question_text = Column(Text, nullable=False)            # Actual question asked
    question_type = Column(String(50), nullable=True)       # Type at time of asking
    question_source = Column(String(50), nullable=True)     # curated, ai_generated, resume, follow_up
    difficulty_at_time = Column(String(20), nullable=True)  # Difficulty when asked
    is_follow_up = Column(Boolean, default=False)
    follow_up_parent_id = Column(Integer, nullable=True)    # Parent attempt if follow-up
    trigger_reason = Column(String(200), nullable=True)     # Why this question was selected

    # ── Answer ──
    answer_text = Column(Text, nullable=True)
    answer_duration_seconds = Column(Integer, nullable=True)
    skipped = Column(Boolean, default=False)

    # ── Evaluation Summary ──
    overall_score = Column(Float, nullable=True)
    evaluation_id = Column(Integer, nullable=True)  # FK to AnswerEvaluation
    follow_up_triggered = Column(Boolean, default=False)
    follow_up_type = Column(String(50), nullable=True)

    # ── Timestamps ──
    asked_at = Column(DateTime, default=datetime.utcnow)
    answered_at = Column(DateTime, nullable=True)

    __table_args__ = (
        Index("ix_qa_session_user", "session_id", "user_id"),
        Index("ix_qa_user_question", "user_id", "question_id"),
    )


# ══════════════════════════════════════════════════════════════════════
# 5. ANSWER EVALUATION — Structured evaluation per attempt
# ══════════════════════════════════════════════════════════════════════

class AnswerEvaluation(Base):
    """
    Structured multi-dimensional evaluation of a candidate's answer.
    11 evaluation dimensions with evidence mapping and explainability.
    """
    __tablename__ = "answer_evaluations"

    id = Column(Integer, primary_key=True, autoincrement=True)
    attempt_id = Column(Integer, ForeignKey("question_attempts.id"), nullable=False, index=True)
    session_id = Column(String(64), ForeignKey("interview_sessions.id"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)

    # ── Overall ──
    overall_score = Column(Float, nullable=False)       # 0-100
    grade_label = Column(String(30), nullable=True)     # Excellent, Proficient, Developing, Needs Practice
    eval_type = Column(String(50), nullable=True)       # technical, behavioral, hr, etc.
    confidence = Column(Float, default=0.85)
    confidence_label = Column(String(20), default="High")

    # ── 11-Dimension Scores (0-100 each) ──
    technical_accuracy = Column(Float, nullable=True)
    conceptual_depth = Column(Float, nullable=True)
    relevance = Column(Float, nullable=True)
    clarity = Column(Float, nullable=True)
    communication = Column(Float, nullable=True)
    confidence_score = Column(Float, nullable=True)     # Candidate's confidence level
    problem_solving = Column(Float, nullable=True)
    reasoning = Column(Float, nullable=True)
    completeness = Column(Float, nullable=True)
    practical_understanding = Column(Float, nullable=True)
    domain_understanding = Column(Float, nullable=True)

    # ── Evidence & Feedback ──
    evidence_map = Column(JSON, nullable=True)          # [{claim, quote, status, comment}]
    covered_concepts = Column(JSON, nullable=True)      # ["concept1", ...]
    missing_concepts = Column(JSON, nullable=True)      # ["concept1", ...]
    strengths = Column(JSON, nullable=True)             # ["strength1", ...]
    weaknesses = Column(JSON, nullable=True)            # ["weakness1", ...]
    incorrect_claims = Column(JSON, nullable=True)      # [{claim, correction}]

    # ── Recommended ──
    recommended_answer_structure = Column(JSON, nullable=True)
    ideal_model_answer = Column(Text, nullable=True)
    follow_up_question = Column(Text, nullable=True)
    follow_up_required = Column(Boolean, default=False)

    # ── Impact ──
    skill_impact = Column(JSON, nullable=True)               # {skill: delta}
    career_readiness_impact = Column(JSON, nullable=True)    # {dimension: delta}
    why_this_score = Column(JSON, nullable=True)             # [{metric, score, explanation}]

    # ── Timestamps ──
    evaluated_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_ae_session_user", "session_id", "user_id"),
    )


# ══════════════════════════════════════════════════════════════════════
# 6. QUESTION RELATIONSHIP — Skill/role/domain graph edges
# ══════════════════════════════════════════════════════════════════════

class QuestionRelationship(Base):
    """
    Graph edges connecting questions to skills, roles, domains,
    prerequisites, and other questions. Enables traversal for
    adaptive question selection.

    Example:
      Python → required by AI Engineer → used in candidate project
      → appears in resume → required by target job
      → therefore high interview relevance
    """
    __tablename__ = "question_relationships"

    id = Column(Integer, primary_key=True, autoincrement=True)
    question_id = Column(String(64), ForeignKey("interview_questions.id"), nullable=False, index=True)

    # ── Relationship Type ──
    relationship_type = Column(String(50), nullable=False, index=True)
    # Types: skill, role, domain, prerequisite, follow_up, related,
    #        project, resume_evidence, job_requirement, weakness_target

    # ── Target Entity ──
    target_entity_type = Column(String(50), nullable=False)
    # Types: skill, role, domain, question, project, resume_claim, job_requirement
    target_entity_id = Column(String(150), nullable=False, index=True)
    target_entity_name = Column(String(200), nullable=True)

    # ── Relationship Strength ──
    weight = Column(Float, default=1.0)   # 0.0 - 1.0 relevance weight
    is_primary = Column(Boolean, default=False)

    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_qr_question_type", "question_id", "relationship_type"),
        Index("ix_qr_target", "target_entity_type", "target_entity_id"),
    )


# ══════════════════════════════════════════════════════════════════════
# 7. INTERVIEW WEAKNESS — Persistent weakness tracking per user
# ══════════════════════════════════════════════════════════════════════

class InterviewWeakness(Base):
    """
    Tracks persistent interview weaknesses across sessions.
    Used by adaptive engine to prioritize weak areas.
    """
    __tablename__ = "interview_weaknesses"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)

    # ── Weakness Details ──
    topic = Column(String(150), nullable=False)
    category = Column(String(100), nullable=True)
    domain = Column(String(100), nullable=True)
    skill_id = Column(String(100), nullable=True)

    # ── Severity ──
    severity = Column(String(20), default="moderate")  # mild, moderate, severe, critical
    occurrence_count = Column(Integer, default=1)
    average_score = Column(Float, default=0.0)
    last_score = Column(Float, default=0.0)

    # ── Resolution ──
    resolved = Column(Boolean, default=False, index=True)
    resolved_at = Column(DateTime, nullable=True)
    resolution_score = Column(Float, nullable=True)

    # ── Context ──
    first_detected_session_id = Column(String(64), nullable=True)
    last_detected_session_id = Column(String(64), nullable=True)
    sample_questions = Column(JSON, nullable=True)       # [{question_text, score}]
    missing_concepts = Column(JSON, nullable=True)       # ["concept1", ...]

    # ── Timestamps ──
    first_detected_at = Column(DateTime, default=datetime.utcnow)
    last_detected_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_iw_user_resolved", "user_id", "resolved"),
        Index("ix_iw_user_topic", "user_id", "topic"),
    )


# ══════════════════════════════════════════════════════════════════════
# 8. INTERVIEW STRENGTH — Persistent strength tracking per user
# ══════════════════════════════════════════════════════════════════════

class InterviewStrength(Base):
    """
    Tracks persistent interview strengths (verified skills) across sessions.
    """
    __tablename__ = "interview_strengths"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)

    # ── Strength Details ──
    topic = Column(String(150), nullable=False)
    category = Column(String(100), nullable=True)
    domain = Column(String(100), nullable=True)
    skill_id = Column(String(100), nullable=True)

    # ── Confidence ──
    verification_count = Column(Integer, default=1)
    average_score = Column(Float, default=0.0)
    highest_score = Column(Float, default=0.0)
    confidence_level = Column(String(20), default="moderate")  # low, moderate, high, verified

    # ── Context ──
    last_verified_session_id = Column(String(64), nullable=True)
    evidence_quotes = Column(JSON, nullable=True)    # ["quote1", "quote2"]

    # ── Timestamps ──
    first_verified_at = Column(DateTime, default=datetime.utcnow)
    last_verified_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        Index("ix_is_user_topic", "user_id", "topic"),
    )


# ══════════════════════════════════════════════════════════════════════
# 9. INTERVIEW FEEDBACK — End-of-session structured report
# ══════════════════════════════════════════════════════════════════════

class InterviewFeedback(Base):
    """
    Comprehensive end-of-session feedback report with readiness
    breakdown, bottleneck identification, and next best action.
    """
    __tablename__ = "interview_feedback"

    id = Column(Integer, primary_key=True, autoincrement=True)
    session_id = Column(String(64), ForeignKey("interview_sessions.id"), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)

    # ── Overall Readiness ──
    overall_readiness = Column(Float, default=0.0)

    # ── Dimension Scores (0-100) ──
    technical_readiness = Column(Float, nullable=True)
    communication_readiness = Column(Float, nullable=True)
    problem_solving_readiness = Column(Float, nullable=True)
    domain_knowledge_readiness = Column(Float, nullable=True)
    role_readiness = Column(Float, nullable=True)
    resume_defensibility = Column(Float, nullable=True)
    project_depth = Column(Float, nullable=True)
    behavioral_readiness = Column(Float, nullable=True)

    # ── Analysis ──
    top_strengths = Column(JSON, nullable=True)          # ["strength1", ...]
    top_weaknesses = Column(JSON, nullable=True)         # ["weakness1", ...]
    weak_concepts = Column(JSON, nullable=True)          # ["concept1", ...]
    questions_missed = Column(JSON, nullable=True)       # [{question_text, topic}]
    questions_strong = Column(JSON, nullable=True)       # [{question_text, score}]

    # ── Recommendations ──
    recommended_practice = Column(JSON, nullable=True)   # [{topic, action, time_estimate, impact}]
    career_bottleneck = Column(String(200), nullable=True)
    next_best_action = Column(JSON, nullable=True)       # {action, description, time, impact}

    # ── Career DNA Updates ──
    career_dna_updates = Column(JSON, nullable=True)     # [{field, old_value, new_value, reason}]
    skills_verified = Column(JSON, nullable=True)        # ["skill1", "skill2"]
    skills_gaps_detected = Column(JSON, nullable=True)   # ["skill1", "skill2"]

    # ── Timestamps ──
    generated_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_if_user_session", "user_id", "session_id"),
    )


# ══════════════════════════════════════════════════════════════════════
# 10. HIREVIX INTERVIEW INTELLIGENCE OS ENTITIES (Point 81)
# ══════════════════════════════════════════════════════════════════════

class InterviewProfile(Base):
    """Candidate's global interview readiness profile, verified benchmarks & digital twin."""
    __tablename__ = "interview_profiles"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True, index=True)

    target_role = Column(String(150), nullable=True)
    target_industry = Column(String(100), nullable=True)
    overall_readiness = Column(Float, default=0.0)
    technical_score = Column(Float, default=0.0)
    behavioral_score = Column(Float, default=0.0)
    communication_score = Column(Float, default=0.0)
    practice_hours_logged = Column(Float, default=0.0)
    sessions_completed = Column(Integer, default=0)

    # Candidate Digital Twin State
    verified_skills = Column(JSON, nullable=True)
    priority_weaknesses = Column(JSON, nullable=True)
    under_practiced_skills = Column(JSON, nullable=True)
    unassessed_skills = Column(JSON, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class JobInterviewPlan(Base):
    """Job-specific preparation workspace (War Room) linking candidate profile to target requisition."""
    __tablename__ = "job_interview_plans"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    job_id = Column(String(64), nullable=True, index=True)

    job_title = Column(String(150), nullable=False)
    company_name = Column(String(150), nullable=False)
    location = Column(String(100), default="Remote / Hybrid")
    work_mode = Column(String(50), default="Hybrid")
    experience_req = Column(String(100), default="3-5 years")

    profile_alignment = Column(Float, default=82.0)
    interview_preparation = Column(Float, default=64.0)

    job_description = Column(Text, nullable=True)
    responsibilities = Column(JSON, nullable=True)
    required_skills = Column(JSON, nullable=True)
    preferred_skills = Column(JSON, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class InterviewBlueprint(Base):
    """Dynamic preparation blueprint allocation percentages derived from the selected job."""
    __tablename__ = "interview_blueprints"

    id = Column(String(64), primary_key=True, index=True)
    plan_id = Column(String(64), ForeignKey("job_interview_plans.id"), nullable=True, index=True)

    technical_pct = Column(Float, default=35.0)
    role_knowledge_pct = Column(Float, default=20.0)
    resume_background_pct = Column(Float, default=15.0)
    projects_pct = Column(Float, default=15.0)
    behavioral_pct = Column(Float, default=10.0)
    problem_solving_pct = Column(Float, default=5.0)
    coverage_label = Column(String(150), default="Recommended preparation coverage based on job requirements")

    created_at = Column(DateTime, default=datetime.utcnow)


class InterviewTopic(Base):
    """Reverse-engineered interview topic node with taxonomy branches and priority."""
    __tablename__ = "interview_topics"

    id = Column(String(64), primary_key=True, index=True)
    blueprint_id = Column(String(64), ForeignKey("interview_blueprints.id"), nullable=True, index=True)

    name = Column(String(100), nullable=False, index=True)
    priority = Column(String(20), default="High Priority")
    priority_score = Column(Integer, default=8)
    category = Column(String(50), default="technical")
    branches = Column(JSON, nullable=True)
    status = Column(String(30), default="do_first")

    created_at = Column(DateTime, default=datetime.utcnow)


class InterviewResource(Base):
    """High-authority learning resource entity with free-first transparency and quality ratings."""
    __tablename__ = "interview_resources"

    id = Column(String(64), primary_key=True, index=True)
    topic_id = Column(String(64), ForeignKey("interview_topics.id"), nullable=True, index=True)

    title = Column(String(250), nullable=False)
    provider = Column(String(100), nullable=False)
    resource_type = Column(String(50), nullable=False)
    free_status = Column(String(50), default="FREE")
    duration = Column(String(50), default="25 min")
    difficulty = Column(String(50), default="Intermediate")
    url = Column(String(300), nullable=True)
    why_recommended = Column(Text, nullable=True)
    last_verified = Column(String(50), default="September 2026")
    stack_level = Column(String(50), default="QUICK LEARN")

    created_at = Column(DateTime, default=datetime.utcnow)


class InterviewProgress(Base):
    """Tracks completion across the 10 War Room command center stages for a given job."""
    __tablename__ = "interview_progress"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    job_id = Column(String(64), nullable=False, index=True)

    stage_number = Column(Integer, nullable=False)
    stage_name = Column(String(100), nullable=False)
    progress_percentage = Column(Integer, default=0)
    status = Column(String(30), default="In Progress")
    action_label = Column(String(150), nullable=True)
    completed_tasks = Column(JSON, nullable=True)

    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class ResumeClaim(Base):
    """Resume claim extracted for Resume X-Ray 4-tier interrogation."""
    __tablename__ = "resume_claims"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    resume_id = Column(Integer, nullable=True)

    claim_text = Column(Text, nullable=False)
    likely_question = Column(Text, nullable=False)
    followup_challenge = Column(Text, nullable=True)
    deep_challenge = Column(Text, nullable=True)
    authenticity_probe = Column(Text, nullable=True)
    defense_score = Column(Float, default=0.0)
    verified = Column(Boolean, default=False)

    created_at = Column(DateTime, default=datetime.utcnow)


class ProjectInterviewProfile(Base):
    """Portfolio project defense blueprint with architecture, bottlenecks, failures, and scaling."""
    __tablename__ = "project_interview_profiles"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)

    project_name = Column(String(150), nullable=False)
    architecture_summary = Column(Text, nullable=True)
    technologies_used = Column(JSON, nullable=True)
    bottlenecks_identified = Column(Text, nullable=True)
    failure_recovery = Column(Text, nullable=True)
    scaling_tradeoffs = Column(Text, nullable=True)
    testing_strategy = Column(Text, nullable=True)
    security_considerations = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)


class InterviewMemory(Base):
    """Personal real-world interview reflection log to continuously grow candidate intelligence."""
    __tablename__ = "interview_memories"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)

    company = Column(String(150), nullable=False)
    role = Column(String(150), nullable=False)
    interview_date = Column(String(30), nullable=False)
    questions_encountered = Column(JSON, nullable=False)
    outcome = Column(String(50), default="Completed")
    user_notes = Column(Text, nullable=True)
    skills_reinforced = Column(JSON, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)


# Point 81 Aliases
InterviewAnswer = QuestionAttempt
InterviewEvaluation = AnswerEvaluation


class SavedQuestion(Base):
    """Candidate bookmarked or saved interview questions for targeted practice."""
    __tablename__ = "saved_interview_questions"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    question_id = Column(String(64), ForeignKey("interview_questions.id"), nullable=False, index=True)
    notes = Column(Text, nullable=True)
    practice_status = Column(String(30), default="unpracticed")  # unpracticed, mastered, needs_revision
    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        Index("ix_sq_user_question", "user_id", "question_id", unique=True),
    )


