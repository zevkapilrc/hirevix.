"""
Comprehensive Test Suite for Hirevix Centralized User Onboarding,
Master Profile Storage, Feature Projections, AI Gating, Security Isolation,
and Finance Admin Separation.
"""

import io
import uuid
import unittest
from fastapi.testclient import TestClient

from app.main import create_app
from app.database import SessionLocal, init_db
from app.models.user import User
from app.models.resume import Resume
from app.models.career_profile import CareerProfile
from app.authentication import create_access_token
from app.core.admin_auth import AdminRole, create_admin_tokens, seed_admin_users


class TestMasterProfileAndOnboarding(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.app = create_app()
        cls.client = TestClient(cls.app)

        from app.models.master_profile import (
            UserMasterProfile,
            UserEducation,
            UserSkill,
            UserExperience,
            UserProject,
            UserCertification,
            UserPreference,
            OnboardingProgress,
        )

        with SessionLocal() as db:
            seed_admin_users(db)

            user_a = cls._ensure_user(db, "mp_user_a@hirevix-test.internal", "Alice Candidate")
            user_b = cls._ensure_user(db, "mp_user_b@hirevix-test.internal", "Bob Candidate")
            cls.user_a_id = user_a.id
            cls.user_a_email = user_a.email
            cls.user_b_id = user_b.id
            cls.user_b_email = user_b.email

            for uid in (cls.user_a_id, cls.user_b_id):
                for model in (
                    UserEducation,
                    UserSkill,
                    UserExperience,
                    UserProject,
                    UserCertification,
                    UserPreference,
                    OnboardingProgress,
                    UserMasterProfile,
                ):
                    db.query(model).filter(model.user_id == uid).delete()
            db.commit()

        cls.token_a = create_access_token(subject=str(cls.user_a_id))
        cls.token_b = create_access_token(subject=str(cls.user_b_id))
        cls.headers_a = {"Authorization": f"Bearer {cls.token_a}"}
        cls.headers_b = {"Authorization": f"Bearer {cls.token_b}"}

    @staticmethod
    def _ensure_user(db, email: str, name: str) -> User:
        u = db.query(User).filter(User.email == email).first()
        if not u:
            u = User(
                name=name,
                email=email,
                hashed_password="test_hashed_password",
                is_verified=True,
                role="user",
            )
            db.add(u)
            db.commit()
            db.refresh(u)
        return u

    def test_01_auth_required_for_profile_and_onboarding(self):
        self.assertEqual(self.client.get("/api/v1/profile").status_code, 401)
        self.assertEqual(self.client.get("/api/v1/onboarding/status").status_code, 401)
        self.assertEqual(self.client.put("/api/v1/onboarding/step", json={"step": 1, "data": {}}).status_code, 401)

    def test_02_onboarding_autosave_resume_validation_and_completion(self):
        # Fresh status
        r_status = self.client.get("/api/v1/onboarding/status", headers=self.headers_a)
        self.assertEqual(r_status.status_code, 200)
        self.assertFalse(r_status.json()["is_completed"])

        # Cannot complete before Step 1 required personal fields are saved
        r_premature = self.client.post("/api/v1/onboarding/complete", headers=self.headers_a)
        self.assertEqual(r_premature.status_code, 422)

        # Save Step 1 personal info cleanly
        r_s1 = self.client.put(
            "/api/v1/onboarding/step",
            headers=self.headers_a,
            json={
                "step": 1,
                "mark_completed": True,
                "data": {
                    "full_name": "Alice Master",
                    "email": "mp_user_a@hirevix-test.internal",
                    "country": "India",
                    "city": "Bengaluru",
                    "phone": "+91-9999999999",
                    "linkedin_url": "https://linkedin.com/in/alicemaster",
                },
            },
        )
        self.assertEqual(r_s1.status_code, 200)
        bundle = r_s1.json()["data"]
        self.assertEqual(bundle["onboarding"]["current_step"], 1)
        self.assertEqual(bundle["personal"]["country"], "India")
        self.assertIn(1, bundle["onboarding"]["completed_steps"])

        # Step 2 optional skip preserves skipped_steps & persists on refetch
        r_s2_skip = self.client.put(
            "/api/v1/onboarding/step",
            headers=self.headers_a,
            json={"step": 2, "skipped": True, "mark_completed": False, "data": {}},
        )
        self.assertEqual(r_s2_skip.status_code, 200)
        self.assertIn(2, r_s2_skip.json()["data"]["onboarding"]["skipped_steps"])

        # Step 3 Career goals
        r_s3 = self.client.put(
            "/api/v1/onboarding/step",
            headers=self.headers_a,
            json={
                "step": 3,
                "mark_completed": True,
                "data": {
                    "primary_career_goal": "AI Engineer",
                    "preferred_roles": ["AI Engineer", "MLOps Engineer"],
                    "career_level": "Entry Level",
                },
            },
        )
        self.assertEqual(r_s3.status_code, 200)

        # Step 4 Skills
        r_s4 = self.client.put(
            "/api/v1/onboarding/step",
            headers=self.headers_a,
            json={
                "step": 4,
                "mark_completed": True,
                "data": {
                    "skills": [
                        {"skill_name": "Python", "skill_category": "programming_languages", "proficiency_level": "advanced"},
                        {"skill_name": "FastAPI", "skill_category": "frameworks", "proficiency_level": "intermediate"},
                        {"skill_name": "SQL", "skill_category": "databases", "proficiency_level": "intermediate"},
                    ]
                },
            },
        )
        self.assertEqual(r_s4.status_code, 200)

        # Step 5 Fresher conditional branch (projects allowed without work experience)
        r_s5 = self.client.put(
            "/api/v1/onboarding/step",
            headers=self.headers_a,
            json={
                "step": 5,
                "mark_completed": True,
                "data": {
                    "experience_level": "fresher",
                    "projects": [
                        {"project_name": "RAG Search Pipeline", "description": "Vector indexing app", "technologies": ["Python", "Qdrant"]}
                    ],
                },
            },
        )
        self.assertEqual(r_s5.status_code, 200)
        comp = r_s5.json()["data"]["completion"]
        exp_sec = next(s for s in comp["sections"] if s["key"] == "experience")
        self.assertTrue(exp_sec["completed"])

        # Complete onboarding
        r_done = self.client.post("/api/v1/onboarding/complete", headers=self.headers_a)
        self.assertEqual(r_done.status_code, 200)
        self.assertEqual(r_done.json()["data"]["onboarding"]["onboarding_status"], "completed")

        # Legacy CareerProfile synced cleanly
        with SessionLocal() as db:
            cp = db.query(CareerProfile).filter(CareerProfile.user_id == self.user_a_id).first()
            self.assertIsNotNone(cp)
            self.assertEqual(cp.target_role, "AI Engineer")
            self.assertIn("Python", cp.core_skills)

    def test_03_crud_entities_cross_user_isolation_and_concurrency(self):
        # Add education to User A
        r_edu = self.client.post(
            "/api/v1/profile/education",
            headers=self.headers_a,
            json={"institution": "IIT Madras", "degree": "B.Tech", "specialization": "CS"},
        )
        self.assertEqual(r_edu.status_code, 201)
        edu_id = r_edu.json()["data"]["education"][0]["id"]

        # User B cannot update or delete User A's education -> 404
        r_hijack = self.client.put(
            f"/api/v1/profile/education/{edu_id}",
            headers=self.headers_b,
            json={"institution": "Hacked Univ", "degree": "Fake"},
        )
        self.assertEqual(r_hijack.status_code, 404)
        self.assertEqual(
            self.client.delete(f"/api/v1/profile/education/{edu_id}", headers=self.headers_b).status_code,
            404,
        )

        # Optimistic concurrency version mismatch -> 409
        r_prof = self.client.get("/api/v1/profile", headers=self.headers_a)
        current_ver = r_prof.json()["data"]["personal"]["version"]
        r_conflict = self.client.put(
            "/api/v1/profile/personal",
            headers=self.headers_a,
            json={"headline": "AI Systems Builder", "expected_version": current_ver + 99},
        )
        self.assertEqual(r_conflict.status_code, 409)

        # Invalid URL scheme rejection -> 422
        r_bad_url = self.client.put(
            "/api/v1/profile/personal",
            headers=self.headers_a,
            json={"linkedin_url": "javascript:alert(1)"},
        )
        self.assertEqual(r_bad_url.status_code, 422)

    def test_04_feature_projections_resume_separation_and_copilot_pii_exclusion(self):
        # Create an independent existing Resume owned by User A
        with SessionLocal() as db:
            r = Resume(
                user_id=self.user_a_id,
                filename="saved_tailored_resume.pdf",
                original_filename="saved_tailored_resume.pdf",
                file_hash=f"custom_saved_hash_{uuid.uuid4().hex[:16]}",
                file_size=1234,
                file_type="pdf",
                status="analyzed",
                raw_text="Immutable custom resume content",
                pipeline_status="COMPLETED",
            )
            db.add(r)
            db.commit()
            saved_resume_id = r.id

        # Progressive patch updates city/learning_interests cleanly
        r_prog = self.client.patch(
            "/api/v1/profile/progressive",
            headers=self.headers_a,
            json={"learning_interests": ["Distributed Systems", "LLM Evaluation"]},
        )
        self.assertEqual(r_prog.status_code, 200)

        # Verify custom saved resume was NOT touched
        with SessionLocal() as db:
            saved_after = db.query(Resume).filter(Resume.id == saved_resume_id).first()
            self.assertEqual(saved_after.raw_text, "Immutable custom resume content")

        # Copilot projection omits sensitive personal phone/email
        r_copilot = self.client.get("/api/v1/profile?projection=copilot", headers=self.headers_a)
        self.assertEqual(r_copilot.status_code, 200)
        copilot_data = r_copilot.json()["data"]
        self.assertNotIn("phone", copilot_data)
        self.assertNotIn("email", copilot_data)
        self.assertEqual(copilot_data["primary_career_goal"], "AI Engineer")

        # Jobs projection exposes role/skills without phone
        r_jobs = self.client.get("/api/v1/profile?projection=jobs", headers=self.headers_a)
        self.assertEqual(r_jobs.status_code, 200)
        self.assertIn("AI Engineer", r_jobs.json()["data"]["target_roles"])

    def test_05_ai_suggestions_require_explicit_confirmation_and_resume_parse(self):
        # Generate AI suggestions (fallback or AI Core) -> must be flagged ai_suggested and unpersisted
        r_ai = self.client.post("/api/v1/profile/ai-suggestions", headers=self.headers_a)
        self.assertEqual(r_ai.status_code, 200)
        ai_payload = r_ai.json()["data"]
        self.assertTrue(ai_payload["requires_confirmation"])
        self.assertEqual(ai_payload["status"], "ai_suggested")

        # Confirm one specific skill
        r_confirm = self.client.post(
            "/api/v1/profile/ai-suggestions/confirm",
            headers=self.headers_a,
            json={
                "skills": [{"skill_name": "Docker", "skill_category": "dev_tools"}],
                "learning_interests": ["Container Orchestration"],
            },
        )
        self.assertEqual(r_confirm.status_code, 200)
        skill_names = [s["skill_name"] for s in r_confirm.json()["data"]["skills"]]
        self.assertIn("Docker", skill_names)

        # Onboarding resume parse stores separate resume without auto-mutating profile
        unique_resume = f"Bob Candidate {uuid.uuid4().hex[:8]}\nbob@example.com\nSkills: Python, React, PostgreSQL\n".encode("utf-8")
        r_parse = self.client.post(
            "/api/v1/onboarding/parse-resume",
            headers=self.headers_b,
            files={"file": ("sample.txt", io.BytesIO(unique_resume), "text/plain")},
        )
        self.assertEqual(r_parse.status_code, 200)
        self.assertTrue(r_parse.json()["requires_confirmation"])
        self.assertIn("Python", [s["skill_name"] for s in r_parse.json()["preview"]["skills"]])

    def test_06_finance_admin_isolated_from_user_profile_routes(self):
        fin_tokens = create_admin_tokens("finance@hirevix.com", AdminRole.FINANCE_ADMIN)
        fin_headers = {"Authorization": f"Bearer {fin_tokens['access_token']}"}
        r_user_360 = self.client.get(f"/api/v1/admin/users/{self.user_a_id}", headers=fin_headers)
        self.assertEqual(r_user_360.status_code, 403)
        r_resume_view = self.client.get(f"/api/v1/admin/users/{self.user_a_id}/resume-view", headers=fin_headers)
        self.assertEqual(r_resume_view.status_code, 403)

    def test_07_phase1_provenance_conflict_merge_tailored_guard_and_delete(self):
        # 1. Manual edit records provenance + languages & achievements
        r_manual = self.client.put(
            "/api/v1/profile/personal",
            headers=self.headers_a,
            json={
                "headline": "Senior Backend Engineer",
                "languages": [
                    {"language": "English", "proficiency": "Native"},
                    {"language": "english", "proficiency": "Fluent"},
                    {"language": "Tamil", "proficiency": "Native"},
                ],
                "achievements": [
                    {"title": "Published Open Source Tool", "date": "2024"},
                    {"title": "Published Open Source Tool", "date": "2024"},
                ],
            },
        )
        self.assertEqual(r_manual.status_code, 200)
        b1 = r_manual.json()["data"]
        self.assertEqual(len(b1["languages"]), 2)
        self.assertEqual(len(b1["achievements"]), 1)
        self.assertEqual(b1["field_metadata"]["headline"]["source"], "manual")
        self.assertEqual(b1["field_metadata"]["headline"]["priority"], 3)

        # 2. Upload merge preview flags headline conflict & recommends keep_existing
        r_prev = self.client.post(
            "/api/v1/profile/merge-preview",
            headers=self.headers_a,
            json={
                "source": "upload",
                "data": {
                    "headline": "Junior Web Developer",
                    "github_url": "https://github.com/alice-phase1",
                    "skills": [{"skill_name": "Docker"}, {"skill_name": "KubernetesPhase1"}],
                },
            },
        )
        self.assertEqual(r_prev.status_code, 200)
        prev = r_prev.json()["data"]
        self.assertFalse(prev["blocked_by_tailored_guard"])
        headline_conflict = next((c for c in prev["conflicts"] if c["field"] == "headline"), None)
        self.assertIsNotNone(headline_conflict)
        self.assertEqual(headline_conflict["recommended"], "keep_existing")
        # Docker already exists from test_05 so only KubernetesPhase1 is new
        new_skill_names = [s["skill_name"] for s in prev["new_items"]["skills"]]
        self.assertIn("KubernetesPhase1", new_skill_names)
        self.assertNotIn("Docker", new_skill_names)

        # 3. Apply merge with keep_existing for headline
        r_apply = self.client.post(
            "/api/v1/profile/merge-apply",
            headers=self.headers_a,
            json={
                "source": "upload",
                "data": {
                    "headline": "Junior Web Developer",
                    "github_url": "https://github.com/alice-phase1",
                    "skills": [{"skill_name": "Docker"}, {"skill_name": "KubernetesPhase1"}],
                },
                "resolutions": {"headline": "keep_existing"},
            },
        )
        self.assertEqual(r_apply.status_code, 200)
        applied = r_apply.json()["data"]
        self.assertEqual(applied["bundle"]["personal"]["headline"], "Senior Backend Engineer")
        self.assertEqual(applied["bundle"]["personal"]["github_url"], "https://github.com/alice-phase1")

        # 4. Job-tailored resume is blocked without explicit permission
        r_tailored = self.client.post(
            "/api/v1/profile/merge-apply",
            headers=self.headers_a,
            json={
                "source": "builder",
                "is_tailored": True,
                "allow_tailored_sync": False,
                "data": {"headline": "Tailored Role Title"},
            },
        )
        self.assertEqual(r_tailored.status_code, 200)
        self.assertTrue(r_tailored.json()["data"]["blocked_by_tailored_guard"])

        # 5. Export includes languages, achievements & field_metadata
        r_exp = self.client.get("/api/v1/profile/export", headers=self.headers_a)
        self.assertEqual(r_exp.status_code, 200)
        exp_json = r_exp.json()
        self.assertIn("languages", exp_json)
        self.assertIn("achievements", exp_json)
        self.assertIn("field_metadata", exp_json)

        # 6. Upload consent false is rejected
        r_noconsent = self.client.post(
            "/api/v1/onboarding/parse-resume",
            headers=self.headers_b,
            data={"consent": "false"},
            files={"file": ("sample.txt", io.BytesIO(b"Test resume"), "text/plain")},
        )
        self.assertEqual(r_noconsent.status_code, 400)

        # 7. Delete all data wipes user B's uploaded resume & profile cleanly
        r_del = self.client.delete("/api/v1/profile/data", headers=self.headers_b)
        self.assertEqual(r_del.status_code, 200)
        self.assertTrue(r_del.json()["data"]["deleted"])
        self.assertGreaterEqual(r_del.json()["data"]["deleted_resumes"], 1)


if __name__ == "__main__":
    unittest.main()
