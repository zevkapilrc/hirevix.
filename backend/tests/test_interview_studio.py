"""
Hirevix AI Interview Studio — Comprehensive Production Test Suite

Tests:
1. Question Deduplication (deterministic hash & Jaccard token similarity)
2. Question Provenance & Source Attribution
3. AI-Generated vs Curated Question Labeling
4. Session Ownership & Data Isolation
5. Missing / Unauthorized ElevenLabs Credentials Handling
6. Signed-URL Endpoint Security (no secrets leaked in responses)
7. Contextual Adaptive Follow-up Grounding (extracting candidate claims & metrics)
8. 10-Dimension Evidence-Based Evaluation & Verbatim Quotes
9. Student / Fresher Fairness
10. "Not Enough Evidence" / Honest Gap Handling
"""

import unittest
import asyncio
import os
import re
from datetime import datetime
from sqlalchemy.orm import Session

from backend.app.database import SessionLocal, init_db
from backend.app.models.interview import InterviewQuestion, InterviewSession, QuestionAttempt, AnswerEvaluation, SavedQuestion
from backend.app.services.interview.question_bank_service import (
    compute_question_hash,
    compute_word_jaccard_similarity,
    question_bank_service,
)
from backend.app.services.interview.elevenlabs_service import elevenlabs_service
from backend.app.services.interview.live_dialogue_controller import live_dialogue_controller
from backend.app.services.interview.evidence_evaluation_engine import evidence_evaluation_engine, EVALUATION_DIMENSIONS
from backend.app.services.interview.session_manager import interview_session_manager


class TestHirevixInterviewStudio(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.db = SessionLocal()

    @classmethod
    def tearDownClass(cls):
        cls.db.close()



    # ═══════════════════════════════════════════════════════════════
    # 1. QUESTION DEDUPLICATION TESTS
    # ═══════════════════════════════════════════════════════════════

    def test_question_hash_exact_deduplication(self):
        """Verifies that normalized question texts with different casing and punctuation yield identical hashes."""
        text1 = "Explain how a hash map works internally. What happens during a collision?"
        text2 = "  explain how a hash map works internally! what happens during a collision?  "
        self.assertEqual(compute_question_hash(text1), compute_question_hash(text2))

    def test_jaccard_near_duplicate_detection(self):
        """Verifies that paraphrased questions are flagged as near-duplicates."""
        text1 = "How do you design a distributed rate limiter using Redis and token bucket?"
        text2 = "How do you build a distributed rate limiter with Redis and token buckets?"
        similarity = compute_word_jaccard_similarity(text1, text2)
        self.assertGreaterEqual(similarity, 0.70, f"Expected similarity >= 0.70, got {similarity}")

    def test_jaccard_distinct_questions(self):
        """Verifies that completely distinct questions have low similarity."""
        text1 = "Explain how Raft consensus protocol handles leader election."
        text2 = "Describe how a counting semaphore differs from a binary mutex."
        similarity = compute_word_jaccard_similarity(text1, text2)
        self.assertLess(similarity, 0.30, f"Expected distinct questions to have < 0.30 similarity, got {similarity}")

    # ═══════════════════════════════════════════════════════════════
    # 2. QUESTION PROVENANCE & SOURCE ATTRIBUTION TESTS
    # ═══════════════════════════════════════════════════════════════

    def test_question_to_dict_surfaces_provenance(self):
        """Verifies that every question returns full provenance metadata with license and publisher."""
        q = self.db.query(InterviewQuestion).first()
        self.assertIsNotNone(q, "Database should contain seeded questions")
        d = q.to_dict()

        self.assertIn("provenance", d)
        prov = d["provenance"]
        self.assertIn("source_title", prov)
        self.assertGreater(len(prov["source_title"]), 0)
        self.assertIn("publisher", prov)
        self.assertGreater(len(prov["publisher"]), 0)
        self.assertIn("license", prov)
        self.assertGreater(len(prov["license"]), 0)
        self.assertIn("retrieval_date", prov)
        self.assertGreater(len(prov["retrieval_date"]), 0)
        self.assertIn("verification_status", prov)

    def test_ai_generated_vs_curated_labeling(self):
        """Verifies that AI-generated questions and curated questions have mutually distinct flags."""
        curated_q = self.db.query(InterviewQuestion).filter_by(is_curated=True).first()
        self.assertIsNotNone(curated_q)
        self.assertTrue(curated_q.is_curated)
        self.assertFalse(curated_q.is_ai_generated)

        # Simulate dynamic AI generated question
        ai_q = InterviewQuestion(
            id="Q-TEST-AI-01",
            question_hash=compute_question_hash("Design an async prompt cache for Anthropic Claude 3.5 Sonnet."),
            domain="Data Science & Artificial Intelligence",
            topic="Large Language Models & GenAI",
            subtopic="Prompt Caching & LLM Optimization",
            question_type="technical",
            difficulty="hard",
            question_text="Design an async prompt cache for Anthropic Claude 3.5 Sonnet.",
            ideal_answer_hint="KV cache reuse across prefix tokens.",
            is_curated=False,
            is_ai_generated=True,
            source="generated",
            verified=False,
        )
        d = ai_q.to_dict()
        self.assertTrue(d["is_ai_generated"])
        self.assertFalse(d["is_curated"])
        self.assertIn("AI Generated", d["provenance"]["source_title"])

    # ═══════════════════════════════════════════════════════════════
    # 3. ELEVENLABS CREDENTIALS & SIGNED URL SECURITY TESTS
    # ═══════════════════════════════════════════════════════════════

    def test_elevenlabs_missing_or_invalid_credentials_truthful_error(self):
        """Verifies that unconfigured or unauthorized keys return a structured setup error and never leak secrets."""
        async def run_test():
            return await elevenlabs_service.get_conversational_signed_url(
                agent_id="test_nonexistent_agent_123",
                user_identifier="test_candidate"
            )

        res = asyncio.run(run_test())

        self.assertIn("status", res)
        # Should either be setup_required or error, with fallback_available: True
        self.assertIn(res["status"], ["setup_required", "error"])
        self.assertTrue(res.get("fallback_available"))
        self.assertIn("setup_guide", res)
        self.assertIn("steps", res["setup_guide"])

        # Security check: Never leak raw API key in response dictionary
        for k, v in res.items():
            if isinstance(v, str):
                self.assertFalse(v.startswith("sk_"), f"Security leak: raw key found in key {k}")

    # ═══════════════════════════════════════════════════════════════
    # 4. CONTEXTUAL ADAPTIVE FOLLOW-UP GROUNDING TESTS
    # ═══════════════════════════════════════════════════════════════

    def test_contextual_follow_up_extracts_metrics_and_tech(self):
        """Verifies that follow-up question quotes the candidate's exact metric and technology claims."""
        answer = "In my previous project, we introduced Redis caching and reduced p99 latency by 38% across our microservices."
        follow_up = live_dialogue_controller.generate_contextual_follow_up(
            current_question="How did you optimize your backend service?",
            candidate_answer=answer,
            target_role="Backend Engineer",
        )

        q = follow_up["follow_up_question"]
        self.assertIn("38%", q, f"Expected follow-up to reference candidate's '38%' metric: {q}")
        self.assertTrue("Redis" in q or "cache" in q.lower(), f"Expected follow-up to reference Redis caching: {q}")
        self.assertTrue(follow_up["grounded_in_answer"])

    def test_contextual_follow_up_handles_brief_or_vague_answers(self):
        """Verifies that vague or overly brief answers trigger an individual ownership probe."""
        answer = "We used Kafka queues and it worked nicely."
        follow_up = live_dialogue_controller.generate_contextual_follow_up(
            current_question="Explain how you handle asynchronous events.",
            candidate_answer=answer,
            target_role="Software Engineer",
        )
        self.assertIn(follow_up["probe_type"], ["clarification", "reliability_deep_dive"])

    # ═══════════════════════════════════════════════════════════════
    # 5. EVIDENCE-BASED 10-DIMENSION EVALUATION TESTS
    # ═══════════════════════════════════════════════════════════════

    def test_evaluation_engine_covers_all_10_dimensions(self):
        """Verifies that the evaluation engine assesses all 10 required product dimensions."""
        self.assertEqual(len(EVALUATION_DIMENSIONS), 10)
        dim_ids = [d["id"] for d in EVALUATION_DIMENSIONS]
        self.assertIn("answer_relevance", dim_ids)
        self.assertIn("technical_correctness", dim_ids)
        self.assertIn("conceptual_depth", dim_ids)
        self.assertIn("problem_solving", dim_ids)
        self.assertIn("specificity_and_examples", dim_ids)
        self.assertIn("communication_clarity", dim_ids)
        self.assertIn("structure_and_completeness", dim_ids)
        self.assertIn("role_skill_alignment", dim_ids)
        self.assertIn("behavioral_competency", dim_ids)
        self.assertIn("follow_up_handling", dim_ids)

    def test_evaluation_returns_not_enough_evidence_on_short_answers(self):
        """Verifies that 3-word answers return 'Not enough evidence' rather than manufacturing a false score."""
        res = evidence_evaluation_engine.evaluate_single_answer(
            question_text="Explain ACID transaction isolation levels.",
            answer_text="I like databases.",
            question_type="technical",
        )
        self.assertEqual(res["grade_label"], "Not enough evidence")
        self.assertEqual(res["evidence_coverage"], "insufficient")
        self.assertEqual(res["overall_score"], 0.0)

    def test_evaluation_honest_admission_of_not_knowing(self):
        """Verifies that honest admission of unfamiliarity is recognized as self-awareness."""
        res = evidence_evaluation_engine.evaluate_single_answer(
            question_text="Explain the Raft consensus protocol log replication mechanics.",
            answer_text="I am not familiar with Raft consensus; I haven't worked with distributed consensus yet.",
            question_type="technical",
        )
        self.assertEqual(res["grade_label"], "Honest Gap Identified")
        # Communication clarity should acknowledge self-awareness
        clarity_dim = next((d for d in res["dimensions"] if d["dimension_id"] == "communication_clarity"), None)
        self.assertIsNotNone(clarity_dim)
        self.assertGreaterEqual(clarity_dim["score"], 70)

    def test_evaluation_fresher_fairness(self):
        """Verifies that students discussing academic or personal projects receive fair credit."""
        res = evidence_evaluation_engine.evaluate_single_answer(
            question_text="Tell me about a challenging technical project you implemented.",
            answer_text="For my university capstone project, I implemented an asynchronous image processor in Python. I used Redis as a queue and Celery workers to process 500 images concurrently, reducing upload wait time by 45%.",
            question_type="technical",
            expected_concepts=["asynchronous", "queue", "redis"],
            candidate_level="student",
        )
        self.assertGreaterEqual(res["overall_score"], 75)
        self.assertGreaterEqual(len(res["covered_concepts"]), 2)
        # Check that quote appears in dimension evidence
        self.assertTrue(any("45%" in (d.get("evidence_quote") or "") for d in res["dimensions"]))

    # ═══════════════════════════════════════════════════════════════
    # 6. SESSION OWNERSHIP & DATA ISOLATION TESTS
    # ═══════════════════════════════════════════════════════════════

    def test_session_user_isolation(self):
        """Verifies that candidate user A cannot read candidate user B's interview session."""
        user_a_id = 991
        user_b_id = 992

        # Create session for User A
        session_data = interview_session_manager.create_session(
            db=self.db,
            user_id=user_a_id,
            mode="live_interview",
            target_role="Senior Systems Architect",
        )
        session_id = session_data["session_id"]

        # User A can retrieve it
        retrieved_a = interview_session_manager.get_session(self.db, session_id, user_a_id)
        self.assertIsNotNone(retrieved_a)
        self.assertEqual(retrieved_a["session_id"], session_id)

        # User B cannot retrieve it (returns None / unauthorized)
        retrieved_b = interview_session_manager.get_session(self.db, session_id, user_b_id)
        self.assertIsNone(retrieved_b, "Security violation: User B accessed User A's interview session!")


if __name__ == "__main__":
    unittest.main()

