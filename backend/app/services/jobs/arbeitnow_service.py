"""
Arbeitnow API Adapter V5.0 — European & Global Remote Job Engine
Fetches live jobs from Arbeitnow open job board API (300+ listings),
normalizes into NormalizedJob schema, extracts skills, work mode, and career levels.
No authentication required (Free public REST API).
"""

import os
import re
import time
import json
import urllib.request
import urllib.parse
import asyncio
from typing import List, Dict, Any, Optional, Tuple
from datetime import datetime

from .base_provider import BaseJobProvider
from .models import NormalizedJob
from .apply_url_resolver import apply_url_resolver


class ArbeitnowService(BaseJobProvider):
    def __init__(self):
        self._cached_jobs: List[NormalizedJob] = []
        self._cache_time: float = 0.0
        self._cache_ttl: float = 600.0  # 10 minutes cache

    @property
    def name(self) -> str:
        return "arbeitnow"

    @property
    def display_name(self) -> str:
        return "Arbeitnow Global"

    @property
    def is_configured(self) -> bool:
        return True  # Open public API, always available

    def _format_posted_date(self, unix_ts: Optional[int]) -> str:
        if not unix_ts:
            return "Recently"
        try:
            diff_days = (int(time.time()) - unix_ts) // 86400
            if diff_days <= 0:
                return "Today"
            elif diff_days == 1:
                return "1 day ago"
            elif diff_days < 7:
                return f"{diff_days} days ago"
            elif diff_days < 30:
                weeks = max(1, diff_days // 7)
                return f"{weeks} week{'s' if weeks > 1 else ''} ago"
            else:
                months = max(1, diff_days // 30)
                return f"{months} month{'s' if months > 1 else ''} ago"
        except Exception:
            return "Recently"

    def _determine_work_mode(self, is_remote: bool, location: str, title: str) -> str:
        loc_lower = (location or "").lower()
        title_lower = (title or "").lower()
        if is_remote or "remote" in loc_lower or "remote" in title_lower:
            return "Remote"
        if "hybrid" in loc_lower or "hybrid" in title_lower:
            return "Hybrid"
        return "On-site"

    def _determine_employment_type(self, job_types: List[str]) -> str:
        types_str = " ".join(job_types or []).lower()
        if "part" in types_str or "teilzeit" in types_str:
            return "Part-time"
        if "contract" in types_str or "freelance" in types_str:
            return "Contract"
        if "intern" in types_str or "praktikum" in types_str or "working student" in types_str:
            return "Internship"
        return "Full-time"

    def _determine_experience_level(self, title: str, job_types: List[str]) -> str:
        text = f"{title} {' '.join(job_types or [])}".lower()
        if any(k in text for k in ["lead", "principal", "director", "head of", "architect", "senior", "sr."]):
            return "Senior"
        if any(k in text for k in ["junior", "jr.", "intern", "praktikum", "fresher", "entry", "working student", "trainee"]):
            return "Entry-Level"
        return "Mid-Level"

    def _determine_industry_and_category(self, title: str, tags: List[str], desc: str) -> Tuple[str, str]:
        text = f"{title} {' '.join(tags or [])} {desc[:500]}".lower()
        if any(k in text for k in ["data", "analyst", "sql", "analytics", "bi", "scientist"]):
            return "Data & Analytics", "Technology"
        if any(k in text for k in ["ai", "machine learning", "deep learning", "nlp", "llm"]):
            return "Artificial Intelligence", "Technology"
        if any(k in text for k in ["devops", "sre", "cloud", "aws", "kubernetes", "infrastructure"]):
            return "Cloud & DevOps", "Technology"
        if any(k in text for k in ["frontend", "react", "vue", "angular", "ui", "ux", "design"]):
            return "Frontend & Design", "Technology"
        if any(k in text for k in ["backend", "python", "golang", "java", "node", "api"]):
            return "Backend Engineering", "Technology"
        if any(k in text for k in ["security", "cyber", "infosec", "soc"]):
            return "Cybersecurity", "Technology"
        if any(k in text for k in ["product manager", "scrum", "product owner"]):
            return "Product Management", "Management"
        if any(k in text for k in ["finance", "accounting", "banking", "fintech"]):
            return "Finance & Banking", "Finance"
        if any(k in text for k in ["marketing", "sales", "growth", "seo"]):
            return "Marketing & Sales", "Business"
        return "Software Engineering", "Technology"

    def normalize(self, raw: Dict[str, Any], idx: int = 0) -> NormalizedJob:
        slug = raw.get("slug") or f"arbeitnow-{idx}"
        title = raw.get("title") or "Engineering Role"
        company = raw.get("company_name") or "Leading Company"
        raw_desc = raw.get("description") or ""
        clean_desc = re.sub(r'<[^>]+>', ' ', raw_desc).strip()
        summary = clean_desc[:240] + ("..." if len(clean_desc) > 240 else "")

        location_str = raw.get("location") or "Europe / Remote"
        is_remote = bool(raw.get("remote", False))
        work_mode = self._determine_work_mode(is_remote, location_str, title)
        job_types = raw.get("job_types") or []
        employment_type = self._determine_employment_type(job_types)
        experience_level = self._determine_experience_level(title, job_types)
        tags = raw.get("tags") or []
        req_skills = tags[:5] if tags else ["Software Development", "Communication"]
        pref_skills = tags[5:9] if len(tags) > 5 else []

        category, industry = self._determine_industry_and_category(title, tags, clean_desc)
        created_at = raw.get("created_at")
        posted_date_fmt = self._format_posted_date(created_at)
        posted_iso = datetime.fromtimestamp(created_at).isoformat() if created_at else None

        raw_url = raw.get("url") or "#"
        clean_comp_domain = re.sub(r'[^a-zA-Z0-9]', '', company.lower())
        company_logo = f"https://logo.clearbit.com/{clean_comp_domain}.com" if clean_comp_domain else None

        # Resolve country
        country = "Germany" if "germany" in location_str.lower() or "berlin" in location_str.lower() or "munich" in location_str.lower() else ("Worldwide" if is_remote else "Europe")

        return NormalizedJob(
            id=f"arbeitnow-{slug}",
            source="arbeitnow",
            sources=["arbeitnow"],
            sourceJobId=slug,
            title=title,
            company=company,
            companyLogo=company_logo,
            description=clean_desc or f"{title} at {company}",
            summary=summary,
            location=f"{location_str} (Remote)" if is_remote and "remote" not in location_str.lower() else location_str,
            country=country,
            city=location_str.split(",")[0].strip() if "," in location_str else location_str,
            state=None,
            workMode=work_mode,
            employmentType=employment_type,
            salaryMin=None,
            salaryMax=None,
            salaryCurrency="EUR",
            salaryDisplay="Competitive European Salary",
            requiredSkills=req_skills,
            preferredSkills=pref_skills,
            experienceLevel=experience_level,
            minYearsExperience=None,
            postedAt=posted_iso,
            postedDateFormatted=posted_date_fmt,
            applicationUrl=raw_url,
            sourceUrl=raw_url,
            applyUrl=raw_url,
            directApplyUrl=raw_url,
            employerUrl=None,
            atsProvider=None,
            atsJobId=None,
            applicationType="direct_employer",
            isDirectApply=True,
            applyUrlVerified=True,
            lastVerifiedAt=datetime.utcnow().isoformat(),
            category=category,
            industry=industry,
            rawMetadata={"slug": slug, "arbeitnow_tags": tags}
        )

    def _fetch_sync(self, url: str) -> Tuple[int, Dict[str, Any], Optional[str]]:
        headers = {"User-Agent": "CareerIQ-Engine/5.0 (Global Discovery; contact@hirevix.com)"}
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                status_code = resp.status
                body = resp.read().decode("utf-8")
                return status_code, json.loads(body), None
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8") if e.fp else str(e)
            return e.code, {}, err_body
        except Exception as e:
            return 500, {}, str(e)

    async def fetch_jobs(
        self,
        query: str = "",
        location: str = "",
        country: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
        remote_only: bool = False,
        category: Optional[str] = None,
    ) -> List[NormalizedJob]:
        """Fetch live jobs from Arbeitnow with in-memory 10-minute caching."""
        now = time.time()
        pool = self._cached_jobs

        if not pool or (now - self._cache_time > self._cache_ttl):
            url = f"https://www.arbeitnow.com/api/job-board-api?page={page}"
            status_code, data, err = await asyncio.to_thread(self._fetch_sync, url)
            if status_code == 200:
                raw_items = data.get("data", [])
                pool = [self.normalize(item, idx) for idx, item in enumerate(raw_items)]
                self._cached_jobs = pool
                self._cache_time = now
                print(f"[ARBEITNOW] Successfully loaded {len(pool)} live jobs")
            else:
                print(f"[ARBEITNOW] Failed with status {status_code}: {err}")
                return []

        # Local filtering by query, location, and remote
        filtered = pool
        if remote_only:
            filtered = [j for j in filtered if j.workMode == "Remote"]

        if query and query.lower() not in ["all", "software engineer", ""]:
            q = query.lower()
            filtered = [
                j for j in filtered
                if q in j.title.lower() or q in j.company.lower() or any(q in s.lower() for s in j.requiredSkills)
            ]

        if location and location.lower() not in ["all", "all locations", "india", ""]:
            loc = location.lower()
            filtered = [j for j in filtered if loc in j.location.lower() or loc in (j.country or "").lower()]

        if country and country.lower() not in ["all", "worldwide", ""]:
            c = country.lower()
            filtered = [j for j in filtered if c in (j.country or "").lower() or c in j.location.lower()]

        return filtered[:limit]


arbeitnow_service = ArbeitnowService()
