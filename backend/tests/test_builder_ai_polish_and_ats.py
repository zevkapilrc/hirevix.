"""
HIREVIX Builder Intelligence Suite — Backend Verification Tests
Tests:
1. All 7 AI Polish Modes routed via centralized ai_core_gateway + fallback when offline
2. Factual Consistency & Hallucination Prevention layer rejecting invented numbers & skills
3. Multi-scope section/full_resume polish + ResumePolishHistory persistence + decision endpoint
4. 10-Category Deterministic General ATS Scoring (without JD) & BuilderATSReportHistory persistence
5. Fresher / Entry-Level Fair Scoring Path (0 work jobs, detailed academic projects)
6. Separated General ATS vs Job-Specific Match Score + Matched/Partial/Missing/Clarify classification
7. Actionable Fixes (no fabricated placeholders) + Recheck ATS comparison (score_delta, resolved_issues)
"""

import json
import sys
import unittest
from pathlib import Path
from unittest.mock import AsyncMock, patch

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.authentication import create_access_token, get_password_hash
from app.database import Base, get_db
from app.main import app as fastapi_app
from app.models.resume import BuilderATSReportHistory, ResumePolishHistory
from app.models.user import User
from app.services.ai_core import AIResponse, OperatingMode, ProviderName
from app.services.builder_intelligence_service import validate_polished_output

import app.models.helix  # noqa: E402,F401
import app.models.career_profile  # noqa: E402,F401
import app.models.career_intelligence_system  # noqa: E402,F401
import app.models.application  # noqa: E402,F401
import app.models.telemetry  # noqa: E402,F401

test_engine = create_engine(
    "sqlite:///:memory:",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


SAMPLE_RESUME = {
    "personalInfo": {
        "fullName": "Aarav Sharma",
        "professionalTitle": "Full-Stack Software Engineer",
        "email": "aarav.sharma@example.com",
        "phone": "+91-9876543210",
        "location": "Bengaluru, India",
        "linkedin": "",
        "github": "https://github.com/aarav-sharma",
        "portfolio": "",
    },
    "summary": "Highly motivated hardworking go-getter software engineer building web apps.",
    "experience": [
        {
            "position": "Software Engineer",
            "company": "FinEdge Systems",
            "startDate": "2023-01",
            "endDate": "Present",
            "location": "Bengaluru",
            "achievements": [
                "Responsible for building payment checkout APIs in Python and FastAPI.",
                "Worked on React dashboard optimization for 40,000 monthly active users.",
            ],
        }
    ],
    "projects": [
        {
            "name": "Realtime Ledger Monitor",
            "description": "Built PostgreSQL anomaly alert pipeline in Python.",
            "technologies": ["Python", "PostgreSQL", "FastAPI"],
            "achievements": ["Processed 10k events per hour reliably."],
        }
    ],
    "education": [
        {
            "degree": "B.Tech in Computer Science",
            "institution": "NIT Surathkal",
            "endDate": "2022",
            "grade": "8.7/10",
        }
    ],
    "skills": {
        "technical": ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker"],
        "soft": ["Problem Solving", "Collaboration"],
    },
    "certifications": [],
    "achievements": [],
    "languages": ["English", "Hindi"],
}

FRESHER_RESUME = {
    "personalInfo": {
        "fullName": "Priya Nair",
        "professionalTitle": "Backend Developer (B.Tech CS 2026)",
        "email": "priya.nair@example.com",
        "phone": "+91-9811122233",
        "location": "Chennai, India",
        "linkedin": "https://linkedin.com/in/priya-nair",
        "github": "https://github.com/priya-nair",
    },
    "summary": "Computer Science undergraduate focused on Python, FastAPI backend systems, and PostgreSQL data pipelines.",
    "experience": [],
    "projects": [
        {
            "name": "Distributed Task Runner",
            "description": "Engineered Redis-backed FastAPI worker queue with retry telemetry and health checks.",
            "technologies": ["Python", "FastAPI", "Redis", "PostgreSQL"],
            "achievements": [
                "Implemented idempotent task scheduling handling 500 queued jobs across worker processes.",
                "Added pytest integration coverage verifying failure recovery and metrics endpoints.",
            ],
        },
        {
            "name": "Smart Campus Scheduler",
            "description": "Designed REST API and React admin interface for timetable conflict resolution.",
            "technologies": ["React", "TypeScript", "Node.js", "PostgreSQL"],
            "achievements": [
                "Reduced manual scheduling steps across 12 academic departments using constraint checks."
            ],
        },
    ],
    "education": [
        {
            "degree": "B.Tech in Computer Science",
            "institution": "Anna University",
            "endDate": "2026",
            "grade": "9.1/10",
        }
    ],
    "skills": {
        "technical": ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker", "Git"],
        "soft": ["Communication", "Ownership"],
    },
}


class BuilderIntelligenceTestSuite(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        Base.metadata.create_all(bind=test_engine)

    def setUp(self):
        self.db = TestingSessionLocal()
        self.db.query(ResumePolishHistory).delete()
        self.db.query(BuilderATSReportHistory).delete()
        self.db.query(User).delete()
        self.db.commit()

        user = User(
            email="builder-qa@hirevix.test",
            name="Builder QA",
            hashed_password=get_password_hash("TestPass123!"),
            is_verified=True,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        self.user = user
        self.token = create_access_token(str(user.id))
        self.headers = {"Authorization": f"Bearer {self.token}"}

        fastapi_app.dependency_overrides[get_db] = override_get_db
        self.client = TestClient(fastapi_app)

    def tearDown(self):
        fastapi_app.dependency_overrides.clear()
        self.db.close()

    def test_01_hallucination_validator_rejects_invented_metrics_and_skills(self):
        orig = "Built backend REST APIs for student portal workflows."
        hallucinated = (
            "Spearheaded Kubernetes and Rust microservices that boosted conversion by 65% and saved $250k annually."
        )
        res = validate_polished_output(
            original_text=orig,
            polished_text=hallucinated,
            resume_data=SAMPLE_RESUME,
            mode="achievement",
        )
        self.assertFalse(res["is_valid"])
        self.assertNotIn("65%", res["validated_text"])
        self.assertNotIn("250k", res["validated_text"])
        self.assertNotIn("kubernetes", res["validated_text"].lower())
        self.assertNotIn("rust", res["validated_text"].lower())
        self.assertTrue(len(res["warnings"]) >= 1)
        self.assertTrue(len(res["missing_evidence_prompts"]) >= 1)

    def test_02_all_seven_polish_modes_route_via_ai_core_and_persist_decision(self):
        modes = [
            "professional",
            "achievement",
            "ats_friendly",
            "executive",
            "concise",
            "grammar",
            "custom",
        ]
        mock_payload = json.dumps(
            {
                "polished_text": "Built payment checkout APIs in Python and FastAPI.",
                "rationale": "Replaced passive phrasing with direct action verb while preserving facts.",
                "missing_evidence_prompts": ["Optionally specify latency or volume if verified."],
            }
        )
        fake_res = AIResponse(
            success=True,
            task_id="resume_polish_field",
            mode_used=OperatingMode.FALLBACK,
            provider_used=ProviderName.GEMINI.value,
            model_used="gemini-2.5-flash",
            data=json.loads(mock_payload),
            raw_text=mock_payload,
            latency_ms=42.0,
        )

        with patch.object(
            type(fastapi_app), "__call__", wraps=fastapi_app.__call__
        ), patch(
            "app.services.builder_intelligence_service.ai_core_gateway.execute",
            new=AsyncMock(return_value=fake_res),
        ) as mocked_gw:
            for mode in modes:
                resp = self.client.post(
                    "/api/v1/resume/builder/polish",
                    headers=self.headers,
                    json={
                        "resume_data": SAMPLE_RESUME,
                        "scope": "field",
                        "mode": mode,
                        "section_key": "experience",
                        "original_text": "Responsible for building payment checkout APIs in Python and FastAPI.",
                        "custom_instruction": "Make concise for backend engineering" if mode == "custom" else None,
                    },
                )
                self.assertEqual(resp.status_code, 200, msg=f"Failed mode {mode}: {resp.text}")
                data = resp.json()
                self.assertTrue(data["success"])
                self.assertEqual(data["mode"], mode)
                self.assertEqual(len(data["items"]), 1)

            self.assertEqual(mocked_gw.await_count, len(modes))

            # Verify DB persistence and decision recording on last session
            row = self.db.query(ResumePolishHistory).order_by(ResumePolishHistory.id.desc()).first()
            self.assertIsNotNone(row)
            dec_resp = self.client.post(
                f"/api/v1/resume/builder/polish/{row.session_id}/decision",
                headers=self.headers,
                json={"accepted_item_ids": [data["items"][0]["item_id"]], "rejected_item_ids": []},
            )
            self.assertEqual(dec_resp.status_code, 200)
            self.assertEqual(dec_resp.json()["status"], "accepted")
            self.db.expire_all()
            updated_row = self.db.query(ResumePolishHistory).filter_by(session_id=row.session_id).first()
            self.assertEqual(updated_row.accepted_changes_json, [data["items"][0]["item_id"]])

    def test_03_polish_falls_back_cleanly_when_ai_providers_offline(self):
        with patch(
            "app.services.builder_intelligence_service.ai_core_gateway.execute",
            new=AsyncMock(side_effect=RuntimeError("Offline quota test")),
        ):
            resp = self.client.post(
                "/api/v1/resume/builder/polish",
                headers=self.headers,
                json={
                    "resume_data": SAMPLE_RESUME,
                    "scope": "section",
                    "mode": "achievement",
                    "section_key": "experience",
                },
            )
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertTrue(data["success"])
        self.assertTrue(data["used_fallback"])
        self.assertTrue(len(data["items"]) >= 2)
        # Passive phrasing "Responsible for building" must be improved deterministically
        joined = " ".join(item["polished_text"] for item in data["items"])
        self.assertNotIn("Responsible for building", joined)
        self.assertNotIn("65%", joined)

    def test_04_general_10_category_ats_and_no_fabricated_fixes(self):
        resp = self.client.post(
            "/api/v1/resume/builder/ats-audit",
            headers=self.headers,
            json={
                "resume_data": SAMPLE_RESUME,
                "template_meta": {
                    "template_id": "classic-standard",
                    "column_layout": "single",
                    "font": "Inter",
                    "background_pattern": "clean-white",
                    "ats_safe_mode": True,
                },
            },
        )
        self.assertEqual(resp.status_code, 200)
        report = resp.json()
        self.assertEqual(report["analysis_type"], "general")
        self.assertIsNone(report["job_match_score"])
        self.assertIsNone(report["job_match"])
        self.assertEqual(len(report["categories"]), 10)
        category_sum = sum(c["score"] for c in report["categories"])
        self.assertEqual(report["overall_score"], round(category_sum))

        # Ensure LinkedIn fix asks for real user input instead of inserting "your-profile"
        fix_dump = json.dumps(report["fixes"]).lower()
        self.assertNotIn("your-profile", fix_dump)
        self.assertNotIn("25% improvement", fix_dump)
        linkedin_fixes = [f for f in report["fixes"] if f["target_path"].get("field") == "linkedin"]
        if linkedin_fixes:
            self.assertTrue(linkedin_fixes[0].get("requires_user_input"))

        # Confirm DB persistence
        hist = self.client.get("/api/v1/resume/builder/ats-history", headers=self.headers)
        self.assertEqual(hist.status_code, 200)
        self.assertEqual(len(hist.json()["history"]), 1)

    def test_05_fresher_fair_scoring_and_separated_jd_match_with_recheck(self):
        # Step A: Baseline Fresher Audit without JD
        resp1 = self.client.post(
            "/api/v1/resume/builder/ats-audit",
            headers=self.headers,
            json={"resume_data": FRESHER_RESUME},
        )
        self.assertEqual(resp1.status_code, 200)
        r1 = resp1.json()
        self.assertTrue(r1["is_fresher_path"])
        self.assertGreaterEqual(r1["overall_score"], 75)

        # Step B: Run Audit on SAMPLE_RESUME, apply passive phrasing + cliche fixes, then Recheck
        base_resp = self.client.post(
            "/api/v1/resume/builder/ats-audit",
            headers=self.headers,
            json={"resume_data": SAMPLE_RESUME},
        )
        base_report = base_resp.json()

        improved_resume = json.loads(json.dumps(SAMPLE_RESUME))
        improved_resume["personalInfo"]["linkedin"] = "https://linkedin.com/in/aarav-sharma"
        improved_resume["summary"] = (
            "Full-Stack Software Engineer building Python, FastAPI, React, and PostgreSQL web applications."
        )
        improved_resume["experience"][0]["achievements"] = [
            "Built payment checkout APIs in Python and FastAPI.",
            "Optimized React dashboard performance for 40,000 monthly active users.",
        ]

        recheck_resp = self.client.post(
            "/api/v1/resume/builder/ats-audit",
            headers=self.headers,
            json={
                "resume_data": improved_resume,
                "previous_report": base_report,
            },
        )
        self.assertEqual(recheck_resp.status_code, 200)
        rechecked = recheck_resp.json()
        self.assertIsNotNone(rechecked["comparison"])
        self.assertGreater(rechecked["comparison"]["score_delta"], 0)

        # Step C: Job-Specific JD Match remains distinct from General ATS score
        jd = (
            "Senior Backend Engineer requiring Python, FastAPI, PostgreSQL, Kubernetes, Terraform, "
            "and CI/CD observability experience."
        )
        jd_resp = self.client.post(
            "/api/v1/resume/builder/ats-audit",
            headers=self.headers,
            json={
                "resume_data": improved_resume,
                "job_description": jd,
                "target_role": "Senior Backend Engineer",
            },
        )
        self.assertEqual(jd_resp.status_code, 200)
        jd_report = jd_resp.json()
        self.assertEqual(jd_report["analysis_type"], "job_specific")
        self.assertIsNotNone(jd_report["job_match_score"])
        self.assertIsNotNone(jd_report["job_match"])
        matched_terms = [m["requirement"].lower() for m in jd_report["job_match"]["matched_requirements"]]
        missing_terms = [m.lower() for m in jd_report["job_match"]["missing_keywords"]]
        self.assertTrue(any("python" in t for t in matched_terms))
        self.assertTrue(any("kubernetes" in t or "terraform" in t for t in missing_terms))


if __name__ == "__main__":
    unittest.main()
