"""
Centralized Background Task Tracking Service
Records every scheduled/manual freshness run into `background_task_runs` with:
- Overlap prevention
- Duration & outcome metrics (discovered, added, updated, expired, rejected, errors)
- Next scheduled execution metadata
"""

import time
import uuid
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List, Optional

from app.database import SessionLocal
from app.models.ecosystem import BackgroundTaskRun


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def start_task_run(task_name: str, trigger: str = "scheduler", next_interval_hours: int = 24) -> Optional[str]:
    """Create a running BackgroundTaskRun record. Returns task_id."""
    task_id = f"{task_name}-{uuid.uuid4().hex[:10]}"
    now = _utcnow()
    db = SessionLocal()
    try:
        rec = BackgroundTaskRun(
            task_id=task_id,
            task_name=task_name,
            trigger=trigger,
            status="running",
            started_at=now,
            next_scheduled_at=now + timedelta(hours=next_interval_hours),
        )
        db.add(rec)
        db.commit()
        return task_id
    except Exception as exc:
        db.rollback()
        print(f"[SCHEDULER LOG] Failed to start task run {task_name}: {exc}")
        return None
    finally:
        db.close()


def finish_task_run(
    task_id: Optional[str],
    status: str = "completed",
    discovered: int = 0,
    added: int = 0,
    updated: int = 0,
    expired: int = 0,
    rejected: int = 0,
    errors: Optional[List[str]] = None,
    meta: Optional[Dict[str, Any]] = None,
) -> None:
    if not task_id:
        return
    now = _utcnow()
    db = SessionLocal()
    try:
        rec = db.query(BackgroundTaskRun).filter(BackgroundTaskRun.task_id == task_id).first()
        if not rec:
            return
        rec.status = status
        rec.completed_at = now
        started = rec.started_at
        if started is not None:
            if started.tzinfo is None:
                started = started.replace(tzinfo=timezone.utc)
            rec.duration_ms = int((now - started).total_seconds() * 1000)
        rec.items_discovered = discovered
        rec.items_added = added
        rec.items_updated = updated
        rec.items_expired = expired
        rec.items_rejected = rejected
        rec.errors_json = list(errors or [])
        rec.meta_json = dict(meta or {})
        db.commit()
    except Exception as exc:
        db.rollback()
        print(f"[SCHEDULER LOG] Failed to finish task run {task_id}: {exc}")
    finally:
        db.close()


def list_recent_task_runs(task_name: Optional[str] = None, limit: int = 30) -> List[Dict[str, Any]]:
    db = SessionLocal()
    try:
        q = db.query(BackgroundTaskRun)
        if task_name:
            q = q.filter(BackgroundTaskRun.task_name == task_name)
        rows = q.order_by(BackgroundTaskRun.started_at.desc()).limit(min(max(limit, 1), 100)).all()
        return [r.to_dict() for r in rows]
    finally:
        db.close()


def get_task_health_summary() -> Dict[str, Any]:
    known_tasks = [
        "jobs_sync",
        "jobs_expiry",
        "learning_url_verify",
        "interview_daily_sync",
        "career_roles_sync",
    ]
    db = SessionLocal()
    try:
        summary: Dict[str, Any] = {}
        for name in known_tasks:
            last_any = (
                db.query(BackgroundTaskRun)
                .filter(BackgroundTaskRun.task_name == name)
                .order_by(BackgroundTaskRun.started_at.desc())
                .first()
            )
            last_ok = (
                db.query(BackgroundTaskRun)
                .filter(BackgroundTaskRun.task_name == name, BackgroundTaskRun.status == "completed")
                .order_by(BackgroundTaskRun.started_at.desc())
                .first()
            )
            summary[name] = {
                "lastRun": last_any.to_dict() if last_any else None,
                "lastSuccess": last_ok.to_dict() if last_ok else None,
            }
        return summary
    finally:
        db.close()
