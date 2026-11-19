# HIREVIX JOB PROVIDER INTEGRATION SPECIFICATION
**Product:** Hirevix AI Career Operating System  
**Module:** External Job Board & Provider Connectors  
**Scope:** Adzuna, JSearch, Active Jobs DB, Direct Employer ATS

---

## 1. Provider Interfaces & Configuration

Each provider connector implements the common asynchronous fetching interface:

```python
async def fetch_jobs(
    self,
    query: str,
    location: str,
    page: int = 1,
    limit: int = 20,
    remote_only: bool = False
) -> List[NormalizedJob]:
    ...
```

---

## 2. Supported Providers

### 2.1 Adzuna API Integration (`adzuna_service.py`)
- **Base Endpoint**: `https://api.adzuna.com/v1/api/jobs/in/search/{page}`
- **Authentication**: `app_id` and `app_key` query parameters.
- **Payload Extraction**:
  - `title`: Direct mapping with HTML entity unescaping.
  - `company`: Extracted from `company.display_name`.
  - `location`: Extracted from `location.display_name` with state mapping.
  - `salary`: Normalizes `salary_min` and `salary_max` to Indian Rupee (INR) annual representation when currency is `INR` or converts appropriately.
  - `redirect_url`: Tracked as initial apply link for `apply_url_resolver`.

### 2.2 JSearch (RapidAPI) Integration (`jsearch_service.py`)
- **Base Endpoint**: `https://jsearch.p.rapidapi.com/search`
- **Authentication**: `x-rapidapi-key` and `x-rapidapi-host` headers.
- **Payload Extraction**:
  - `job_title`: Direct mapping.
  - `employer_name`: Direct mapping.
  - `employer_logo`: High-resolution logo URL (when legitimate and available).
  - `job_apply_link`: Direct link to ATS or job portal.
  - `job_highlights`: Extracts structured responsibilities and qualifications into canonical lists.

### 2.3 Active Jobs Database (`active_jobs_service.py`)
- **Storage**: SQLite / PostgreSQL relational store for verified Indian enterprise tech openings.
- **Use Case**: Serves as zero-latency local fallback ensuring continuous uptime and ultra-fast candidate searches even during upstream third-party downtime.

---

## 3. Direct Apply URL Resolution (`apply_url_resolver.py`)

Job aggregators often inject interstitial tracking links that degrade candidate experience. Hirevix includes a specialized `ApplyUrlResolver` that follows redirects and parses employer domains:
- **Supported ATS Targets**:
  - `*.myworkdayjobs.com` (Workday)
  - `boards.greenhouse.io` (Greenhouse)
  - `jobs.lever.co` (Lever)
  - `*.smartrecruiters.com` (SmartRecruiters)
  - `*.taleo.net` (Oracle Taleo)
- **Resolution Strategy**: Performs shallow HTTP `HEAD` or follow-redirect `GET` requests with timeout caps ($< 1500\text{ms}$) to extract the final employer application page.
- **Direct Apply Tracking**: User clicks on "Apply on Site" trigger `POST /api/v1/jobs/track-apply`, logging momentum metrics and feeding career event notifications.
