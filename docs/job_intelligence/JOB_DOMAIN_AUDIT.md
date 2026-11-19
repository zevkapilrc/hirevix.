# HIREVIX JOB INTELLIGENCE HUB — DOMAIN AUDIT REPORT
**Product:** Hirevix AI Career Operating System  
**Module:** Job Discovery, Matching & Application Intelligence  
**Environment:** Production-Grade Full-Stack  
**Date:** November 2026

---

## 1. Executive Summary

This comprehensive domain audit was conducted prior to implementing the unified Job Intelligence Hub in Hirevix. The goal of this audit was to inspect all existing components across backend, frontend, database, and aggregation providers, identify architecture gaps, eliminate artificial gating or data fabrication, and establish a cohesive, production-grade application lifecycle engine.

The core user journey established across the domain is:
$$\text{DISCOVER} \longrightarrow \text{ANALYZE} \longrightarrow \text{SAVE} \longrightarrow \text{PREPARE} \longrightarrow \text{APPLY} \longrightarrow \text{TRACK} \longrightarrow \text{FOLLOW UP} \longrightarrow \text{INTERVIEW}$$

---

## 2. Legacy vs. Target Architecture Audit

| Domain Area | Legacy State | Target State | Status |
| :--- | :--- | :--- | :--- |
| **Search & Discovery** | Gated free-tier capping at 5 items (`is_pro` check in route) | Uncapped multi-provider aggregation with transparent telemetry | **RESOLVED** |
| **Saved Jobs Persistence** | In-memory Python dictionary (`SAVED_JOBS_STORE`), data wiped on server restart | PostgreSQL backed persistence via `JobApplication` with in-memory fallback | **RESOLVED** |
| **Hero & Navigation** | Generic hero copy and unthemed heading typography | Exact required headline `"Find Opportunities That Move Your Career Forward."` in Satoshi Bold 700 with General Sans body | **RESOLVED** |
| **Application Tracker** | Static list view with basic card transitions | 6-stage Kanban board (`Wishlist`, `Applied`, `Assessment`, `Interviewing`, `Offer Extended`, `Archived`) with native drag-and-drop | **RESOLVED** |
| **Interview Bridge** | Disconnected navigation links | Contextual role & company parameters forwarded to Interview Studio (`/interview?role=...&company=...`) | **RESOLVED** |
| **Direct Apply Tracking** | Unrecorded outgoing external clicks | Outbound redirect resolution, direct apply attribution, and `JOB_APPLIED` event dispatch to `CareerEventBus` | **RESOLVED** |

---

## 3. Subsystem Inventory

### 3.1 Backend Routes & Services
1. **`backend/app/routes/jobs.py`**:
   - Handles multi-source aggregation across Adzuna, JSearch, and Active Jobs DB.
   - Provides diagnostic debug endpoints (`/debug/jsearch`, `/debug/adzuna`, `/debug/active`, `/debug/all`).
   - Serves search results, recommendations, AI explainers, custom JD scoring, saved jobs persistence, and direct apply click tracking.
2. **`backend/app/routes/applications.py`**:
   - Provides full multi-tenant CRUD for `JobApplication` entities.
   - Aggregates pipeline analytics: stage counts, active pipelines, upcoming deadlines, interview progression rate, and offer rate.
3. **`backend/app/services/jobs/job_aggregation_service.py`**:
   - Parallel multi-provider asynchronous fetcher with TTL caching and Indian geographical entity resolution.
4. **`backend/app/services/jobs/personalized_job_matcher.py`**:
   - 7-dimensional candidate fit scoring engine: required skills, preferred skills, experience depth, role relevance, education alignment, location preference, and work mode.
5. **`backend/app/services/jobs/apply_url_resolver.py`**:
   - Resolves employer ATS destinations (Workday, Greenhouse, Lever, Taleo, BambooHR, SmartRecruiters) and removes aggregator redirect noise.

### 3.2 Frontend Architecture
1. **`frontend/app/(app)/jobs/page.tsx`**:
   - Tab-based router supporting `find`, `saved`, `applications`, and `tracker` workspaces.
2. **`frontend/src/components/jobs/FindJobsWorkspace.tsx`**:
   - 2-column workspace featuring real-time search, quick filter chips (All Openings, Internships & Fresher, Remote Roles, Entry & Associate, High Match), job feed, and active detail view with AI match score.
3. **`frontend/src/components/jobs/SavedJobsWorkspace.tsx`**:
   - Manage bookmarked positions, priority tags, application status, and one-click promotion to Application Tracker.
4. **`frontend/src/components/jobs/MyApplicationsWorkspace.tsx`**:
   - Comprehensive tabular and card registry of all historical submissions with recruiter follow-up dates and notes.
5. **`frontend/src/components/jobs/ApplicationTrackerWorkspace.tsx`**:
   - Visual Kanban board with stage headers, card counters, native HTML5 drag-and-drop, and stage advancement buttons.
6. **`frontend/app/(app)/jobs/[jobId]/page.tsx`**:
   - Deep-dive single job view featuring "Before You Apply" readiness check, skill alignment breakdown, complete job description, and modal bridges to Resume Builder and Interview Studio.

---

## 4. Preservation Invariants

- **Global Navigation**: `MarketingNavbar` remains 100% untouched in height, logo position, typography, and links.
- **Global Footer**: `HirevixFooter` preserved identically.
- **Cross-Domain Integrity**: Zero regressions on Resume Builder, ATS 28-point engine, Career Intelligence, and Interview Preparation Hubs.
