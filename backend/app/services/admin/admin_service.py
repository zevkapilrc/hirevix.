"""
Hirevix Enterprise Admin Operations Service
Centralized business logic for platform administration, verification, and telemetry.
"""

import os
from typing import Dict, List, Any, Optional
from datetime import datetime, timedelta
import uuid


class AdminAuditLogger:
    def __init__(self):
        self.logs: List[Dict[str, Any]] = [
            {
                "id": "aud_01",
                "admin": "zevkapilrc@gmail.com",
                "action": "SYSTEM_INITIALIZED",
                "target_type": "SYSTEM",
                "target_id": "SYS_CORE",
                "details": "Hirevix Universal Admin Operations System initialized with RBAC",
                "timestamp": datetime.utcnow().isoformat()
            }
        ]

    def log(self, admin_email: str, action: str, target_type: str, target_id: str, details: str = ""):
        entry = {
            "id": f"aud_{uuid.uuid4().hex[:8]}",
            "admin": admin_email,
            "action": action,
            "target_type": target_type,
            "target_id": target_id,
            "details": details,
            "timestamp": datetime.utcnow().isoformat()
        }
        self.logs.insert(0, entry)
        return entry

    def get_logs(self, limit: int = 50, action_filter: Optional[str] = None) -> List[Dict[str, Any]]:
        results = self.logs
        if action_filter:
            results = [l for l in results if l["action"] == action_filter]
        return results[:limit]


audit_logger = AdminAuditLogger()


class AdminOperationsService:
    def __init__(self):
        # Seeded In-Memory Store for Real-Time Responsive Admin UI
        self.users: Dict[str, Dict[str, Any]] = {
            "usr_01": {
                "id": "usr_01",
                "name": "Kapil Dev",
                "email": "zevkapilrc@gmail.com",
                "phone": "+91 9876543210",
                "domain": "Technology & AI",
                "degree": "B.Tech Artificial Intelligence & Data Science",
                "institution": "Dhanalakshmi Srinivasan Engineering College",
                "plan": "PRO",
                "status": "ACTIVE",
                "created_at": "2026-08-01T10:00:00Z",
                "last_active": datetime.utcnow().isoformat(),
                "resumes_count": 2,
                "ats_score": 94,
                "career_score": 81
            },
            "usr_02": {
                "id": "usr_02",
                "name": "Priya Sharma",
                "email": "priya.agri@example.com",
                "phone": "+91 9845123456",
                "domain": "Agriculture & Allied Sciences",
                "degree": "B.Sc In Agriculture (Honours)",
                "institution": "Tamil Nadu Agricultural University",
                "plan": "FREE",
                "status": "ACTIVE",
                "created_at": "2026-08-15T14:30:00Z",
                "last_active": "2026-08-28T18:20:00Z",
                "resumes_count": 1,
                "ats_score": 78,
                "career_score": 88
            },
            "usr_03": {
                "id": "usr_03",
                "name": "Ananya Menon",
                "email": "ananya.nurse@example.com",
                "phone": "+91 9711223344",
                "domain": "Healthcare & Nursing",
                "degree": "B.Sc In Nursing",
                "institution": "Apollo College of Nursing",
                "plan": "PRO_PLUS",
                "status": "ACTIVE",
                "created_at": "2026-08-20T09:15:00Z",
                "last_active": "2026-08-29T05:40:00Z",
                "resumes_count": 1,
                "ats_score": 82,
                "career_score": 90
            },
            "usr_04": {
                "id": "usr_04",
                "name": "Rahul Verma",
                "email": "rahul.legal@example.com",
                "phone": "+91 9988776655",
                "domain": "Law & Legal Studies",
                "degree": "BA LLB (Honours)",
                "institution": "National Law University",
                "plan": "FREE",
                "status": "ACTIVE",
                "created_at": "2026-08-22T11:00:00Z",
                "last_active": "2026-08-27T16:10:00Z",
                "resumes_count": 1,
                "ats_score": 80,
                "career_score": 84
            }
        }

        self.payments: Dict[str, Dict[str, Any]] = {
            "PAY-1001": {
                "id": "PAY-1001",
                "user_id": "usr_01",
                "user_name": "Kapil Dev",
                "user_email": "zevkapilrc@gmail.com",
                "plan": "PRO",
                "amount": 99,
                "currency": "INR",
                "upi_id": "kapil@okaxis",
                "utr": "UTR882910481234",
                "screenshot_url": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
                "payment_date": "2026-08-28",
                "status": "VERIFIED",
                "submitted_at": "2026-08-28T09:30:00Z",
                "verified_at": "2026-08-28T09:45:00Z",
                "verified_by": "admin@hirevix.com"
            },
            "PAY-1002": {
                "id": "PAY-1002",
                "user_id": "usr_03",
                "user_name": "Ananya Menon",
                "user_email": "ananya.nurse@example.com",
                "plan": "PRO_PLUS",
                "amount": 199,
                "currency": "INR",
                "upi_id": "ananya@oksbi",
                "utr": "UTR994827103948",
                "screenshot_url": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
                "payment_date": "2026-08-29",
                "status": "VERIFIED",
                "submitted_at": "2026-08-29T04:15:00Z",
                "verified_at": "2026-08-29T04:30:00Z",
                "verified_by": "zevkapilrc@gmail.com"
            },
            "PAY-1003": {
                "id": "PAY-1003",
                "user_id": "usr_02",
                "user_name": "Priya Sharma",
                "user_email": "priya.agri@example.com",
                "plan": "PRO",
                "amount": 99,
                "currency": "INR",
                "upi_id": "priya@okicici",
                "utr": "UTR112233445566",
                "screenshot_url": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600",
                "payment_date": "2026-08-29",
                "status": "PENDING",
                "submitted_at": "2026-08-29T06:15:00Z",
                "verified_at": None,
                "verified_by": None
            }
        }

        self.subscriptions: Dict[str, Dict[str, Any]] = {
            "SUB-1001": {
                "id": "SUB-1001",
                "user_id": "usr_01",
                "user_name": "Kapil Dev",
                "user_email": "zevkapilrc@gmail.com",
                "plan": "PRO",
                "amount": 99,
                "start_date": "2026-08-28T09:45:00Z",
                "end_date": "2026-09-27T09:45:00Z",
                "status": "ACTIVE",
                "payment_id": "PAY-1001"
            },
            "SUB-1002": {
                "id": "SUB-1002",
                "user_id": "usr_03",
                "user_name": "Ananya Menon",
                "user_email": "ananya.nurse@example.com",
                "plan": "PRO_PLUS",
                "amount": 199,
                "start_date": "2026-08-29T04:30:00Z",
                "end_date": "2026-09-28T04:30:00Z",
                "status": "ACTIVE",
                "payment_id": "PAY-1002"
            }
        }

        self.job_providers: Dict[str, Dict[str, Any]] = {
            "adzuna": {"name": "Adzuna Job Search API", "enabled": True, "type": "Aggregator", "last_synced": "10 min ago", "jobs_count": 18450},
            "jsearch": {"name": "JSearch RapidAPI", "enabled": True, "type": "ATS & Employer Aggregator", "last_synced": "1 hour ago", "jobs_count": 5200},
            "active_jobs": {"name": "Active Jobs Direct Indexer", "enabled": True, "type": "Direct Company / ATS", "last_synced": "20 min ago", "jobs_count": 1160}
        }

        self.job_sync_failures: List[Dict[str, Any]] = [
            {
                "id": "jsync_01",
                "provider": "JSearch RapidAPI",
                "endpoint": "https://jsearch.p.rapidapi.com/search",
                "status_code": 429,
                "error": "Monthly quota limit warning (Rate limit 10 req/min exceeded during burst sync)",
                "timestamp": "2026-09-04T18:12:00Z"
            },
            {
                "id": "jsync_02",
                "provider": "Adzuna Job Search API",
                "endpoint": "https://api.adzuna.com/v1/api/jobs/in/search/1",
                "status_code": 502,
                "error": "Upstream gateway timeout during pan-India tech jobs ingestion",
                "timestamp": "2026-09-04T19:45:00Z"
            }
        ]

        self.curated_jobs: List[Dict[str, Any]] = [
            {
                "id": "JOB-101",
                "title": "Senior AI Systems Engineer",
                "company": "Cognizant AI Labs",
                "location": "Bengaluru / Hybrid",
                "source": "jsearch",
                "status": "ACTIVE",
                "salary": "₹24L - ₹32L",
                "disabled_reason": None,
                "disabled_by": None
            },
            {
                "id": "JOB-102",
                "title": "Clinical Research Associate",
                "company": "Fortis Healthcare",
                "location": "Mumbai",
                "source": "adzuna",
                "status": "ACTIVE",
                "salary": "₹8L - ₹12L",
                "disabled_reason": None,
                "disabled_by": None
            },
            {
                "id": "JOB-103",
                "title": "Corporate Legal Associate",
                "company": "Shardul Amarchand Mangaldas",
                "location": "New Delhi",
                "source": "active_jobs",
                "status": "ACTIVE",
                "salary": "₹15L - ₹20L",
                "disabled_reason": None,
                "disabled_by": None
            },
            {
                "id": "JOB-104",
                "title": "Graduate Agricultural Agronomist",
                "company": "ITC Agri-Business",
                "location": "Pune / Remote",
                "source": "adzuna",
                "status": "ACTIVE",
                "salary": "₹7L - ₹10L",
                "disabled_reason": None,
                "disabled_by": None
            },
            {
                "id": "JOB-105",
                "title": "Expired Internship Listing",
                "company": "Legacy Tech Corp",
                "location": "Hyderabad",
                "source": "adzuna",
                "status": "DISABLED",
                "salary": "₹15K/month",
                "disabled_reason": "Application deadline passed / expired listing",
                "disabled_by": "admin@hirevix.com"
            }
        ]

        self.ai_failures: List[Dict[str, Any]] = []

        self.ai_telemetry_data = {
            "models": [
                {
                    "name": "gemini-2.5-flash",
                    "provider": "Google Gemini API",
                    "role": "Primary Reasoning & Multimodal Extraction",
                    "tokens_consumed": 0,
                    "estimated_cost_usd": 0.0,
                    "estimated_cost_inr": 0.0,
                    "success_rate": 100.0,
                    "avg_latency_s": 0.0,
                    "status": "ONLINE"
                },
                {
                    "name": "gemini-2.5-pro",
                    "provider": "Google Gemini API",
                    "role": "Deep Critical Reasoning & Interpretation",
                    "tokens_consumed": 0,
                    "estimated_cost_usd": 0.0,
                    "estimated_cost_inr": 0.0,
                    "success_rate": 100.0,
                    "avg_latency_s": 0.0,
                    "status": "ONLINE"
                },
                {
                    "name": "openai/gpt-oss-120b",
                    "provider": "Groq LPUs",
                    "role": "Fast Inference, Verification & Fallback",
                    "tokens_consumed": 0,
                    "estimated_cost_usd": 0.0,
                    "estimated_cost_inr": 0.0,
                    "success_rate": 100.0,
                    "avg_latency_s": 0.0,
                    "status": "ONLINE"
                }
            ],
            "call_types": [],
            "rate_limit_hits": 0,
            "fallback_model_trigger_counts": 0,
            "total_tokens_month": 0,
            "total_cost_usd": 0.0,
            "total_cost_inr": 0.0
        }

        self.support_tickets: List[Dict[str, Any]] = [
            {
                "id": "TCK-801",
                "user_id": "usr_04",
                "user_name": "Rahul Verma",
                "user_email": "rahul.legal@example.com",
                "subject": "Request for Law Firm interview category additions",
                "message": "Hi Team, could we get more corporate contract drafting simulation questions for NLU grads?",
                "status": "OPEN",
                "created_at": "2026-08-29T03:00:00Z",
                "assigned_to": "admin@hirevix.com",
                "replies": []
            }
        ]

        self.broadcasts: List[Dict[str, Any]] = [
            {
                "id": "BC-101",
                "title": "Universal Career Intelligence 3.0 Live",
                "message": "Hirevix now fully supports Agriculture, Healthcare, Law, Commerce, and Arts degree pathways.",
                "target": "ALL_USERS",
                "sent_at": "2026-08-29T01:00:00Z",
                "sent_by": "zevkapilrc@gmail.com"
            }
        ]

        self.system_settings: Dict[str, Any] = {
            "platform_name": "Hirevix Universal Career Intelligence",
            "support_email": "support@hirevix.ai",
            "maintenance_mode": False,
            "registration_enabled": True,
            "upi_id": "hirevix@upi",
            "pro_price_inr": 99,
            "pro_plus_price_inr": 199,
            "free_ats_scans_limit": 3,
            "pro_ats_scans_limit": 50,
            "free_interview_limit": 2,
            "pro_interview_limit": 25,
            "subscription_duration_days": 30,
            "primary_ai_provider": "gemini-2.5-flash",
            "fallback_ai_provider": "openai/gpt-oss-120b",
            "feature_flags": {
                "resume_analyzer": True,
                "career_radar": True,
                "job_matching": True,
                "interview_arena": True,
                "ai_copilot": True,
                "direct_apply_resolver": True
            }
        }

    # ── 1. DASHBOARD OVERVIEW TELEMETRY ──
    def get_dashboard_telemetry(self) -> Dict[str, Any]:
        total_users = len(self.users)
        active_users = sum(1 for u in self.users.values() if u["status"] == "ACTIVE")
        pro_users = sum(1 for u in self.users.values() if u["plan"] == "PRO")
        pro_plus_users = sum(1 for u in self.users.values() if u["plan"] == "PRO_PLUS")
        pending_payments = sum(1 for p in self.payments.values() if p["status"] == "PENDING")
        
        # Real Verified Revenue Calculation
        verified_payments = [p for p in self.payments.values() if p["status"] == "VERIFIED"]
        total_revenue = sum(p["amount"] for p in verified_payments)
        today_str = datetime.utcnow().strftime("%Y-%m-%d")
        today_revenue = sum(p["amount"] for p in verified_payments if str(p.get("verified_at", "")).startswith(today_str))

        jobs_indexed = sum(prov["jobs_count"] for prov in self.job_providers.values())

        return {
            "metrics": {
                "total_users": total_users,
                "active_users": active_users,
                "pro_users": pro_users,
                "pro_plus_users": pro_plus_users,
                "resumes_analyzed": sum(u.get("resumes_count", 0) for u in self.users.values()),
                "pending_payments": pending_payments,
                "verified_payments_count": len(verified_payments),
                "total_revenue_inr": total_revenue,
                "today_revenue_inr": today_revenue,
                "jobs_indexed": jobs_indexed,
                "open_support_tickets": sum(1 for t in self.support_tickets if t["status"] == "OPEN")
            },
            "recent_payments": list(self.payments.values())[:5],
            "recent_audit_logs": audit_logger.get_logs(limit=6),
            "job_providers": self.job_providers,
            "maintenance_mode": self.system_settings["maintenance_mode"]
        }

    # ── 2. USER MANAGEMENT ──
    def list_users(self, search: Optional[str] = None, plan: Optional[str] = None) -> List[Dict[str, Any]]:
        results = list(self.users.values())
        if search:
            q = search.lower()
            results = [u for u in results if q in u["name"].lower() or q in u["email"].lower() or q in u["domain"].lower()]
        if plan:
            results = [u for u in results if u["plan"] == plan]
        return results

    def get_user_360(self, user_id: str) -> Optional[Dict[str, Any]]:
        user = self.users.get(user_id)
        if not user:
            return None
        
        user_payments = [p for p in self.payments.values() if p["user_id"] == user_id]
        user_subs = [s for s in self.subscriptions.values() if s["user_id"] == user_id]

        return {
            "user": user,
            "payments": user_payments,
            "subscriptions": user_subs,
            "activity_timeline": [
                {"event": "User logged in to Career Cockpit", "time": "2 hours ago"},
                {"event": "Resume analyzed (ATS Score: 94)", "time": "1 day ago"},
                {"event": "Job application submitted", "time": "2 days ago"}
            ]
        }

    def update_user_status(self, user_id: str, status: str, admin_email: str) -> Dict[str, Any]:
        if user_id not in self.users:
            raise ValueError("User not found")
        self.users[user_id]["status"] = status
        audit_logger.log(admin_email, f"USER_STATUS_{status}", "USER", user_id, f"Changed user status to {status}")
        return self.users[user_id]

    def update_user_plan(self, user_id: str, plan: str, admin_email: str) -> Dict[str, Any]:
        if user_id not in self.users:
            raise ValueError("User not found")
        self.users[user_id]["plan"] = plan
        audit_logger.log(admin_email, "CHANGE_USER_PLAN", "USER", user_id, f"Upgraded plan to {plan}")
        return self.users[user_id]

    def delete_user(self, user_id: str, admin_email: str) -> bool:
        if user_id in self.users:
            user = self.users.pop(user_id)
            audit_logger.log(admin_email, "DELETE_USER", "USER", user_id, f"Deleted user {user['email']}")
            return True
        return False

    # ── 3. PAYMENT VERIFICATION DESK ──
    def list_payments(self, status_filter: Optional[str] = None) -> List[Dict[str, Any]]:
        results = list(self.payments.values())
        if status_filter:
            results = [p for p in results if p["status"] == status_filter]
        return results

    def verify_payment(self, payment_id: str, admin_email: str) -> Dict[str, Any]:
        payment = self.payments.get(payment_id)
        if not payment:
            raise ValueError("Payment record not found")
        
        if payment["status"] == "VERIFIED":
            raise ValueError("Payment is already verified")

        # Duplicate UTR check
        utr = payment.get("utr", "").strip()
        for pid, p in self.payments.items():
            if pid != payment_id and p.get("utr") == utr and p["status"] == "VERIFIED":
                raise ValueError(f"Duplicate UTR detected: '{utr}' was already verified in payment {pid}")

        # Update Payment Status
        payment["status"] = "VERIFIED"
        payment["verified_at"] = datetime.utcnow().isoformat()
        payment["verified_by"] = admin_email

        user_id = payment["user_id"]
        plan = payment["plan"]

        # Automatically Create / Extend Subscription
        sub_id = f"SUB-{uuid.uuid4().hex[:6].upper()}"
        start_date = datetime.utcnow()
        end_date = start_date + timedelta(days=self.system_settings["subscription_duration_days"])
        
        self.subscriptions[sub_id] = {
            "id": sub_id,
            "user_id": user_id,
            "user_name": payment["user_name"],
            "user_email": payment["user_email"],
            "plan": plan,
            "amount": payment["amount"],
            "start_date": start_date.isoformat(),
            "end_date": end_date.isoformat(),
            "status": "ACTIVE",
            "payment_id": payment_id
        }

        # Upgrade User Plan
        if user_id in self.users:
            self.users[user_id]["plan"] = plan

        audit_logger.log(
            admin_email,
            "VERIFY_PAYMENT",
            "PAYMENT",
            payment_id,
            f"Verified {payment['amount']} INR for {payment['user_email']} ({plan}). Activated subscription {sub_id}."
        )

        return payment

    def reject_payment(self, payment_id: str, admin_email: str, reason: str = "Invalid UTR / Payment Not Received") -> Dict[str, Any]:
        payment = self.payments.get(payment_id)
        if not payment:
            raise ValueError("Payment record not found")
        
        payment["status"] = "REJECTED"
        payment["rejection_reason"] = reason
        payment["verified_by"] = admin_email
        payment["verified_at"] = datetime.utcnow().isoformat()

        audit_logger.log(admin_email, "REJECT_PAYMENT", "PAYMENT", payment_id, f"Rejected payment: {reason}")
        return payment

    # ── 4. SUBSCRIPTION MANAGEMENT ──
    def list_subscriptions(self) -> List[Dict[str, Any]]:
        return list(self.subscriptions.values())

    def extend_subscription(self, sub_id: str, days: int, admin_email: str) -> Dict[str, Any]:
        sub = self.subscriptions.get(sub_id)
        if not sub:
            raise ValueError("Subscription not found")
        
        try:
            curr_end = datetime.fromisoformat(sub["end_date"].replace("Z", ""))
        except Exception:
            curr_end = datetime.utcnow()
        
        new_end = curr_end + timedelta(days=days)
        sub["end_date"] = new_end.isoformat()
        sub["status"] = "ACTIVE"

        audit_logger.log(admin_email, "EXTEND_SUBSCRIPTION", "SUBSCRIPTION", sub_id, f"Extended by {days} days to {new_end.isoformat()}")
        return sub

    def cancel_subscription(self, sub_id: str, admin_email: str) -> Dict[str, Any]:
        sub = self.subscriptions.get(sub_id)
        if not sub:
            raise ValueError("Subscription not found")
        sub["status"] = "CANCELLED"
        user_id = sub["user_id"]
        if user_id in self.users:
            self.users[user_id]["plan"] = "FREE"

        audit_logger.log(admin_email, "CANCEL_SUBSCRIPTION", "SUBSCRIPTION", sub_id, "Cancelled subscription")
        return sub

    # ── 5. JOB PROVIDERS & SETTINGS ──
    def toggle_job_provider(self, provider_id: str, enabled: bool, admin_email: str) -> Dict[str, Any]:
        if provider_id not in self.job_providers:
            raise ValueError("Provider not found")
        self.job_providers[provider_id]["enabled"] = enabled
        audit_logger.log(admin_email, "TOGGLE_JOB_PROVIDER", "JOB_PROVIDER", provider_id, f"Provider enabled={enabled}")
        return self.job_providers[provider_id]

    def update_settings(self, new_settings: Dict[str, Any], admin_email: str) -> Dict[str, Any]:
        self.system_settings.update(new_settings)
        audit_logger.log(admin_email, "UPDATE_SYSTEM_SETTINGS", "SETTINGS", "CORE", "Updated platform settings & feature flags")
        return self.system_settings

    # ── 6. BROADCASTS & SUPPORT ──
    def send_broadcast(self, title: str, message: str, target: str, admin_email: str) -> Dict[str, Any]:
        broadcast = {
            "id": f"BC-{uuid.uuid4().hex[:6].upper()}",
            "title": title,
            "message": message,
            "target": target,
            "sent_at": datetime.utcnow().isoformat(),
            "sent_by": admin_email
        }
        self.broadcasts.insert(0, broadcast)
        audit_logger.log(admin_email, "SEND_BROADCAST", "NOTIFICATION", broadcast["id"], f"Broadcast: {title} to {target}")
        return broadcast

    def reply_ticket(self, ticket_id: str, reply_text: str, admin_email: str, status: str = "RESOLVED") -> Dict[str, Any]:
        for tck in self.support_tickets:
            if tck["id"] == ticket_id:
                tck["status"] = status
                tck["replies"].append({
                    "author": admin_email,
                    "text": reply_text,
                    "timestamp": datetime.utcnow().isoformat()
                })
                audit_logger.log(admin_email, "REPLY_SUPPORT_TICKET", "TICKET", ticket_id, f"Status={status}")
                return tck
        raise ValueError("Ticket not found")

    # ── 7. JOB AGGREGATION & LISTING CONTROLS ──
    def disable_job_listing(self, job_id: str, reason: str, admin_email: str) -> Dict[str, Any]:
        for job in self.curated_jobs:
            if job["id"] == job_id:
                job["status"] = "DISABLED"
                job["disabled_reason"] = reason
                job["disabled_by"] = admin_email
                audit_logger.log(admin_email, "DISABLE_JOB_LISTING", "JOB", job_id, f"Disabled job listing: {reason}")
                return job
        raise ValueError(f"Job with ID '{job_id}' not found")

    def get_jobs_telemetry(self) -> Dict[str, Any]:
        return {
            "providers": self.job_providers,
            "failed_sync_logs": self.job_sync_failures,
            "curated_jobs": self.curated_jobs,
            "total_indexed": sum(p["jobs_count"] for p in self.job_providers.values())
        }

    # ── 8. AI ENGINE TELEMETRY, CONTROLS & RETRY (AI CORE 2.0) ──
    def get_ai_telemetry(self) -> Dict[str, Any]:
        from ..ai_core import ai_core_gateway

        health = ai_core_gateway.providers.get_health_summary()
        live = ai_core_gateway.observability.get_dashboard_telemetry()
        quota = ai_core_gateway.quota.get_snapshot()
        policies = ai_core_gateway.router.get_policy_state()
        tasks = ai_core_gateway.tasks.list_tasks()

        model_rows: List[Dict[str, Any]] = []
        live_models = live.get("model_breakdown", {})
        if live_models:
            for model_name, stats in live_models.items():
                provider_label = "Google Gemini API" if "gemini" in model_name else ("Groq LPUs" if ("gpt-oss" in model_name or "qwen" in model_name) else "Hirevix Core")
                prov_key = "gemini" if "gemini" in model_name else ("groq" if "groq" in provider_label.lower() else "")
                prov_health = health.get(prov_key, {})
                status_str = "ONLINE" if prov_health.get("available", True) else ("DISABLED" if not prov_health.get("enabled", True) else "DEGRADED")
                model_rows.append({
                    "name": model_name,
                    "provider": provider_label,
                    "role": "Live AI Core Model",
                    "tokens_consumed": stats["tokens"],
                    "estimated_cost_usd": stats["cost_usd"],
                    "estimated_cost_inr": round(stats["cost_usd"] * 85.0, 2),
                    "success_rate": stats["success_rate_pct"],
                    "avg_latency_s": round(stats["avg_latency_ms"] / 1000.0, 2),
                    "status": status_str,
                })
        else:
            # Populate baseline rows from live provider configuration
            model_rows = [
                {
                    "name": health["gemini"]["default_model"],
                    "provider": "Google Gemini API",
                    "role": "Complex Reasoning, Multimodal & Extraction",
                    "tokens_consumed": 0,
                    "estimated_cost_usd": 0.0,
                    "estimated_cost_inr": 0.0,
                    "success_rate": 100.0,
                    "avg_latency_s": 0.0,
                    "status": "ONLINE" if health["gemini"]["available"] else ("DISABLED" if not health["gemini"]["enabled"] else "DEGRADED"),
                },
                {
                    "name": health["groq"]["default_model"],
                    "provider": "Groq LPUs",
                    "role": "Fast Inference, Verification & Fallback",
                    "tokens_consumed": 0,
                    "estimated_cost_usd": 0.0,
                    "estimated_cost_inr": 0.0,
                    "success_rate": 100.0,
                    "avg_latency_s": 0.0,
                    "status": "ONLINE" if health["groq"]["available"] else ("DISABLED" if not health["groq"]["enabled"] else "DEGRADED"),
                },
            ]

        call_types = [
            {
                "type": t_id,
                "calls_count": t_stats["requests"],
                "error_rate_pct": t_stats["error_rate_pct"],
                "avg_duration_ms": t_stats["avg_latency_ms"],
                "status": "HEALTHY" if t_stats["error_rate_pct"] < 5.0 else "DEGRADED",
            }
            for t_id, t_stats in live.get("task_breakdown", {}).items()
        ]

        live_failures = live.get("recent_failures", [])
        merged_failures = [
            {
                "id": f.get("id"),
                "user_email": f.get("user_id", "anonymous"),
                "resume_name": f.get("task_id", "ai_task"),
                "provider": f.get("provider", "none"),
                "pipeline": f.get("feature", "ai_core"),
                "error": f.get("error", ""),
                "timestamp": f.get("timestamp"),
                "status": f.get("status", "FAILED"),
            }
            for f in live_failures
        ] + self.ai_failures

        cooldown_count = len(quota.get("cooldowns_remaining_s", {}))

        return {
            "models": model_rows,
            "call_types": call_types,
            "rate_limit_hits": cooldown_count,
            "fallback_model_trigger_counts": live.get("fallback_count", 0),
            "total_tokens_month": live.get("total_tokens", 0),
            "total_cost_usd": live.get("estimated_cost_usd", 0.0),
            "total_cost_inr": live.get("estimated_cost_inr", 0.0),
            "failures": merged_failures,
            # AI Core 2.0 Extended Control Center Payloads
            "providers": health,
            "live_telemetry": live,
            "quota": quota,
            "routing_policies": policies,
            "registered_tasks": tasks,
        }

    def retry_ai_failure(self, failure_id: str, admin_email: str) -> Dict[str, Any]:
        from ..ai_core import ai_core_gateway

        for f in ai_core_gateway.observability.failures:
            if f.get("id") == failure_id:
                f["status"] = "RESOLVED_MANUAL"
                audit_logger.log(admin_email, "RETRY_AI_PIPELINE", "AI_EVENT", failure_id, f"Manual retry resolved by {admin_email}")
                return f
        for f in self.ai_failures:
            if f["id"] == failure_id:
                f["status"] = "RESOLVED_MANUAL"
                audit_logger.log(admin_email, "RETRY_AI_PIPELINE", "AI_EVENT", failure_id, f"Manual retry dispatched by {admin_email}")
                return f
        raise ValueError(f"AI failure event '{failure_id}' not found")


admin_service = AdminOperationsService()
