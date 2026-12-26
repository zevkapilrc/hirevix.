"""
Centralized Master User Profile & Onboarding API Routes.

Single authoritative backend router for:
- /api/v1/profile/* (master profile CRUD, feature projections, progressive patch, AI suggestions, export)
- /api/v1/onboarding/* (multi-step status, progress autosave, resume from last step, resume parsing preview)

All routes strictly enforce authentication via `get_current_authenticated_user`
and isolate every query/mutation to `user.id`.
"""

from __future__ import annotations

import hashlib
import os
from typing import Any, Dict, List, Optional

from fastapi import APIRouter, Body, Depends, File, Form, HTTPException, Query, UploadFile, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session

from ..core.auth_resolver import get_current_authenticated_user
from ..database import get_db
from ..models.resume import Resume
from ..models.user import User
from ..services import master_profile_service as mp_service
from ..services.parser.resume_parser import resume_parser

profile_router = APIRouter()
onboarding_router = APIRouter()

ALLOWED_RESUME_EXTENSIONS = {
    ".pdf",
    ".docx",
    ".doc",
    ".txt",
    ".rtf",
    ".odt",
}
MAX_UPLOAD_BYTES = 15 * 1024 * 1024


# ═══════════════════════════════════════════════════════════════════════
# MASTER PROFILE ROUTES (/api/v1/profile)
# ═══════════════════════════════════════════════════════════════════════


@profile_router.get("")
@profile_router.get("/")
def get_master_profile(
    projection: Optional[str] = Query(
        default=None,
        description=(
            "Optional feature projection scope: resume_builder | templates | jobs | "
            "interview | learning | career | ats_analyzer | copilot"
        ),
    ),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Returns either the full Master User Profile bundle or a scoped feature projection."""
    if projection:
        return {
            "status": "ok",
            "projection": projection,
            "data": mp_service.get_feature_projection(db, current_user, projection),
        }
    return {
        "status": "ok",
        "data": mp_service.get_full_profile_bundle(db, current_user),
    }


@profile_router.put("/personal")
def update_personal(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.update_personal_info(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.get("/education")
def list_education(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle["education"]}


@profile_router.post("/education", status_code=status.HTTP_201_CREATED)
def add_education(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_education(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.put("/education/{item_id}")
def update_education(
    item_id: int,
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_education(db, current_user, payload, item_id=item_id)
    return {"status": "ok", "data": bundle}


@profile_router.delete("/education/{item_id}")
def delete_education(
    item_id: int,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.delete_education(db, current_user, item_id)
    return {"status": "ok", "data": bundle}


@profile_router.get("/skills")
def list_skills(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle["skills"]}


@profile_router.post("/skills", status_code=status.HTTP_201_CREATED)
def add_skill(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_skill(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.put("/skills/{item_id}")
def update_skill(
    item_id: int,
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_skill(db, current_user, payload, item_id=item_id)
    return {"status": "ok", "data": bundle}


@profile_router.delete("/skills/{item_id}")
def delete_skill(
    item_id: int,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.delete_skill(db, current_user, item_id)
    return {"status": "ok", "data": bundle}


@profile_router.get("/experience")
def list_experience(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle["experience"]}


@profile_router.post("/experience", status_code=status.HTTP_201_CREATED)
def add_experience(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_experience(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.put("/experience/{item_id}")
def update_experience(
    item_id: int,
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_experience(db, current_user, payload, item_id=item_id)
    return {"status": "ok", "data": bundle}


@profile_router.delete("/experience/{item_id}")
def delete_experience(
    item_id: int,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.delete_experience(db, current_user, item_id)
    return {"status": "ok", "data": bundle}


@profile_router.get("/projects")
def list_projects(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle["projects"]}


@profile_router.post("/projects", status_code=status.HTTP_201_CREATED)
def add_project(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_project(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.put("/projects/{item_id}")
def update_project(
    item_id: int,
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_project(db, current_user, payload, item_id=item_id)
    return {"status": "ok", "data": bundle}


@profile_router.delete("/projects/{item_id}")
def delete_project(
    item_id: int,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.delete_project(db, current_user, item_id)
    return {"status": "ok", "data": bundle}


@profile_router.get("/certifications")
def list_certifications(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle["certifications"]}


@profile_router.post("/certifications", status_code=status.HTTP_201_CREATED)
def add_certification(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_certification(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.put("/certifications/{item_id}")
def update_certification(
    item_id: int,
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.upsert_certification(db, current_user, payload, item_id=item_id)
    return {"status": "ok", "data": bundle}


@profile_router.delete("/certifications/{item_id}")
def delete_certification(
    item_id: int,
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.delete_certification(db, current_user, item_id)
    return {"status": "ok", "data": bundle}


@profile_router.get("/preferences")
def get_preferences(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle["preferences"]}


@profile_router.put("/preferences")
def update_preferences(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.update_preferences(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.patch("/progressive")
def progressive_patch(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Lightweight incremental profile completion endpoint used inside product features."""
    bundle = mp_service.apply_progressive_patch(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.get("/completion")
def get_completion(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle["completion"]}


@profile_router.post("/ai-suggestions")
async def generate_ai_suggestions(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Proposes grounded, explicitly labeled AI suggestions without auto-saving."""
    res = await mp_service.generate_ai_profile_suggestions(db, current_user)
    return {"status": "ok", "data": res}


@profile_router.post("/ai-suggestions/confirm")
def confirm_ai_suggestions(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Persists only explicitly confirmed AI suggestions into Master Profile."""
    bundle = mp_service.confirm_ai_suggestions(db, current_user, payload)
    return {"status": "ok", "data": bundle}


@profile_router.get("/export")
def export_profile_json(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return JSONResponse(
        content=bundle,
        headers={
            "Content-Disposition": f'attachment; filename="hirevix-master-profile-{current_user.id}.json"'
        },
    )


@profile_router.post("/merge-preview")
def preview_profile_merge(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Returns non-destructive diff, conflict candidates, and deduplication counts."""
    res = mp_service.preview_profile_merge(db, current_user, payload)
    return {"status": "ok", "data": res}


@profile_router.post("/merge-apply")
def apply_profile_merge(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Applies conflict resolutions & deduplicated additions respecting source priority."""
    res = mp_service.apply_profile_merge(db, current_user, payload)
    return {"status": "ok", "data": res}


@profile_router.delete("/data")
def delete_all_profile_data(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """Deletes all Master Profile records, Career Profile data, and uploaded resume files."""
    res = mp_service.delete_all_user_profile_data(db, current_user)
    return {"status": "ok", "data": res}


# ═══════════════════════════════════════════════════════════════════════
# ONBOARDING ROUTES (/api/v1/onboarding)
# ═══════════════════════════════════════════════════════════════════════


@onboarding_router.get("/status")
def get_onboarding_status(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {
        "status": "ok",
        "onboarding_status": bundle["onboarding"]["onboarding_status"],
        "is_completed": bundle["onboarding"]["onboarding_status"] == "completed",
        "current_step": bundle["onboarding"]["current_step"],
        "completed_steps": bundle["onboarding"]["completed_steps"],
        "skipped_steps": bundle["onboarding"]["skipped_steps"],
        "completion_percentage": bundle["completion"]["percentage"],
    }


@onboarding_router.get("/progress")
def get_onboarding_progress(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.get_full_profile_bundle(db, current_user)
    return {"status": "ok", "data": bundle}


@onboarding_router.put("/step")
def save_onboarding_step(
    payload: Dict[str, Any] = Body(...),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    raw_step = payload.get("step")
    if raw_step is None:
        raise HTTPException(status_code=422, detail="step integer is required.")
    try:
        step = int(raw_step)
    except (TypeError, ValueError):
        raise HTTPException(status_code=422, detail="step must be an integer.")
    if step < 0 or step > 9:
        raise HTTPException(status_code=422, detail="step must be between 0 and 9.")

    data = payload.get("data")
    if data is None:
        data = {}
    if not isinstance(data, dict):
        raise HTTPException(status_code=422, detail="data must be an object.")

    mark_completed = bool(payload.get("mark_completed", True))
    skipped = bool(payload.get("skipped", False))

    bundle = mp_service.save_onboarding_step(
        db=db,
        user=current_user,
        step=step,
        data=data,
        mark_completed=mark_completed,
        skipped=skipped,
    )
    return {"status": "ok", "data": bundle}


@onboarding_router.post("/complete")
def complete_onboarding(
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    bundle = mp_service.complete_onboarding(db, current_user)
    return {"status": "ok", "data": bundle}


@onboarding_router.post("/parse-resume")
async def parse_onboarding_resume(
    file: UploadFile = File(...),
    consent: bool = Form(True),
    current_user: User = Depends(get_current_authenticated_user),
    db: Session = Depends(get_db),
):
    """
    Safely parses an uploaded resume using Hirevix's existing ResumeParser pipeline,
    persists a separate uploaded Resume record (never modifying generated resumes),
    and returns extracted preview candidates requiring explicit user confirmation.
    """
    if not consent:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Explicit user consent is required before parsing and storing your uploaded resume.",
        )
    filename = file.filename or "resume.pdf"
    ext = os.path.splitext(filename)[1].lower()
    if ext not in ALLOWED_RESUME_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail=f"Unsupported file type '{ext}'. Allowed: {', '.join(sorted(ALLOWED_RESUME_EXTENSIONS))}",
        )

    file_bytes = await file.read()
    if not file_bytes:
        raise HTTPException(status_code=422, detail="Uploaded file is empty.")
    if len(file_bytes) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=413,
            detail="Resume file exceeds maximum allowed size of 15MB.",
        )

    parsed = resume_parser.parse(file_bytes, filename=filename)
    file_hash = parsed.get("file_hash") or hashlib.sha256(file_bytes).hexdigest()
    raw_text = parsed.get("text") or ""

    # Store strictly as a separate uploaded Resume artifact scoped to current_user
    existing = (
        db.query(Resume)
        .filter(Resume.user_id == current_user.id, Resume.file_hash == file_hash)
        .first()
    )
    if not existing:
        existing = Resume(
            user_id=current_user.id,
            filename=filename,
            original_filename=filename,
            file_hash=file_hash,
            file_size=len(file_bytes),
            file_type=ext.lstrip(".") or "pdf",
            status="parsed",
            raw_text=raw_text,
            parsed_data=parsed.get("sections") or {},
            contact_info=parsed.get("contact") or {},
            meta_data={"source": "onboarding_upload", "word_count": len(raw_text.split())},
            pipeline_status="PARSED",
            extraction_confidence=float(parsed.get("parsability_confidence", 0.0)),
            structured_extraction={
                "contact": parsed.get("contact") or {},
                "skills": parsed.get("extracted_skills") or {},
                "sections": list((parsed.get("sections") or {}).keys()),
            },
        )
        db.add(existing)
        db.commit()
        db.refresh(existing)

    # Flatten extracted skills cleanly as unconfirmed preview candidates
    extracted_skills_dict = parsed.get("extracted_skills") or {}
    skill_candidates: List[Dict[str, str]] = []
    seen = set()
    for category, items in extracted_skills_dict.items():
        if not isinstance(items, list):
            continue
        mapped_cat = "soft" if category == "soft_skills" else category
        for item in items:
            s = str(item).strip()
            if s and s.lower() not in seen:
                seen.add(s.lower())
                skill_candidates.append(
                    {
                        "skill_name": s,
                        "skill_category": mapped_cat,
                        "proficiency_level": "intermediate",
                    }
                )

    contact = parsed.get("contact") or {}
    sections = parsed.get("sections") or {}

    return {
        "status": "ok",
        "requires_confirmation": True,
        "uploaded_resume_id": existing.id,
        "filename": filename,
        "extraction_confidence": float(parsed.get("parsability_confidence", 0.0)),
        "preview": {
            "full_name": contact.get("name") or "",
            "email": contact.get("email") or "",
            "phone": contact.get("phone") or "",
            "skills": skill_candidates[:30],
            "summary_snippet": (sections.get("summary") or "")[:400],
            "detected_sections": [k for k, v in sections.items() if v],
        },
    }
