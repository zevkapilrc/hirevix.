# HIREVIX JOB AGGREGATION ARCHITECTURE
**Product:** Hirevix AI Career Operating System  
**Module:** Universal Job Aggregation & Normalization Engine  
**Environment:** Python 3.14 / FastAPI / AsyncIO  
**Version:** V3.0 Unified Engine

---

## 1. Architectural Overview

The Hirevix Job Aggregation Engine coordinates asynchronous data fetching across multiple external job boards and enterprise ATS feeds. It unifies disparate schemas into a canonical `NormalizedJob` model, deduplicates identical job postings across sources, performs state-aware Indian location resolution, and caches responses with a configurable time-to-live (TTL).

```mermaid
flowchart TD
    Client["Frontend Client / UniversalJobService"] -->|GET /api/v1/jobs/search| Router["FastAPI Router: backend/app/routes/jobs.py"]
    Router --> Service["JobAggregationService (AsyncIO Coordinator)"]
    
    subgraph Providers ["Provider Aggregation Layer (Parallel Fetch)"]
        Service -->|async fetch| P1["Adzuna API Service (adzuna_service.py)"]
        Service -->|async fetch| P2["JSearch RapidAPI Service (jsearch_service.py)"]
        Service -->|async fetch| P3["Active Jobs DB (active_jobs_service.py)"]
    end

    P1 --> Norm["Normalization & Canonical Schema Mapping"]
    P2 --> Norm
    P3 --> Norm

    Norm --> Dedup["JobDeduplicationEngine (Hash & Title/Company Match)"]
    Dedup --> Geo["State-Aware Indian Geography Normalizer"]
    Geo --> Matcher["PersonalizedJobMatcher (7-Factor Scoring)"]
    Matcher --> Cache["In-Memory LRU / TTL Cache"]
    Cache --> Router
    Router -->|JSON Response (No Paywall Caps)| Client
```

---

## 2. Aggregation Pipeline Stages

### 2.1 Asynchronous Concurrent Querying
The `JobAggregationService.aggregate_jobs()` method executes queries concurrently via `asyncio.gather()`:
- **Fault-Tolerant Execution**: If a single provider encounters rate limits (e.g., HTTP 429 or HTTP 403 on JSearch), the pipeline does not fail. Remaining providers supply verified results, and provider telemetry records exact status.
- **Provider Fallback**: In offline development or when API keys are unconfigured, sample canonical listings ensure full system functionality without fabricated company data.

### 2.2 Deduplication Algorithm
Multiple aggregators frequently index the same corporate opening. To prevent duplicate listings in candidate search results, `JobDeduplicationEngine` performs:
1. **Title Stemming & Normalization**: Strips level tokens (`Sr.`, `Senior`, `Lead`, `Level 2`) and punctuation.
2. **Company Normalization**: Cleans corporate suffixes (`Inc.`, `LLC`, `Private Limited`, `Pvt Ltd`).
3. **Exact Composite Key**: Generates SHA-256 hash over normalized `(title + company + location)`.
4. **Fuzzy Similarity**: For ambiguous listings, computes token set ratio across job descriptions; items with $\ge 90\%$ overlap are merged.

### 2.3 Geographical Entity Resolution
Indian job postings often specify metro areas, tech corridors, or regional states interchangeably (e.g., "Whitefield", "Bengaluru", "Bangalore Urban", "Karnataka").
The geographic normalizer matches input locations against:
- **Metro Mappings**: `{"bangalore": "Bengaluru", "cyberabad": "Hyderabad", "gurgaon": "Delhi NCR", "noida": "Delhi NCR"}`
- **Work Mode Classification**: Explicitly flags "Remote", "Hybrid", or "On-site" based on location tokens and title tags.

---

## 3. Provider Telemetry & Performance

| Provider | Query Type | Average Latency | Status Code | Error Handling |
| :--- | :--- | :--- | :--- | :--- |
| **Adzuna** | REST API v1 | ~650ms | 200 OK | Graceful empty fallback on budget exhaustion |
| **JSearch** | RapidAPI REST | ~420ms | 200 / 403 | Handled via telemetry flag `keyConfigured` |
| **Active Jobs DB** | Local Database Cache | ~12ms | 200 OK | Instant local index lookup |
