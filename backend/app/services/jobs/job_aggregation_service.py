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
from .job_persistence_service import (
    upsert_jobs_to_db,
    expire_stale_jobs,
    query_jobs_from_db,
    get_jobs_stats_from_db,
)
from app.services.scheduler_service import start_task_run, finish_task_run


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


INDIA_POOL_SEEDS: List[Tuple[str, int]] = [
    ("Software Engineer", 1),
    ("Software Engineer", 2),
    ("Developer", 1),
    ("Developer", 2),
    ("Machine Learning AI Engineer", 1),
    ("Data Scientist", 1),
    ("Data Analyst", 1),
    ("Data Engineer", 1),
    ("Python Developer", 1),
    ("Java Developer", 1),
    ("Full Stack Developer", 1),
    ("Frontend React Developer", 1),
    ("Backend Engineer", 1),
    ("DevOps Cloud Engineer", 1),
    ("Cybersecurity Engineer", 1),
    ("UI UX Designer", 1),
    ("Product Manager", 1),
    ("Business Analyst", 1),
    ("Finance Accountant", 1),
    ("Digital Marketing", 1),
    ("Sales Executive", 1),
    ("HR Recruiter", 1),
    ("Operations Supply Chain", 1),
    ("Customer Support", 1),
    ("Embedded Electronics Engineer", 1),
    ("Mechanical Engineer", 1),
    ("Civil Electrical Engineer", 1),
    ("Healthcare Nurse Pharma", 1),
    ("Biotechnology Research", 1),
    ("Legal Compliance", 1),
    ("Education Teacher", 1),
    ("Consultant", 1),
]


class JobAggregationService:
    def __init__(self):
        self._cache: Dict[str, Tuple[float, List[NormalizedJob], Dict[str, Any]]] = {}
        self.cache_ttl_seconds = 300  # 5-minute TTL
        self._india_pool_jobs: List[NormalizedJob] = []
        self._india_pool_ts: float = 0.0
        self._india_pool_ttl: int = 10800  # 3-hour refreshed India pool
        self._india_pool_lock: Optional[asyncio.Lock] = None
        self._bg_sync_task: Optional[asyncio.Task] = None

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

    async def ensure_india_pool(self, force: bool = False, trigger: str = "scheduler") -> List[NormalizedJob]:
        """Populate and persist the deduplicated multi-domain India + Remote job pool (500+ real jobs)."""
        now = time.time()
        if not force and self._india_pool_jobs and (now - self._india_pool_ts < self._india_pool_ttl):
            return self._india_pool_jobs

        if self._india_pool_lock is None:
            self._india_pool_lock = asyncio.Lock()

        async with self._india_pool_lock:
            now = time.time()
            if not force and self._india_pool_jobs and (now - self._india_pool_ts < self._india_pool_ttl):
                return self._india_pool_jobs

            task_id = start_task_run("jobs_sync", trigger=trigger, next_interval_hours=6)
            errors: List[str] = []

            async def _safe_fetch(coro, label: str):
                try:
                    return await asyncio.wait_for(coro, timeout=14.0)
                except asyncio.TimeoutError:
                    errors.append(f"{label}: timeout")
                    return []
                except Exception as exc:
                    errors.append(f"{label}: {str(exc)[:120]}")
                    return []

            coroutines: List[Tuple[str, Any]] = []
            if adzuna_service.is_configured:
                for seed_q, seed_page in INDIA_POOL_SEEDS:
                    coroutines.append((
                        f"adzuna:{seed_q}:p{seed_page}",
                        adzuna_service.fetch_jobs(
                            query=seed_q,
                            location="",
                            country="India",
                            page=seed_page,
                            limit=50,
                        ),
                    ))
            if arbeitnow_service.is_configured:
                coroutines.append((
                    "arbeitnow:global",
                    arbeitnow_service.fetch_jobs(query="Engineer", location="Worldwide", country="Worldwide", page=1, limit=50),
                ))
            if remotive_service.is_configured:
                coroutines.append((
                    "remotive:global",
                    remotive_service.fetch_jobs(query="Software", location="Worldwide", country="Worldwide", page=1, limit=50),
                ))
            if jobicy_service.is_configured:
                coroutines.append((
                    "jobicy:global",
                    jobicy_service.fetch_jobs(query="Engineer", location="Worldwide", country="Worldwide", page=1, limit=50),
                ))
            if jsearch_service.is_configured:
                coroutines.append((
                    "jsearch:india",
                    jsearch_service.fetch_jobs(query="Software Engineer", location="India", country="India", page=1, limit=20),
                ))

            if not coroutines:
                finish_task_run(task_id, status="skipped", errors=["No job providers configured"])
                return self._india_pool_jobs

            collected: List[NormalizedJob] = []
            batch_size = 6
            for i in range(0, len(coroutines), batch_size):
                batch = coroutines[i : i + batch_size]
                batch_results = await asyncio.gather(
                    *[_safe_fetch(c, lbl) for lbl, c in batch],
                    return_exceptions=True,
                )
                for res in batch_results:
                    if isinstance(res, list):
                        collected.extend(res)
                if i + batch_size < len(coroutines):
                    await asyncio.sleep(0.2)

            added = 0
            updated = 0
            expired = 0
            if collected:
                deduped = job_deduplication_engine.deduplicate(collected)
                self._india_pool_jobs = deduped
                self._india_pool_ts = time.time()
                upsert_res = await asyncio.to_thread(upsert_jobs_to_db, deduped)
                added = upsert_res.get("added", 0)
                updated = upsert_res.get("updated", 0)
                expired = await asyncio.to_thread(expire_stale_jobs, 45)
                print(
                    f"[JOBS POOL] Synced {len(deduped)} unique jobs (from {len(collected)} fetched). "
                    f"DB added={added}, updated={updated}, expired={expired}"
                )
            else:
                if getattr(jsearch_service, "last_error", None):
                    errors.append(f"jsearch: {jsearch_service.last_error}")

            stats = await asyncio.to_thread(get_jobs_stats_from_db)
            finish_task_run(
                task_id,
                status="completed" if collected else "failed",
                discovered=len(collected),
                added=added,
                updated=updated,
                expired=expired,
                errors=errors[:25],
                meta={"totalActiveInDb": stats.get("totalActive", 0), "byProvider": stats.get("byProvider", {})},
            )
            return self._india_pool_jobs

    def start_background_sync(self):
        """Schedule periodic background warm-up & 6-hour refresh for the live India job pool."""
        try:
            loop = asyncio.get_running_loop()
        except RuntimeError:
            return

        if self._bg_sync_task is not None and not self._bg_sync_task.done():
            return

        async def _sync_loop():
            while True:
                try:
                    await self.ensure_india_pool(force=True)
                except Exception as exc:
                    print(f"[JOBS POOL] Background sync error: {exc}")
                await asyncio.sleep(6 * 3600)

        self._bg_sync_task = loop.create_task(_sync_loop())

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

        # ── 1. Fast DB-backed read (never blocks on background sync lock) ──
        cat_keywords = None
        if category and category.lower() in DISCOVERY_CATEGORIES:
            cat_keywords = DISCOVERY_CATEGORIES[category.lower()]["keywords"]

        db_jobs, db_total, db_sources, db_prov_counts = await asyncio.to_thread(
            query_jobs_from_db,
            safe_query,
            location,
            country,
            remote_only,
            getattr(filter_params, "workMode", None) if filter_params else None,
            getattr(filter_params, "employmentType", None) if filter_params else None,
            getattr(filter_params, "experienceLevel", None) if filter_params else None,
            getattr(filter_params, "salaryMin", None) if filter_params else None,
            category,
            getattr(filter_params, "industry", None) if filter_params else None,
            source,
            getattr(filter_params, "sort", "newest") if filter_params else "newest",
            page,
            limit,
            cat_keywords,
        )

        # If DB already has good matching results, return immediately with rich provider stats
        if db_total > 0 and (len(db_jobs) > 0 or page > 1):
            db_stats: Dict[str, Any] = {
                "adzuna": {"success": db_prov_counts.get("adzuna", 0) > 0, "count": db_prov_counts.get("adzuna", 0), "error": None if adzuna_service.is_configured else "API key not configured"},
                "arbeitnow": {"success": db_prov_counts.get("arbeitnow", 0) > 0, "count": db_prov_counts.get("arbeitnow", 0), "error": None},
                "remotive": {"success": db_prov_counts.get("remotive", 0) > 0, "count": db_prov_counts.get("remotive", 0), "error": None},
                "jobicy": {"success": db_prov_counts.get("jobicy", 0) > 0, "count": db_prov_counts.get("jobicy", 0), "error": None},
                "jsearch": {"success": db_prov_counts.get("jsearch", 0) > 0, "count": db_prov_counts.get("jsearch", 0), "error": getattr(jsearch_service, "last_error", None) if jsearch_service.is_configured else "API key not configured"},
                "active_jobs_db": {"success": db_prov_counts.get("active_jobs_db", 0) > 0, "count": db_prov_counts.get("active_jobs_db", 0), "error": None if active_jobs_service.is_configured else "API key not configured"},
            }
            return db_jobs, db_total, db_sources, db_stats

        # ── 2. Fallback to live provider fetch (and persist newly found jobs) ──
        cache_key = f"{safe_query}:{country}:{location}:{remote_only}:{category}:{source}:{page}:{limit}:{getattr(filter_params, 'workMode', '')}:{getattr(filter_params, 'employmentType', '')}:{getattr(filter_params, 'experienceLevel', '')}:{getattr(filter_params, 'sort', '')}".lower()
        cached = self._get_cache(cache_key)
        if cached:
            cached_jobs, cached_meta = cached
            start_idx = (page - 1) * limit
            page_slice = cached_jobs[start_idx : start_idx + limit] if start_idx < len(cached_jobs) else []
            return page_slice, len(cached_jobs), cached_meta.get("sources", ["Cache"]), cached_meta.get("providerStats", cached_meta)

        all_jobs: List[NormalizedJob] = []
        providers_used: List[str] = []
        provider_stats: Dict[str, Any] = {
            "adzuna": {"success": False, "count": 0, "error": None if adzuna_service.is_configured else "API key not configured"},
            "arbeitnow": {"success": False, "count": 0, "error": None},
            "remotive": {"success": False, "count": 0, "error": None},
            "jobicy": {"success": False, "count": 0, "error": None},
            "jsearch": {"success": False, "count": 0, "error": getattr(jsearch_service, "last_error", None) if jsearch_service.is_configured else "API key not configured"},
            "active_jobs_db": {"success": False, "count": 0, "error": None if active_jobs_service.is_configured else "API key not configured"},
        }

        # Clean natural-language query ("Python Developer in Bangalore" -> "Python Developer")
        search_q_for_provider = safe_query
        loc_for_provider = location
        if safe_query:
            m = re.match(r"^(.*?)\s+in\s+([A-Za-z\s]+)$", safe_query, flags=re.IGNORECASE)
            if m and len(m.group(1).strip()) >= 2:
                search_q_for_provider = m.group(1).strip()
                if not loc_for_provider or loc_for_provider.lower() in ("all", "all india", "all locations", "india", "worldwide"):
                    loc_for_provider = m.group(2).strip()

        queries_to_fetch = self.expand_query(search_q_for_provider, category=category)
        queries_to_fetch = queries_to_fetch[:2] if search_q_for_provider or category else BROAD_DISCOVERY_SEEDS[:2]

        tasks = []
        task_meta = []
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
                        location=loc_for_provider,
                        country=country,
                        page=page,
                        limit=50 if provider.name in ["adzuna", "arbeitnow"] else limit,
                        remote_only=remote_only,
                        category=category,
                    )
                )
                tasks.append(task)
                task_meta.append((provider.name, provider.display_name, q))

        # Generous 11s ceiling for live fallback
        if tasks:
            done, pending = await asyncio.wait(tasks, timeout=11.0)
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
                except Exception:
                    pass

        if jsearch_service.is_configured and not provider_stats["jsearch"]["success"] and getattr(jsearch_service, "last_error", None):
            provider_stats["jsearch"]["error"] = jsearch_service.last_error

        deduped_jobs = job_deduplication_engine.deduplicate(all_jobs)
        if deduped_jobs:
            # Persist newly discovered jobs asynchronously into SQLite/Postgres
            await asyncio.to_thread(upsert_jobs_to_db, deduped_jobs)

        filtered_jobs = deduped_jobs
        if filter_params:
            filtered_jobs = self.filter_and_sort_jobs(deduped_jobs, filter_params)
        else:
            if country and country.lower() not in ["all", "worldwide", ""]:
                c_low = country.lower()
                filtered_jobs = [
                    j for j in filtered_jobs
                    if c_low in (j.country or "").lower() or c_low in j.location.lower()
                ]
            if loc_for_provider and loc_for_provider.lower() not in ["all", "all locations", "india", "worldwide", ""]:
                loc_low = loc_for_provider.lower()
                filtered_jobs = [
                    j for j in filtered_jobs
                    if loc_low in j.location.lower()
                    or (j.city and loc_low in j.city.lower())
                    or (j.state and loc_low in j.state.lower())
                    or (country and country.lower() == "india" and india_geography_resolver.is_job_in_state(j.state, j.location, loc_for_provider))
                ]
            if remote_only:
                filtered_jobs = [j for j in filtered_jobs if j.workMode == "Remote"]

        total_matching = len(filtered_jobs)
        start_idx = (page - 1) * limit
        paginated_slice = filtered_jobs[start_idx : start_idx + limit] if start_idx < total_matching else []

        meta = {
            "sources": providers_used,
            "providerStats": provider_stats,
            "totalAvailable": total_matching,
        }
        self._set_cache(cache_key, filtered_jobs, meta)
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
