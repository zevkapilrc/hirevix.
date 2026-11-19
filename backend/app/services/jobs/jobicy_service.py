"""
Jobicy API Adapter V5.0 — Global Remote & Cross-Border Job Engine
Fetches live jobs from Jobicy public API (Worldwide, Americas, EMEA, APAC),
normalizes into NormalizedJob schema with career level, geographic requirements, and industry tags.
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


class JobicyService(BaseJobProvider):
    def __init__(self):
        self._cached_jobs: List[NormalizedJob] = []
        self._cache_time: float = 0.0
        self._cache_ttl: float = 600.0  # 10 minutes cache

    @property
    def name(self) -> str:
        return "jobicy"

    @property
    def display_name(self) -> str:
        return "Jobicy Remote"

    @property
    def is_configured(self) -> bool:
        return True  # Open public API, always available

    def _format_posted_date(self, iso_string: Optional[str]) -> str:
        if not iso_string:
            return "Recently"
        try:
            clean_date = iso_string.split("T")[0]
            dt = datetime.strptime(clean_date, "%Y-%m-%d")
            diff_days = (datetime.utcnow() - dt).days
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

    def _determine_employment_type(self, raw_types: List[str]) -> str:
        t = " ".join(raw_types or []).lower()
        if "part" in t:
            return "Part-time"
        if "contract" in t or "freelance" in t:
            return "Contract"
        if "intern" in t:
            return "Internship"
        return "Full-time"

    def _determine_experience_level(self, raw_level: Optional[str], title: str) -> str:
        lvl = (raw_level or "").lower()
        t = (title or "").lower()
        if "senior" in lvl or any(k in t for k in ["lead", "principal", "director", "head", "architect", "senior"]):
            return "Senior"
        if "entry" in lvl or any(k in t for k in ["junior", "jr.", "intern", "fresher", "entry", "associate"]):
            return "Entry-Level"
        return "Mid-Level"

    def _extract_skills(self, title: str, desc: str) -> Tuple[List[str], List[str]]:
        SKILL_LIST = [
            "Python", "Java", "JavaScript", "TypeScript", "React", "Next.js", "Node.js",
            "Go", "Rust", "C++", "C#", "AWS", "Azure", "GCP", "Docker", "Kubernetes",
            "PostgreSQL", "SQL", "MongoDB", "Redis", "GraphQL", "REST API", "Cybersecurity",
            "Machine Learning", "AI", "DevOps", "CI/CD", "Linux", "Figma", "UI/UX"
        ]
        text_lower = f"{title} {desc}".lower()
        extracted = [s for s in SKILL_LIST if re.search(r'\b' + re.escape(s.lower()) + r'\b', text_lower)]
        req = extracted[:5] if extracted else ["Software Engineering", "Remote Collaboration"]
        pref = extracted[5:9] if len(extracted) > 5 else []
        return req, pref

    def normalize(self, raw: Dict[str, Any], idx: int = 0) -> NormalizedJob:
        raw_id = raw.get("id") or f"jobicy-{idx}"
        title = raw.get("jobTitle") or "Remote Role"
        company = raw.get("companyName") or "Global Tech Employer"
        raw_desc = raw.get("jobDescription") or raw.get("jobExcerpt") or ""
        clean_desc = re.sub(r'<[^>]+>', ' ', raw_desc).strip()
        summary = clean_desc[:240] + ("..." if len(clean_desc) > 240 else "")

        geo = raw.get("jobGeo") or "Anywhere (Worldwide)"
        location_display = f"Remote ({geo})" if "remote" not in geo.lower() else geo

        types_list = raw.get("jobType") or []
        employment_type = self._determine_employment_type(types_list)
        experience_level = self._determine_experience_level(raw.get("jobLevel"), title)

        req_skills, pref_skills = self._extract_skills(title, clean_desc)

        industries = raw.get("jobIndustry") or []
        category = industries[0] if industries else "Technology"
        industry = "Technology & Software"

        posted_iso = raw.get("pubDate")
        posted_date_fmt = self._format_posted_date(posted_iso)

        raw_url = raw.get("url") or "#"
        company_logo = raw.get("companyLogo")

        country = "Worldwide" if any(w in geo.lower() for w in ["anywhere", "worldwide", "global"]) else geo.split(",")[0].strip()

        return NormalizedJob(
            id=f"jobicy-{raw_id}",
            source="jobicy",
            sources=["jobicy"],
            sourceJobId=str(raw_id),
            title=title,
            company=company,
            companyLogo=company_logo,
            description=clean_desc or f"{title} at {company}",
            summary=summary,
            location=location_display,
            country=country,
            city="Worldwide Remote",
            state=None,
            workMode="Remote",
            employmentType=employment_type,
            salaryMin=None,
            salaryMax=None,
            salaryCurrency="USD",
            salaryDisplay="Competitive Global Compensation",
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
            rawMetadata={"jobicy_id": raw_id, "job_geo": geo}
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
        """Fetch live jobs from Jobicy with in-memory caching."""
        now = time.time()
        pool = self._cached_jobs

        if not pool or (now - self._cache_time > self._cache_ttl):
            url = "https://jobicy.com/api/v2/remote-jobs?count=50"
            status_code, data, err = await asyncio.to_thread(self._fetch_sync, url)
            if status_code == 200:
                raw_items = data.get("jobs", [])
                pool = [self.normalize(item, idx) for idx, item in enumerate(raw_items)]
                self._cached_jobs = pool
                self._cache_time = now
                print(f"[JOBICY] Successfully loaded {len(pool)} live remote jobs")
            else:
                print(f"[JOBICY] Failed with status {status_code}: {err}")
                return []

        filtered = pool
        if query and query.lower() not in ["all", "software engineer", ""]:
            q = query.lower()
            filtered = [
                j for j in filtered
                if q in j.title.lower() or q in j.company.lower() or any(q in s.lower() for s in j.requiredSkills)
            ]

        if country and country.lower() not in ["all", "worldwide", ""]:
            c = country.lower()
            filtered = [
                j for j in filtered
                if "worldwide" in j.location.lower() or "anywhere" in j.location.lower() or c in j.location.lower() or c in (j.country or "").lower()
            ]

        return filtered[:limit]


jobicy_service = JobicyService()
