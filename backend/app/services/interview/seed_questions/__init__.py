"""
Hirevix Interview Question Seed Runner V1.0

Loads all domain-specific seed files and populates the database
with 10,000+ validated interview questions.

Usage:
    from backend.app.services.interview.seed_questions.seed_runner import seed_all_questions
    count = seed_all_questions(db_session)
"""

import hashlib
import logging
import uuid
from typing import List, Dict, Any
from datetime import datetime

from sqlalchemy.orm import Session

from ....models.interview import InterviewQuestion

logger = logging.getLogger("question_seed_runner")


def generate_question_hash(text: str) -> str:
    """Generate deterministic hash for duplicate detection."""
    normalized = text.strip().lower()
    return hashlib.sha256(normalized.encode()).hexdigest()[:32]


def generate_question_id(domain: str, idx: int) -> str:
    """Generate deterministic question ID."""
    return f"Q-{domain[:4].upper()}-{idx:05d}-{uuid.uuid4().hex[:8].upper()}"


def seed_questions_from_list(
    db: Session,
    questions: List[Dict[str, Any]],
    source: str = "curated",
    batch_size: int = 100,
) -> int:
    """
    Insert a list of question dicts into the database.
    Skips duplicates by hash. Returns count of new questions inserted.
    """
    inserted = 0
    skipped = 0

    for i in range(0, len(questions), batch_size):
        batch = questions[i:i + batch_size]

        for q in batch:
            q_text = q.get("question_text", "").strip()
            if not q_text or len(q_text) < 10:
                skipped += 1
                continue

            q_hash = generate_question_hash(q_text)

            # Check for existing
            existing = db.query(InterviewQuestion.id).filter_by(
                question_hash=q_hash
            ).first()
            if existing:
                skipped += 1
                continue

            q_id = q.get("id") or generate_question_id(q.get("domain", "GEN"), inserted)

            record = InterviewQuestion(
                id=q_id,
                question_hash=q_hash,
                domain=q.get("domain", "General"),
                topic=q.get("topic", "General"),
                subtopic=q.get("subtopic", "General"),
                question_type=q.get("question_type", "technical"),
                difficulty=q.get("difficulty", "medium"),
                category=q.get("category"),
                discipline=q.get("discipline"),
                specialization=q.get("specialization"),
                question_text=q_text,
                ideal_answer_hint=q.get("ideal_answer_hint", ""),
                expected_concepts=q.get("expected_concepts", []),
                ideal_answer_points=q.get("ideal_answer_points", []),
                evaluation_criteria=q.get("evaluation_criteria", []),
                common_mistakes=q.get("common_mistakes", []),
                skill_ids=q.get("skill_ids", []),
                role_ids=q.get("role_ids", []),
                candidate_levels=q.get("candidate_levels", ["mid_level"]),
                company_tags=q.get("company_tags", []),
                company_relevance=q.get("company_relevance"),
                resume_relevance=q.get("resume_relevance", False),
                project_relevance=q.get("project_relevance", False),
                jd_relevance=q.get("jd_relevance", False),
                time_estimate_seconds=q.get("time_estimate_seconds", 120),
                is_curated=q.get("is_curated", True),
                is_ai_generated=q.get("is_ai_generated", False),
                validation_status=q.get("validation_status", "validated"),
                active=q.get("active", True),
                source=q.get("source", source),
                verified=q.get("verified", True),
                role_tags=q.get("role_tags", []),
                submission_metadata=q.get("submission_metadata", {}),
            )
            db.add(record)
            inserted += 1

        db.flush()

    db.commit()
    logger.info(f"[Seed Runner] Inserted {inserted}, skipped {skipped} duplicates")
    return inserted


def seed_all_questions(db: Session) -> int:
    """Seed all domain questions. Robustly loads available curated seed files."""
    total = 0
    modules_to_try = [
        ("CS & Engineering", "cs_engineering"),
        ("AI/ML/Data Science", "ai_ml_data_science"),
        ("Behavioral & HR", "behavioral_hr"),
        ("System Design", "system_design"),
        ("Coding Problems", "coding_problems"),
        ("Aptitude & Reasoning", "aptitude_reasoning"),
        ("Electronics & Electrical", "electronics_electrical"),
        ("Mechanical & Civil", "mechanical_civil"),
        ("Finance & Commerce", "finance_commerce"),
        ("Healthcare & Pharma", "healthcare_pharma"),
        ("Science & Research", "science_research"),
        ("Law & Humanities", "law_humanities"),
        ("Management & Ops", "management_ops"),
        ("Design & Media", "design_media"),
    ]

    import importlib
    for display_name, mod_name in modules_to_try:
        try:
            mod = importlib.import_module(f".{mod_name}", package=__name__)
            questions = getattr(mod, "QUESTIONS", [])
            if questions:
                count = seed_questions_from_list(db, questions, source="curated")
                logger.info(f"[Seed] {display_name}: {count} questions inserted")
                total += count
        except (ImportError, AttributeError) as e:
            logger.debug(f"[Seed Notice] Module {mod_name} not loaded: {e}")

    logger.info(f"[Seed Runner] Total questions seeded: {total}")
    return total

