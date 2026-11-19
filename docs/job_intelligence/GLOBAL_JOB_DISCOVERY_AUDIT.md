# GLOBAL JOB DISCOVERY AUDIT
**Hirevix AI Career Operating System — Global Job Discovery & Intelligence Engine**
*Audit Date: November 2026 | Environment: Production / Development*

---

## 1. Executive Summary

An exhaustive technical audit of the Hirevix job aggregation and discovery ecosystem was conducted across the FastAPI backend, Next.js frontend proxy, database models, and external third-party API providers (JSearch, Adzuna, and Active Jobs DB).

### Key Audit Findings:
1. **Frontend-Backend Disconnect (Zero Real Job Requests):**
   - In `frontend/src/components/jobs/FindJobsWorkspace.tsx`, the job fetch effect checked:
     `if (typeof universalJobService?.getRecommendedJobs === "function")`
   - However, `universalJobService` only implemented `searchMarketplaceJobs` and `getPersonalizedRecommendations`. The method `getRecommendedJobs` did not exist.
   - As a result, the condition evaluated to `false` on every render, causing the application to permanently fall back to `universalJobService.getSampleJobs()` (4 hardcoded sample jobs). Real API searches were never executed from the primary UI.

2. **Next.js API Proxy Timeout (3000ms):**
   - In `frontend/app/api/jobs/route.ts`, requests to the backend were configured with:
     `signal: AbortSignal.timeout(3000)`
   - Multi-provider parallel aggregation across external networks typically takes between 3.5s and 6s. The proxy aborted prematurely, returning `HTTP 503 Service Unavailable` whenever real network latency occurred.

3. **RapidAPI Provider Status (403 & 429 Errors):**
   - Direct probing of `jsearch.p.rapidapi.com` returned `HTTP 403: "You are not subscribed to this API."`
   - Direct probing of `active-jobs-db.p.rapidapi.com` returned `HTTP 429: "You have exceeded the MONTHLY quota for Jobs on your current plan, BASIC."`
   - With both RapidAPI providers returning errors, the system had zero secondary fallback options and was solely dependent on Adzuna.

4. **Environment Key Loading Failure in Backend Subprocess:**
   - Adzuna keys (`ADZUNA_APP_ID=4f2d563d` and `ADZUNA_APP_KEY=32bc511bf4ce25a8fc090862f7181d1a`) were only stored in `frontend/.env.local`.
   - The FastAPI backend started from the repository root and only loaded `.env`. Because `.env` lacked these keys, Adzuna was skipped on backend startup (`appIdConfigured: false`).

5. **Geographic Limitation (India-Only Hardcoding):**
   - In `backend/app/services/jobs/adzuna_service.py`, the URL endpoint hardcoded `country_code = "in"`.
   - Even when users searched for US, UK, Canada, Germany, or global remote roles, the API only queried Indian listings, yielding zero results for international searches.

---

## 2. Live Provider Verification Matrix

| Provider | Endpoint | Probed Status | Live Yield | Root Cause / Note |
| :--- | :--- | :--- | :--- | :--- |
| **Adzuna API** | `api.adzuna.com/v1/api/jobs/{country}/search` | **200 OK** | **50 jobs / page** | Fully operational. Hardcoded to India; now unlocked for global countries. |
| **Arbeitnow API** | `arbeitnow.com/api/job-board-api` | **200 OK** | **300+ jobs** | Open REST API. Excellent EU & global remote tech coverage. Zero auth required. |
| **Remotive API** | `remotive.com/api/remote-jobs` | **200 OK** | **15 - 50 jobs** | Open public API. High-quality global remote engineering & product jobs. |
| **Jobicy API** | `jobicy.com/api/v2/remote-jobs` | **200 OK** | **20 - 50 jobs** | Open public API. Verified remote & cross-border openings. |
| **JSearch RapidAPI** | `jsearch.p.rapidapi.com/search` | **403 Forbidden** | 0 jobs | RapidAPI account key not subscribed to JSearch plan. |
| **Active Jobs DB** | `active-jobs-db.p.rapidapi.com/active-ats` | **429 Rate Limit** | 0 jobs | Monthly RapidAPI quota exhausted on Basic tier. |

---

## 3. Architecture Remediation Roadmap

1. **Multi-Provider Resilient Aggregation:**
   - Integrate **Arbeitnow**, **Remotive**, and **Jobicy** as core first-class providers alongside **Adzuna**.
   - Keep **JSearch** and **Active Jobs DB** adapters with non-blocking error boundaries. If RapidAPI returns 403 or 429, log warning and gracefully return empty sets without degrading remaining providers.
2. **Dynamic Multi-Country Routing:**
   - Enable Adzuna multi-country support: `in` (India), `us` (United States), `gb` (United Kingdom), `ca` (Canada), `au` (Australia), `de` (Germany), `fr` (France), `sg` (Singapore), `za` (South Africa), `nl` (Netherlands), `nz` (New Zealand).
3. **Frontend Connection Fix:**
   - Implement `universalJobService.searchMarketplaceJobs` and `getRecommendedJobs` properly in `FindJobsWorkspace.tsx`.
   - Increase Next.js API proxy timeout to `15000ms`.
4. **20 Discovery Categories:**
   - Provide instant category queries (Fresher, Internships, Remote, AI/ML, Software Eng, etc.).
5. **Zero-Fake Data Guarantee:**
   - Maintain strict authenticity: all displayed jobs are live, attributed to verified source providers, with legitimate application URLs.
