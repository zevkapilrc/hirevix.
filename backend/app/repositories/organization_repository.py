"""
Hirevix Organization & Multi-Tenant Repository.
Handles tenant lookup, membership validation, and usage quota updates.
"""

from typing import Optional, List
from sqlalchemy.orm import Session
from ..models.organization import Organization, OrganizationMembership, UsageRecord, AuditEvent
from .base_repository import BaseRepository


class OrganizationRepository(BaseRepository[Organization]):
    def __init__(self, db: Session):
        super().__init__(Organization, db)

    def get_by_slug(self, slug: str) -> Optional[Organization]:
        return self.db.query(Organization).filter(Organization.slug == slug).first()

    def get_user_organizations(self, user_id: int) -> List[Organization]:
        return (
            self.db.query(Organization)
            .join(OrganizationMembership, Organization.id == OrganizationMembership.organization_id)
            .filter(OrganizationMembership.user_id == user_id)
            .all()
        )

    def add_member(self, organization_id: int, user_id: int, role: str = "ORG_MEMBER", department: Optional[str] = None) -> OrganizationMembership:
        membership = OrganizationMembership(
            organization_id=organization_id,
            user_id=user_id,
            role=role,
            department=department
        )
        self.db.add(membership)
        self.db.commit()
        self.db.refresh(membership)
        return membership

    def log_audit_event(
        self,
        action: str,
        resource_type: str,
        resource_id: Optional[str] = None,
        user_id: Optional[int] = None,
        organization_id: Optional[int] = None,
        details: Optional[dict] = None,
        ip_address: Optional[str] = None,
    ) -> AuditEvent:
        event = AuditEvent(
            action=action,
            resource_type=resource_type,
            resource_id=resource_id,
            user_id=user_id,
            organization_id=organization_id,
            details=details,
            ip_address=ip_address,
        )
        self.db.add(event)
        self.db.commit()
        self.db.refresh(event)
        return event
