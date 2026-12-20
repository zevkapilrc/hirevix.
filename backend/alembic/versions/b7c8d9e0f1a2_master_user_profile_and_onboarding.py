"""master_user_profile_and_onboarding

Revision ID: b7c8d9e0f1a2
Revises: a8b3c4d5e6f7
Create Date: 2026-12-13 23:20:00.000000

Safely creates centralized Master User Profile, Education, Skills, Experience,
Projects, Certifications, Preferences, Onboarding Progress, and Change Log tables
without touching or removing existing user or career records.
"""

from typing import Sequence, Union
from alembic import op
import sqlalchemy as sa


revision: str = "b7c8d9e0f1a2"
down_revision: Union[str, Sequence[str], None] = "a8b3c4d5e6f7"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing = set(inspector.get_table_names())

    from app.database import Base
    from app.models import master_profile  # noqa: F401

    target_tables = [
        table
        for table in Base.metadata.sorted_tables
        if table.name
        in {
            "user_profiles",
            "user_education",
            "user_skills",
            "user_experiences",
            "user_projects",
            "user_certifications",
            "user_preferences",
            "onboarding_progress",
            "profile_change_logs",
        }
        and table.name not in existing
    ]
    if target_tables:
        Base.metadata.create_all(bind=bind, tables=target_tables)


def downgrade() -> None:
    # Non-destructive downgrade: only remove tables if explicitly requested in clean dev teardown
    pass
