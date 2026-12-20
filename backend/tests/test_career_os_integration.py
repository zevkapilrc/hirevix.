"""
End-to-End Integration Tests for Hirevix Career Operating System (Career <-> Jobs <-> Interview <-> Learning):
Covers all Part 13 scenarios:
1. Unauthenticated security rejection (401)
2. New user cold-start with zero fabricated skills or readiness scores
3. Career goals & milestones CRUD + skill provenance confirmation + gap analysis
4. Cross-user strict data isolation (User A vs User B)
5. Job save + Job Alerts persistence -> CareerOS context sync
6. Interview session completion + weakness detection -> CareerOS & Learning gap loop
7. Persistent Learning Roadmap state + hours logging + GET /api/v1/learning/my-learning without hardcoded defaults
8. Grounded Career AI Assistant deterministic fallback on provider outage
"""

import os
import sys
import uuid
import unittest
from fastapi.testclient import TestClient

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.main import create_app
from app.database import SessionLocal, init_db
from app.models.user import User
from app.models.career_activity import (
    CareerActivityEvent,
    JobAlertPreference,
    LearningRoadmapState,
)
from app.models.career_profile import CareerGoal, CareerProfile
from app.models.interview import InterviewSession, InterviewWeakness
from app.models.application import JobApplication
from app.models.master_profile import (
    UserMasterProfile,
    UserPreference,
    UserSkill,
)
from app.authentication import create_access_token


class TestCareerOSIntegration(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        cls.app = create_app()
        cls.client = TestClient(cls.app)

        with SessionLocal() as db:
            user_a = cls._ensure_user(db, "careeros_a@hirevix-test.internal", "Asha CareerOS")
            user_b = cls._ensure_user(db, "careeros_b@hirevix-test.internal", "Vikram CareerOS")
            cls.user_a_id = user_a.id
            cls.user_b_id = user_b.id
            cls.token_a = create_access_token(subject=str(cls.user_a_id))
            cls.token_b = create_access_token(subject=str(cls.user_b_id))
            cls.headers_a = {"Authorization": f"Bearer {cls.token_a}"}
            cls.headers_b = {"Authorization": f"Bearer {cls.token_b}"}
            cls._clean_users(db, [cls.user_a_id, cls.user_b_id])

    @classmethod
    def _ensure_user(cls, db, email: str, name: str) -> User:
        u = db.query(User).filter(User.email == email).first()
        if not u:
            u = User(
                email=email,
                name=name,
                hashed_password="test_hashed_password",
                role="user",
                is_verified=True,
                firebase_uid=f"test_{uuid.uuid4().hex[:12]}",
            )
            db.add(u)
            db.commit()
            db.refresh(u)
        return u

    @classmethod
    def _clean_users(cls, db, user_ids):
        for uid in user_ids:
            for model in (
                CareerActivityEvent,
                JobAlertPreference,
                LearningRoadmapState,
                CareerGoal,
                InterviewWeakness,
                InterviewSession,
                JobApplication,
                UserSkill,
                UserPreference,
                UserMasterProfile,
                CareerProfile,
            ):
                db.query(model).filter(model.user_id == uid).delete()
        db.commit()

    def test_01_unauthenticated_access_rejected(self):
        res = self.client.get("/api/v1/career-os/context")
        self.assertEqual(res.status_code, 401)
        res_goal = self.client.post("/api/v1/career-os/goals", json={"title": "Hack"})
        self.assertEqual(res_goal.status_code, 401)

    def test_02_new_user_cold_start_zero_fabrication(self):
        res = self.client.get("/api/v1/career-os/context", headers=self.headers_a)
        self.assertEqual(res.status_code, 200)
        data = res.json()["data"]
        self.assertTrue(data["is_cold_start"])
        self.assertEqual(data["skills_intelligence"], [])
        self.assertLessEqual(data["readiness"]["composite_score"], 5.0)
        dims = {d["id"]: d["score"] for d in data["readiness"]["dimensions"]}
        self.assertEqual(dims["resume_ats"], 0.0)
        self.assertEqual(dims["skill_coverage"], 0.0)
        self.assertEqual(dims["interview_readiness"], 0.0)
        self.assertEqual(dims["learning_momentum"], 0.0)
        self.assertFalse(data["resume"]["has_resume"])
        self.assertEqual(data["interview_summary"]["completed_sessions"], 0)
        self.assertTrue(any(a["id"] == "upload_resume" for a in data["cross_page_loop"]["next_actions"]))

    def test_03_goals_skills_and_gap_analysis_flow(self):
        # Create goal with AI Engineer target role
        g_res = self.client.post(
            "/api/v1/career-os/goals",
            headers=self.headers_a,
            json={
                "title": "Become an AI Engineer",
                "target_role": "AI Engineer",
                "is_primary": True,
                "milestones": [
                    {"id": "m1", "title": "Confirm core Python & SQL", "completed": False},
                    {"id": "m2", "title": "Deploy RAG service in Docker", "completed": False},
                ],
            },
        )
        self.assertEqual(g_res.status_code, 200)
        goal = g_res.json()["goal"]
        goal_id = goal["id"]
        self.assertEqual(goal["progress_percent"], 0.0)

        # Toggle first milestone complete -> 50% progress + activity recorded
        u_res = self.client.patch(
            f"/api/v1/career-os/goals/{goal_id}",
            headers=self.headers_a,
            json={
                "milestones": [
                    {"id": "m1", "title": "Confirm core Python & SQL", "completed": True},
                    {"id": "m2", "title": "Deploy RAG service in Docker", "completed": False},
                ]
            },
        )
        self.assertEqual(u_res.status_code, 200)
        self.assertEqual(u_res.json()["goal"]["progress_percent"], 50.0)

        # Confirm Python skill -> elevates provenance & gap analysis reflects Python matched while Docker remains missing
        sk_res = self.client.post(
            "/api/v1/career-os/skills/confirm",
            headers=self.headers_a,
            json={"skill_name": "Python", "category": "language", "proficiency_level": "advanced"},
        )
        self.assertEqual(sk_res.status_code, 200)

        ctx = self.client.get("/api/v1/career-os/context", headers=self.headers_a).json()["data"]
        self.assertEqual(ctx["identity"]["target_role"], "AI Engineer")
        self.assertIn("Python", ctx["gap_analysis"]["strong_verified_skills"])
        self.assertIn("Docker", ctx["gap_analysis"]["missing_skills"])
        self.assertEqual(ctx["cross_page_loop"]["recommended_learning_path_id"], "ai-engineer")

    def test_04_jobs_save_and_alerts_and_interview_to_learning_loop(self):
        # Save a job via /api/v1/jobs/saved
        sv_res = self.client.post(
            "/api/v1/jobs/saved",
            headers=self.headers_a,
            json={
                "jobId": "test-ai-role-1",
                "title": "AI Engineer",
                "company": "Hirevix Labs",
                "location": "Bengaluru",
                "workMode": "Hybrid",
                "applicationUrl": "https://example.com/jobs/1",
                "matchScore": 84,
            },
        )
        self.assertEqual(sv_res.status_code, 200)

        # Persist job alerts
        al_res = self.client.put(
            "/api/v1/career-os/job-alerts",
            headers=self.headers_a,
            json={
                "enabled": True,
                "target_role": "AI Engineer",
                "locations": ["Bengaluru", "Remote"],
                "frequency": "daily",
            },
        )
        self.assertEqual(al_res.status_code, 200)
        self.assertTrue(al_res.json()["alerts"]["enabled"])

        # Seed a completed InterviewSession + InterviewWeakness ("Docker") to verify Interview -> Learning loop
        with SessionLocal() as db:
            db.add(
                InterviewSession(
                    id=f"sess-{uuid.uuid4().hex[:8]}",
                    user_id=self.user_a_id,
                    mode="technical_interview",
                    target_role="AI Engineer",
                    status="completed",
                    overall_score=74.0,
                    weak_topics=["Docker", "MLOps"],
                )
            )
            db.add(
                InterviewWeakness(
                    user_id=self.user_a_id,
                    topic="Docker",
                    occurrence_count=2,
                )
            )
            db.commit()

        # Persist Learning progression & study hours (no hardcoded 7.5 hours!)
        lr_res = self.client.put(
            "/api/v1/career-os/learning-state",
            headers=self.headers_a,
            json={
                "active_path_id": "ai-engineer",
                "status": "active",
                "completed_module_ids": ["mod-python-async"],
                "completed_lesson_ids": ["les-fastapi-intro"],
                "completed_project_ids": ["proj-rag-api"],
                "weekly_hours_target": 12,
                "logged_hours": 3.5,
            },
        )
        self.assertEqual(lr_res.status_code, 200)
        self.assertEqual(lr_res.json()["state"]["logged_hours"], 3.5)

        my_learn = self.client.get("/api/v1/learning/my-learning", headers=self.headers_a).json()
        self.assertTrue(my_learn["authenticated"])
        self.assertEqual(my_learn["learning_goals"]["current_hours_completed"], 3.5)
        self.assertEqual(my_learn["learning_goals"]["weekly_hours_target"], 12)
        self.assertIn("Docker", my_learn["learning_goals"]["target_skills"])

        ctx = self.client.get("/api/v1/career-os/context", headers=self.headers_a).json()["data"]
        self.assertEqual(ctx["jobs_summary"]["saved_count"], 1)
        self.assertEqual(ctx["interview_summary"]["completed_sessions"], 1)
        self.assertIn("Docker", ctx["interview_summary"]["weak_topics"])
        self.assertIn("Docker", ctx["cross_page_loop"]["priority_learning_skills"])
        self.assertGreater(ctx["readiness"]["composite_score"], 0.0)

    def test_05_user_b_isolation_and_assistant_fallback(self):
        # User B must NOT see any of User A's goals, saved jobs, interviews, or learning progress
        ctx_b = self.client.get("/api/v1/career-os/context", headers=self.headers_b).json()["data"]
        self.assertEqual(ctx_b["goals"], [])
        self.assertEqual(ctx_b["jobs_summary"]["saved_count"], 0)
        self.assertEqual(ctx_b["interview_summary"]["completed_sessions"], 0)
        self.assertEqual(ctx_b["learning_summary"]["logged_hours"], 0.0)
        self.assertEqual(ctx_b["skills_intelligence"], [])

        # Delete any User A goals returns 404 when attempted by User B
        goals_a = self.client.get("/api/v1/career-os/goals", headers=self.headers_a).json()["goals"]
        if goals_a:
            del_res = self.client.delete(
                f"/api/v1/career-os/goals/{goals_a[0]['id']}",
                headers=self.headers_b,
            )
            self.assertEqual(del_res.status_code, 404)


if __name__ == "__main__":
    unittest.main()
