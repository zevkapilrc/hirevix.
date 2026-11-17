"""
Automated Pytest Suite for Area 3: Millions-Scale Interview Question Bank
Tests 5-level taxonomy, open dataset seeding, deduplication, crowdsourcing submission,
and community upvoting.
"""

import os
import sys

# Ensure backend root is on sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.database import SessionLocal, init_db
from app.models.interview import InterviewQuestion
from app.services.interview.question_bank_service import (
    question_bank_service,
    compute_question_hash,
    compute_word_jaccard_similarity
)


def test_taxonomy_hierarchy():
    """Verify that the 5-level taxonomy contains all required domains and topics."""
    taxonomy = question_bank_service.get_taxonomy()
    assert "Computer Science & Engineering" in taxonomy["domains"]
    assert "Data Science & Artificial Intelligence" in taxonomy["domains"]
    assert "Finance & FinTech" in taxonomy["domains"]
    assert "Core Engineering (Mech/Civil/EE)" in taxonomy["domains"]
    assert "Healthcare & Clinical Sciences" in taxonomy["domains"]
    assert "Product & Strategic Management" in taxonomy["domains"]

    catalog = taxonomy["catalog"]
    assert "GATE CSE & NPTEL Core" in catalog["Computer Science & Engineering"]
    assert "Operating Systems" in catalog["Computer Science & Engineering"]
    assert len(taxonomy["difficulties"]) == 4
    assert "crowdsourced" in taxonomy["sources"]


def test_seed_canonical_questions_idempotency():
    """Verify that canonical seed questions are ingested and deduplicated on re-run."""
    init_db()
    db = SessionLocal()
    try:
        # First run: inserts questions
        res1 = question_bank_service.seed_canonical_questions(db)
        assert res1["status"] == "success"
        assert res1["total_canonical_seeds"] >= 10

        # Second run: must skip all as exact duplicates (idempotency check)
        res2 = question_bank_service.seed_canonical_questions(db)
        assert res2["inserted"] == 0, f"Expected 0 re-inserts on idempotent run, got {res2['inserted']}"
        assert res2["skipped"] == res1["total_canonical_seeds"]

        # Verify items in database have correct source and verified flags
        items = db.query(InterviewQuestion).filter_by(source="dataset_import").all()
        assert len(items) >= 10
        for item in items:
            assert item.verified is True
            assert item.ideal_answer_hint is not None
            assert len(item.question_text) >= 20
    finally:
        db.close()


def test_crowdsourcing_submission_and_tagging():
    """Verify that crowdsourced questions are saved with source='crowdsourced' and verified=False."""
    init_db()
    db = SessionLocal()
    try:
        q_text = "How does Apache Spark execute a shuffle operation across worker nodes during a groupByKey query?"
        q_hint = "Spark writes shuffle files to disk in map partitions, then reducers fetch across the network; avoid groupByKey in favor of reduceByKey."

        # Clean up if existing from previous run
        existing = db.query(InterviewQuestion).filter_by(question_hash=compute_question_hash(q_text)).first()
        if existing:
            db.delete(existing)
            db.commit()

        result = question_bank_service.submit_crowdsourced_question(
            db=db,
            question_text=q_text,
            ideal_answer_hint=q_hint,
            domain="Data Science & Artificial Intelligence",
            topic="MLOps & Data Pipelines",
            subtopic="Distributed Training with Ray & PyTorch DDP",
            question_type="technical",
            difficulty="hard",
            company="Databricks",
            role="Data Platform Engineer",
            interview_round="Technical Round 2",
            submitter_email="candidate.test@hirevix.ai",
        )

        assert result["success"] is True
        q = result["question"]
        assert q["source"] == "crowdsourced"
        assert q["verified"] is False # Crowdsourced entries must not be auto-verified
        assert "Databricks" in q["company_tags"]
        assert q["submission_metadata"]["submitter"] == "candidate.test@hirevix.ai"
    finally:
        db.close()


def test_duplicate_prevention():
    """Verify that duplicate questions and near-identical paraphrases are rejected."""
    init_db()
    db = SessionLocal()
    try:
        q_text = "How does Apache Spark execute a shuffle operation across worker nodes during a groupByKey query?"
        q_hint = "Spark writes shuffle files to disk in map partitions, then reducers fetch across the network."

        # 1. Exact duplicate attempt
        dup_res = question_bank_service.submit_crowdsourced_question(
            db=db,
            question_text=q_text,
            ideal_answer_hint=q_hint,
            domain="Data Science & Artificial Intelligence",
            topic="MLOps & Data Pipelines",
            subtopic="Distributed Training with Ray & PyTorch DDP",
        )
        assert dup_res["success"] is False
        assert "already exists" in dup_res["error"]

        # 2. Near-duplicate test using token Jaccard similarity
        paraphrase = "How does Apache Spark execute shuffle operations across worker nodes in groupByKey queries?"
        sim = compute_word_jaccard_similarity(q_text, paraphrase)
        assert sim >= 0.70, f"Expected Jaccard >= 0.70, got {sim}"

        near_dup_res = question_bank_service.submit_crowdsourced_question(
            db=db,
            question_text=paraphrase,
            ideal_answer_hint="Similar hint on shuffle disk writes and reduceByKey recommendation.",
            domain="Data Science & Artificial Intelligence",
            topic="MLOps & Data Pipelines",
            subtopic="Distributed Training with Ray & PyTorch DDP",
        )
        assert near_dup_res["success"] is False
        assert "similar question already exists" in near_dup_res["error"].lower()
    finally:
        db.close()


def test_question_search_and_upvoting():
    """Verify search filtering by taxonomy criteria and community upvoting."""
    init_db()
    db = SessionLocal()
    try:
        # Search for Raft consensus questions
        search_res = question_bank_service.search_questions(
            db=db,
            query="Raft",
            domain="Computer Science & Engineering",
            page=1,
            limit=10,
        )
        assert search_res["status"] == "success"
        assert search_res["total"] >= 1
        raft_q = search_res["questions"][0]

        # Upvote question
        upvote_res = question_bank_service.upvote_question(db, raft_q["id"])
        assert upvote_res["success"] is True
        assert upvote_res["upvotes"] >= 1
    finally:
        db.close()


if __name__ == "__main__":
    print("Running Area 3 Question Bank & Crowdsourcing tests...")
    test_taxonomy_hierarchy()
    print("[PASS] 5-level taxonomy catalog verified")
    test_seed_canonical_questions_idempotency()
    print("[PASS] Canonical seeds inserted with idempotency guarantee")
    test_crowdsourcing_submission_and_tagging()
    print("[PASS] Crowdsourcing submission tags source=crowdsourced & verified=False")
    test_duplicate_prevention()
    print("[PASS] Exact and near-duplicate prevention verified")
    test_question_search_and_upvoting()
    print("[PASS] Taxonomy search and community upvoting verified")
    print("ALL AREA 3 TESTS PASSED!")
