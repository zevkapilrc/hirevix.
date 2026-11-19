from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

from .config import get_settings


settings = get_settings()

db_url = settings.database_url
# SQLAlchemy 2.0+ requires 'postgresql://' instead of legacy 'postgres://'
if db_url.startswith("postgres://"):
    db_url = db_url.replace("postgres://", "postgresql://", 1)

if db_url.startswith("sqlite"):
    engine = create_engine(
        db_url,
        connect_args={"check_same_thread": False, "timeout": 30},
    )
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
            default_qr = os.getenv("PAYMENT_QR_IMAGE_URL", "/images/phonepe_qr_card.png")
            default_upi = os.getenv("UPI_ID", "zevkapil@ybl").strip()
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
    except Exception as e:
        print(f"[DB Migration Notice]: {e}")


