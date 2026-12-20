"""
JSearch API Adapter V4.5 — State-Aware Multi-Hub Aggregator
Fetches live jobs from JSearch RapidAPI, maps response into NormalizedJob schema,
uses IndiaGeographyResolver for high-precision City/State identification.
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
from .india_geography_resolver import india_geography_resolver
from .apply_url_resolver import apply_url_resolver


class JSearchService(BaseJobProvider):
    def __init__(self):
        self.host = "jsearch.p.rapidapi.com"
        self.base_url = "https://jsearch.p.rapidapi.com/search"
        self.last_error: Optional[str] = None

    @property
    def name(self) -> str:
        return "jsearch"

    @property
    def display_name(self) -> str:
        return "JSearch RapidAPI"

    @property
    def is_configured(self) -> bool:
        return bool(self.api_key)

    @property
    def api_key(self) -> str:
        return (
            os.getenv("RAPIDAPI_KEY")
            or os.getenv("JSEARCH_API_KEY")
            or os.getenv("x-rapidapi-key")
            or os.getenv("JSEARCH_KEY")
            or ""
        ).strip()

    def _format_posted_date(self, iso_string: Optional[str]) -> str:
        """Convert ISO timestamp to human-friendly relative time."""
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

    def _determine_work_mode(self, raw_job: Dict[str, Any]) -> str:
        is_remote = raw_job.get("job_is_remote", False)
        title = (raw_job.get("job_title") or "").lower()
        desc = (raw_job.get("job_description") or "").lower()

        if is_remote or "remote" in title or "work from home" in desc:
            return "Remote"
        if "hybrid" in title or "hybrid" in desc:
            return "Hybrid"
        return "On-site"

    def _determine_industry_and_category(self, title: str, desc: str) -> Tuple[str, str]:
        text = f"{title} {desc}".lower()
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

    def _determine_experience_level(self, raw_job: Dict[str, Any]) -> str:
        reqs = raw_job.get("job_required_experience", {}) or {}
        months = reqs.get("required_experience_in_months")
        if months is not None:
            if months <= 12:
                return "Entry-Level"
            elif months <= 36:
                return "Junior"
            elif months <= 72:
                return "Not specified"
            else:
                return "Senior"

        title = (raw_job.get("job_title") or "").lower()
        if any(k in title for k in ["lead", "principal", "director", "head of", "architect", "senior", "sr."]):
            return "Senior"
        if any(k in title for k in ["junior", "jr.", "intern", "entry", "fresher", "graduate"]):
            return "Entry-Level"
        return "Not specified"

    def _extract_skills(self, raw_job: Dict[str, Any]) -> Tuple[List[str], List[str]]:
        extracted = []
        highlights = raw_job.get("job_highlights", {}) or {}
        qualifications = highlights.get("Qualifications", [])
        responsibilities = highlights.get("Responsibilities", [])
        
        full_text = " ".join(qualifications + responsibilities + [raw_job.get("job_description", "")])
        
        SKILL_LIST = [
            "Python", "Java", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Angular",
            "Vue.js", "C++", "C#", ".NET", "Golang", "Rust", "PHP", "Ruby", "Swift", "Kotlin",
            "SQL", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Cassandra",
            "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux",
            "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "NLP", "Computer Vision",
            "Data Science", "Pandas", "NumPy", "Scikit-Learn", "Spark", "Hadoop", "Airflow", "Kafka",
            "Tableau", "Power BI", "Excel", "Git", "Jira", "Agile", "Scrum",
            "Figma", "UI/UX", "GraphQL", "REST API", "Microservices", "System Design"
        ]
        text_lower = full_text.lower()
        for skill in SKILL_LIST:
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, text_lower):
                extracted.append(skill)

        req = extracted[:5] if extracted else ["Communication", "Problem Solving"]
        pref = extracted[5:9] if len(extracted) > 5 else []
        return req, pref

    def _format_salary(self, min_val: Optional[float], max_val: Optional[float], currency: Optional[str]) -> str:
        curr = currency or "USD"
        symbol = "₹" if curr.upper() == "INR" else ("$" if curr.upper() == "USD" else curr)
        if min_val and max_val:
            if curr.upper() == "INR":
                return f"{symbol}{min_val/100000:.1f}L – {symbol}{max_val/100000:.1f}L / yr"
            return f"{symbol}{int(min_val):,} – {symbol}{int(max_val):,} / yr"
        elif min_val:
            if curr.upper() == "INR":
                return f"{symbol}{min_val/100000:.1f}L+ / yr"
            return f"{symbol}{int(min_val):,} / yr"
        return "Not disclosed"

    def normalize(self, raw: Dict[str, Any], idx: int = 0) -> NormalizedJob:
        job_id = str(raw.get("job_id") or f"jsearch-{idx}")
        title = raw.get("job_title") or "Professional Role"
        company = raw.get("employer_name") or "Confidential Employer"
        company_logo = raw.get("employer_logo")
        
        city = raw.get("job_city")
        state = raw.get("job_state")
        raw_country = (raw.get("job_country") or "IN").strip()
        iso_country_map = {
            "IN": "India", "US": "United States", "GB": "United Kingdom",
            "UK": "United Kingdom", "CA": "Canada", "AU": "Australia",
            "DE": "Germany", "FR": "France", "SG": "Singapore",
            "NL": "Netherlands", "NZ": "New Zealand", "ZA": "South Africa",
            "AE": "United Arab Emirates", "IE": "Ireland",
        }
        country = iso_country_map.get(raw_country.upper(), raw_country)
        
        desc = raw.get("job_description") or ""
        summary = desc[:240] + ("..." if len(desc) > 240 else "")

        raw_loc = ", ".join([p for p in [city, state, country] if p]) or country
        if country.lower() == "india":
            resolved_city, resolved_state, normalized_loc = india_geography_resolver.resolve_city_and_state(
                raw_loc, title
            )
        else:
            resolved_city, resolved_state, normalized_loc = city, state, raw_loc

        work_mode = self._determine_work_mode(raw)
        emp_type_raw = (raw.get("job_employment_type") or "FULLTIME").upper()
        emp_map = {
            "FULLTIME": "Full-time",
            "PARTTIME": "Part-time",
            "CONTRACTOR": "Contract",
            "INTERN": "Internship"
        }
        employment_type = emp_map.get(emp_type_raw, "Full-time")

        sal_min = raw.get("job_min_salary")
        sal_max = raw.get("job_max_salary")
        currency = raw.get("job_salary_currency") or "INR"
        salary_display = self._format_salary(sal_min, sal_max, currency)

        exp_level = self._determine_experience_level(raw)
        req_skills, pref_skills = self._extract_skills(raw)
        industry, category = self._determine_industry_and_category(title, desc)
        
        posted_iso = raw.get("job_posted_at_datetime_utc")
        posted_date_fmt = self._format_posted_date(posted_iso)

        raw_target_url = raw.get("job_apply_link") or raw.get("job_google_link") or "#"

        resolved_apply = apply_url_resolver.resolve_apply_url(
            raw_url=raw_target_url,
            company=company,
            source="jsearch",
            follow_redirects=False
        )

        return NormalizedJob(
            id=f"jsearch-{job_id}",
            source="jsearch",
            sources=["jsearch"],
            sourceJobId=job_id,
            title=title,
            company=company,
            companyLogo=company_logo,
            description=desc or f"{title} at {company}",
            summary=summary,
            location=normalized_loc,
            country=country,
            city=resolved_city or city or None,
            state=resolved_state or state or None,
            workMode=work_mode,
            employmentType=employment_type,
            salaryMin=float(sal_min) if sal_min else None,
            salaryMax=float(sal_max) if sal_max else None,
            salaryCurrency=currency,
            salaryDisplay=salary_display,
            requiredSkills=req_skills,
            preferredSkills=pref_skills,
            experienceLevel=exp_level,
            minYearsExperience=None,
            postedAt=posted_iso,
            postedDateFormatted=posted_date_fmt,
            applicationUrl=resolved_apply["applyUrl"],
            sourceUrl=raw.get("job_google_link"),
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
            rawMetadata={"job_id": job_id, "publisher": raw.get("job_publisher")}
        )

    def _fetch_sync(self, url: str, headers: Dict[str, str], params: Dict[str, Any]) -> Tuple[int, Dict[str, Any], Optional[str]]:
        """Synchronous HTTP fetch executed in threadpool."""
        query_string = urllib.parse.urlencode(params)
        full_url = f"{url}?{query_string}"
        req = urllib.request.Request(full_url, headers=headers)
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
        query: str,
        location: str = "India",
        country: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
        remote_only: bool = False,
        category: Optional[str] = None,
    ) -> List[NormalizedJob]:
        """Fetch jobs from JSearch API with structured logging and state normalization."""
        if not self.is_configured:
            print("[JSEARCH] Request skipped: Missing API Key")
            return []

        # Cooldown guard: avoid hammering RapidAPI after 401/403/429
        cooldown_until = getattr(self, "_cooldown_until", 0.0)
        import time as _time
        if _time.time() < cooldown_until:
            return []

        target_country = (country or "India").strip()
        if target_country.lower() in ("all", "worldwide", "global", ""):
            target_country = "India"
        if location and location.lower() not in ["all", "all india", "all locations", "india", "worldwide"]:
            search_query = f"{query} in {location}"
        else:
            search_query = f"{query} in {target_country}"
        if remote_only:
            search_query += " remote"

        headers = {
            "x-rapidapi-key": self.api_key,
            "x-rapidapi-host": self.host,
            "User-Agent": "CareerIQ-Engine/4.5",
        }
        params = {
            "query": search_query,
            "page": str(page),
            "num_pages": "1",
            "date_posted": "all",
        }

        print(f"[JSEARCH] Request started: query='{search_query}', page={page}")
        try:
            status_code, data, err = await asyncio.to_thread(self._fetch_sync, self.base_url, headers, params)
            if status_code == 200:
                self.last_error = None
                raw_jobs = data.get("data", [])
                print(f"[JSEARCH] Raw result count: {len(raw_jobs)}")
                normalized = [self.normalize(j, idx) for idx, j in enumerate(raw_jobs)]
                return normalized
            else:
                self.last_error = f"HTTP {status_code}: API subscription or quota required" if status_code in (401, 403, 429) else f"HTTP {status_code}"
                if status_code in (401, 403):
                    self._cooldown_until = _time.time() + 1800  # 30 min cooldown
                elif status_code == 429:
                    self._cooldown_until = _time.time() + 300   # 5 min cooldown
                print(f"[JSEARCH] Warning: Status {status_code}, error={err}")
                return []
        except Exception as e:
            print(f"[JSEARCH] Error: Failed to fetch jobs: {e}")
            return []


jsearch_service = JSearchService()
