"""
Active Jobs DB Service (RapidAPI) V4.0
Production adapter for Active Jobs DB (live ATS indexed opportunities).
Inherits from BaseJobProvider.
"""

import os
import re
import json
import asyncio
import urllib.request
import urllib.parse
from typing import List, Dict, Any, Optional, Tuple
from datetime import datetime

from .base_provider import BaseJobProvider
from .models import NormalizedJob
from .apply_url_resolver import apply_url_resolver


class ActiveJobsService(BaseJobProvider):
    def __init__(self):
        self._cached_pool: List[NormalizedJob] = []
        self._cache_time: float = 0.0

    @property
    def name(self) -> str:
        return "active_jobs_db"

    @property
    def display_name(self) -> str:
        return "Active Jobs DB"

    @property
    def is_configured(self) -> bool:
        return bool(self.rapidapi_key and self.rapidapi_host)

    @property
    def rapidapi_key(self) -> str:
        return (
            os.getenv("ACTIVE_JOBS_API_KEY")
            or os.getenv("RAPIDAPI_KEY")
            or os.getenv("JSEARCH_API_KEY")
            or ""
        ).strip()

    @property
    def rapidapi_host(self) -> str:
        return (
            os.getenv("ACTIVE_JOBS_RAPIDAPI_HOST")
            or "active-jobs-db.p.rapidapi.com"
        ).strip()

    def _fetch_sync(self, url: str, headers: Dict[str, str]) -> Tuple[int, Any, Optional[str]]:
        """Synchronous HTTP fetch executed in threadpool."""
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=12) as resp:
                status_code = resp.status
                body = resp.read().decode("utf-8")
                return status_code, json.loads(body), None
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8") if e.fp else str(e)
            return e.code, None, err_body
        except Exception as e:
            return 500, None, str(e)

    def _infer_category_and_industry(self, title: str, skills: List[str]) -> Tuple[str, str]:
        text = f"{title} {' '.join(skills)}".lower()
        if any(k in text for k in ["data", "analyst", "analytics", "sql", "bi", "tableau", "machine learning", "ai", "scientist"]):
            return "Data & Analytics", "Technology"
        if any(k in text for k in ["finance", "financial", "accountant", "accounting", "audit", "banking", "tax"]):
            return "Finance & Banking", "Finance"
        if any(k in text for k in ["marketing", "seo", "content", "brand", "growth", "social media", "copywriter"]):
            return "Marketing & Media", "Marketing"
        if any(k in text for k in ["design", "ui", "ux", "product designer", "graphic", "figma"]):
            return "Design & Creative", "Design"
        if any(k in text for k in ["hr", "human resources", "talent", "recruitment", "people ops"]):
            return "Human Resources", "Human Resources"
        if any(k in text for k in ["sales", "account executive", "bdr", "sdr", "business development"]):
            return "Sales & Business Development", "Sales"
        if any(k in text for k in ["operations", "logistics", "supply chain", "procurement"]):
            return "Operations & Supply Chain", "Operations"
        if any(k in text for k in ["developer", "software", "engineer", "full stack", "backend", "frontend", "python", "react", "cloud"]):
            return "Technology & Software", "Technology"
        return "Cross-Functional", "General"

    def _format_salary(self, min_val: Optional[float], max_val: Optional[float], currency: Optional[str]) -> str:
        curr = currency or "INR"
        symbol = "₹" if curr.upper() == "INR" else ("$" if curr.upper() == "USD" else curr)
        
        if min_val and max_val:
            if min_val > 100000:
                return f"{symbol}{min_val/100000:.1f}L – {symbol}{max_val/100000:.1f}L / yr"
            return f"{symbol}{int(min_val):,} – {symbol}{int(max_val):,} / yr"
        elif min_val:
            if min_val > 100000:
                return f"{symbol}{min_val/100000:.1f}L+ / yr"
            return f"{symbol}{int(min_val):,} / yr"
        return "Competitive Salary"

    def normalize(self, raw: Dict[str, Any], idx: int = 0) -> NormalizedJob:
        raw_id = raw.get("id") or f"active-{idx}"
        title = raw.get("title") or "Professional Role"
        company = raw.get("organization") or "Confidential Employer"
        company_logo = raw.get("organization_logo")
        
        cities = raw.get("cities_derived") or []
        regions = raw.get("regions_derived") or []
        countries = raw.get("countries_derived") or []
        
        city = cities[0] if cities else ""
        state = regions[0] if regions else ""
        country = countries[0] if countries else "India"
        
        loc_parts = [p for p in [city, state, country] if p]
        location = ", ".join(loc_parts) if loc_parts else "India"

        desc = raw.get("description") or f"{title} at {company}"
        summary = desc[:240] + ("..." if len(desc) > 240 else "")

        remote_raw = raw.get("remote_derived")
        work_mode = "Remote" if remote_raw is True else "On-site"

        emp_type_raw = (raw.get("employment_type") or "FULL_TIME").upper()
        emp_map = {
            "FULL_TIME": "Full-time",
            "PART_TIME": "Part-time",
            "CONTRACTOR": "Contract",
            "INTERN": "Internship"
        }
        employment_type = emp_map.get(emp_type_raw, "Full-time")

        salary_raw = raw.get("salary_raw") or {}
        sal_min = salary_raw.get("value", {}).get("minValue") if isinstance(salary_raw, dict) else None
        sal_max = salary_raw.get("value", {}).get("maxValue") if isinstance(salary_raw, dict) else None
        currency = (salary_raw.get("currency") if isinstance(salary_raw, dict) else None) or "INR"
        salary_display = self._format_salary(sal_min, sal_max, currency)

        skills = raw.get("skills_derived") or ["Communication", "Problem Solving"]
        category, industry = self._infer_category_and_industry(title, skills)
        
        posted_iso = raw.get("date_posted")
        posted_date_fmt = "Recently"
        if posted_iso:
            try:
                dt = datetime.fromisoformat(posted_iso.replace("Z", "+00:00"))
                diff_days = (datetime.utcnow() - dt.replace(tzinfo=None)).days
                if diff_days <= 0:
                    posted_date_fmt = "Today"
                elif diff_days == 1:
                    posted_date_fmt = "1 day ago"
                elif diff_days < 7:
                    posted_date_fmt = f"{diff_days} days ago"
                else:
                    weeks = max(1, diff_days // 7)
                    posted_date_fmt = f"{weeks} week{'s' if weeks > 1 else ''} ago"
            except Exception:
                posted_date_fmt = "Recently"

        raw_target_url = raw.get("url") or "#"

        resolved_apply = apply_url_resolver.resolve_apply_url(
            raw_url=raw_target_url,
            company=company,
            source="active_jobs_db",
            follow_redirects=False
        )

        return NormalizedJob(
            id=f"active-jobs-{raw_id}",
            source="active_jobs_db",
            sources=["active_jobs_db"],
            sourceJobId=str(raw_id),
            title=title,
            company=company,
            companyLogo=company_logo,
            description=desc,
            summary=summary,
            location=location,
            country=country,
            city=city or None,
            state=state or None,
            workMode=work_mode,
            employmentType=employment_type,
            salaryMin=float(sal_min) if sal_min else None,
            salaryMax=float(sal_max) if sal_max else None,
            salaryCurrency=currency,
            salaryDisplay=salary_display,
            requiredSkills=skills[:5],
            preferredSkills=skills[5:9],
            experienceLevel="Mid-Level",
            minYearsExperience=None,
            postedAt=posted_iso,
            postedDateFormatted=posted_date_fmt,
            applicationUrl=resolved_apply["applyUrl"],
            sourceUrl=raw_target_url,
            applyUrl=resolved_apply["applyUrl"],
            directApplyUrl=resolved_apply["directApplyUrl"],
            employerUrl=resolved_apply["employerUrl"],
            atsProvider=resolved_apply["atsProvider"],
            atsJobId=resolved_apply["atsJobId"],
            applicationType=resolved_apply["applicationType"],
            isDirectApply=resolved_apply["isDirectApply"],
            applyUrlVerified=resolved_apply["applyUrlVerified"],
            lastVerifiedAt=resolved_apply["lastVerifiedAt"],
            category=category,
            industry=industry,
            rawMetadata={"raw_id": raw_id, "organization": company}
        )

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
        """Fetch jobs from Active Jobs DB API with isolated error handling and structured logs."""
        if not self.is_configured:
            return []

        now = asyncio.get_event_loop().time()
        if self._cached_pool and (now - self._cache_time < 300):
            return self._filter_pool(self._cached_pool, query, location, page, limit)

        url = f"https://{self.rapidapi_host}/active-ats?time_frame=7d&limit=100"
        headers = {
            "x-rapidapi-key": self.rapidapi_key,
            "x-rapidapi-host": self.rapidapi_host
        }

        try:
            status_code, data, err = await asyncio.to_thread(self._fetch_sync, url, headers)
            if status_code == 200 and isinstance(data, list):
                normalized = [self.normalize(item, idx) for idx, item in enumerate(data)]
                self._cached_pool = normalized
                self._cache_time = now
                return self._filter_pool(normalized, query, location, page, limit)
            return []
        except Exception as e:
            print(f"[ACTIVE_JOBS_DB] Error: Failed to fetch jobs: {e}")
            return []

    def _filter_pool(
        self,
        pool: List[NormalizedJob],
        query: str,
        location: str,
        page: int,
        limit: int
    ) -> List[NormalizedJob]:
        if not pool:
            return []

        filtered = pool
        if query and query.lower() not in ["all", ""]:
            q = query.lower()
            matched = [
                j for j in filtered
                if q in j.title.lower() or any(q in s.lower() for s in j.requiredSkills) or q in j.company.lower()
            ]
            if matched:
                filtered = matched

        if location and location.lower() not in ["all", "all india", "india", ""]:
            loc = location.lower()
            matched_loc = [j for j in filtered if loc in j.location.lower() or (j.city and loc in j.city.lower())]
            if matched_loc:
                filtered = matched_loc

        start = (page - 1) * limit
        return filtered[start : start + limit] if start < len(filtered) else filtered[:limit]


active_jobs_service = ActiveJobsService()
