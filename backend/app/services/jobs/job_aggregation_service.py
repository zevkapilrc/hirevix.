"""
Job Aggregation Service V5.0 — Global Multi-Provider Intelligence Engine
Coordinates concurrent parallel fetching from 6 registered BaseJobProvider instances:
1. AdzunaProvider (Dynamic multi-country routing: IN, US, UK, CA, AU, DE, FR, SG, ZA, NL, NZ)
2. ArbeitnowProvider (European & Global Remote 300+ jobs)
3. RemotiveProvider (Worldwide Remote tech & product roles)
4. JobicyProvider (Global cross-border remote opportunities)
5. JSearchProvider (RapidAPI Google Jobs search fallback)
6. ActiveJobsProvider (RapidAPI live ATS indexed pool)

Features:
- Semantic query expansion & 20 Discovery Categories
- Dynamic multi-country and metropolitan hub routing
- Deduplication and multi-source attribution
- Pre-slice multi-vector filtering (fixes low-job count bug)
- Thread-safe TTL caching (5 minutes)
- Accurate pagination with hasMore / total counters
- Graceful error isolation (a failed or rate-limited provider does not block others)
"""

import asyncio
import time
import re
from typing import List, Dict, Any, Optional, Tuple

from .base_provider import BaseJobProvider
from .models import NormalizedJob, JobSearchParams
from .adzuna_service import adzuna_service
from .arbeitnow_service import arbeitnow_service
from .remotive_service import remotive_service
from .jobicy_service import jobicy_service
from .jsearch_service import jsearch_service
from .active_jobs_service import active_jobs_service
from .job_deduplication_engine import job_deduplication_engine
from .india_geography_resolver import india_geography_resolver, ALL_INDIAN_STATES_AND_UTS


# ── BROAD SEED CATEGORIES FOR EMPTY/GENERAL QUERIES ──────────────────
BROAD_DISCOVERY_SEEDS = [
    "Software Engineer",
    "Data Scientist",
    "Full Stack Developer",
    "DevOps Engineer",
    "Business Analyst",
    "Machine Learning Engineer",
    "Product Manager",
    "UI UX Designer",
]

# ── 20 DISCOVERY CATEGORIES SPECIFICATION ────────────────────────────
DISCOVERY_CATEGORIES: Dict[str, Dict[str, Any]] = {
    "fresher-jobs": {
        "slug": "fresher-jobs",
        "name": "Fresher Jobs",
        "badge": "Entry-Level",
        "keywords": ["fresher", "entry level", "graduate", "junior", "trainee", "associate"],
    },
    "paid-internships": {
        "slug": "paid-internships",
        "name": "Paid Internships",
        "badge": "Internship",
        "keywords": ["intern", "internship", "working student", "praktikum", "summer intern"],
    },
    "worldwide-remote": {
        "slug": "worldwide-remote",
        "name": "Worldwide Remote",
        "badge": "Global Remote",
        "keywords": ["remote", "worldwide", "anywhere", "work from home", "wfh"],
    },
    "ai-ml": {
        "slug": "ai-ml",
        "name": "AI & Machine Learning",
        "badge": "Artificial Intelligence",
        "keywords": ["ai", "machine learning", "deep learning", "nlp", "llm", "computer vision", "pytorch", "tensorflow", "data scientist"],
    },
    "software-engineering": {
        "slug": "software-engineering",
        "name": "Software Engineering",
        "badge": "Engineering",
        "keywords": ["software engineer", "developer", "sde", "programmer", "software development"],
    },
    "full-stack": {
        "slug": "full-stack",
        "name": "Full Stack Development",
        "badge": "Full Stack",
        "keywords": ["full stack", "fullstack", "react python", "mern", "web developer"],
    },
    "frontend-uiux": {
        "slug": "frontend-uiux",
        "name": "Frontend & UI/UX",
        "badge": "Design & UI",
        "keywords": ["frontend", "front end", "react", "next.js", "vue", "ui/ux", "designer", "figma"],
    },
    "backend-cloud": {
        "slug": "backend-cloud",
        "name": "Backend & Cloud",
        "badge": "Backend",
        "keywords": ["backend", "back end", "node.js", "python", "golang", "java", "api", "microservices"],
    },
    "data-analytics": {
        "slug": "data-analytics",
        "name": "Data Science & Analytics",
        "badge": "Analytics",
        "keywords": ["data scientist", "data analyst", "business intelligence", "sql", "tableau", "power bi", "analytics"],
    },
    "devops-sre": {
        "slug": "devops-sre",
        "name": "DevOps & SRE",
        "badge": "DevOps",
        "keywords": ["devops", "sre", "reliability engineer", "kubernetes", "docker", "ci/cd", "terraform", "aws", "cloud engineer"],
    },
    "product-management": {
        "slug": "product-management",
        "name": "Product Management",
        "badge": "Product",
        "keywords": ["product manager", "pm", "technical product manager", "product owner", "scrum master"],
    },
    "cybersecurity": {
        "slug": "cybersecurity",
        "name": "Cybersecurity",
        "badge": "Security",
        "keywords": ["security", "cyber", "infosec", "soc analyst", "penetration tester", "security engineer"],
    },
    "mobile-dev": {
        "slug": "mobile-dev",
        "name": "Mobile Development",
        "badge": "Mobile",
        "keywords": ["ios", "android", "mobile developer", "flutter", "react native", "swift", "kotlin"],
    },
    "blockchain-web3": {
        "slug": "blockchain-web3",
        "name": "Blockchain & Web3",
        "badge": "Web3",
        "keywords": ["blockchain", "web3", "smart contracts", "solidity", "crypto", "ethereum"],
    },
    "qa-testing": {
        "slug": "qa-testing",
        "name": "QA & Automation Testing",
        "badge": "QA & Test",
        "keywords": ["qa", "quality assurance", "test engineer", "automation testing", "selenium", "cypress", "sdet"],
    },
    "hardware-embedded": {
        "slug": "hardware-embedded",
        "name": "Hardware & Embedded",
        "badge": "Embedded",
        "keywords": ["embedded", "hardware", "firmware", "iot", "vlsi", "fpga", "semiconductor"],
    },
    "it-support": {
        "slug": "it-support",
        "name": "IT Support & Systems",
        "badge": "IT & Systems",
        "keywords": ["it support", "system administrator", "helpdesk", "network engineer", "sysadmin"],
    },
    "sales-bd": {
        "slug": "sales-bd",
        "name": "Sales & Business Dev",
        "badge": "Sales",
        "keywords": ["sales", "business development", "bdr", "sdr", "account executive", "client success"],
    },
    "marketing-growth": {
        "slug": "marketing-growth",
        "name": "Marketing & Growth",
        "badge": "Marketing",
        "keywords": ["marketing", "growth", "seo", "content", "social media", "digital marketing", "copywriter"],
    },
    "finance-fintech": {
        "slug": "finance-fintech",
        "name": "Finance & FinTech",
        "badge": "Finance",
        "keywords": ["finance", "financial", "fintech", "banking", "accountant", "accounting", "risk analyst"],
    },
}


class JobAggregationService:
    def __init__(self):
        self._cache: Dict[str, Tuple[float, List[NormalizedJob], Dict[str, Any]]] = {}
        self.cache_ttl_seconds = 300  # 5-minute TTL

        # Active providers list (ordered by priority & yield)
        self.providers: List[BaseJobProvider] = [
            adzuna_service,
            arbeitnow_service,
            remotive_service,
            jobicy_service,
            jsearch_service,
            active_jobs_service,
        ]

    def register_provider(self, provider: BaseJobProvider):
        """Allows dynamic runtime registration of new job providers."""
        if provider not in self.providers:
            self.providers.append(provider)

    def _get_cache(self, key: str) -> Optional[Tuple[List[NormalizedJob], Dict[str, Any]]]:
        if key in self._cache:
            ts, jobs, meta = self._cache[key]
            if time.time() - ts < self.cache_ttl_seconds:
                return jobs, meta
        return None

    def _set_cache(self, key: str, jobs: List[NormalizedJob], meta: Dict[str, Any]):
        self._cache[key] = (time.time(), jobs, meta)

    def expand_query(self, query: str, category: Optional[str] = None) -> List[str]:
        """
        Generate semantically relevant search variations based on query and/or category.
        """
        # If a category is selected, extract its primary search terms
        if category and category.lower() in DISCOVERY_CATEGORIES:
            cat_info = DISCOVERY_CATEGORIES[category.lower()]
            return [cat_info["name"]] + cat_info["keywords"][:2]

        q = (query or "").strip().lower()
        if not q or q == "all":
            return BROAD_DISCOVERY_SEEDS[:3]

        if "python" in q:
            return [query, f"{query} Engineer", "Python Backend Developer"]
        if "data scientist" in q or "data science" in q:
            return [query, "Machine Learning Engineer", "Data Analyst"]
        if "frontend" in q or "react" in q:
            return [query, "React Developer", "Next.js Frontend Engineer"]
        if "full stack" in q:
            return [query, "Full Stack Engineer", "Software Engineer Full Stack"]
        if "backend" in q:
            return [query, "Backend Engineer", "Software Development Engineer"]
        if "ai" in q or "machine learning" in q:
            return [query, "AI Engineer", "Machine Learning Scientist"]
        if "java" in q:
            return [query, "Java Developer", "Spring Boot Engineer"]
        if "analyst" in q:
            return [query, "Business Analyst", "Data Analyst"]
        if "fresher" in q or "entry" in q:
            return [query, "Graduate Engineer Trainee", "Junior Developer"]
        if "intern" in q:
            return [query, "Software Engineering Intern", "Product Intern"]

        return [query, f"{query} Specialist"]

    async def aggregate_jobs(
        self,
        query: str = "",
        location: str = "All",
        country: Optional[str] = None,
        remote_only: bool = False,
        category: Optional[str] = None,
        source: Optional[str] = None,
        page: int = 1,
        limit: int = 20,
        filter_params: Optional[JobSearchParams] = None,
    ) -> Tuple[List[NormalizedJob], int, List[str], Dict[str, Any]]:
        """
        Concurrently queries registered providers in parallel.
        Performs query expansion, dynamic country routing, normalization, deduplication, filtering, and pagination.
        Returns: (paginated_jobs, total_matching, active_sources, provider_stats).
        """
        safe_query = query.strip() if query and query.lower() != "all" else ""
        cache_key = f"{safe_query}:{country}:{location}:{remote_only}:{category}:{source}:{page}:{limit}".lower()
        cached = self._get_cache(cache_key)
        if cached:
            cached_jobs, cached_meta = cached
            print(f"[AGGREGATION] Cache hit for key '{cache_key}': {len(cached_jobs)} jobs")
            return cached_jobs[:limit], len(cached_jobs), cached_meta.get("sources", ["Cache"]), cached_meta

        all_jobs: List[NormalizedJob] = []
        providers_used: List[str] = []
        provider_stats: Dict[str, Any] = {
            "adzuna": {"success": False, "count": 0},
            "arbeitnow": {"success": False, "count": 0},
            "remotive": {"success": False, "count": 0},
            "jobicy": {"success": False, "count": 0},
            "jsearch": {"success": False, "count": 0},
            "active_jobs_db": {"success": False, "count": 0},
        }

        # Query Expansion (fetch primary + top semantic variation)
        queries_to_fetch = self.expand_query(safe_query, category=category)
        queries_to_fetch = queries_to_fetch[:2] if safe_query or category else BROAD_DISCOVERY_SEEDS[:2]

        print(f"[AGGREGATION] Starting fetch for queries={queries_to_fetch}, country='{country}', location='{location}', page={page}")

        tasks = []
        task_meta = []  # (provider_name, provider_display, query)

        # Filter active providers if source filter is specified
        target_providers = self.providers
        if source and source.lower() not in ["all", ""]:
            target_providers = [p for p in self.providers if p.name.lower() == source.lower()]
            if not target_providers:
                target_providers = self.providers

        for provider in target_providers:
            if not provider.is_configured:
                continue
            for q in queries_to_fetch:
                task = asyncio.create_task(
                    provider.fetch_jobs(
                        query=q,
                        location=location,
                        country=country,
                        page=page,
                        limit=50 if provider.name in ["adzuna", "arbeitnow"] else limit,
                        remote_only=remote_only,
                        category=category,
                    )
                )
                tasks.append(task)
                task_meta.append((provider.name, provider.display_name, q))

        # Execute all tasks in parallel with 4.5s timeout ceiling for fast response
        if tasks:
            done, pending = await asyncio.wait(tasks, timeout=4.5)
            for p in pending:
                p.cancel()

            task_to_meta = {t: meta for t, meta in zip(tasks, task_meta)}
            for t in done:
                try:
                    res = t.result()
                    prov_name, prov_display, q = task_to_meta[t]
                    if isinstance(res, list) and len(res) > 0:
                        all_jobs.extend(res)
                        if prov_display not in providers_used:
                            providers_used.append(prov_display)

                        curr_stat = provider_stats.get(prov_name, {"success": True, "count": 0})
                        curr_stat["success"] = True
                        curr_stat["count"] = curr_stat.get("count", 0) + len(res)
                        provider_stats[prov_name] = curr_stat
                except Exception as err:
                    pass

        raw_count = len(all_jobs)
        print(f"[AGGREGATION] Combined Raw Count across providers: {raw_count}")

        # Deduplicate identical listings
        deduped_jobs = job_deduplication_engine.deduplicate(all_jobs)
        removed_count = raw_count - len(deduped_jobs)
        print(f"[DEDUP] Raw: {raw_count} -> Duplicates removed: {removed_count} -> Unique remaining: {len(deduped_jobs)}")

        # Multi-vector filtering applied on the FULL deduped dataset BEFORE pagination slicing
        filtered_jobs = deduped_jobs
        if filter_params:
            filtered_jobs = self.filter_and_sort_jobs(deduped_jobs, filter_params)
        else:
            # Baseline filtering
            if country and country.lower() not in ["all", "worldwide", ""]:
                c_low = country.lower()
                filtered_jobs = [
                    j for j in filtered_jobs
                    if c_low in (j.country or "").lower() or c_low in j.location.lower()
                ]
            if location and location.lower() not in ["all", "all locations", "india", "worldwide", ""]:
                loc_low = location.lower()
                filtered_jobs = [
                    j for j in filtered_jobs
                    if loc_low in j.location.lower()
                    or (j.city and loc_low in j.city.lower())
                    or (j.state and loc_low in j.state.lower())
                    or (country and country.lower() == "india" and india_geography_resolver.is_job_in_state(j.state, j.location, location))
                ]
            if remote_only:
                filtered_jobs = [j for j in filtered_jobs if j.workMode == "Remote"]

        total_matching = len(filtered_jobs)

        # Paginate the filtered results
        start_idx = (page - 1) * limit
        paginated_slice = filtered_jobs[start_idx : start_idx + limit] if start_idx < total_matching else filtered_jobs[:limit]

        meta = {
            "sources": providers_used,
            "providerStats": provider_stats,
            "totalAvailable": total_matching,
        }
        self._set_cache(cache_key, filtered_jobs, meta)

        print(f"[PAGINATION] Page {page}: Returning {len(paginated_slice)} jobs (Total Matching: {total_matching})")
        return paginated_slice, total_matching, providers_used, provider_stats

    def filter_and_sort_jobs(
        self,
        jobs: List[NormalizedJob],
        params: JobSearchParams,
    ) -> List[NormalizedJob]:
        """Apply multi-vector filters, country matching, category matching, and sorting."""
        filtered = jobs

        # 1. Country Match
        if params.country and params.country.lower() not in ["all", "worldwide", ""]:
            c_low = params.country.strip().lower()
            filtered = [
                j for j in filtered
                if c_low in (j.country or "").lower() or c_low in j.location.lower()
            ]

        # 2. Location / State / City Match
        if params.location and params.location.lower() not in ["all", "all locations", "all india", "india", "worldwide", ""]:
            loc_query = params.location.strip().lower()
            filtered = [
                j for j in filtered
                if loc_query in j.location.lower()
                or (j.city and loc_query in j.city.lower())
                or (j.state and loc_query in j.state.lower())
                or (params.country and params.country.lower() == "india" and india_geography_resolver.is_job_in_state(j.state, j.location, params.location))
            ]

        # 3. Work Mode
        if params.workMode and params.workMode.lower() not in ["all", ""]:
            filtered = [j for j in filtered if j.workMode.lower() == params.workMode.lower()]
        elif params.remote:
            filtered = [j for j in filtered if j.workMode == "Remote"]

        # 4. Employment Type
        if params.employmentType and params.employmentType.lower() not in ["all", ""]:
            filtered = [j for j in filtered if j.employmentType.lower() == params.employmentType.lower()]

        # 5. Experience Level
        if params.experienceLevel and params.experienceLevel.lower() not in ["all", ""]:
            lvl_lower = params.experienceLevel.lower()
            filtered = [
                j for j in filtered
                if lvl_lower in j.experienceLevel.lower()
                or (lvl_lower in ["fresher", "entry-level", "entry"] and j.experienceLevel.lower() in ["entry-level", "junior"])
            ]

        # 6. Minimum Salary
        if params.salaryMin:
            filtered = [j for j in filtered if j.salaryMin and j.salaryMin >= params.salaryMin]

        # 7. Category / Industry
        if params.category and params.category.lower() in DISCOVERY_CATEGORIES:
            cat_keywords = [k.lower() for k in DISCOVERY_CATEGORIES[params.category.lower()]["keywords"]]
            filtered = [
                j for j in filtered
                if any(k in j.title.lower() for k in cat_keywords)
                or any(k in (j.category or "").lower() for k in cat_keywords)
                or any(any(k in s.lower() for k in cat_keywords) for s in j.requiredSkills)
            ]
        elif params.industry and params.industry.lower() not in ["all", ""]:
            ind_lower = params.industry.lower()
            filtered = [j for j in filtered if ind_lower in j.industry.lower() or ind_lower in j.category.lower()]

        # 8. Source Provider
        if params.source and params.source.lower() not in ["all", ""]:
            src_lower = params.source.lower()
            filtered = [j for j in filtered if src_lower in j.source.lower() or any(src_lower in s.lower() for s in j.sources)]

        # 9. Sorting
        if params.sort == "newest":
            filtered.sort(key=lambda j: j.postedAt or "", reverse=True)
        elif params.sort == "salary_high":
            filtered.sort(key=lambda j: j.salaryMax or j.salaryMin or 0, reverse=True)
        elif params.sort == "salary_low":
            filtered.sort(key=lambda j: j.salaryMin or 0)

        return filtered


job_aggregation_service = JobAggregationService()
