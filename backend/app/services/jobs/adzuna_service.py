"""
Adzuna API Adapter V4.5 — State-Aware Multi-Hub Aggregator
Fetches live jobs from Adzuna API, maps response into NormalizedJob schema,
uses IndiaGeographyResolver for high-precision City/State identification,
and expands State-level queries across primary urban & tech hiring hubs.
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
from .india_geography_resolver import india_geography_resolver, ALL_INDIAN_STATES_AND_UTS
from .apply_url_resolver import apply_url_resolver


COUNTRY_CODE_MAP = {
    "india": "in", "in": "in",
    "united states": "us", "usa": "us", "us": "us",
    "united kingdom": "gb", "uk": "gb", "gb": "gb", "great britain": "gb",
    "canada": "ca", "ca": "ca",
    "australia": "au", "au": "au",
    "germany": "de", "de": "de", "deutschland": "de",
    "france": "fr", "fr": "fr",
    "singapore": "sg", "sg": "sg",
    "south africa": "za", "za": "za",
    "netherlands": "nl", "nl": "nl",
    "new zealand": "nz", "nz": "nz",
}

COUNTRY_NAME_MAP = {
    "in": "India", "us": "United States", "gb": "United Kingdom",
    "ca": "Canada", "au": "Australia", "de": "Germany", "fr": "France",
    "sg": "Singapore", "za": "South Africa", "nl": "Netherlands", "nz": "New Zealand"
}

COUNTRY_CURRENCY_MAP = {
    "in": "INR", "us": "USD", "gb": "GBP", "ca": "CAD",
    "au": "AUD", "de": "EUR", "fr": "EUR", "sg": "SGD",
    "za": "ZAR", "nl": "EUR", "nz": "NZD"
}


class AdzunaService(BaseJobProvider):
    def __init__(self):
        self.default_country = "in"

    @property
    def name(self) -> str:
        return "adzuna"

    @property
    def display_name(self) -> str:
        return "Adzuna API"

    @property
    def is_configured(self) -> bool:
        return bool(self.app_id and self.app_key)

    @property
    def app_id(self) -> str:
        return (
            os.getenv("ADZUNA_APP_ID")
            or os.getenv("APPLICATION_ID")
            or os.getenv("ADZUNA_ID")
            or ""
        ).strip()

    @property
    def app_key(self) -> str:
        return (
            os.getenv("ADZUNA_APP_KEY")
            or os.getenv("APPLICATION_KEY")
            or os.getenv("ADZUNA_KEY")
            or os.getenv("ADZUNA_API_KEY")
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
        """Extract whether job is Remote, Hybrid, or On-site."""
        title = (raw_job.get("title") or "").lower()
        desc = (raw_job.get("description") or "").lower()
        loc = (raw_job.get("location", {}).get("display_name") or "").lower()

        if "remote" in loc or "remote" in title or "work from home" in desc or "wfh" in desc:
            return "Remote"
        if "hybrid" in title or "hybrid" in desc:
            return "Hybrid"
        return "On-site"

    def _determine_industry_and_category(self, title: str, category_tag: str, desc: str) -> Tuple[str, str]:
        """Categorize job cleanly using word-boundary regex prioritizing title & Adzuna category tag."""
        primary = f"{title} {category_tag}".lower()
        fallback = f"{primary} {(desc or '')[:400]}".lower()

        rules = [
            (["ai engineer", "machine learning", "deep learning", "nlp", "llm", "generative ai", "computer vision", "pytorch", "tensorflow"], "AI & Machine Learning", "AI & ML"),
            (["data scientist", "data analyst", "data engineer", "analytics", "business intelligence", "power bi", "tableau", "sql"], "Data Science & Analytics", "Data Science"),
            (["cybersecurity", "security engineer", "infosec", "soc analyst", "penetration tester", "ethical hacker", "iam"], "Cybersecurity", "Cybersecurity"),
            (["devops", "sre", "site reliability", "kubernetes", "cloud engineer", "aws", "azure", "gcp", "terraform", "docker"], "Cloud & DevOps", "Cloud & DevOps"),
            (["software engineer", "software developer", "full stack", "fullstack", "frontend", "front end", "backend", "back end", "react", "node", "python", "java", "golang", "developer", "programmer", "sde", "android", "ios", "flutter"], "Technology & Software", "Software Engineering"),
            (["embedded", "firmware", "vlsi", "fpga", "semiconductor", "electronics", "iot", "hardware engineer"], "Electronics & Embedded", "Electronics & Embedded"),
            (["mechanical", "civil", "electrical engineer", "cad", "manufacturing", "production engineer", "plant engineer"], "Core Engineering", "Core Engineering"),
            (["product manager", "product owner", "scrum master", "technical program manager"], "Product Management", "Product Management"),
            (["ui/ux", "ux designer", "ui designer", "graphic designer", "product designer", "figma", "animator", "creative"], "Design & Creative", "Design"),
            (["business analyst", "management consultant", "strategy", "project manager"], "Business & Consulting", "Business & Consulting"),
            (["healthcare", "nurse", "medical", "pharmacy", "pharma", "clinical", "biotech", "biotechnology", "doctor", "hospital"], "Healthcare & Life Sciences", "Healthcare"),
            (["accounting", "accountant", "finance", "financial", "auditing", "auditor", "tax", "banking", "fintech", "cpa", "chartered accountant"], "Finance & Banking", "Finance"),
            (["marketing", "digital marketing", "advertising", "seo", "content writer", "social media", "copywriter", "brand manager", "public relations"], "Marketing & Media", "Marketing"),
            (["legal", "lawyer", "attorney", "counsel", "compliance", "paralegal"], "Legal & Compliance", "Legal"),
            (["human resources", "hr manager", "hr executive", "talent acquisition", "recruiter", "recruitment", "people ops"], "Human Resources", "Human Resources"),
            (["logistics", "supply chain", "procurement", "operations manager", "operations executive", "warehouse"], "Operations & Supply Chain", "Operations"),
            (["customer support", "customer service", "technical support", "helpdesk", "client success"], "Customer Support", "Customer Support"),
            (["teacher", "teaching", "education", "tutor", "curriculum", "professor", "instructor", "lecturer"], "Education & Academia", "Education"),
            (["hospitality", "hotel", "travel", "chef", "tourism", "front desk"], "Hospitality & Travel", "Hospitality"),
            (["sales", "account executive", "bdr", "sdr", "business development"], "Sales & Business Development", "Sales"),
        ]

        for source_text in (primary, fallback):
            for keywords, industry, category in rules:
                for kw in keywords:
                    if re.search(r"\b" + re.escape(kw) + r"\b", source_text):
                        return industry, category

        return "Cross-Functional", "General"

    def _determine_experience_level(self, title: str, desc: str) -> str:
        text = f"{title} {desc}".lower()
        t_low = (title or "").lower()
        if any(k in t_low for k in ["intern", "internship", "trainee", "fresher", "graduate", "apprentice"]):
            return "Entry-Level"
        if any(k in t_low for k in ["lead", "principal", "director", "head of", "architect", "staff ", "vp "]):
            return "Senior"
        if any(k in t_low for k in ["senior", "sr.", "sr "]):
            return "Senior"
        if any(k in t_low for k in ["junior", "jr.", "jr ", "entry level", "entry-level", "associate"]):
            return "Entry-Level"
        if any(k in text for k in ["5+ years", "6+ years", "7+ years", "8+ years", "10+ years"]):
            return "Senior"
        if any(k in text for k in ["2+ years", "3+ years", "4+ years", "2-5 years", "3-5 years", "2-4 years", "3-6 years", "mid-level", "mid level"]):
            return "Mid-Level"
        if any(k in text for k in ["0-1 year", "0-2 year", "fresher", "no experience", "entry-level", "entry level", "internship"]):
            return "Entry-Level"
        return "Not specified"

    def _extract_skills(self, text: str) -> Tuple[List[str], List[str]]:
        SKILL_LIST = [
            "Python", "Java", "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Angular",
            "Vue.js", "C++", "C#", ".NET", "Golang", "Rust", "PHP", "Ruby", "Swift", "Kotlin",
            "SQL", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch", "Cassandra",
            "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform", "CI/CD", "Linux",
            "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "NLP", "Computer Vision",
            "Data Science", "Pandas", "NumPy", "Scikit-Learn", "Spark", "Hadoop", "Airflow", "Kafka",
            "Tableau", "Power BI", "Excel", "Git", "Jira", "Agile", "Scrum",
            "Figma", "UI/UX", "GraphQL", "REST API", "Microservices", "System Design",
            "Cybersecurity", "Blockchain", "DevOps", "Salesforce", "SAP"
        ]
        found: List[str] = []
        text_lower = text.lower()
        for skill in SKILL_LIST:
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, text_lower):
                found.append(skill)
        
        req = found[:5] if found else ["Communication", "Problem Solving"]
        pref = found[5:9] if len(found) > 5 else []
        return req, pref

    def _format_salary(self, min_val: Optional[float], max_val: Optional[float], currency: str = "INR") -> str:
        curr_symbol = "₹" if currency == "INR" else ("$" if currency == "USD" else currency)
        if min_val and max_val:
            if currency == "INR":
                min_lpa = min_val / 100000
                max_lpa = max_val / 100000
                return f"{curr_symbol}{min_lpa:.1f}L – {curr_symbol}{max_lpa:.1f}L / yr"
            return f"{curr_symbol}{int(min_val):,} – {curr_symbol}{int(max_val):,} / yr"
        elif min_val:
            if currency == "INR":
                return f"{curr_symbol}{min_val/100000:.1f}L+ / yr"
            return f"{curr_symbol}{int(min_val):,} / yr"
        return "Not disclosed"

    def normalize(self, raw: Dict[str, Any], idx: int = 0, country_code: str = "in") -> NormalizedJob:
        job_id = str(raw.get("id") or f"adzuna-{idx}")
        title = raw.get("title", "").replace("<strong>", "").replace("</strong>", "").strip() or "Professional Role"
        
        company_obj = raw.get("company", {})
        company_name = (company_obj.get("display_name") if isinstance(company_obj, dict) else str(company_obj)) or "Confidential Employer"
        
        desc = raw.get("description", "").replace("<strong>", "").replace("</strong>", "").strip()
        summary = desc[:240] + ("..." if len(desc) > 240 else "")
        
        location_obj = raw.get("location", {})
        loc_display = location_obj.get("display_name", "") if isinstance(location_obj, dict) else str(location_obj)
        
        country_name = COUNTRY_NAME_MAP.get(country_code, "India")
        currency = COUNTRY_CURRENCY_MAP.get(country_code, "INR")

        if country_code == "in":
            # Resolve strictly from location display + title to avoid false description city matches
            resolved_city, resolved_state, normalized_loc = india_geography_resolver.resolve_city_and_state(
                loc_display, title
            )
        else:
            normalized_loc = loc_display or country_name
            resolved_city = loc_display.split(",")[0].strip() if "," in loc_display else (loc_display or None)
            resolved_state = loc_display.split(",")[1].strip() if "," in loc_display else None
        
        # Clean up company logo
        clean_comp_domain = re.sub(r'[^a-zA-Z0-9]', '', company_name.lower())
        company_logo = f"https://logo.clearbit.com/{clean_comp_domain}.com" if clean_comp_domain else None
        
        work_mode = self._determine_work_mode(raw)
        contract_type = raw.get("contract_type")
        contract_time = raw.get("contract_time")
        title_low = title.lower()
        employment_type = "Full-time"
        if any(k in title_low for k in ["intern", "internship", "summer trainee", "apprentice"]):
            employment_type = "Internship"
        elif contract_time == "part_time":
            employment_type = "Part-time"
        elif contract_type == "contract":
            employment_type = "Contract"

        sal_min = raw.get("salary_min")
        sal_max = raw.get("salary_max")
        salary_display = self._format_salary(sal_min, sal_max, currency)

        cat_obj = raw.get("category", {})
        cat_tag = cat_obj.get("tag", "") if isinstance(cat_obj, dict) else ""
        industry, category = self._determine_industry_and_category(title, cat_tag, desc)
        experience_level = self._determine_experience_level(title, desc)
        req_skills, pref_skills = self._extract_skills(f"{title} {desc}")
        posted_iso = raw.get("created")
        posted_date_fmt = self._format_posted_date(posted_iso)

        raw_target_url = (
            raw.get("redirect_url")
            or raw.get("url")
            or raw.get("source_url")
            or raw.get("application_url")
            or "#"
        )

        resolved_apply = apply_url_resolver.resolve_apply_url(
            raw_url=raw_target_url,
            company=company_name,
            source="adzuna",
            follow_redirects=False
        )

        return NormalizedJob(
            id=f"adzuna-{job_id}",
            source="adzuna",
            sources=["adzuna"],
            sourceJobId=job_id,
            title=title,
            company=company_name,
            companyLogo=company_logo,
            description=desc or f"{title} at {company_name}",
            summary=summary,
            location=normalized_loc,
            country=country_name,
            city=resolved_city or None,
            state=resolved_state or None,
            workMode=work_mode,
            employmentType=employment_type,
            salaryMin=float(sal_min) if sal_min else None,
            salaryMax=float(sal_max) if sal_max else None,
            salaryCurrency=currency,
            salaryDisplay=salary_display,
            requiredSkills=req_skills,
            preferredSkills=pref_skills,
            experienceLevel=experience_level,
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
            rawMetadata={
                "adzuna_id": job_id,
                "category_label": cat_tag,
                "attribution": "Jobs by Adzuna",
                "resolved_state": resolved_state,
                "country_code": country_code,
            }
        )

    def _fetch_sync(self, url: str, params: Dict[str, Any]) -> Tuple[int, Dict[str, Any], Optional[str]]:
        """Synchronous HTTP fetch executed in threadpool."""
        query_string = urllib.parse.urlencode(params)
        full_url = f"{url}?{query_string}"
        headers = {"User-Agent": "CareerIQ-Engine/4.5"}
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
        location: str = "",
        country: Optional[str] = None,
        page: int = 1,
        limit: int = 50,
        remote_only: bool = False,
        category: Optional[str] = None,
    ) -> List[NormalizedJob]:
        """
        Fetch jobs from Adzuna API with high-capacity batching and dynamic country routing.
        Supports: in (India), us (USA), gb (UK), ca (Canada), au (Australia), de (Germany),
        fr (France), sg (Singapore), za (South Africa), nl (Netherlands), nz (New Zealand).
        """
        if not self.is_configured:
            print("[ADZUNA] Request skipped: Missing App ID or App Key")
            return []

        c_input = (country or "").strip().lower()
        loc_input = (location or "").strip().lower()

        # Resolve country code from explicit country parameter or location
        if c_input in ("worldwide", "global"):
            return []
        country_code = "in"
        if c_input in COUNTRY_CODE_MAP:
            country_code = COUNTRY_CODE_MAP[c_input]
        elif loc_input in COUNTRY_CODE_MAP:
            country_code = COUNTRY_CODE_MAP[loc_input]
        elif country and len(country) == 2:
            country_code = country.lower()

        safe_query = query if query and query.lower() != "all" else "Software Engineer"
        page_size = min(max(limit, 20), 50)
        url = f"https://api.adzuna.com/v1/api/jobs/{country_code}/search/{page}"

        search_locations: List[str] = []
        canonical_state = None

        if country_code == "in":
            # Determine if queried location is an Indian state
            canonical_state = india_geography_resolver.match_canonical_state(location)
            if canonical_state:
                hubs = india_geography_resolver.get_state_search_hubs(canonical_state)
                valid_hubs = [h for h in hubs if h.lower() != canonical_state.lower()]
                search_locations = valid_hubs[:3] + [canonical_state]
            elif location and location.lower() not in ["all", "all india", "india", "worldwide", ""]:
                search_locations = [location]
            else:
                search_locations = [""]
        else:
            # International search
            if location and location.lower() not in ["all", "all locations", "worldwide", country_code, ""]:
                search_locations = [location]
            else:
                search_locations = [""]

        fetch_tasks = []
        for loc in search_locations:
            params: Dict[str, Any] = {
                "app_id": self.app_id,
                "app_key": self.app_key,
                "what": safe_query,
                "results_per_page": str(page_size),
                "content-type": "application/json",
            }
            if loc:
                params["where"] = loc
            fetch_tasks.append(asyncio.to_thread(self._fetch_sync, url, params))

        responses = await asyncio.gather(*fetch_tasks, return_exceptions=True)
        all_collected_results = []

        for loc, resp in zip(search_locations, responses):
            if isinstance(resp, tuple) and resp[0] == 200:
                raw_list = resp[1].get("results", [])
                print(f"[ADZUNA] ({country_code.upper()}) Results for '{loc}': {len(raw_list)}")
                all_collected_results.extend(raw_list)

        # Normalize and assign state & city with country code
        normalized_jobs = [self.normalize(r, idx, country_code=country_code) for idx, r in enumerate(all_collected_results)]
        
        # If an Indian state was explicitly requested, verify state membership
        if canonical_state and country_code == "in":
            state_filtered = [
                j for j in normalized_jobs
                if india_geography_resolver.is_job_in_state(j.state, j.location, canonical_state)
            ]
            print(f"[ADZUNA] State '{canonical_state}' Verified Filter: {len(normalized_jobs)} -> {len(state_filtered)} jobs")
            return state_filtered if state_filtered else normalized_jobs

        return normalized_jobs


adzuna_service = AdzunaService()
