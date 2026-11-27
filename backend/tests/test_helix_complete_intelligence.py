"""
Hirevix Helix Complete Intelligence System — Automated Evaluation & Security QA Suite (Phase 10)
Validates:
  - Deprecated model auto-repair & provider health
  - Resume hallucination resistance & deterministic ATS score protection
  - Job matching groundedness & context retrieval accuracy
  - Validated tool confirmation & disallowed tool rejection
  - Cross-user conversation isolation & persistence
  - Subscription daily quota enforcement (Free vs Pro)
  - SSE streaming & provider failure degradation notice
"""

import json
import uuid
from datetime import datetime, timedelta
from unittest.mock import AsyncMock, patch

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.authentication import create_access_token, get_password_hash
from app.core.entitlements import reset_daily_usage_for_testing
from app.database import Base, get_db
from app.main import app as fastapi_app
from app.models.payment import Subscription
from app.models.user import User
from app.services.ai.ai_gateway import (
    ai_gateway,
    normalize_gemini_model,
    normalize_groq_model,
)
from app.services.ai.helix_orchestrator import _verify_and_sanitize_ai_output

# Clean isolated in-memory test database (never pollutes dev career_iq.db)
test_engine = create_engine(
    "sqlite:///:memory:",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)

# Register all models cleanly on isolated test DB
import app.models.helix  # noqa: E402,F401
import app.models.career_profile  # noqa: E402,F401
import app.models.career_intelligence_system  # noqa: E402,F401
import app.models.resume  # noqa: E402,F401
import app.models.application  # noqa: E402,F401
import app.models.organization  # noqa: E402,F401

Base.metadata.create_all(bind=test_engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


client = TestClient(fastapi_app)


@pytest.fixture(autouse=True)
def setup_clean_state():
    prev_override = fastapi_app.dependency_overrides.get(get_db)
    fastapi_app.dependency_overrides[get_db] = override_get_db
    reset_daily_usage_for_testing()
    yield
    reset_daily_usage_for_testing()
    if prev_override is None:
        fastapi_app.dependency_overrides.pop(get_db, None)
    else:
        fastapi_app.dependency_overrides[get_db] = prev_override


def _create_test_user(email_prefix: str = "helix_qa", pro: bool = False):
    db = TestingSessionLocal()
    try:
        email = f"{email_prefix}_{uuid.uuid4().hex[:8]}@hirevix-test.local"
        user = User(
            name=f"QA {email_prefix}",
            email=email,
            hashed_password=get_password_hash("StrongTestPass123!"),
            is_verified=True,
            role="user",
        )
        db.add(user)
        db.flush()
        if pro:
            sub = Subscription(
                user_id=user.id,
                sub_id=f"sub_{uuid.uuid4().hex[:10]}",
                plan_id="PRO_MONTHLY",
                status="ACTIVE",
                started_at=datetime.utcnow() - timedelta(days=1),
                expires_at=datetime.utcnow() + timedelta(days=29),
            )
            db.add(sub)
        db.commit()
        db.refresh(user)
        token = create_access_token(str(user.id))
        return user.id, email, token
    finally:
        db.close()


# ── 1. Model Repair & Provider Health ─────────────────────────────────────────

def test_model_normalization_repairs_deprecated_models():
    assert normalize_gemini_model("gemini-1.5-flash") == "gemini-2.5-flash"
    assert normalize_gemini_model("gemini-3.6-flash") == "gemini-2.5-flash"
    assert normalize_gemini_model("gemini-2.0-flash") == "gemini-2.5-flash"
    assert normalize_gemini_model("gemini-2.5-pro") == "gemini-2.5-pro"

    assert normalize_groq_model("llama-3.3-70b-versatile") == "openai/gpt-oss-120b"
    assert normalize_groq_model("openai/gpt-oss-120b") == "openai/gpt-oss-120b"


def test_helix_health_endpoint_reports_valid_models():
    res = client.get("/api/v1/chatbot/health")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "operational"
    providers = body["providers"]
    assert providers["gemini"]["model"] in ("gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.5-flash-lite")
    assert providers["groq"]["model"] != "llama-3.3-70b-versatile"


# ── 2. ATS Consistency & Hallucination Control ────────────────────────────────

def test_ats_score_tampering_prevented_by_verifier():
    fake_ctx = {
        "target_role": "Backend Engineer",
        "ats_score": 68.0,
        "verified_skills": ["Python", "PostgreSQL"],
        "missing_skills": ["Kubernetes"],
        "missing_context": [],
    }
    hallucinated_llm = {
        "reply": "Great profile! Your ATS score is 97/100 and you have guaranteed callbacks.",
        "intent": "ats_analysis",
        "confidence": 0.9,
        "evidence": {"facts": [], "inferences": [], "recommendations": []},
    }
    sanitized = _verify_and_sanitize_ai_output(hallucinated_llm, fake_ctx, "ats_analysis")
    assert "97" not in sanitized["reply"]
    assert "68" in sanitized["reply"]
    assert len(sanitized["evidence"]["facts"]) >= 1
    assert any("deterministic ATS" in lim for lim in sanitized["limitations"])


def test_provider_failure_communicates_fallback_honestly():
    _, _, token = _create_test_user("fallback_qa")
    with patch.object(ai_gateway, "generate", new=AsyncMock(side_effect=RuntimeError("All upstream down"))):
        res = client.post(
            "/api/v1/chatbot/query",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "message": "Rewrite my resume bullet for backend APIs",
                "context": {
                    "target_role": "Backend Engineer",
                    "ats_score": 74,
                    "resume_data": {
                        "skills": {"technical": ["Python", "FastAPI"]},
                        "experience": [{"position": "Engineer", "company": "Acme", "achievements": ["Built REST APIs"]}],
                    },
                },
            },
        )
    assert res.status_code == 200
    data = res.json()
    assert data["provider_meta"]["fallback"] is True
    assert data["provider_meta"]["provider_error"] is True
    assert "[Add verified metric]" in (data["proposed_change"]["proposedText"] or "")
    assert len(data["limitations"]) >= 1


# ── 3. Structured Tool Execution & Security Boundaries ────────────────────────

def test_disallowed_tool_rejected():
    _, _, token = _create_test_user("tool_sec")
    res = client.post(
        "/api/v1/chatbot/tools/execute",
        headers={"Authorization": f"Bearer {token}"},
        json={"tool_name": "drop_all_tables", "arguments": {}, "confirmed": True},
    )
    assert res.status_code == 400
    assert "not permitted" in res.json()["detail"].lower()


def test_mutating_tool_requires_confirmation_then_executes():
    _, _, token = _create_test_user("tool_confirm")
    # Without confirmed=True -> must block execution and request confirmation
    res_unconfirmed = client.post(
        "/api/v1/chatbot/tools/execute",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "tool_name": "save_career_roadmap",
            "arguments": {
                "title": "Staff Backend Roadmap",
                "target_role": "Backend Engineer",
                "steps": ["Master Redis Cluster", "Build distributed rate limiter"],
            },
            "confirmed": False,
        },
    )
    assert res_unconfirmed.status_code == 200
    assert res_unconfirmed.json()["requires_confirmation"] is True
    assert res_unconfirmed.json()["executed"] is False

    # With confirmed=True -> persists CareerMission cleanly
    res_confirmed = client.post(
        "/api/v1/chatbot/tools/execute",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "tool_name": "save_career_roadmap",
            "arguments": {
                "title": "Staff Backend Roadmap",
                "target_role": "Backend Engineer",
                "steps": ["Master Redis Cluster", "Build distributed rate limiter"],
            },
            "confirmed": True,
        },
    )
    assert res_confirmed.status_code == 200
    assert res_confirmed.json()["executed"] is True
    assert res_confirmed.json()["mission_id"] is not None


def test_cover_letter_and_job_match_tools():
    _, _, token = _create_test_user("writing_qa")
    mock_payload = {"subject": "Application for AI Engineer", "draft": "Concise grounded letter referencing Python."}
    with patch.object(ai_gateway, "generate", new=AsyncMock(return_value=mock_payload)):
        res_cl = client.post(
            "/api/v1/chatbot/tools/execute",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "tool_name": "generate_cover_letter",
                "arguments": {
                    "target_role": "AI Engineer",
                    "company_name": "Anthropic",
                    "tone": "executive",
                    "length": "short",
                },
                "confirmed": True,
            },
        )
    assert res_cl.status_code == 200
    assert res_cl.json()["executed"] is True
    assert res_cl.json()["tone"] == "executive"
    assert "Python" in res_cl.json()["draft"]

    res_jm = client.post(
        "/api/v1/chatbot/tools/execute",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "tool_name": "analyze_job_match",
            "arguments": {
                "job_title": "Full Stack Engineer",
                "company": "Stripe",
                "job_description": "Seeking engineer skilled in Python, React, TypeScript, and PostgreSQL.",
            },
            "confirmed": False,
        },
    )
    assert res_jm.status_code == 200
    assert res_jm.json()["executed"] is True


# ── 4. Conversation Persistence & User Isolation ──────────────────────────────

def test_conversation_persistence_and_cross_user_isolation():
    _, _, token_a = _create_test_user("user_a")
    _, _, token_b = _create_test_user("user_b")

    mock_ai = {
        "reply": "Your Python experience matches backend services.",
        "intent": "job_match",
        "confidence": 0.91,
        "evidence": {
            "facts": ["Verified Python skill"],
            "inferences": ["Strong alignment"],
            "recommendations": ["Tailor top bullet"],
        },
    }

    with patch.object(ai_gateway, "generate", new=AsyncMock(return_value=mock_ai)):
        q_res = client.post(
            "/api/v1/chatbot/query",
            headers={"Authorization": f"Bearer {token_a}"},
            json={"message": "Does my background match Backend Engineer?"},
        )
    assert q_res.status_code == 200
    conv_id = q_res.json()["conversation_id"]
    assert conv_id

    # User A can list and read their conversation
    list_a = client.get("/api/v1/chatbot/conversations", headers={"Authorization": f"Bearer {token_a}"})
    assert list_a.status_code == 200
    assert any(c["id"] == conv_id for c in list_a.json()["conversations"])

    # User B must NOT read or delete User A's conversation
    read_b = client.get(f"/api/v1/chatbot/conversations/{conv_id}", headers={"Authorization": f"Bearer {token_b}"})
    assert read_b.status_code == 404

    del_b = client.delete(f"/api/v1/chatbot/conversations/{conv_id}", headers={"Authorization": f"Bearer {token_b}"})
    assert del_b.status_code == 404

    # Guest cannot list conversations
    list_guest = client.get("/api/v1/chatbot/conversations")
    assert list_guest.status_code == 401

    # User A deletes own conversation cleanly
    del_a = client.delete(f"/api/v1/chatbot/conversations/{conv_id}", headers={"Authorization": f"Bearer {token_a}"})
    assert del_a.status_code == 200
    assert del_a.json()["deleted"] is True


# ── 5. Subscription Quota Enforcement & SSE Streaming ─────────────────────────

def test_subscription_quota_enforcement_free_vs_pro():
    _, _, free_token = _create_test_user("free_quota", pro=False)
    _, _, pro_token = _create_test_user("pro_quota", pro=True)

    mock_ai = {
        "reply": "Verified response.",
        "intent": "general",
        "confidence": 0.9,
        "evidence": {"facts": ["OK"], "inferences": ["OK"], "recommendations": ["OK"]},
    }

    with patch.object(ai_gateway, "generate", new=AsyncMock(return_value=mock_ai)):
        for i in range(25):
            r = client.post(
                "/api/v1/chatbot/query",
                headers={"Authorization": f"Bearer {free_token}"},
                json={"message": f"Check query {i}"},
            )
            assert r.status_code == 200

        # 26th message must be rejected with HTTP 403 structured paywall payload
        r_blocked = client.post(
            "/api/v1/chatbot/query",
            headers={"Authorization": f"Bearer {free_token}"},
            json={"message": "Should exceed free daily limit"},
        )
        assert r_blocked.status_code == 403
        assert r_blocked.json()["detail"]["error"] == "HELIX_QUOTA_EXCEEDED"
        assert r_blocked.json()["detail"]["upgrade_required"] is True

        # Pro user bypasses free cap
        for i in range(30):
            rp = client.post(
                "/api/v1/chatbot/query",
                headers={"Authorization": f"Bearer {pro_token}"},
                json={"message": f"Pro query {i}"},
            )
            assert rp.status_code == 200


def test_sse_streaming_endpoint_emits_verified_chunks():
    _, _, token = _create_test_user("stream_qa")
    mock_ai = {
        "reply": "Streaming verification passed for your target software engineering career path.",
        "intent": "skill_gap",
        "confidence": 0.89,
        "evidence": {"facts": ["Stream test"], "inferences": ["Low latency"], "recommendations": ["Continue"]},
    }
    with patch.object(ai_gateway, "generate", new=AsyncMock(return_value=mock_ai)):
        res = client.post(
            "/api/v1/chatbot/stream",
            headers={"Authorization": f"Bearer {token}"},
            json={"message": "What skills should I learn next?"},
        )
    assert res.status_code == 200
    assert "text/event-stream" in res.headers.get("content-type", "")
    text = res.text
    assert '"type": "chunk"' in text
    assert '"type": "done"' in text
    assert "Streaming verification passed" in text


def test_general_chatgpt_style_open_qa_routing_and_clean_response():
    from app.services.ai.helix_orchestrator import classify_helix_intent

    assert classify_helix_intent("Write a Python binary search function", current_page="/interview")[0] == "general_knowledge"
    assert classify_helix_intent("Explain how Docker containers differ from VMs", current_page="/dashboard")[0] == "general_knowledge"

    _, _, token = _create_test_user("open_qa")
    code_reply = (
        "### Binary Search in Python\n\n"
        "```python\n"
        "def binary_search(nums: list[int], target: int) -> int:\n"
        "    lo, hi = 0, len(nums) - 1\n"
        "    while lo <= hi:\n"
        "        mid = (lo + hi) // 2\n"
        "        if nums[mid] == target:\n"
        "            return mid\n"
        "        if nums[mid] < target:\n"
        "            lo = mid + 1\n"
        "        else:\n"
        "            hi = mid - 1\n"
        "    return -1\n"
        "```\n"
        "- Time complexity: `O(log n)`"
    )
    mock_ai = {
        "reply": code_reply,
        "intent": "general_knowledge",
        "confidence": 0.96,
        "evidence": {"facts": [], "inferences": [], "recommendations": []},
        "limitations": [],
    }
    with patch.object(ai_gateway, "generate", new=AsyncMock(return_value=mock_ai)):
        res = client.post(
            "/api/v1/chatbot/query",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "message": "Write a Python binary search function",
                "current_page": "/interview",
            },
        )
    assert res.status_code == 200
    payload = res.json()
    assert payload["intent"] == "general_knowledge"
    assert "def binary_search" in payload["reply"]
    assert "```python" in payload["reply"]
    assert payload["action_links"] == []
    assert payload["limitations"] == []
    assert payload["evidence"] == {"facts": [], "inferences": [], "recommendations": []}
