"""remove_organizations_module

Revision ID: a8b3c4d5e6f7
Revises: 011ed1e04243
Create Date: 2026-12-06 17:20:00.000000

Safely removes organization-exclusive tables (organization_memberships, organizations)
while preserving usage_records and audit_events for candidate telemetry and audit logs.
"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "a8b3c4d5e6f7"
down_revision: Union[str, Sequence[str], None] = "011ed1e04243"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Drop organization-exclusive tables safely while retaining telemetry tables."""
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_tables = set(inspector.get_table_names())

    if "organization_memberships" in existing_tables:
        op.drop_table("organization_memberships")
    if "organizations" in existing_tables:
        op.drop_table("organizations")

    if "usage_records" in existing_tables:
        cols = {c["name"] for c in inspector.get_columns("usage_records")}
        if "organization_id" in cols:
            with op.batch_alter_table("usage_records") as batch_op:
                batch_op.drop_column("organization_id")

    if "audit_events" in existing_tables:
        cols = {c["name"] for c in inspector.get_columns("audit_events")}
        if "organization_id" in cols:
            with op.batch_alter_table("audit_events") as batch_op:
                batch_op.drop_column("organization_id")


def downgrade() -> None:
    """Restore organizations and organization_memberships tables reversibly."""
    bind = op.get_bind()
    inspector = sa.inspect(bind)
    existing_tables = set(inspector.get_table_names())

    if "organizations" not in existing_tables:
        op.create_table(
            "organizations",
            sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
            sa.Column("name", sa.String(length=150), nullable=False),
            sa.Column("slug", sa.String(length=100), nullable=False),
            sa.Column("domain", sa.String(length=150), nullable=True),
            sa.Column("type", sa.String(length=50), nullable=True),
            sa.Column("subscription_tier", sa.String(length=50), nullable=True),
            sa.Column("monthly_token_quota", sa.Integer(), nullable=True),
            sa.Column("tokens_used_this_month", sa.Integer(), nullable=True),
            sa.Column("created_at", sa.DateTime(), nullable=True),
        )
        op.create_index(op.f("ix_organizations_slug"), "organizations", ["slug"], unique=True)

    if "organization_memberships" not in existing_tables:
        op.create_table(
            "organization_memberships",
            sa.Column("id", sa.Integer(), primary_key=True, nullable=False),
            sa.Column("user_id", sa.Integer(), sa.ForeignKey("users.id"), nullable=False),
            sa.Column("organization_id", sa.Integer(), sa.ForeignKey("organizations.id"), nullable=False),
            sa.Column("role", sa.String(length=50), nullable=True),
            sa.Column("joined_at", sa.DateTime(), nullable=True),
        )
