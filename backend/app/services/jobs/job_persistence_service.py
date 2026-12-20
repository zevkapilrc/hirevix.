"""
Persistent Job Listing Store (SQLAlchemy)
Stores normalized, deduplicated marketplace jobs across all providers in `job_listings`.
Enables sub-50ms DB-backed search, pagination, filtering, expiry checks, and real counts.
"""

import hashlib
import re
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List, Optional, Tuple

from sqlalchemy import func, or_
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models.ecosystem import JobListing
from .models import NormalizedJob


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def compute_job_content_hash(company: str, title: str, location: str, apply_url: str) -> str:
    """
    Distinct openings at the same company MUST remain separate.
    Includes normalized title, location, and apply URL path (not just company+title).
    """
    def _clean(s: str) -> str:
        return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()

    key = f"{_clean(company)}|{_clean(title)}|{_clean(location)}|{(apply_url or '').strip().lower()[:180]}"
    return hashlib.sha256(key.encode("utf-8")).hexdigest()


def upsert_jobs_to_db(jobs: List[NormalizedJob], db: Optional[Session] = None) -> Dict[str, int]:
    """
    Idempotently upsert normalized jobs into `job_listings`.
    Returns {"added": int, "updated": int, "skipped": int}.
    """
    if not jobs:
        return {"added": 0, "updated": 0, "skipped": 0}

    own_session = db is None
    if own_session:
        db = SessionLocal()

    added = 0
    updated = 0
    skipped = 0
    now = _utcnow()
    default_expiry = now + timedelta(days=30)

    try:
        # Prefetch existing rows by job_id and content_hash in batches
        job_ids = list({j.id for j in jobs if j.id})
        existing_by_id: Dict[str, JobListing] = {}
        for i in range(0, len(job_ids), 200):
            chunk = job_ids[i : i + 200]
            for row in db.query(JobListing).filter(JobListing.job_id.in_(chunk)).all():
                existing_by_id[row.job_id] = row

        seen_in_batch: set[str] = set()
        for j in jobs:
            if not j.id or not j.title or not j.applyUrl:
                skipped += 1
                continue
            if j.id in seen_in_batch:
                skipped += 1
                continue
            seen_in_batch.add(j.id)

            c_hash = compute_job_content_hash(j.company, j.title, j.location, j.applyUrl)
            existing = existing_by_id.get(j.id)

            if existing:
                existing.title = j.title[:300]
                existing.company = (j.company or "Confidential Employer")[:250]
                existing.description = j.description or existing.description
                existing.summary = (j.summary or "")[:1000]
                existing.location = (j.location or j.country or "India")[:250]
                existing.city = (j.city or None)[:120] if j.city else None
                existing.state = (j.state or None)[:120] if j.state else None
                existing.country = (j.country or "India")[:100]
                existing.employment_type = (j.employmentType or "Full-time")[:80]
                existing.experience_level = (j.experienceLevel or "Not specified")[:80]
                existing.work_mode = (j.workMode or "On-site")[:60]
                existing.salary_min = j.salaryMin
                existing.salary_max = j.salaryMax
                existing.salary_currency = (j.salaryCurrency or None)[:16] if j.salaryCurrency else None
                existing.salary_display = (j.salaryDisplay or "Not disclosed")[:120]
                existing.category = (j.category or "General")[:160]
                existing.industry = (j.industry or "Technology")[:160]
                existing.required_skills = list(j.requiredSkills or [])
                existing.apply_url = j.applyUrl
                existing.is_direct_apply = bool(j.isDirectApply)
                existing.posted_at = j.postedAt or existing.posted_at
                existing.last_verified_at = now
                existing.expires_at = default_expiry
                existing.is_active = True
                existing.sources_json = list(set((existing.sources_json or []) + (j.sources or [j.source])))
                existing.content_hash = c_hash
                updated += 1
            else:
                row = JobListing(
                    job_id=j.id[:200],
                    content_hash=c_hash,
                    source_provider=(j.source or "unknown")[:64],
                    sources_json=list(j.sources or [j.source]),
                    title=j.title[:300],
                    company=(j.company or "Confidential Employer")[:250],
                    description=j.description or "",
                    summary=(j.summary or (j.description[:280] if j.description else ""))[:1000],
                    location=(j.location or j.country or "India")[:250],
                    city=(j.city or None)[:120] if j.city else None,
                    state=(j.state or None)[:120] if j.state else None,
                    country=(j.country or "India")[:100],
                    employment_type=(j.employmentType or "Full-time")[:80],
                    experience_level=(j.experienceLevel or "Not specified")[:80],
                    work_mode=(j.workMode or "On-site")[:60],
                    salary_min=j.salaryMin,
                    salary_max=j.salaryMax,
                    salary_currency=(j.salaryCurrency or None)[:16] if j.salaryCurrency else None,
                    salary_display=(j.salaryDisplay or "Not disclosed")[:120],
                    category=(j.category or "General")[:160],
                    industry=(j.industry or "Technology")[:160],
                    required_skills=list(j.requiredSkills or []),
                    company_logo=j.companyLogo,
                    apply_url=j.applyUrl,
                    is_direct_apply=bool(j.isDirectApply),
                    posted_at=j.postedAt,
                    retrieved_at=now,
                    last_verified_at=now,
                    expires_at=default_expiry,
                    is_active=True,
                )
                db.add(row)
                existing_by_id[row.job_id] = row
                added += 1

        db.commit()
    except Exception as exc:
        db.rollback()
        print(f"[JOB STORE] Upsert failed: {exc}")
        return {"added": 0, "updated": 0, "skipped": len(jobs)}
    finally:
        if own_session:
            db.close()

    return {"added": added, "updated": updated, "skipped": skipped}


def expire_stale_jobs(stale_days: int = 45, db: Optional[Session] = None) -> int:
    """Mark jobs not verified within `stale_days` as inactive."""
    own_session = db is None
    if own_session:
        db = SessionLocal()
    cutoff = _utcnow() - timedelta(days=stale_days)
    try:
        count = (
            db.query(JobListing)
            .filter(JobListing.is_active == True, JobListing.last_verified_at < cutoff)  # noqa: E712
            .update({JobListing.is_active: False}, synchronize_session=False)
        )
        db.commit()
        return int(count or 0)
    except Exception as exc:
        db.rollback()
        print(f"[JOB STORE] Expiry check failed: {exc}")
        return 0
    finally:
        if own_session:
            db.close()


def query_jobs_from_db(
    query: str = "",
    location: str = "All",
    country: Optional[str] = None,
    remote_only: bool = False,
    work_mode: Optional[str] = None,
    employment_type: Optional[str] = None,
    experience_level: Optional[str] = None,
    salary_min: Optional[float] = None,
    category: Optional[str] = None,
    industry: Optional[str] = None,
    source: Optional[str] = None,
    sort: str = "newest",
    page: int = 1,
    limit: int = 20,
    category_keywords: Optional[List[str]] = None,
) -> Tuple[List[NormalizedJob], int, List[str], Dict[str, Any]]:
    """
    Fast server-side filtered & paginated query against `job_listings`.
    Returns: (jobs, total_matching, sources_list, provider_counts_dict)
    """
    db = SessionLocal()
    try:
        q = db.query(JobListing).filter(JobListing.is_active == True)  # noqa: E712

        # Natural language query cleanup: strip trailing "in <city>" if location already matches
        clean_q = (query or "").strip()
        if clean_q and clean_q.lower() not in ("all", ""):
            m = re.match(r"^(.*?)\s+in\s+([A-Za-z\s]+)$", clean_q, flags=re.IGNORECASE)
            if m and len(m.group(1).strip()) >= 2:
                loc_hint = m.group(2).strip()
                clean_q = m.group(1).strip()
                if not location or location.lower() in ("all", "all india", "all locations", "india", "worldwide"):
                    location = loc_hint

            tokens = [t for t in re.split(r"[\s,/+-]+", clean_q.lower()) if len(t) >= 2 and t not in ("in", "at", "for", "and", "the", "of")]
            for tok in tokens[:5]:
                like_pat = f"%{tok}%"
                q = q.filter(
                    or_(
                        JobListing.title.ilike(like_pat),
                        JobListing.company.ilike(like_pat),
                        JobListing.category.ilike(like_pat),
                        JobListing.industry.ilike(like_pat),
                        JobListing.description.ilike(like_pat),
                    )
                )

        if country and country.strip().lower() not in ("all", "worldwide", "global", ""):
            c_low = country.strip().lower()
            if c_low in ("india", "in"):
                # Include India jobs AND genuine worldwide remote jobs when remote requested
                if remote_only or (work_mode and work_mode.lower() == "remote"):
                    q = q.filter(
                        or_(
                            JobListing.country.ilike("%india%"),
                            JobListing.country.ilike("%worldwide%"),
                            JobListing.location.ilike("%india%"),
                            JobListing.location.ilike("%worldwide%"),
                        )
                    )
                else:
                    q = q.filter(
                        or_(
                            JobListing.country.ilike("%india%"),
                            JobListing.location.ilike("%india%"),
                        )
                    )
            else:
                q = q.filter(
                    or_(
                        JobListing.country.ilike(f"%{c_low}%"),
                        JobListing.location.ilike(f"%{c_low}%"),
                    )
                )

        if location and location.strip().lower() not in ("all", "all locations", "all india", "india", "worldwide", ""):
            loc_low = location.strip().lower()
            like_loc = f"%{loc_low}%"
            q = q.filter(
                or_(
                    JobListing.location.ilike(like_loc),
                    JobListing.city.ilike(like_loc),
                    JobListing.state.ilike(like_loc),
                )
            )

        if work_mode and work_mode.strip().lower() not in ("all", ""):
            q = q.filter(JobListing.work_mode.ilike(f"%{work_mode.strip()}%"))
        elif remote_only:
            q = q.filter(JobListing.work_mode.ilike("%remote%"))

        if employment_type and employment_type.strip().lower() not in ("all", ""):
            et_low = employment_type.strip().lower()
            if et_low == "internship":
                q = q.filter(
                    or_(
                        JobListing.employment_type.ilike("%intern%"),
                        JobListing.title.ilike("%intern%"),
                    )
                )
            else:
                q = q.filter(JobListing.employment_type.ilike(f"%{et_low}%"))

        if experience_level and experience_level.strip().lower() not in ("all", ""):
            exp_low = experience_level.strip().lower()
            if exp_low in ("fresher", "entry-level", "entry"):
                q = q.filter(
                    or_(
                        JobListing.experience_level.ilike("%entry%"),
                        JobListing.experience_level.ilike("%junior%"),
                        JobListing.title.ilike("%junior%"),
                        JobListing.title.ilike("%intern%"),
                        JobListing.title.ilike("%fresher%"),
                        JobListing.title.ilike("%trainee%"),
                        JobListing.title.ilike("%graduate%"),
                    )
                )
            elif exp_low in ("mid-level", "mid"):
                q = q.filter(
                    or_(
                        JobListing.experience_level.ilike("%mid%"),
                        JobListing.experience_level.ilike("%not specified%"),
                    )
                )
            else:
                q = q.filter(JobListing.experience_level.ilike(f"%{exp_low}%"))

        if salary_min:
            q = q.filter(JobListing.salary_min >= salary_min)

        if category_keywords:
            kw_clauses = []
            for kw in category_keywords[:8]:
                pat = f"%{kw.lower()}%"
                kw_clauses.append(JobListing.title.ilike(pat))
                kw_clauses.append(JobListing.category.ilike(pat))
            if kw_clauses:
                q = q.filter(or_(*kw_clauses))
        elif industry and industry.strip().lower() not in ("all", ""):
            ind_pat = f"%{industry.strip().lower()}%"
            q = q.filter(or_(JobListing.industry.ilike(ind_pat), JobListing.category.ilike(ind_pat)))

        if source and source.strip().lower() not in ("all", ""):
            q = q.filter(JobListing.source_provider.ilike(f"%{source.strip().lower()}%"))

        total = q.count()

        if sort == "salary_high":
            q = q.order_by(JobListing.salary_max.desc().nullslast(), JobListing.retrieved_at.desc())
        elif sort == "salary_low":
            q = q.order_by(JobListing.salary_min.asc().nullslast(), JobListing.retrieved_at.desc())
        else:
            q = q.order_by(JobListing.posted_at.desc().nullslast(), JobListing.last_verified_at.desc())

        offset = max(page - 1, 0) * limit
        rows = q.offset(offset).limit(limit).all()

        # Provider counts for active DB pool
        prov_rows = (
            db.query(JobListing.source_provider, func.count(JobListing.id))
            .filter(JobListing.is_active == True)  # noqa: E712
            .group_by(JobListing.source_provider)
            .all()
        )
        display_names = {
            "adzuna": "Adzuna API",
            "arbeitnow": "Arbeitnow",
            "remotive": "Remotive",
            "jobicy": "Jobicy",
            "jsearch": "JSearch RapidAPI",
            "active_jobs_db": "Active Jobs DB",
        }
        sources_list = [display_names.get(p, p) for p, c in prov_rows if c > 0]
        provider_counts = {p: c for p, c in prov_rows}

        normalized_list = [
            NormalizedJob(
                id=r.job_id,
                source=r.source_provider,
                sources=list(r.sources_json or [r.source_provider]),
                sourceJobId=r.job_id,
                title=r.title,
                company=r.company,
                companyLogo=r.company_logo,
                description=r.description or "",
                summary=r.summary or "",
                location=r.location or r.country or "India",
                country=r.country or "India",
                city=r.city,
                state=r.state,
                workMode=r.work_mode or "On-site",
                employmentType=r.employment_type or "Full-time",
                salaryMin=r.salary_min,
                salaryMax=r.salary_max,
                salaryCurrency=r.salary_currency,
                salaryDisplay=r.salary_display or "Not disclosed",
                requiredSkills=list(r.required_skills or []),
                preferredSkills=[],
                experienceLevel=r.experience_level or "Not specified",
                minYearsExperience=None,
                postedAt=r.posted_at,
                postedDateFormatted=r.posted_at[:10] if r.posted_at and len(r.posted_at) >= 10 else "Recently",
                applicationUrl=r.apply_url,
                sourceUrl=r.apply_url,
                applyUrl=r.apply_url,
                directApplyUrl=r.apply_url if r.is_direct_apply else None,
                isDirectApply=bool(r.is_direct_apply),
                lastVerifiedAt=r.last_verified_at.isoformat() if r.last_verified_at else None,
                category=r.category or "General",
                industry=r.industry or "Technology",
            )
            for r in rows
        ]
        return normalized_list, total, sources_list, provider_counts
    finally:
        db.close()


def get_job_by_id_from_db(job_id: str) -> Optional[Dict[str, Any]]:
    db = SessionLocal()
    try:
        row = db.query(JobListing).filter(JobListing.job_id == job_id).first()
        return row.to_normalized_dict() if row else None
    finally:
        db.close()


def get_jobs_stats_from_db() -> Dict[str, Any]:
    db = SessionLocal()
    try:
        total_active = db.query(func.count(JobListing.id)).filter(JobListing.is_active == True).scalar() or 0  # noqa: E712
        total_expired = db.query(func.count(JobListing.id)).filter(JobListing.is_active == False).scalar() or 0  # noqa: E712

        by_provider = dict(
            db.query(JobListing.source_provider, func.count(JobListing.id))
            .filter(JobListing.is_active == True)  # noqa: E712
            .group_by(JobListing.source_provider)
            .all()
        )
        by_category = dict(
            db.query(JobListing.category, func.count(JobListing.id))
            .filter(JobListing.is_active == True)  # noqa: E712
            .group_by(JobListing.category)
            .order_by(func.count(JobListing.id).desc())
            .all()
        )
        by_country = dict(
            db.query(JobListing.country, func.count(JobListing.id))
            .filter(JobListing.is_active == True)  # noqa: E712
            .group_by(JobListing.country)
            .order_by(func.count(JobListing.id).desc())
            .all()
        )
        by_state = dict(
            db.query(JobListing.state, func.count(JobListing.id))
            .filter(JobListing.is_active == True, JobListing.state.isnot(None))  # noqa: E712
            .group_by(JobListing.state)
            .order_by(func.count(JobListing.id).desc())
            .limit(20)
            .all()
        )
        by_work_mode = dict(
            db.query(JobListing.work_mode, func.count(JobListing.id))
            .filter(JobListing.is_active == True)  # noqa: E712
            .group_by(JobListing.work_mode)
            .all()
        )
        last_verified = (
            db.query(func.max(JobListing.last_verified_at))
            .filter(JobListing.is_active == True)  # noqa: E712
            .scalar()
        )
        return {
            "totalActive": int(total_active),
            "totalExpired": int(total_expired),
            "byProvider": by_provider,
            "byCategory": by_category,
            "byCountry": by_country,
            "byState": by_state,
            "byWorkMode": by_work_mode,
            "lastVerifiedAt": last_verified.isoformat() if last_verified else None,
        }
    finally:
        db.close()
