"""
Hirevix Interview Arena — Session Manager V1.0

Orchestrates the complete adaptive interview session lifecycle:
  Create Session → Next Question → Answer → Evaluate → Follow-Up → Complete → Report

This is the central coordinator that ties together:
- Adaptive Question Selector
- Mandatory Question Engine
- Follow-Up Engine
- Answer Evaluation (from interview_engine.py)
- Interview Memory (QuestionAttempt, AnswerEvaluation)
- Career DNA Integration (Event Bus)
- Weakness/Strength Tracking
"""

import uuid
import logging
from typing import Dict, List, Any, Optional
from datetime import datetime

from sqlalchemy.orm import Session
from sqlalchemy import and_, desc

from ...models.interview import (
    InterviewSession, InterviewQuestion, QuestionAttempt,
    AnswerEvaluation, InterviewWeakness, InterviewStrength,
    InterviewFeedback,
)
from ...models.career_profile import CareerProfile
from .adaptive_question_selector import adaptive_question_selector, CandidateState
from .mandatory_question_engine import mandatory_question_engine
from .follow_up_engine import follow_up_engine

logger = logging.getLogger("interview_session_manager")


class InterviewSessionManager:
    """
    Manages the complete lifecycle of an adaptive interview session.
    Every operation enforces user_id ownership for data isolation.
    """

    # ═══════════════════════════════════════════════════════════════
    # CREATE SESSION
    # ═══════════════════════════════════════════════════════════════

    def create_session(
        self,
        db: Session,
        user_id: int,
        mode: str = "mock_interview",
        target_role: Optional[str] = None,
        target_company: Optional[str] = None,
        difficulty: str = "adaptive",
        duration_minutes: int = 30,
        max_questions: int = 25,
        candidate_level: Optional[str] = None,
        domain: Optional[str] = None,
        discipline: Optional[str] = None,
        resume_id: Optional[int] = None,
        job_id: Optional[str] = None,
        resume_data: Optional[Dict[str, Any]] = None,
        projects: Optional[List[Dict[str, Any]]] = None,
        target_job: Optional[Dict[str, Any]] = None,
        skill_gaps: Optional[List[str]] = None,
        career_dna: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        """
        Create a new interview session and build the initial mandatory question queue.
        """
        session_id = f"IS-{uuid.uuid4().hex[:16].upper()}"

        # Load Career DNA if not provided
        if not career_dna:
            profile = db.query(CareerProfile).filter_by(user_id=user_id).first()
            if profile:
                career_dna = {
                    "target_role": profile.target_role,
                    "career_level": profile.career_level,
                    "degree_family": profile.degree_family,
                    "degree_discipline": profile.degree_discipline,
                    "industry": profile.industry,
                    "experience_years": profile.experience_years,
                }
                if not target_role:
                    target_role = profile.target_role
                if not candidate_level:
                    candidate_level = profile.career_level
                if not domain:
                    domain = profile.degree_family
                if not discipline:
                    discipline = profile.degree_discipline

        # Build mandatory queue
        mandatory_queue = mandatory_question_engine.build_mandatory_queue(
            db=db,
            user_id=user_id,
            resume_data=resume_data,
            projects=projects,
            target_job=target_job,
            skill_gaps=skill_gaps,
            career_dna=career_dna,
            already_asked_ids=[],
        )

        # Create session record
        session = InterviewSession(
            id=session_id,
            user_id=user_id,
            mode=mode,
            target_role=target_role,
            target_company=target_company,
            difficulty=difficulty,
            current_difficulty="medium",
            duration_minutes=duration_minutes,
            max_questions=max_questions,
            candidate_level=candidate_level,
            domain=domain,
            discipline=discipline,
            resume_id=resume_id,
            job_id=job_id,
            career_dna_snapshot=career_dna,
            status="in_progress",
            total_questions_asked=0,
            total_questions_answered=0,
            total_follow_ups=0,
            questions_asked_ids=[],
            topics_covered=[],
            difficulty_progression=[],
            mandatory_queue=[q for q in mandatory_queue if q.get("question_id")],
        )

        db.add(session)
        db.commit()
        db.refresh(session)

        return {
            "session_id": session_id,
            "status": "in_progress",
            "mode": mode,
            "target_role": target_role,
            "difficulty": difficulty,
            "candidate_level": candidate_level,
            "domain": domain,
            "max_questions": max_questions,
            "mandatory_queue_size": len(mandatory_queue),
            "created_at": session.started_at.isoformat() if session.started_at else None,
        }

    # ═══════════════════════════════════════════════════════════════
    # GET SESSION STATE
    # ═══════════════════════════════════════════════════════════════

    def get_session(
        self,
        db: Session,
        session_id: str,
        user_id: int,
    ) -> Optional[Dict[str, Any]]:
        """Get current session state. Enforces user_id ownership."""
        session = db.query(InterviewSession).filter(
            InterviewSession.id == session_id,
            InterviewSession.user_id == user_id,
        ).first()

        if not session:
            return None

        return {
            "session_id": session.id,
            "status": session.status,
            "mode": session.mode,
            "target_role": session.target_role,
            "target_company": session.target_company,
            "difficulty": session.difficulty,
            "current_difficulty": session.current_difficulty,
            "candidate_level": session.candidate_level,
            "domain": session.domain,
            "total_questions_asked": session.total_questions_asked,
            "total_questions_answered": session.total_questions_answered,
            "total_follow_ups": session.total_follow_ups,
            "max_questions": session.max_questions,
            "overall_score": session.overall_score,
            "topics_covered": session.topics_covered or [],
            "difficulty_progression": session.difficulty_progression or [],
            "started_at": session.started_at.isoformat() if session.started_at else None,
        }

    # ═══════════════════════════════════════════════════════════════
    # NEXT QUESTION
    # ═══════════════════════════════════════════════════════════════

    def get_next_question(
        self,
        db: Session,
        session_id: str,
        user_id: int,
        resume_data: Optional[Dict[str, Any]] = None,
        projects: Optional[List[Dict[str, Any]]] = None,
        target_job: Optional[Dict[str, Any]] = None,
        skill_gaps: Optional[List[str]] = None,
    ) -> Dict[str, Any]:
        """
        Select the highest-value next question for this session.
        Uses adaptive question selector with full candidate state.
        """
        session = db.query(InterviewSession).filter(
            InterviewSession.id == session_id,
            InterviewSession.user_id == user_id,
        ).first()

        if not session:
            return {"error": "Session not found", "status": "error"}

        if session.status != "in_progress":
            return {"error": f"Session is {session.status}", "status": "error"}

        if session.total_questions_asked >= session.max_questions:
            return {"error": "Maximum questions reached", "status": "complete_required"}

        # Load previous scores from attempts
        attempts = db.query(QuestionAttempt).filter(
            QuestionAttempt.session_id == session_id,
            QuestionAttempt.user_id == user_id,
        ).order_by(QuestionAttempt.question_number).all()

        previous_scores = [a.overall_score for a in attempts if a.overall_score is not None]

        # Load weaknesses
        weaknesses = db.query(InterviewWeakness).filter(
            InterviewWeakness.user_id == user_id,
            InterviewWeakness.resolved == False,
        ).all()
        weakness_dicts = [{"topic": w.topic, "score": w.average_score} for w in weaknesses]

        # Build candidate state
        candidate_state = CandidateState(
            user_id=user_id,
            session=session,
            career_dna=session.career_dna_snapshot,
            resume_data=resume_data or {},
            projects=projects or [],
            target_role=session.target_role,
            target_job=target_job or {},
            required_skills=skill_gaps or [],
            skill_gaps=skill_gaps or [],
            weaknesses=weakness_dicts,
            questions_asked_ids=session.questions_asked_ids or [],
            previous_scores=previous_scores,
            interview_mode=session.mode,
            candidate_level=session.candidate_level,
            domain=session.domain,
            discipline=session.discipline,
        )

        # Select question
        result = adaptive_question_selector.select_next_question(
            db=db,
            candidate_state=candidate_state,
            mandatory_queue=session.mandatory_queue,
        )

        if not result:
            return {"error": "No eligible questions available", "status": "no_questions"}

        # Update session state
        asked_ids = list(session.questions_asked_ids or [])
        asked_ids.append(result["question"]["id"])
        session.questions_asked_ids = asked_ids
        session.total_questions_asked = len(asked_ids)
        session.current_difficulty = result.get("difficulty", "medium")

        # Track topics
        topics = list(session.topics_covered or [])
        q_topic = result["question"].get("topic", "")
        if q_topic and q_topic not in topics:
            topics.append(q_topic)
        session.topics_covered = topics

        db.commit()

        return {
            "status": "success",
            "question_number": session.total_questions_asked,
            "total_max": session.max_questions,
            "question": result["question"],
            "selection_reason": result.get("selection_reason", ""),
            "selection_score": result.get("selection_score", 0),
            "difficulty": result.get("difficulty", "medium"),
            "session_status": "in_progress",
        }

    # ═══════════════════════════════════════════════════════════════
    # SUBMIT ANSWER
    # ═══════════════════════════════════════════════════════════════

    async def submit_answer(
        self,
        db: Session,
        session_id: str,
        user_id: int,
        question_id: str,
        answer_text: str,
        question_text: Optional[str] = None,
        question_type: Optional[str] = None,
    ) -> Dict[str, Any]:
        """
        Submit an answer, evaluate it, persist the attempt and evaluation,
        update interview memory, and determine if follow-up is needed.
        """
        session = db.query(InterviewSession).filter(
            InterviewSession.id == session_id,
            InterviewSession.user_id == user_id,
        ).first()

        if not session:
            return {"error": "Session not found", "status": "error"}

        # Load the question
        question = db.query(InterviewQuestion).filter_by(id=question_id).first()
        q_text = question_text or (question.question_text if question else "Unknown question")
        q_type = question_type or (question.question_type if question else "technical")
        expected = (question.expected_concepts if question else None) or []
        ideal = (question.ideal_answer_hint if question else "") or ""

        # Evaluate the answer using existing interview engine
        from ..interview_engine import interview_intelligence_engine
        evaluation = await interview_intelligence_engine.evaluate_answer_advanced(
            question=q_text,
            user_answer=answer_text,
            category=q_type,
            expected_concepts=expected,
            ideal_answer=ideal,
            candidate_context={"user_id": user_id, "session_id": session_id},
        )

        overall_score = evaluation.get("overallScore") or evaluation.get("overall_score", 70)

        # Create QuestionAttempt
        attempt = QuestionAttempt(
            session_id=session_id,
            user_id=user_id,
            question_id=question_id,
            question_number=session.total_questions_answered + 1,
            question_text=q_text,
            question_type=q_type,
            question_source="curated" if (question and question.is_curated) else "ai_generated",
            difficulty_at_time=session.current_difficulty,
            answer_text=answer_text,
            overall_score=overall_score,
            asked_at=datetime.utcnow(),
            answered_at=datetime.utcnow(),
        )
        db.add(attempt)
        db.flush()  # Get the attempt ID

        # Create AnswerEvaluation
        eval_record = AnswerEvaluation(
            attempt_id=attempt.id,
            session_id=session_id,
            user_id=user_id,
            overall_score=overall_score,
            grade_label=evaluation.get("gradeLabel", "Developing"),
            eval_type=evaluation.get("evalType", q_type),
            confidence=evaluation.get("confidence", 0.85),
            confidence_label=evaluation.get("confidenceLabel", "High"),
            technical_accuracy=evaluation.get("scores", {}).get("correctness"),
            conceptual_depth=evaluation.get("scores", {}).get("depth"),
            relevance=evaluation.get("scores", {}).get("relevance"),
            clarity=evaluation.get("scores", {}).get("clarity"),
            reasoning=evaluation.get("scores", {}).get("reasoning"),
            completeness=evaluation.get("scores", {}).get("completeness"),
            practical_understanding=evaluation.get("scores", {}).get("practicalUnderstanding"),
            evidence_map=evaluation.get("evidenceMap"),
            covered_concepts=evaluation.get("coveredConcepts"),
            missing_concepts=evaluation.get("missingConcepts"),
            strengths=evaluation.get("strengths"),
            weaknesses=evaluation.get("improvements"),
            incorrect_claims=evaluation.get("incorrectClaims"),
            recommended_answer_structure=evaluation.get("recommendedAnswerStructure"),
            ideal_model_answer=evaluation.get("idealModelAnswer"),
            follow_up_question=evaluation.get("followupQuestion"),
            why_this_score=evaluation.get("whyThisScore"),
        )
        db.add(eval_record)
        db.flush()

        # Update attempt with evaluation ID
        attempt.evaluation_id = eval_record.id

        # Check if follow-up is needed
        follow_up_analysis = follow_up_engine.should_follow_up(
            evaluation=evaluation,
            answer_text=answer_text,
            question_type=q_type,
        )
        attempt.follow_up_triggered = follow_up_analysis.get("follow_up_required", False)
        attempt.follow_up_type = follow_up_analysis.get("follow_up_type")

        # Update session
        session.total_questions_answered += 1

        # Update difficulty progression
        progression = list(session.difficulty_progression or [])
        progression.append({
            "q_num": session.total_questions_answered,
            "difficulty": session.current_difficulty,
            "score": overall_score,
        })
        session.difficulty_progression = progression

        # Adaptive difficulty adjustment
        self._adjust_difficulty(session, overall_score)

        # Update weakness/strength tracking
        self._update_weakness_strength(
            db, user_id, session_id, q_text, q_type,
            overall_score, evaluation, question,
        )

        # Dispatch Career Events
        self._dispatch_career_events(user_id, evaluation, q_text, q_type, expected)

        db.commit()

        return {
            "status": "success",
            "attempt_id": attempt.id,
            "evaluation": evaluation,
            "overall_score": overall_score,
            "follow_up_required": follow_up_analysis.get("follow_up_required", False),
            "follow_up_trigger": follow_up_analysis.get("trigger"),
            "follow_up_type": follow_up_analysis.get("follow_up_type"),
            "questions_answered": session.total_questions_answered,
            "current_difficulty": session.current_difficulty,
        }

    # ═══════════════════════════════════════════════════════════════
    # FOLLOW-UP
    # ═══════════════════════════════════════════════════════════════

    async def get_follow_up(
        self,
        db: Session,
        session_id: str,
        user_id: int,
    ) -> Dict[str, Any]:
        """Generate a follow-up question for the last answer."""
        session = db.query(InterviewSession).filter(
            InterviewSession.id == session_id,
            InterviewSession.user_id == user_id,
        ).first()

        if not session:
            return {"error": "Session not found"}

        # Get last attempt
        last_attempt = db.query(QuestionAttempt).filter(
            QuestionAttempt.session_id == session_id,
            QuestionAttempt.user_id == user_id,
        ).order_by(desc(QuestionAttempt.question_number)).first()

        if not last_attempt:
            return {"error": "No previous question to follow up on"}

        # Get evaluation for context
        last_eval = db.query(AnswerEvaluation).filter_by(
            attempt_id=last_attempt.id
        ).first()

        eval_dict = {}
        if last_eval:
            eval_dict = {
                "overall_score": last_eval.overall_score,
                "missing_concepts": last_eval.missing_concepts or [],
                "incorrect_claims": last_eval.incorrect_claims or [],
                "strengths": last_eval.strengths or [],
                "weaknesses": last_eval.weaknesses or [],
                "confidence": last_eval.confidence,
            }

        # Count follow-ups for this topic
        topic_follow_ups = db.query(QuestionAttempt).filter(
            QuestionAttempt.session_id == session_id,
            QuestionAttempt.is_follow_up == True,
            QuestionAttempt.follow_up_parent_id == last_attempt.id,
        ).count()

        result = await follow_up_engine.generate_follow_up(
            original_question=last_attempt.question_text,
            candidate_answer=last_attempt.answer_text or "",
            evaluation=eval_dict,
            trigger=last_attempt.follow_up_type or "partially_correct_answer",
            follow_up_type=last_attempt.follow_up_type or "why",
            topic_follow_up_count=topic_follow_ups,
            question_type=last_attempt.question_type or "technical",
        )

        if result.get("follow_up_question"):
            session.total_follow_ups += 1
            db.commit()

        return {
            "status": "success",
            "follow_up": result,
            "parent_question_number": last_attempt.question_number,
        }

    # ═══════════════════════════════════════════════════════════════
    # COMPLETE SESSION
    # ═══════════════════════════════════════════════════════════════

    def complete_session(
        self,
        db: Session,
        session_id: str,
        user_id: int,
    ) -> Dict[str, Any]:
        """Complete the session and generate the final interview report."""
        session = db.query(InterviewSession).filter(
            InterviewSession.id == session_id,
            InterviewSession.user_id == user_id,
        ).first()

        if not session:
            return {"error": "Session not found"}

        # Load all attempts
        attempts = db.query(QuestionAttempt).filter(
            QuestionAttempt.session_id == session_id,
            QuestionAttempt.user_id == user_id,
        ).order_by(QuestionAttempt.question_number).all()

        scores = [a.overall_score for a in attempts if a.overall_score is not None]
        overall_score = sum(scores) / max(1, len(scores)) if scores else 0.0

        # Load all evaluations
        evaluations = db.query(AnswerEvaluation).filter(
            AnswerEvaluation.session_id == session_id,
            AnswerEvaluation.user_id == user_id,
        ).all()

        # Aggregate strengths and weaknesses
        all_strengths = []
        all_weaknesses = []
        all_missing = []
        all_covered = []

        for ev in evaluations:
            all_strengths.extend(ev.strengths or [])
            all_weaknesses.extend(ev.weaknesses or [])
            all_missing.extend(ev.missing_concepts or [])
            all_covered.extend(ev.covered_concepts or [])

        # Deduplicate
        top_strengths = list(dict.fromkeys(all_strengths))[:10]
        top_weaknesses = list(dict.fromkeys(all_weaknesses))[:10]
        weak_concepts = list(dict.fromkeys(all_missing))[:10]

        # Questions missed vs strong
        questions_missed = [
            {"question_text": a.question_text[:100], "score": a.overall_score}
            for a in attempts if a.overall_score is not None and a.overall_score < 60
        ]
        questions_strong = [
            {"question_text": a.question_text[:100], "score": a.overall_score}
            for a in attempts if a.overall_score is not None and a.overall_score >= 80
        ]

        # Calculate dimension scores
        dim_scores = self._calculate_dimension_scores(evaluations)

        # Identify bottleneck
        bottleneck = self._identify_bottleneck(dim_scores, weak_concepts)

        # Generate Next Best Action
        nba = self._generate_next_best_action(bottleneck, weak_concepts)

        # Create feedback record
        feedback = InterviewFeedback(
            session_id=session_id,
            user_id=user_id,
            overall_readiness=overall_score,
            technical_readiness=dim_scores.get("technical"),
            communication_readiness=dim_scores.get("communication"),
            problem_solving_readiness=dim_scores.get("problem_solving"),
            domain_knowledge_readiness=dim_scores.get("domain_knowledge"),
            role_readiness=dim_scores.get("role"),
            resume_defensibility=dim_scores.get("resume"),
            project_depth=dim_scores.get("project"),
            behavioral_readiness=dim_scores.get("behavioral"),
            top_strengths=top_strengths,
            top_weaknesses=top_weaknesses,
            weak_concepts=weak_concepts,
            questions_missed=questions_missed,
            questions_strong=questions_strong,
            recommended_practice=nba.get("practice_items", []),
            career_bottleneck=bottleneck,
            next_best_action=nba,
        )
        db.add(feedback)

        # Update session
        session.status = "completed"
        session.overall_score = overall_score
        session.completed_at = datetime.utcnow()
        session.strengths = top_strengths
        session.improvements = top_weaknesses
        session.weak_topics = weak_concepts

        # Generate comprehensive 10-dimension evidence report
        from .evidence_evaluation_engine import evidence_evaluation_engine
        session_attempts = [
            {
                "question_text": a.question_text,
                "answer_text": a.answer_text or "",
                "expected_concepts": [],
                "is_follow_up": a.is_follow_up,
            }
            for a in attempts
        ]
        ev_report = evidence_evaluation_engine.generate_full_session_report(
            session_id=session_id,
            target_role=session.target_role or "Software Engineer",
            attempts=session_attempts,
            candidate_level=session.candidate_level or "entry_level",
        )

        return {
            "status": "completed",
            "session_id": session_id,
            "overall_score": round(overall_score, 1),
            "grade_label": ev_report.get("grade_label", "Proficient"),
            "target_role": session.target_role,
            "questions_answered": session.total_questions_answered,
            "follow_ups": session.total_follow_ups,
            "readiness": dim_scores,
            "dimension_breakdown": ev_report.get("dimension_breakdown", []),
            "question_by_question_feedback": ev_report.get("question_by_question_feedback", []),
            "top_strengths": top_strengths[:5],
            "top_weaknesses": top_weaknesses[:5],
            "weak_concepts": weak_concepts[:5],
            "career_bottleneck": bottleneck,
            "next_best_action": nba,
            "questions_missed": len(questions_missed),
            "questions_strong": len(questions_strong),
            "verified_skills": ev_report.get("verified_skills", []),
            "identified_gaps": ev_report.get("identified_gaps", []),
            "recommended_revision_topics": ev_report.get("recommended_revision_topics", []),
        }


    # ═══════════════════════════════════════════════════════════════
    # GET FEEDBACK
    # ═══════════════════════════════════════════════════════════════

    def get_feedback(
        self,
        db: Session,
        session_id: str,
        user_id: int,
    ) -> Optional[Dict[str, Any]]:
        """Get the full feedback report for a completed session."""
        feedback = db.query(InterviewFeedback).filter(
            InterviewFeedback.session_id == session_id,
            InterviewFeedback.user_id == user_id,
        ).first()

        if not feedback:
            return None

        # Load attempts for Q&A detail
        attempts = db.query(QuestionAttempt).filter(
            QuestionAttempt.session_id == session_id,
        ).order_by(QuestionAttempt.question_number).all()

        qa_details = []
        for a in attempts:
            ev = db.query(AnswerEvaluation).filter_by(attempt_id=a.id).first()
            qa_details.append({
                "question_number": a.question_number,
                "question_text": a.question_text,
                "answer_text": (a.answer_text or "")[:500],
                "score": a.overall_score,
                "difficulty": a.difficulty_at_time,
                "trigger_reason": a.trigger_reason,
                "is_follow_up": a.is_follow_up,
                "strengths": ev.strengths if ev else [],
                "weaknesses": ev.weaknesses if ev else [],
                "missing_concepts": ev.missing_concepts if ev else [],
            })

        return {
            "session_id": session_id,
            "overall_readiness": feedback.overall_readiness,
            "readiness": {
                "technical": feedback.technical_readiness,
                "communication": feedback.communication_readiness,
                "problem_solving": feedback.problem_solving_readiness,
                "domain_knowledge": feedback.domain_knowledge_readiness,
                "role": feedback.role_readiness,
                "resume_defensibility": feedback.resume_defensibility,
                "project_depth": feedback.project_depth,
                "behavioral": feedback.behavioral_readiness,
            },
            "top_strengths": feedback.top_strengths or [],
            "top_weaknesses": feedback.top_weaknesses or [],
            "weak_concepts": feedback.weak_concepts or [],
            "questions_missed": feedback.questions_missed or [],
            "questions_strong": feedback.questions_strong or [],
            "recommended_practice": feedback.recommended_practice or [],
            "career_bottleneck": feedback.career_bottleneck,
            "next_best_action": feedback.next_best_action,
            "qa_details": qa_details,
            "generated_at": feedback.generated_at.isoformat() if feedback.generated_at else None,
        }

    # ═══════════════════════════════════════════════════════════════
    # INTERVIEW HISTORY
    # ═══════════════════════════════════════════════════════════════

    def get_history(
        self,
        db: Session,
        user_id: int,
        limit: int = 20,
        offset: int = 0,
    ) -> Dict[str, Any]:
        """Get user's interview history."""
        total = db.query(InterviewSession).filter(
            InterviewSession.user_id == user_id,
        ).count()

        sessions = db.query(InterviewSession).filter(
            InterviewSession.user_id == user_id,
        ).order_by(desc(InterviewSession.started_at)).offset(offset).limit(limit).all()

        history = []
        for s in sessions:
            history.append({
                "session_id": s.id,
                "mode": s.mode,
                "target_role": s.target_role,
                "status": s.status,
                "overall_score": s.overall_score,
                "questions_asked": s.total_questions_asked,
                "current_difficulty": s.current_difficulty,
                "domain": s.domain,
                "started_at": s.started_at.isoformat() if s.started_at else None,
                "completed_at": s.completed_at.isoformat() if s.completed_at else None,
            })

        return {
            "total": total,
            "sessions": history,
        }

    # ═══════════════════════════════════════════════════════════════
    # WEAKNESSES
    # ═══════════════════════════════════════════════════════════════

    def get_weaknesses(
        self,
        db: Session,
        user_id: int,
    ) -> Dict[str, Any]:
        """Get user's persistent interview weaknesses."""
        weaknesses = db.query(InterviewWeakness).filter(
            InterviewWeakness.user_id == user_id,
        ).order_by(
            InterviewWeakness.resolved,
            desc(InterviewWeakness.severity == "critical"),
            desc(InterviewWeakness.occurrence_count),
        ).all()

        return {
            "total": len(weaknesses),
            "unresolved": sum(1 for w in weaknesses if not w.resolved),
            "weaknesses": [
                {
                    "id": w.id,
                    "topic": w.topic,
                    "category": w.category,
                    "domain": w.domain,
                    "severity": w.severity,
                    "occurrence_count": w.occurrence_count,
                    "average_score": w.average_score,
                    "resolved": w.resolved,
                    "missing_concepts": w.missing_concepts or [],
                    "last_detected_at": w.last_detected_at.isoformat() if w.last_detected_at else None,
                }
                for w in weaknesses
            ],
        }

    # ═══════════════════════════════════════════════════════════════
    # READINESS
    # ═══════════════════════════════════════════════════════════════

    def get_readiness(
        self,
        db: Session,
        user_id: int,
    ) -> Dict[str, Any]:
        """Calculate overall interview readiness from recent sessions."""
        recent_sessions = db.query(InterviewSession).filter(
            InterviewSession.user_id == user_id,
            InterviewSession.status == "completed",
        ).order_by(desc(InterviewSession.completed_at)).limit(10).all()

        if not recent_sessions:
            return {
                "overall_readiness": 0,
                "sessions_completed": 0,
                "message": "Complete an interview session to see your readiness score.",
            }

        scores = [s.overall_score for s in recent_sessions if s.overall_score]
        overall = sum(scores) / max(1, len(scores))

        # Count unresolved weaknesses
        weak_count = db.query(InterviewWeakness).filter(
            InterviewWeakness.user_id == user_id,
            InterviewWeakness.resolved == False,
        ).count()

        return {
            "overall_readiness": round(overall, 1),
            "sessions_completed": len(recent_sessions),
            "average_score": round(overall, 1),
            "unresolved_weaknesses": weak_count,
            "trend": self._calculate_trend(scores),
        }

    # ═══════════════════════════════════════════════════════════════
    # PRIVATE HELPERS
    # ═══════════════════════════════════════════════════════════════

    def _adjust_difficulty(self, session: InterviewSession, latest_score: float):
        """Adaptive difficulty adjustment based on performance."""
        progression = session.difficulty_progression or []
        if len(progression) < 2:
            return

        recent_scores = [p["score"] for p in progression[-3:] if "score" in p]
        avg = sum(recent_scores) / max(1, len(recent_scores))

        current = (session.current_difficulty or "medium").lower()
        diff_order = ["easy", "medium", "hard", "expert"]
        idx = diff_order.index(current) if current in diff_order else 1

        if avg >= 85 and idx < 3:
            session.current_difficulty = diff_order[idx + 1]
        elif avg < 50 and idx > 0:
            session.current_difficulty = diff_order[idx - 1]

    def _update_weakness_strength(
        self, db, user_id, session_id, question_text, question_type,
        score, evaluation, question,
    ):
        """Update persistent weakness/strength records."""
        topic = (question.topic if question else question_type) or question_type
        missing = evaluation.get("missingConcepts") or evaluation.get("missing_concepts", [])

        if score < 60:
            # Record/update weakness
            existing = db.query(InterviewWeakness).filter(
                InterviewWeakness.user_id == user_id,
                InterviewWeakness.topic == topic,
                InterviewWeakness.resolved == False,
            ).first()

            if existing:
                existing.occurrence_count += 1
                existing.average_score = (
                    (existing.average_score * (existing.occurrence_count - 1) + score)
                    / existing.occurrence_count
                )
                existing.last_score = score
                existing.last_detected_session_id = session_id
                existing.last_detected_at = datetime.utcnow()
                existing.missing_concepts = list(set(
                    (existing.missing_concepts or []) + missing
                ))[:10]
                if score < 40:
                    existing.severity = "critical"
                elif score < 50:
                    existing.severity = "severe"
            else:
                weakness = InterviewWeakness(
                    user_id=user_id,
                    topic=topic,
                    category=question_type,
                    domain=question.domain if question else None,
                    skill_id=(question.skill_ids[0] if question and question.skill_ids else None),
                    severity="severe" if score < 40 else "moderate",
                    occurrence_count=1,
                    average_score=score,
                    last_score=score,
                    first_detected_session_id=session_id,
                    last_detected_session_id=session_id,
                    missing_concepts=missing[:5],
                )
                db.add(weakness)

        elif score >= 80:
            # Record/update strength
            existing = db.query(InterviewStrength).filter(
                InterviewStrength.user_id == user_id,
                InterviewStrength.topic == topic,
            ).first()

            if existing:
                existing.verification_count += 1
                existing.average_score = (
                    (existing.average_score * (existing.verification_count - 1) + score)
                    / existing.verification_count
                )
                existing.highest_score = max(existing.highest_score or 0, score)
                existing.last_verified_session_id = session_id
                existing.last_verified_at = datetime.utcnow()
                if existing.verification_count >= 3:
                    existing.confidence_level = "verified"
                elif existing.verification_count >= 2:
                    existing.confidence_level = "high"
            else:
                strength = InterviewStrength(
                    user_id=user_id,
                    topic=topic,
                    category=question_type,
                    domain=question.domain if question else None,
                    skill_id=(question.skill_ids[0] if question and question.skill_ids else None),
                    verification_count=1,
                    average_score=score,
                    highest_score=score,
                    confidence_level="moderate",
                    last_verified_session_id=session_id,
                )
                db.add(strength)

            # Resolve matching weakness if exists
            resolved_weakness = db.query(InterviewWeakness).filter(
                InterviewWeakness.user_id == user_id,
                InterviewWeakness.topic == topic,
                InterviewWeakness.resolved == False,
            ).first()
            if resolved_weakness and score >= 85:
                resolved_weakness.resolved = True
                resolved_weakness.resolved_at = datetime.utcnow()
                resolved_weakness.resolution_score = score

    def _dispatch_career_events(self, user_id, evaluation, question, q_type, expected):
        """Dispatch career intelligence events."""
        try:
            from ...services.graph.career_event_bus import career_event_bus
            score = evaluation.get("overallScore") or evaluation.get("overall_score", 70)
            missing = evaluation.get("missingConcepts") or evaluation.get("missing_concepts", [])

            if score < 65 or missing:
                weak_topic = missing[0] if missing else question[:50]
                career_event_bus.dispatch("INTERVIEW_WEAKNESS_DETECTED", {
                    "user_id": user_id,
                    "question": question[:100],
                    "topic": weak_topic,
                    "score": score,
                    "feedback": evaluation.get("feedback", "Review fundamentals."),
                })
            elif score >= 80:
                verified_topic = expected[0] if expected else q_type.title()
                career_event_bus.dispatch("SKILL_VERIFIED", {
                    "user_id": user_id,
                    "skill_name": verified_topic,
                    "source_type": "INTERVIEW",
                    "confidence": 0.95,
                })
        except Exception as e:
            logger.warning(f"[Career Event] Dispatch error: {e}")

    def _calculate_dimension_scores(self, evaluations) -> Dict[str, float]:
        """Aggregate evaluation scores into readiness dimensions."""
        dims = {
            "technical": [],
            "communication": [],
            "problem_solving": [],
            "domain_knowledge": [],
            "role": [],
            "resume": [],
            "project": [],
            "behavioral": [],
        }

        for ev in evaluations:
            if ev.technical_accuracy is not None:
                dims["technical"].append(ev.technical_accuracy)
            if ev.clarity is not None:
                dims["communication"].append(ev.clarity)
            if ev.reasoning is not None:
                dims["problem_solving"].append(ev.reasoning)
            if ev.domain_understanding is not None:
                dims["domain_knowledge"].append(ev.domain_understanding)
            if ev.practical_understanding is not None:
                dims["role"].append(ev.practical_understanding)
            if ev.completeness is not None:
                dims["resume"].append(ev.completeness)
            if ev.conceptual_depth is not None:
                dims["project"].append(ev.conceptual_depth)
            if ev.communication is not None:
                dims["behavioral"].append(ev.communication)

        result = {}
        for dim, scores in dims.items():
            result[dim] = round(sum(scores) / max(1, len(scores)), 1) if scores else None

        return result

    def _identify_bottleneck(self, dim_scores, weak_concepts) -> str:
        """Identify the primary career bottleneck from dimension scores."""
        scored_dims = {k: v for k, v in dim_scores.items() if v is not None}
        if not scored_dims:
            return "Insufficient data — complete more interview sessions"

        lowest_dim = min(scored_dims, key=scored_dims.get)
        lowest_score = scored_dims[lowest_dim]

        dim_labels = {
            "technical": "Technical depth",
            "communication": "Communication clarity",
            "problem_solving": "Problem solving approach",
            "domain_knowledge": "Domain knowledge",
            "role": "Role readiness",
            "resume": "Resume defensibility",
            "project": "Project explanation depth",
            "behavioral": "Behavioral readiness",
        }

        label = dim_labels.get(lowest_dim, lowest_dim.title())

        if lowest_score < 50:
            return f"{label} (critical — score {lowest_score:.0f}/100)"
        elif lowest_score < 65:
            return f"{label} (needs improvement — score {lowest_score:.0f}/100)"
        else:
            return f"{label} (developing — score {lowest_score:.0f}/100)"

    def _generate_next_best_action(self, bottleneck, weak_concepts) -> Dict[str, Any]:
        """Generate the next best action based on bottleneck."""
        action = {
            "action": "Practice Interview",
            "description": f"Focus on: {bottleneck}",
            "time_estimate": "20 minutes",
            "impact": "High",
            "practice_items": [],
        }

        for concept in weak_concepts[:3]:
            action["practice_items"].append({
                "topic": concept,
                "action": f"Practice explaining {concept} with concrete examples",
                "time_estimate": "10 minutes",
                "impact": "Medium",
            })

        return action

    def _calculate_trend(self, scores: List[float]) -> str:
        """Calculate performance trend."""
        if len(scores) < 2:
            return "neutral"

        first_half = scores[len(scores)//2:]
        second_half = scores[:len(scores)//2]

        avg_first = sum(first_half) / max(1, len(first_half))
        avg_second = sum(second_half) / max(1, len(second_half))

        if avg_first - avg_second > 5:
            return "improving"
        elif avg_second - avg_first > 5:
            return "declining"
        return "stable"


# ── Singleton ──
interview_session_manager = InterviewSessionManager()
