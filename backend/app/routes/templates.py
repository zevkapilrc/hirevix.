"""
Hirevix Templates Ecosystem API Router (/api/v1/templates & /api/templates)
Serves the 110+ template catalog, user favorites, recently viewed history,
saved customizable documents, Pro entitlement verification, and AI Core personalization.
"""

import uuid
from datetime import datetime
from typing import Any, Dict, Optional

from fastapi import APIRouter, Depends, Header, HTTPException, Query, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..core.auth_resolver import get_current_authenticated_user
from ..core.entitlements import get_user_subscription_status, resolve_user_from_request
from ..database import get_db
from ..models.template_catalog import (
    TemplateCatalogItem,
    UserTemplateDocument,
    UserTemplateFavorite,
    UserTemplateRecent,
)
from ..models.user import User
from ..services.template_catalog_service import TemplateCatalogService

router = APIRouter()


class SaveTemplateDocumentRequest(BaseModel):
    id: Optional[str] = None
    template_id: str = Field(..., min_length=1, max_length=120)
    category: str = Field(..., min_length=1, max_length=40)
    title: str = Field(..., min_length=1, max_length=200)
    content_json: Dict[str, Any] = Field(default_factory=dict)
    style_json: Dict[str, Any] = Field(default_factory=dict)


class PersonalizeTemplateRequest(BaseModel):
    action: str = Field(default="cover_letter")
    template_id: str = Field(..., min_length=1)
    target_role: str = ""
    company_name: str = ""
    tone: str = "professional"
    custom_notes: str = ""
    job_description: str = ""
    profile_context: Optional[Dict[str, Any]] = None


@router.get("/catalog")
def get_template_catalog(
    category: Optional[str] = Query(None),
    industry: Optional[str] = Query(None),
    experience_level: Optional[str] = Query(None),
    design_style: Optional[str] = Query(None),
    ats_compatible: Optional[bool] = Query(None),
    tier: Optional[str] = Query(None),
    q: Optional[str] = Query(None),
    sort: str = Query("popular"),
    page: int = Query(1, ge=1),
    page_size: int = Query(140, ge=1, le=200),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = resolve_user_from_request(db, authorization)
    return TemplateCatalogService.list_catalog(
        db=db,
        category=category,
        industry=industry,
        experience_level=experience_level,
        design_style=design_style,
        ats_compatible=ats_compatible,
        tier=tier,
        q=q,
        sort=sort,
        page=page,
        page_size=page_size,
        user_id=user.id if user else None,
    )


@router.get("/catalog/{template_id}")
def get_template_detail(
    template_id: str,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db),
):
    user = resolve_user_from_request(db, authorization)
    if db.query(TemplateCatalogItem.id).count() == 0:
        TemplateCatalogService.seed_catalog(db)

    item = db.query(TemplateCatalogItem).filter_by(id=template_id).first()
    if not item:
        raise HTTPException(status_code=404, detail=f"Template '{template_id}' not found")

    is_pro_user = False
    if user:
        sub_info = get_user_subscription_status(db, user)
        is_pro_user = bool(sub_info.get("is_pro"))
        recent = db.query(UserTemplateRecent).filter_by(user_id=user.id, template_id=item.id).first()
        if recent:
            recent.viewed_at = datetime.utcnow()
        else:
            db.add(UserTemplateRecent(user_id=user.id, template_id=item.id))
        db.commit()

    payload = item.to_dict()
    payload["has_access"] = (not item.is_pro) or is_pro_user
    return payload


@router.get("/favorites")
def list_favorite_templates(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    rows = db.query(UserTemplateFavorite).filter_by(user_id=user.id).all()
    return {"favorite_ids": [r.template_id for r in rows]}


@router.post("/favorites/{template_id}")
def toggle_favorite_template(
    template_id: str,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    existing = db.query(UserTemplateFavorite).filter_by(user_id=user.id, template_id=template_id).first()
    if existing:
        db.delete(existing)
        db.commit()
        return {"template_id": template_id, "favorited": False}
    db.add(UserTemplateFavorite(user_id=user.id, template_id=template_id))
    db.commit()
    return {"template_id": template_id, "favorited": True}


@router.get("/recent")
def list_recent_templates(
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    rows = (
        db.query(UserTemplateRecent)
        .filter_by(user_id=user.id)
        .order_by(UserTemplateRecent.viewed_at.desc())
        .limit(20)
        .all()
    )
    return {"recent_ids": [r.template_id for r in rows]}


@router.post("/recent/{template_id}")
def record_recent_template(
    template_id: str,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    existing = db.query(UserTemplateRecent).filter_by(user_id=user.id, template_id=template_id).first()
    if existing:
        existing.viewed_at = datetime.utcnow()
    else:
        db.add(UserTemplateRecent(user_id=user.id, template_id=template_id))
    db.commit()
    return {"template_id": template_id, "recorded": True}


@router.get("/documents")
def list_saved_template_documents(
    category: Optional[str] = Query(None),
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    q = db.query(UserTemplateDocument).filter_by(user_id=user.id)
    if category:
        q = q.filter(UserTemplateDocument.category == category)
    docs = q.order_by(UserTemplateDocument.updated_at.desc()).all()
    return {"documents": [d.to_dict() for d in docs]}


@router.post("/documents")
def save_template_document(
    payload: SaveTemplateDocumentRequest,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    # Enforce backend Pro entitlement check when saving a Pro-exclusive template
    cat_item = db.query(TemplateCatalogItem).filter_by(id=payload.template_id).first()
    if cat_item and cat_item.is_pro:
        sub_info = get_user_subscription_status(db, user)
        if not sub_info.get("is_pro"):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Pro subscription is required to save edits on Pro templates.",
            )

    doc_id = payload.id or f"tdoc-{uuid.uuid4().hex[:12]}"
    existing = db.query(UserTemplateDocument).filter_by(id=doc_id, user_id=user.id).first()
    if existing:
        existing.template_id = payload.template_id
        existing.category = payload.category
        existing.title = payload.title
        existing.content_json = payload.content_json
        existing.style_json = payload.style_json
        existing.updated_at = datetime.utcnow()
        db.commit()
        db.refresh(existing)
        return existing.to_dict()

    doc = UserTemplateDocument(
        id=doc_id,
        user_id=user.id,
        template_id=payload.template_id,
        category=payload.category,
        title=payload.title,
        content_json=payload.content_json,
        style_json=payload.style_json,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc.to_dict()


@router.post("/ai/personalize")
async def personalize_template_content(
    payload: PersonalizeTemplateRequest,
    user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    return await TemplateCatalogService.personalize_with_ai(
        db=db,
        user_id=user.id,
        action=payload.action,
        template_id=payload.template_id,
        target_role=payload.target_role,
        company_name=payload.company_name,
        tone=payload.tone,
        custom_notes=payload.custom_notes,
        job_description=payload.job_description,
        profile_context=payload.profile_context,
    )
