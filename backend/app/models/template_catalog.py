"""
SQLAlchemy models for the Hirevix 110+ Professional Template Ecosystem:
- TemplateCatalogItem: Master catalog (Resume, Cover Letter, Branding, Job Description)
- UserTemplateFavorite: User persisted template bookmarks
- UserTemplateRecent: Recently viewed/used templates per user
- UserTemplateDocument: Editable saved documents created from any template
"""

from datetime import datetime
from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Index,
    Integer,
    JSON,
    String,
    Text,
    UniqueConstraint,
)

from ..database import Base


class TemplateCatalogItem(Base):
    __tablename__ = "templates_catalog"

    id = Column(String(120), primary_key=True, index=True)
    slug = Column(String(140), unique=True, nullable=False, index=True)
    name = Column(String(180), nullable=False)
    category = Column(String(40), nullable=False, index=True)  # resume | cover-letter | branding | job-description
    subcategory = Column(String(80), nullable=True, index=True)
    description = Column(Text, nullable=False)
    industry = Column(String(120), nullable=False, index=True)
    experience_level = Column(String(60), nullable=False, index=True)  # student | entry | mid | senior | executive | all
    design_style = Column(String(60), nullable=False, index=True)      # classic | modern | minimal | executive | creative | academic
    ats_score = Column(Integer, nullable=True)                         # null when ATS does not apply (e.g. visual LinkedIn banner)
    is_ats_compatible = Column(Boolean, default=True, nullable=False, index=True)
    is_pro = Column(Boolean, default=False, nullable=False, index=True)
    popularity_score = Column(Integer, default=100, nullable=False)
    tags = Column(JSON, default=list)
    layout_config = Column(JSON, default=dict)
    typography_config = Column(JSON, default=dict)
    color_config = Column(JSON, default=dict)
    section_config = Column(JSON, default=dict)
    spacing_config = Column(JSON, default=dict)
    page_config = Column(JSON, default=dict)
    preview_config = Column(JSON, default=dict)
    export_config = Column(JSON, default=dict)
    content_seed = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "slug": self.slug,
            "name": self.name,
            "category": self.category,
            "subcategory": self.subcategory,
            "description": self.description,
            "industry": self.industry,
            "experience_level": self.experience_level,
            "design_style": self.design_style,
            "ats_score": self.ats_score,
            "is_ats_compatible": self.is_ats_compatible,
            "is_pro": self.is_pro,
            "popularity_score": self.popularity_score,
            "tags": self.tags or [],
            "layout_config": self.layout_config or {},
            "typography_config": self.typography_config or {},
            "color_config": self.color_config or {},
            "section_config": self.section_config or {},
            "spacing_config": self.spacing_config or {},
            "page_config": self.page_config or {},
            "preview_config": self.preview_config or {},
            "export_config": self.export_config or {},
            "content_seed": self.content_seed or {},
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class UserTemplateFavorite(Base):
    __tablename__ = "user_template_favorites"
    __table_args__ = (
        UniqueConstraint("user_id", "template_id", name="uq_user_template_fav"),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, nullable=False, index=True)
    template_id = Column(String(120), nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)


class UserTemplateRecent(Base):
    __tablename__ = "user_template_recents"
    __table_args__ = (
        UniqueConstraint("user_id", "template_id", name="uq_user_template_recent"),
    )

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, nullable=False, index=True)
    template_id = Column(String(120), nullable=False, index=True)
    viewed_at = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)


class UserTemplateDocument(Base):
    __tablename__ = "user_template_documents"
    __table_args__ = (
        Index("ix_user_template_docs_user_cat", "user_id", "category"),
    )

    id = Column(String(80), primary_key=True)
    user_id = Column(Integer, nullable=False, index=True)
    template_id = Column(String(120), nullable=False, index=True)
    category = Column(String(40), nullable=False, index=True)
    title = Column(String(200), nullable=False)
    content_json = Column(JSON, default=dict)
    style_json = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, nullable=False)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "user_id": self.user_id,
            "template_id": self.template_id,
            "category": self.category,
            "title": self.title,
            "content_json": self.content_json or {},
            "style_json": self.style_json or {},
            "created_at": self.created_at.isoformat() if self.created_at else None,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }
