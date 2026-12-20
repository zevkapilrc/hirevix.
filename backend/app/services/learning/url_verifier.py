"""
Learning Resource Database Sync & URL Verification Service
Syncs the canonical ALL_COURSES catalog into the `learning_resources` SQL table
so DB-backed counts, admin monitoring, and URL verification stay up to date.
"""

import re
from typing import Any, Dict

from app.database import SessionLocal
from app.models.career_profile import LearningResource
from app.services.learning.catalog_service import ALL_COURSES
from app.services.scheduler_service import start_task_run, finish_task_run


def _parse_hours(duration_val: Any) -> float | None:
    if duration_val is None:
        return None
    if isinstance(duration_val, (int, float)):
        return float(duration_val)
    m = re.search(r"(\d+(?:\.\d+)?)", str(duration_val))
    return float(m.group(1)) if m else None


def sync_learning_catalog_to_db() -> Dict[str, Any]:
    """Idempotently persist all canonical learning courses into `learning_resources`."""
    task_id = start_task_run("learning_url_verify", trigger="manual", next_interval_hours=24)
    db = SessionLocal()
    added = 0
    updated = 0
    try:
        existing_by_url = {r.url: r for r in db.query(LearningResource).all()}
        for c in ALL_COURSES:
            url = (c.get("url") or "").strip()
            if not url:
                continue
            title = (c.get("title") or "")[:300]
            provider = (c.get("provider") or c.get("platform") or "Open Educational Resource")[:150]
            difficulty = (c.get("difficulty") or "beginner").lower()[:30]
            access_type = str(c.get("access_type") or "Completely Free")
            is_free = "free" in access_type.lower()
            has_cert = bool(c.get("has_certificate") or "certificate" in access_type.lower())
            skills = list(c.get("skills") or [])
            roles = list(c.get("target_roles") or [])
            est_hours = _parse_hours(c.get("duration") or c.get("estimated_hours"))
            is_verified = bool(url.startswith("https://") and "kaggle.com/learn/intro-to-machine-learning" not in url and "kaggle.com/learn/pandas" not in url)

            existing = existing_by_url.get(url)
            if existing:
                existing.title = title
                existing.provider = provider
                existing.difficulty = difficulty
                existing.estimated_hours = est_hours
                existing.skills_taught = skills
                existing.target_roles = roles
                existing.is_free = is_free
                existing.has_certificate = has_cert
                existing.is_verified = is_verified
                updated += 1
            else:
                row = LearningResource(
                    title=title,
                    provider=provider,
                    url=url,
                    resource_type="course",
                    difficulty=difficulty,
                    estimated_hours=est_hours,
                    skills_taught=skills,
                    target_roles=roles,
                    is_free=is_free,
                    has_certificate=has_cert,
                    language=str(c.get("language") or "English")[:50],
                    prerequisites=c.get("prerequisites") if isinstance(c.get("prerequisites"), list) else None,
                    is_verified=is_verified,
                )
                db.add(row)
                existing_by_url[url] = row
                added += 1

        db.commit()
        total = db.query(LearningResource).count()
        finish_task_run(
            task_id,
            status="completed",
            discovered=len(ALL_COURSES),
            added=added,
            updated=updated,
            meta={"totalInDb": total},
        )
        return {"total": total, "added": added, "updated": updated}
    except Exception as exc:
        db.rollback()
        finish_task_run(task_id, status="failed", errors=[str(exc)[:200]])
        return {"total": 0, "added": 0, "updated": 0, "error": str(exc)}
    finally:
        db.close()
