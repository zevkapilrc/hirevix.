import os
from sqlalchemy import create_engine, event
from sqlalchemy.orm import sessionmaker, declarative_base

from .config import get_settings


settings = get_settings()

db_url = settings.database_url
# SQLAlchemy 2.0+ requires 'postgresql://' instead of legacy 'postgres://'
if db_url.startswith("postgres://"):
    db_url = db_url.replace("postgres://", "postgresql://", 1)

if os.getenv("VERCEL") and db_url.startswith("sqlite") and "/tmp/" not in db_url:
    db_url = "sqlite:////tmp/career_iq.db"

if db_url.startswith("sqlite"):
    engine = create_engine(
        db_url,
        connect_args={"check_same_thread": False, "timeout": 30},
    )

    @event.listens_for(engine, "connect")
    def set_sqlite_pragma(dbapi_connection, connection_record):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA journal_mode=WAL")
        cursor.execute("PRAGMA synchronous=NORMAL")
        cursor.execute("PRAGMA cache_size=10000")
        cursor.execute("PRAGMA busy_timeout=5000")
        cursor.close()
else:
    # High-performance, high-concurrency production PostgreSQL connection pool (BLK-07)
    engine = create_engine(
        db_url,
        pool_size=20,
        max_overflow=10,
        pool_timeout=30,
        pool_recycle=1800,
        pool_pre_ping=True,
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db() -> None:
    # Ensure all models are registered on Base before create_all
    try:
        from .models.career_profile import CareerProfile, CareerDNAVersion, CareerEventLog
        from .models.career_graph import (
            SkillNode, SkillEvidence, SkillRelationship, TransferableSkillMapping,
            ProjectNode, ExperienceNode, CareerIntentNode, TargetRoleKnowledge, NextBestActionRecord
        )
        from .models.career_decision import (
            CareerDecisionAction, CareerBottleneckRecord,
            RecommendationHistoryRecord, CareerStateSnapshot
        )
        from .models.interview import (
            InterviewReport, InterviewSession, InterviewQuestion,
            QuestionAttempt, AnswerEvaluation, QuestionRelationship,
            InterviewWeakness, InterviewStrength, InterviewFeedback,
        )
        from .models.user import User
        from .models.payment import Payment, PaymentConfig, PaymentAuditLog, Subscription
        from .models.career_intelligence_system import (
            PassportEvidence, CareerPassportConfig, CareerMission, CareerTwinTarget, TailoringSessionRecord
        )
        from .models.notification import (
            Notification, NotificationDelivery, NotificationPreference, PushSubscription
        )
        from .models.recommendation import (
            RecommendationItem, RecommendationFeedback, RecommendationPreferences
        )
        from .models.helix import (
            HelixConversation, HelixMessageRecord, HelixToolAudit
        )
        from .models.master_profile import (
            UserMasterProfile, UserEducation, UserSkill, UserExperience,
            UserProject, UserCertification, UserPreference,
            OnboardingProgress, ProfileChangeLog,
        )
        from .models.cookie_consent import (
            CookiePolicyConfig, CookieConsentRecord, CookieConfigAuditLog,
            get_default_cookie_categories, DEFAULT_POLICY_VERSION,
            DEFAULT_CONSENT_SCHEMA_VERSION, DEFAULT_EXPIRATION_DAYS,
        )
        from .models.template_catalog import (
            TemplateCatalogItem, UserTemplateFavorite,
            UserTemplateRecent, UserTemplateDocument,
        )
        from .models.resume import (
            Resume,
            ResumeVersion,
            ResumeAnalysis,
            ResumePolishHistory,
            BuilderATSReportHistory,
        )
        from .models.career_activity import (
            CareerActivityEvent, JobAlertPreference, LearningRoadmapState,
        )
        from .models.email_log import (
            EmailLog, EmailSuppression, EmailWebhookEvent,
        )
    except Exception as import_err:
        print(f"[DB Init Notice] Model pre-import: {import_err}")

    # 1. Create any missing tables (payments, payment_config, subscriptions, career_dna_versions, audit logs, etc.)
    Base.metadata.create_all(bind=engine)

    # 1b. Ensure default payment_config row exists with active QR settings
    try:
        from .models.payment import PaymentConfig
        import os
        with SessionLocal() as db_session:
            cfg = db_session.query(PaymentConfig).filter_by(key="default").first()
            default_qr = os.getenv("PAYMENT_QR_IMAGE_URL", "/images/hirevix_upi_qr.png")
            default_upi = os.getenv("UPI_ID", "zevkapil@axl").strip()
            default_payee = os.getenv("PAYMENT_BUSINESS_NAME", "KAPIL DEV C").strip()
            if not cfg:
                cfg = PaymentConfig(
                    key="default",
                    payee_name=default_payee,
                    upi_id=default_upi,
                    qr_image_url=default_qr,
                    currency="INR",
                    is_active=True,
                    instructions="Scan the official UPI QR code with any UPI app (Google Pay, PhonePe, Paytm, BHIM) and enter the exact amount. Copy and paste the 12-digit UTR transaction reference number and upload the screenshot receipt below.",
                    support_email="support@hirevix.ai",
                )
                db_session.add(cfg)
                db_session.commit()
                print(f"[DB Init] Bootstrapped default payment_config: UPI={default_upi}, Payee={default_payee}, QR={default_qr}")
            elif not cfg.qr_image_url:
                cfg.qr_image_url = default_qr
                db_session.commit()
                print(f"[DB Init] Synced payment_config.qr_image_url to {default_qr}")
    except Exception as cfg_init_err:
        print(f"[DB Init Notice] PaymentConfig bootstrap: {cfg_init_err}")

    # 1c. Ensure default cookie_policy_config row exists
    try:
        from .models.cookie_consent import (
            CookiePolicyConfig,
            get_default_cookie_categories,
            DEFAULT_POLICY_VERSION,
            DEFAULT_CONSENT_SCHEMA_VERSION,
            DEFAULT_EXPIRATION_DAYS,
        )
        with SessionLocal() as db_session:
            cookie_cfg = db_session.query(CookiePolicyConfig).filter_by(key="default").first()
            if not cookie_cfg:
                cookie_cfg = CookiePolicyConfig(
                    key="default",
                    policy_version=DEFAULT_POLICY_VERSION,
                    consent_version=DEFAULT_CONSENT_SCHEMA_VERSION,
                    expiration_days=DEFAULT_EXPIRATION_DAYS,
                    categories_config=get_default_cookie_categories(),
                    updated_by="system",
                )
                db_session.add(cookie_cfg)
                db_session.commit()
                print(f"[DB Init] Bootstrapped default cookie_policy_config v{DEFAULT_POLICY_VERSION}")
    except Exception as cookie_init_err:
        print(f"[DB Init Notice] CookiePolicyConfig bootstrap: {cookie_init_err}")

    # 1d. Seed 110+ template catalog idempotently without touching user records
    try:
        from .services.template_catalog_service import TemplateCatalogService
        with SessionLocal() as db_session:
            inserted = TemplateCatalogService.seed_catalog(db_session)
            if inserted > 0:
                print(f"[DB Init] Seeded {inserted} template catalog entries.")
    except Exception as tpl_init_err:
        print(f"[DB Init Notice] TemplateCatalog seed: {tpl_init_err}")

    # 2. Schema migration check: ensure 'role' column exists on 'users' table
    try:
        from sqlalchemy import inspect, text
        inspector = inspect(engine)
        if "users" in inspector.get_table_names():
            columns = [c["name"] for c in inspector.get_columns("users")]
            if "role" not in columns:
                with engine.connect() as conn:
                    conn.execute(text("ALTER TABLE users ADD COLUMN role VARCHAR DEFAULT 'user'"))
                    conn.commit()
                print("[DB Migration] Added 'role' column to 'users' table.")
            if "firebase_uid" not in columns:
                with engine.connect() as conn:
                    conn.execute(text("ALTER TABLE users ADD COLUMN firebase_uid VARCHAR"))
                    try:
                        conn.execute(text("CREATE UNIQUE INDEX IF NOT EXISTS ix_users_firebase_uid ON users(firebase_uid)"))
                    except Exception:
                        pass
                    conn.commit()
                print("[DB Migration] Added 'firebase_uid' column to 'users' table.")

        # 3. Schema migration check for career_profiles V2.0 / V7.0
        if "career_profiles" in inspector.get_table_names():
            from .models.career_profile import CareerProfile
            existing_cols = {c["name"] for c in inspector.get_columns("career_profiles")}
            with engine.connect() as conn:
                for col in CareerProfile.__table__.columns:
                    if col.name not in existing_cols:
                        col_type = "TEXT"
                        if str(col.type).startswith("INTEGER"):
                            col_type = "INTEGER"
                        elif str(col.type).startswith("FLOAT"):
                            col_type = "FLOAT DEFAULT 0.0"
                        elif str(col.type).startswith("BOOLEAN"):
                            col_type = "BOOLEAN DEFAULT 1"
                        elif str(col.type).startswith("JSON"):
                            col_type = "JSON"
                        elif str(col.type).startswith("DATETIME"):
                            col_type = "DATETIME"
                        try:
                            conn.execute(text(f"ALTER TABLE career_profiles ADD COLUMN {col.name} {col_type}"))
                            conn.commit()
                            print(f"[DB Migration] Added missing column '{col.name}' to 'career_profiles'.")
                        except Exception as add_err:
                            print(f"[DB Migration Notice] col '{col.name}': {add_err}")

        # 4. Schema migration check for resumes table pipeline columns
        if "resumes" in inspector.get_table_names():
            from .models.resume import Resume
            existing_resume_cols = {c["name"] for c in inspector.get_columns("resumes")}
            with engine.connect() as conn:
                for col in Resume.__table__.columns:
                    if col.name not in existing_resume_cols:
                        col_type = "TEXT"
                        if str(col.type).startswith("INTEGER"):
                            col_type = "INTEGER"
                        elif str(col.type).startswith("FLOAT"):
                            col_type = "FLOAT"
                        elif str(col.type).startswith("BOOLEAN"):
                            col_type = "BOOLEAN DEFAULT 0"
                        elif str(col.type).startswith("JSON"):
                            col_type = "JSON"
                        elif str(col.type).startswith("DATETIME"):
                            col_type = "DATETIME"
                        elif col.name == "pipeline_status":
                            col_type = "VARCHAR(30) DEFAULT 'UPLOADED'"
                        try:
                            conn.execute(text(f"ALTER TABLE resumes ADD COLUMN {col.name} {col_type}"))
                            conn.commit()
                            print(f"[DB Migration] Added missing column '{col.name}' to 'resumes'.")
                        except Exception as add_err:
                            print(f"[DB Migration Notice] resumes col '{col.name}': {add_err}")

        # 5. Schema migration check for resume_analyses table
        if "resume_analyses" in inspector.get_table_names():
            from .models.resume import ResumeAnalysis
            existing_analysis_cols = {c["name"] for c in inspector.get_columns("resume_analyses")}
            with engine.connect() as conn:
                for col in ResumeAnalysis.__table__.columns:
                    if col.name not in existing_analysis_cols:
                        col_type = "TEXT"
                        if str(col.type).startswith("INTEGER"):
                            col_type = "INTEGER"
                        elif str(col.type).startswith("FLOAT"):
                            col_type = "FLOAT DEFAULT 0.0"
                        elif str(col.type).startswith("BOOLEAN"):
                            col_type = "BOOLEAN DEFAULT 0"
                        elif str(col.type).startswith("JSON"):
                            col_type = "JSON"
                        elif str(col.type).startswith("DATETIME"):
                            col_type = "DATETIME"
                        elif str(col.type).startswith("VARCHAR") or str(col.type).startswith("String"):
                            col_type = "VARCHAR(64)"
                        try:
                            conn.execute(text(f"ALTER TABLE resume_analyses ADD COLUMN {col.name} {col_type}"))
                            conn.commit()
                            print(f"[DB Migration] Added missing column '{col.name}' to 'resume_analyses'.")
                        except Exception as add_err:
                            print(f"[DB Migration Notice] resume_analyses col '{col.name}': {add_err}")

        # 5b. Schema migration check for payments, subscriptions, interview tables, audit_events, job_applications & career_goals
        from .models.payment import Payment, Subscription
        from .models.interview import InterviewSession, InterviewWeakness, InterviewStrength, InterviewQuestion
        from .models.telemetry import AuditEvent
        from .models.application import JobApplication
        from .models.career_profile import CareerGoal
        from .models.master_profile import UserMasterProfile
        for tbl_name, model_cls in (
            ("payments", Payment),
            ("subscriptions", Subscription),
            ("interview_questions", InterviewQuestion),
            ("interview_sessions", InterviewSession),
            ("interview_weaknesses", InterviewWeakness),
            ("interview_strengths", InterviewStrength),
            ("audit_events", AuditEvent),
            ("job_applications", JobApplication),
            ("career_goals", CareerGoal),
            ("user_profiles", UserMasterProfile),
        ):
            if tbl_name in inspector.get_table_names():
                existing_tbl_cols = {c["name"] for c in inspector.get_columns(tbl_name)}
                with engine.connect() as conn:
                    for col in model_cls.__table__.columns:
                        if col.name not in existing_tbl_cols:
                            col_type = "TEXT"
                            if str(col.type).startswith("INTEGER"):
                                col_type = "INTEGER DEFAULT 1" if col.name == "seats" else "INTEGER"
                            elif str(col.type).startswith("FLOAT"):
                                col_type = "FLOAT DEFAULT 0.0"
                            elif str(col.type).startswith("BOOLEAN"):
                                col_type = "BOOLEAN DEFAULT 0"
                            elif str(col.type).startswith("JSON"):
                                col_type = "JSON"
                            elif str(col.type).startswith("DATETIME"):
                                col_type = "DATETIME"
                            elif str(col.type).startswith("VARCHAR") or str(col.type).startswith("String"):
                                col_type = "VARCHAR(128)"
                            try:
                                conn.execute(text(f"ALTER TABLE {tbl_name} ADD COLUMN {col.name} {col_type}"))
                                conn.commit()
                                print(f"[DB Migration] Added missing column '{col.name}' to '{tbl_name}'.")
                            except Exception as add_err:
                                print(f"[DB Migration Notice] {tbl_name} col '{col.name}': {add_err}")

        # 6. Performance Index Synchronization (High-Speed B-Tree Lookups)
        index_definitions = [
            ("resume_analyses", "analysis_id", "ix_resume_analyses_analysis_id"),
            ("resume_analyses", "user_id", "ix_resume_analyses_user_id"),
            ("resume_analyses", "resume_id", "ix_resume_analyses_resume_id"),
            ("resume_analyses", "created_at", "ix_resume_analyses_created_at"),
            ("resumes", "status", "ix_resumes_status"),
            ("resumes", "created_at", "ix_resumes_created_at"),
            ("applications", "resume_id", "ix_applications_resume_id"),
            ("applications", "role", "ix_applications_role"),
            ("applications", "created_at", "ix_applications_created_at"),
            ("ats_results", "created_at", "ix_ats_results_created_at"),
            ("badges", "user_id", "ix_badges_user_id"),
            ("interviews", "user_id", "ix_interviews_user_id"),
            ("interviews", "created_at", "ix_interviews_created_at"),
            ("interview_sessions", "status", "ix_interview_sessions_status"),
            ("interview_sessions", "created_at", "ix_interview_sessions_created_at"),
            ("interview_questions", "created_at", "ix_interview_questions_created_at"),
            ("interview_topics", "category", "ix_interview_topics_category"),
            ("interview_topics", "status", "ix_interview_topics_status"),
            ("interview_topics", "created_at", "ix_interview_topics_created_at"),
            ("interview_strengths", "category", "ix_interview_strengths_category"),
            ("interview_weaknesses", "category", "ix_interview_weaknesses_category"),
            ("decision_bottlenecks", "status", "ix_decision_bottlenecks_status"),
            ("decision_bottlenecks", "created_at", "ix_decision_bottlenecks_created_at"),
            ("decision_actions", "created_at", "ix_decision_actions_created_at"),
            ("decision_career_states", "created_at", "ix_decision_career_states_created_at"),
            ("graph_skills", "category", "ix_graph_skills_category"),
            ("graph_skills", "created_at", "ix_graph_skills_created_at"),
            ("graph_skill_relationships", "created_at", "ix_graph_skill_relationships_created_at"),
            ("graph_career_intents", "role", "ix_graph_career_intents_role"),
            ("graph_career_intents", "created_at", "ix_graph_career_intents_created_at"),
            ("graph_experiences", "role", "ix_graph_experiences_role"),
            ("graph_experiences", "created_at", "ix_graph_experiences_created_at"),
            ("graph_projects", "role", "ix_graph_projects_role"),
            ("graph_projects", "created_at", "ix_graph_projects_created_at"),
            ("graph_next_best_actions", "status", "ix_graph_next_best_actions_status"),
            ("graph_next_best_actions", "created_at", "ix_graph_next_best_actions_created_at"),
            ("job_applications", "role", "ix_job_applications_role"),
            ("job_applications", "created_at", "ix_job_applications_created_at"),
            ("job_matches", "created_at", "ix_job_matches_created_at"),
            ("learning_resources", "created_at", "ix_learning_resources_created_at"),
            ("saved_interview_questions", "created_at", "ix_saved_interview_questions_created_at"),
            ("tailoring_sessions", "role", "ix_tailoring_sessions_role"),
            ("tailoring_sessions", "created_at", "ix_tailoring_sessions_created_at"),
            ("user_learning_progress", "created_at", "ix_user_learning_progress_created_at"),
            ("users", "role", "ix_users_role"),
            ("users", "created_at", "ix_users_created_at"),
            ("otp_codes", "user_id", "ix_otp_codes_user_id"),
            ("otp_codes", "created_at", "ix_otp_codes_created_at"),
            ("subscriptions", "created_at", "ix_subscriptions_created_at"),
            ("career_goals", "status", "ix_career_goals_status"),
            ("career_goals", "created_at", "ix_career_goals_created_at"),
        ]

        with engine.connect() as conn:
            existing_tables = set(inspector.get_table_names())
            for tbl, col, idx_name in index_definitions:
                if tbl in existing_tables:
                    try:
                        conn.execute(text(f"CREATE INDEX IF NOT EXISTS {idx_name} ON {tbl} ({col})"))
                    except Exception as idx_err:
                        pass
            conn.commit()
            print("[DB Migration] Verified and applied high-performance database indexes.")
    except Exception as e:
        print(f"[DB Migration Notice]: {e}")


