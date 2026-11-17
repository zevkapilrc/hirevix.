"""
Unit & Integration Tests for Hirevix Complete Career Intelligence System:
1. Career Digital Twin (Multi-target roles, explainable rubric, gap detection, evidence recalculation)
2. Proof-of-Skill Passport (Evidence CRUD, honest trust levels, IDOR protection, secure public view)
3. Adaptive Career Missions (Gap-driven generation, state transitions, evidence linking)
4. Resume Tailoring Upgrade (Structured requirements, version preservation, session recovery)
"""

import sys
import os
import time
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

import unittest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import create_app
from app.database import Base, get_db
from app.models.user import User
from app.models.resume import Resume
from app.models.career_intelligence_system import (
    PassportEvidence,
    CareerPassportConfig,
    CareerMission,
    CareerTwinTarget,
    TailoringSessionRecord,
)
from app.core.admin_jwt import encode_jwt
from app.config import get_settings


class TestCareerIntelligenceSystem(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.engine = create_engine(
            "sqlite:///:memory:",
            connect_args={"check_same_thread": False},
            poolclass=StaticPool,
        )
        cls.SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=cls.engine)
        Base.metadata.create_all(bind=cls.engine)

        cls.app = create_app()

        def override_get_db():
            db = cls.SessionLocal()
            try:
                yield db
            finally:
                db.close()

        cls.app.dependency_overrides[get_db] = override_get_db
        cls.client = TestClient(cls.app)
        cls.settings = get_settings()

    def setUp(self):
        self.db = self.SessionLocal()
        ts = int(time.time() * 1000)
        self.u1_email = f"candidate_alpha_{ts}@hirevix.com"
        self.u2_email = f"candidate_beta_{ts}@hirevix.com"

        self.user1 = User(
            id=101,
            email=self.u1_email,
            name="Candidate Alpha",
            hashed_password="hashed_test_pass_1",
            is_verified=True,
            role="user",
        )
        self.user2 = User(
            id=102,
            email=self.u2_email,
            name="Candidate Beta",
            hashed_password="hashed_test_pass_2",
            is_verified=True,
            role="user",
        )
        self.db.add_all([self.user1, self.user2])
        self.db.commit()

        self.token1 = self._create_token(subject=str(self.user1.id), email=self.u1_email)
        self.headers1 = {"Authorization": f"Bearer {self.token1}"}

        self.token2 = self._create_token(subject=str(self.user2.id), email=self.u2_email)
        self.headers2 = {"Authorization": f"Bearer {self.token2}"}

    def tearDown(self):
        self.db.rollback()
        for table in reversed(Base.metadata.sorted_tables):
            self.db.execute(table.delete())
        self.db.commit()
        self.db.close()

    def _create_token(self, subject: str, email: str, role: str = "user") -> str:
        current_time = time.time()
        payload = {
            "sub": subject,
            "email": email,
            "role": role,
            "iat": current_time,
            "exp": current_time + 3600,
        }
        return encode_jwt(payload, self.settings.jwt_secret)

    # ══════════════════════════════════════════════════════════════════════════
    # 1. CAREER DIGITAL TWIN TESTS
    # ══════════════════════════════════════════════════════════════════════════

    def test_career_twin_fresh_user_honest_evaluation(self):
        """A fresh user with zero evidence must receive an honest foundation score, not a fabricated metric."""
        response = self.client.get("/api/career-intelligence/twin", headers=self.headers1)
        self.assertEqual(response.status_code, 200)
        data = response.json()["data"]

        self.assertIn("target_role", data)
        self.assertIn("overall_readiness", data)
        self.assertIn("rubric_version", data)
        self.assertIn("competency_breakdown", data)
        for comp in data["competency_breakdown"]:
            self.assertEqual(comp["evidence_count"], 0)
            self.assertEqual(comp["estimated_level"], 0.0)

    def test_career_twin_multi_target_roles(self):
        """User can maintain multiple target roles with isolated competency assessments."""
        # Set primary to AI Systems Engineer
        res1 = self.client.post(
            "/api/career-intelligence/twin/target-role",
            headers=self.headers1,
            json={"target_role": "AI Systems Engineer", "set_primary": True},
        )
        self.assertEqual(res1.status_code, 200)
        self.assertEqual(res1.json()["data"]["target_role"], "AI Systems Engineer")

        # Add secondary target role Software Engineer
        res2 = self.client.post(
            "/api/career-intelligence/twin/target-role",
            headers=self.headers1,
            json={"target_role": "Software Engineer", "set_primary": False},
        )
        self.assertEqual(res2.status_code, 200)
        data = res2.json()["data"]
        all_targets = [t["target_role"] for t in data["all_targets"]]
        self.assertIn("AI Systems Engineer", all_targets)
        self.assertIn("Software Engineer", all_targets)

    # ══════════════════════════════════════════════════════════════════════════
    # 2. PROOF-OF-SKILL PASSPORT TESTS
    # ══════════════════════════════════════════════════════════════════════════

    def test_passport_evidence_lifecycle_and_twin_feedback(self):
        """Adding evidence must record proper trust level and dynamically increase Career Twin readiness."""
        # Baseline Twin readiness
        baseline_res = self.client.get("/api/career-intelligence/twin", headers=self.headers1)
        baseline_score = baseline_res.json()["data"]["overall_readiness"]

        # Add verified project evidence
        evidence_payload = {
            "skill_name": "Modern Frontend (React / Next.js / TypeScript)",
            "evidence_type": "project",
            "title": "E-Commerce Micro-Frontend Dashboard",
            "description": "Production Next.js 15 app with server components and Tailwind",
            "url": "https://github.com/candidate1/nextjs-ecommerce",
            "trust_level": "evidence_attached",
            "is_public": True,
        }
        create_res = self.client.post("/api/career-intelligence/passport/evidence", headers=self.headers1, json=evidence_payload)
        self.assertEqual(create_res.status_code, 200)
        ev_data = create_res.json()["data"]
        self.assertEqual(ev_data["trust_level"], "evidence_attached")

        # Verify Twin readiness increased
        updated_twin = self.client.get("/api/career-intelligence/twin", headers=self.headers1).json()["data"]
        self.assertGreater(updated_twin["overall_readiness"], baseline_score)

    def test_passport_idor_protection(self):
        """User 2 cannot delete or alter User 1's evidence record (IDOR defense)."""
        create_res = self.client.post(
            "/api/career-intelligence/passport/evidence",
            headers=self.headers1,
            json={"skill_name": "Python", "title": "CLI Tool", "url": "https://github.com/u1/cli"},
        )
        evidence_id = create_res.json()["data"]["id"]

        # User 2 tries to delete User 1's evidence
        del_res = self.client.delete(f"/api/career-intelligence/passport/evidence/{evidence_id}", headers=self.headers2)
        self.assertEqual(del_res.status_code, 404)

        # User 1 can delete their own evidence
        del_res_owner = self.client.delete(f"/api/career-intelligence/passport/evidence/{evidence_id}", headers=self.headers1)
        self.assertEqual(del_res_owner.status_code, 200)

    def test_public_passport_sanitization_and_privacy(self):
        """Public passport link must be non-guessable, respect privacy toggle, and never leak email or user ID."""
        pass_res = self.client.get("/api/career-intelligence/passport", headers=self.headers1)
        cfg = pass_res.json()["data"]["config"]
        slug = cfg["share_slug"]

        # Initially private: public endpoint must return 404
        public_res1 = self.client.get(f"/api/career-intelligence/passport/public/{slug}")
        self.assertEqual(public_res1.status_code, 404)

        # Make public
        update_res = self.client.put(
            "/api/career-intelligence/passport/config",
            headers=self.headers1,
            json={"is_public": True, "display_name": "Alpha Verified", "headline": "Staff AI Architect"},
        )
        self.assertEqual(update_res.status_code, 200)

        # Add a public evidence item
        self.client.post(
            "/api/career-intelligence/passport/evidence",
            headers=self.headers1,
            json={"skill_name": "Kubernetes", "title": "Kube Cluster Setup", "url": "https://github.com/a/kube", "is_public": True},
        )

        # Now public view succeeds
        public_res2 = self.client.get(f"/api/career-intelligence/passport/public/{slug}")
        self.assertEqual(public_res2.status_code, 200)
        pub_data = public_res2.json()["data"]

        # Strict Privacy Checks:
        self.assertNotIn(self.u1_email, str(pub_data))
        self.assertNotIn("user_id", pub_data)
        self.assertEqual(pub_data["display_name"], "Alpha Verified")
        self.assertIn("Kubernetes", pub_data["verified_skills"])

        # Regenerate slug
        regen_res = self.client.post("/api/career-intelligence/passport/regenerate-slug", headers=self.headers1)
        new_slug = regen_res.json()["share_slug"]
        self.assertNotEqual(new_slug, slug)

        # Old slug must now 404
        old_slug_res = self.client.get(f"/api/career-intelligence/passport/public/{slug}")
        self.assertEqual(old_slug_res.status_code, 404)

    # ══════════════════════════════════════════════════════════════════════════
    # 3. ADAPTIVE CAREER MISSIONS TESTS
    # ══════════════════════════════════════════════════════════════════════════

    def test_adaptive_missions_generation_and_completion(self):
        """Missions are seeded from Twin gaps, can transition state, and completing with proof creates evidence."""
        missions_res = self.client.get("/api/career-intelligence/missions", headers=self.headers1)
        self.assertEqual(missions_res.status_code, 200)
        missions = missions_res.json()["data"]
        self.assertGreaterEqual(len(missions), 2)

        target_mission = missions[0]
        mission_id = target_mission["id"]

        # Complete mission with a GitHub proof link
        complete_res = self.client.post(
            f"/api/career-intelligence/missions/{mission_id}/status",
            headers=self.headers1,
            json={
                "status": "completed",
                "proof_url": "https://github.com/candidate1/sql-optimization-suite",
                "user_notes": "Implemented indexing and query benchmarks across 1M rows",
            },
        )
        self.assertEqual(complete_res.status_code, 200)
        self.assertEqual(complete_res.json()["data"]["status"], "completed")

        # Verify that evidence was automatically created in the Passport
        pass_res = self.client.get("/api/career-intelligence/passport", headers=self.headers1)
        ev_list = pass_res.json()["data"]["evidence"]
        self.assertTrue(any("sql-optimization-suite" in (e.get("url") or "") for e in ev_list))

    # ══════════════════════════════════════════════════════════════════════════
    # 4. RESUME TAILORING UPGRADE & VERSION PRESERVATION TESTS
    # ══════════════════════════════════════════════════════════════════════════

    def test_resume_tailoring_transparent_rubric_and_version_preservation(self):
        """Tailoring generates structured requirements, transparent rubric, and saves distinct resume without overwriting master."""
        master_resume = Resume(
            user_id=self.user1.id,
            filename="Master_Resume.pdf",
            original_filename="Master_Resume.pdf",
            file_hash="hash_master_test_123",
            file_size=1024,
            file_type="pdf",
            status="analyzed",
            raw_text="Experienced Full-Stack Software Engineer proficient in React, Node.js, TypeScript, and PostgreSQL.",
        )
        self.db.add(master_resume)
        self.db.commit()
        master_resume_id = master_resume.id

        tailor_payload = {
            "job_description": (
                "Senior Platform Engineer at Stripe.\n"
                "• Required: 5+ years building scalable microservices in Python and PostgreSQL.\n"
                "• Required: Hands-on experience with Kubernetes and Docker.\n"
                "• Preferred: Familiarity with Go or Rust is a plus."
            ),
            "company": "Stripe",
            "role": "Senior Platform Engineer",
            "resume_text": "Experienced Full-Stack Software Engineer proficient in React, Node.js, TypeScript, and PostgreSQL.",
            "resume_id": master_resume_id,
            "save_as_version": True,
        }

        res = self.client.post("/api/tailor", headers=self.headers1, json=tailor_payload)
        self.assertEqual(res.status_code, 200)
        data = res.json()

        # 1. Structured requirements check
        self.assertIn("parsed_requirements", data)
        self.assertGreater(len(data["parsed_requirements"]), 0)
        req_items = data["parsed_requirements"]
        self.assertTrue(any(r["importance"] == "required" for r in req_items))

        # 2. Transparent rubric check
        self.assertIn("rubric", data)
        rubric = data["rubric"]
        self.assertIn("required_coverage", rubric)
        self.assertIn("limitations_notice", rubric)
        self.assertEqual(rubric["rubric_version"], "v2.0-transparent")

        # 3. Session persistence check
        session_id = data.get("session_id")
        self.assertIsNotNone(session_id)

        # Save as distinct resume version
        save_res = self.client.post(
            "/api/tailor/session",
            headers=self.headers1,
            json={
                "company": "Stripe",
                "role": "Senior Platform Engineer",
                "job_description": tailor_payload["job_description"],
                "resume_id": master_resume_id,
                "approved_strategy": "balanced",
                "approved_content": {
                    "summary": "Platform Engineer specialized in resilient microservices.",
                    "bullets": ["Optimized distributed data layer in PostgreSQL."],
                },
                "save_as_distinct_resume": True,
            },
        )
        self.assertEqual(save_res.status_code, 200)
        save_data = save_res.json()["data"]
        saved_resume_id = save_data["saved_resume_id"]
        self.assertIsNotNone(saved_resume_id)
        self.assertNotEqual(saved_resume_id, master_resume_id)

        # Verify master resume was NOT overwritten
        refreshed_master = self.db.query(Resume).filter_by(id=master_resume_id).first()
        self.assertEqual(refreshed_master.filename, "Master_Resume.pdf")
        self.assertIn("Full-Stack Software Engineer", refreshed_master.raw_text)

        # Verify session recovery
        rec_res = self.client.get(f"/api/tailor/sessions/{save_data['session_id']}", headers=self.headers1)
        self.assertEqual(rec_res.status_code, 200)
        self.assertEqual(rec_res.json()["data"]["company"], "Stripe")


if __name__ == "__main__":
    unittest.main()
