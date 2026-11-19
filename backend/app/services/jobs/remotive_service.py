"""
Remotive API Adapter V5.0 — Worldwide Remote Tech Job Engine
Fetches live jobs from Remotive public API (Worldwide remote, US, EU, APAC),
normalizes into NormalizedJob schema with salary, candidate location, and skill tags.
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


class RemotiveService(BaseJobProvider):
    def __init__(self):
        self._cached_jobs: List[NormalizedJob] = []
        self._cache_time: float = 0.0
        self._cache_ttl: float = 600.0  # 10 minutes cache

    @property
    def name(self) -> str:
        return "remotive"

    @property
    def display_name(self) -> str:
        return "Remotive Remote"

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

    def _determine_employment_type(self, raw_type: Optional[str]) -> str:
        t = (raw_type or "").lower()
        if "contract" in t or "freelance" in t:
            return "Contract"
        if "part" in t:
            return "Part-time"
        if "intern" in t:
            return "Internship"
        return "Full-time"

    def _determine_experience_level(self, title: str) -> str:
        t = (title or "").lower()
        if any(k in t for k in ["lead", "principal", "director", "head of", "architect", "senior", "sr."]):
            return "Senior"
        if any(k in t for k in ["junior", "jr.", "intern", "entry", "fresher", "associate"]):
            return "Entry-Level"
        return "Mid-Level"

    def _parse_salary(self, salary_str: Optional[str]) -> Tuple[Optional[float], Optional[float], str]:
        if not salary_str:
            return None, None, "Competitive Global Salary"
        nums = re.findall(r'\d+', salary_str.replace(",", "").replace("k", "000"))
        currency = "USD"
        if "€" in salary_str:
            currency = "EUR"
        elif "£" in salary_str:
            currency = "GBP"
        elif "₹" in salary_str:
            currency = "INR"

        if len(nums) >= 2:
            try:
                min_v = float(nums[0])
                max_v = float(nums[1])
                return min_v, max_v, salary_str
            except Exception:
                pass
        return None, None, salary_str

    def normalize(self, raw: Dict[str, Any], idx: int = 0) -> NormalizedJob:
        raw_id = raw.get("id") or f"remotive-{idx}"
        title = raw.get("title") or "Remote Specialist"
        company = raw.get("company_name") or "Global Remote Company"
        raw_desc = raw.get("description") or ""
        clean_desc = re.sub(r'<[^>]+>', ' ', raw_desc).strip()
        summary = clean_desc[:240] + ("..." if len(clean_desc) > 240 else "")

        candidate_location = raw.get("candidate_required_location") or "Worldwide Remote"
        location_display = f"Remote ({candidate_location})" if "remote" not in candidate_location.lower() else candidate_location

        raw_type = raw.get("job_type")
        employment_type = self._determine_employment_type(raw_type)
        experience_level = self._determine_experience_level(title)

        tags = raw.get("tags") or []
        req_skills = tags[:5] if tags else ["Software Development", "Remote Collaboration"]
        pref_skills = tags[5:9] if len(tags) > 5 else []

        category_raw = raw.get("category") or "Software Development"
        industry = "Technology"
        posted_iso = raw.get("publication_date")
        posted_date_fmt = self._format_posted_date(posted_iso)

        raw_salary = raw.get("salary")
        sal_min, sal_max, sal_display = self._parse_salary(raw_salary)

        company_logo = raw.get("company_logo_url") or raw.get("company_logo")
        raw_url = raw.get("url") or "#"

        country = "Worldwide" if "worldwide" in candidate_location.lower() or "anywhere" in candidate_location.lower() else candidate_location.split(",")[0].strip()

        return NormalizedJob(
            id=f"remotive-{raw_id}",
            source="remotive",
            sources=["remotive"],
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
            salaryMin=sal_min,
            salaryMax=sal_max,
            salaryCurrency="USD",
            salaryDisplay=sal_display,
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
            category=category_raw,
            industry=industry,
            rawMetadata={"remotive_id": raw_id, "candidate_location": candidate_location}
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
        """Fetch live jobs from Remotive with in-memory caching."""
        now = time.time()
        pool = self._cached_jobs

        if not pool or (now - self._cache_time > self._cache_ttl):
            url = "https://remotive.com/api/remote-jobs?limit=50"
            status_code, data, err = await asyncio.to_thread(self._fetch_sync, url)
            if status_code == 200:
                raw_items = data.get("jobs", [])
                pool = [self.normalize(item, idx) for idx, item in enumerate(raw_items)]
                self._cached_jobs = pool
                self._cache_time = now
                print(f"[REMOTIVE] Successfully loaded {len(pool)} live remote jobs")
            else:
                print(f"[REMOTIVE] Failed with status {status_code}: {err}")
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
                if "worldwide" in j.location.lower() or c in j.location.lower() or c in (j.country or "").lower()
            ]

        return filtered[:limit]


remotive_service = RemotiveService()
