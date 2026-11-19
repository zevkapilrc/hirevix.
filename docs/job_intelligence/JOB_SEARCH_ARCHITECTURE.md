# JOB SEARCH ARCHITECTURE
**Hirevix AI Career Operating System — Aggregation, Routing & Ranking Pipeline**

---

## 1. High-Level Architecture Diagram

```
[ Frontend: /jobs ]  <--->  [ Next.js API Proxy: /api/jobs ] (Timeout: 15s)
                                       |
                                       v
                    [ FastAPI Router: /api/v1/jobs/search ]
                                       |
                        [ JobAggregationService ]
            +--------------------------+--------------------------+
            |                          |                          |
            v                          v                          v
      [ AdzunaProvider ]       [ ArbeitnowProvider ]     [ RemotiveProvider ]
    (Dynamic Country Code)    (Europe & Remote Feed)    (Global Remote Feed)
            |                          |                          |
            v                          v                          v
      [ JobicyProvider ]       [ JSearchProvider ]       [ ActiveJobsProvider ]
    (Worldwide Remote Feed)   (Optional RapidAPI)       (Optional ATS Feed)
            +--------------------------+--------------------------+
                                       |
                       [ Normalized Job Raw Pool ] (100 - 400+ jobs)
                                       |
                    [ JobDeduplicationEngine ]
          (Hash: norm_company + norm_title + location_cluster)
                                       |
                    [ Multi-Vector Filter & Ranker ]
          (Country, City, Mode, Type, Experience, Salary, Category)
                                       |
                    [ Personalized Match Calibration ]
            (ATS Score, Skills Match, Fit Explanation)
                                       |
                 [ Paginated Response + Source Provenance ]
```

---

## 2. Core Architectural Pillars

1. **Adapter Pattern (`BaseJobProvider`):**
   - Each source implements `name`, `display_name`, `is_configured`, and `async fetch_jobs(query, location, country, page, limit, remote_only)`.
   - Providers handle their own network boundaries, headers, rate limiters, and normalizations into canonical `NormalizedJob` records.

2. **Concurrent Parallel Gathering:**
   - Provider calls are scheduled concurrently using `asyncio.gather(*tasks, return_exceptions=True)`.
   - A slow or failed provider does not block or fail the entire request; the aggregator collects all successful sets and logs degraded providers.

3. **In-Memory TTL Caching:**
   - 5-minute thread-safe cache based on `query:country:location:remote:category:page:limit`.
   - Protects third-party APIs from excessive repeated queries while ensuring responsive page loads (< 100ms on cache hit).

4. **Multi-Vector Pre-Slice Filtering:**
   - Filters (work mode, employment type, salary, experience level, country) are evaluated against the aggregate pool *before* pagination slicing, ensuring page boundaries accurately represent matching listings.
