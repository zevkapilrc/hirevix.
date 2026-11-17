"""
Job Aggregation Service V4.5 — State-Aware Scalable Engine
Coordinates concurrent parallel fetching from registered BaseJobProvider instances:
1. AdzunaProvider (up to 50 jobs/page, State-to-Metro expansion)
2. JSearchProvider (multi-page batching, State normalization)
3. ActiveJobsProvider (ATS indexed pool)

Features:
- Semantic search query expansion
- Deduplication and multi-source attribution
- State-aware high-precision geographic filtering
- Pre-slice multi-vector filtering (fixes low-job count bug)
- Thread-safe TTL caching
- Accurate pagination with hasMore / total counters
"""

import asyncio
import time
import re
from typing import List, Dict, Any, Optional, Tuple

from .base_provider import BaseJobProvider
from .models import NormalizedJob, JobSearchParams
from .adzuna_service import adzuna_service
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


class JobAggregationService:
    def __init__(self):
        # In-memory cache with 5-minute TTL: { cache_key: (timestamp, List[NormalizedJob], Dict[str, Any]) }
        self._cache: Dict[str, Tuple[float, List[NormalizedJob], Dict[str, Any]]] = {}
        self.cache_ttl_seconds = 300
        
        # Registry of active providers
        self.providers: List[BaseJobProvider] = [
            adzuna_service,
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

    def expand_query(self, query: str) -> List[str]:
        """
        Generate semantically relevant search variations to ensure high-volume
        discovery across external provider indices without irrelevant drift.
        """
        q = (query or "").strip().lower()
        if not q or q == "all":
            return BROAD_DISCOVERY_SEEDS[:4]

        # Domain expansions
        if "python" in q:
            return [query, f"{query} Engineer", "Python Backend Developer", "Django Developer", "Data Engineer Python"]
        if "data scientist" in q or "data science" in q:
            return [query, "Machine Learning Engineer", "AI Data Scientist", "Data Analyst", "Applied Scientist"]
        if "frontend" in q or "react" in q:
            return [query, "React Developer", "Next.js Frontend Engineer", "UI Developer", "Full Stack Developer"]
        if "full stack" in q:
            return [query, "Full Stack Engineer", "Software Engineer Full Stack", "Web Developer Full Stack"]
        if "backend" in q:
            return [query, "Backend Engineer", "Software Development Engineer", "API Developer"]
        if "ai" in q or "machine learning" in q:
            return [query, "AI Engineer", "Machine Learning Scientist", "GenAI Engineer", "Deep Learning Engineer"]
        if "java" in q:
            return [query, "Java Developer", "Spring Boot Engineer", "Backend Java Developer"]
        if "analyst" in q:
            return [query, "Business Analyst", "Data Analyst", "Financial Analyst", "Operations Analyst"]

        # Default query + general title expansion
        return [query, f"{query} Specialist", f"Senior {query}"]

    async def aggregate_jobs(
        self,
        query: str = "",
        location: str = "All",
        remote_only: bool = False,
        page: int = 1,
        limit: int = 20,
        filter_params: Optional[JobSearchParams] = None,
    ) -> Tuple[List[NormalizedJob], int, List[str], Dict[str, Any]]:
        """
        Concurrently queries registered providers in parallel.
        Performs query expansion, state-aware hub resolution, normalization, deduplication, filtering, and pagination.
        Returns: (paginated_jobs, total_matching, active_sources, provider_stats).
        """
        safe_query = query.strip() if query and query.lower() != "all" else ""
        cache_key = f"{safe_query}:{location}:{remote_only}:{page}:{limit}".lower()
        cached = self._get_cache(cache_key)
        if cached:
            cached_jobs, cached_meta = cached
            print(f"[AGGREGATION] Cache hit for key '{cache_key}': {len(cached_jobs)} jobs")
            return cached_jobs[:limit], len(cached_jobs), cached_meta.get("sources", ["Cache"]), cached_meta

        all_jobs: List[NormalizedJob] = []
        providers_used: List[str] = []
        provider_stats: Dict[str, Any] = {
            "adzuna": {"success": False, "count": 0},
            "jsearch": {"success": False, "count": 0},
            "active_jobs_db": {"success": False, "count": 0},
        }

        # Query Expansion (fetch primary + top semantic variations)
        queries_to_fetch = self.expand_query(safe_query)
        queries_to_fetch = queries_to_fetch[:2] if safe_query else BROAD_DISCOVERY_SEEDS[:3]

        print(f"[AGGREGATION] Starting fetch for queries={queries_to_fetch}, location='{location}', page={page}")

        tasks = []
        task_meta = []  # (provider_name, provider_display, query)

        for provider in self.providers:
            if not provider.is_configured:
                continue
            for q in queries_to_fetch:
                tasks.append(
                    provider.fetch_jobs(
                        query=q,
                        location=location,
                        page=page,
                        limit=50 if provider.name == "adzuna" else limit,
                        remote_only=remote_only,
                    )
                )
                task_meta.append((provider.name, provider.display_name, q))

        # Execute all tasks in parallel with error boundary isolation
        results = await asyncio.gather(*tasks, return_exceptions=True)

        # Collect and record stats
        for (prov_name, prov_display, q), res in zip(task_meta, results):
            if isinstance(res, list) and len(res) > 0:
                all_jobs.extend(res)
                if prov_display not in providers_used:
                    providers_used.append(prov_display)
                
                curr_stat = provider_stats.get(prov_name, {"success": True, "count": 0})
                curr_stat["success"] = True
                curr_stat["count"] = curr_stat.get("count", 0) + len(res)
                provider_stats[prov_name] = curr_stat

        raw_count = len(all_jobs)
        print(f"[AGGREGATION] Combined Raw Count across providers: {raw_count}")

        # Deduplicate identical listings
        deduped_jobs = job_deduplication_engine.deduplicate(all_jobs)
        removed_count = raw_count - len(deduped_jobs)
        print(f"[DEDUP] Raw: {raw_count} -> Duplicates removed: {removed_count} -> Unique remaining: {len(deduped_jobs)}")

        # Multi-vector filtering applied on the FULL deduped dataset BEFORE pagination slicing
        if filter_params:
            filtered_jobs = self.filter_and_sort_jobs(deduped_jobs, filter_params)
        elif location and location.lower() not in ["all", "all india", "india", ""]:
            # State / Location filter verification
            filtered_jobs = [
                j for j in deduped_jobs
                if india_geography_resolver.is_job_in_state(j.state, j.location, location)
                or (location.lower() in j.location.lower())
            ]
        else:
            filtered_jobs = deduped_jobs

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
        """Apply multi-vector filters, strict State matching, and sorting before slicing."""
        filtered = jobs

        # 1. State / Location Match
        if params.location and params.location.lower() not in ["all", "all india", "india", ""]:
            loc_query = params.location.strip()
            filtered = [
                j for j in filtered
                if india_geography_resolver.is_job_in_state(j.state, j.location, loc_query)
                or (loc_query.lower() in j.location.lower())
                or (j.city and loc_query.lower() in j.city.lower())
            ]

        # 2. Work Mode
        if params.workMode and params.workMode.lower() not in ["all", ""]:
            filtered = [j for j in filtered if j.workMode.lower() == params.workMode.lower()]
        elif params.remote:
            filtered = [j for j in filtered if j.workMode == "Remote"]

        # 3. Employment Type
        if params.employmentType and params.employmentType.lower() not in ["all", ""]:
            filtered = [j for j in filtered if j.employmentType.lower() == params.employmentType.lower()]

        # 4. Experience Level
        if params.experienceLevel and params.experienceLevel.lower() not in ["all", ""]:
            filtered = [j for j in filtered if j.experienceLevel.lower() == params.experienceLevel.lower()]

        # 5. Minimum Salary
        if params.salaryMin:
            filtered = [j for j in filtered if j.salaryMin and j.salaryMin >= params.salaryMin]

        # 6. Industry
        if params.industry and params.industry.lower() not in ["all", ""]:
            ind_lower = params.industry.lower()
            filtered = [j for j in filtered if ind_lower in j.industry.lower() or ind_lower in j.category.lower()]

        # Sorting
        if params.sort == "newest":
            filtered.sort(key=lambda j: j.postedAt or "", reverse=True)
        elif params.sort == "salary_high":
            filtered.sort(key=lambda j: j.salaryMax or j.salaryMin or 0, reverse=True)
        elif params.sort == "salary_low":
            filtered.sort(key=lambda j: j.salaryMin or 0)

        return filtered


job_aggregation_service = JobAggregationService()
