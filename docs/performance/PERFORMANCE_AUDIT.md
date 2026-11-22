# HIREVIX — COMPLETE APPLICATION PERFORMANCE AUDIT (PHASE 1)
**Date:** November 22, 2026  
**Auditor:** Google Antigravity Agent Mode  
**Architecture:** Next.js 14.1.0 (App Router) + FastAPI 0.115.0 + SQLAlchemy 2.0 (SQLite / PostgreSQL) + Uvicorn

---

## 1. Executive Summary

This performance audit investigates user-reported latency across the Hirevix application:
> *"Users experience delayed responses after clicking buttons, navigating between pages, opening dropdowns, selecting tabs, submitting forms and performing other interactions."*

The audit evaluated all 190 user-facing routes, interactive primitives (`Button`, `Dropdown`, `Modal`, `Tabs`), Next.js App Router routing mechanics, FastAPI endpoint latencies, external provider bottlenecks, and database schemas/indexing.

### Key Audit Findings:
1. **Zero Route-Level Skeletons (`loading.tsx`):** Prior to this audit, only 1 root `loading.tsx` existed in the entire codebase. When navigating between major routes (`/jobs`, `/resume`, `/learning`, `/interview`, `/career`, `/dashboard`), Next.js App Router kept the current page completely frozen without visual feedback for 1,200ms–3,000ms until all server components and chunks were evaluated.
2. **Button CSS Layout Reflow Lag:** The canonical `Button.tsx` primitive utilized `transition-all duration-150` on `active:scale-[0.98]`. Transitioning non-composited CSS properties triggers expensive layout recalculation on mouse-down, creating a perceptible delay (>150ms) before tactile feedback.
3. **80 Unindexed Columns in Database:** Critical foreign keys and query filter columns across 76 tables (including `resume_analyses.user_id`, `resume_analyses.analysis_id`, `resumes.status`, `applications.created_at`, `interviews.user_id`) lacked B-tree indexes, forcing sequential table scans during user report lookups and history rendering.
4. **External Provider Fan-Out Latency:** Cold uncached job search queries fan out across 6 external providers (Adzuna, JSearch, Arbeitnow, Remotive, Jobicy, ActiveJobs), resulting in a cold p99 latency of **10,364 ms** (10.3s) before in-memory caching kicks in.
5. **Unoptimized Next.js Compilation & Bundle Imports:** `next.config.js` was unconfigured for SWC package import optimization (`optimizePackageImports`), causing heavy icon packs (`lucide-react`, `@hugeicons/react`) to evaluate monolithic barrel modules on each route access.
6. **Database Connection Lock Contention:** SQLite ran under standard rollback journal mode without Write-Ahead Logging (WAL) or busy timeouts, leading to read-write lock contention under concurrent operations.

---

## 2. Baseline API Performance Measurements

The following baseline latency measurements were gathered using empirical benchmarks against the running FastAPI backend (`http://127.0.0.1:8000`):

| Endpoint | Target Route | Status | Avg Latency | Min Latency | Max Latency | Server Time (`X-Response-Time`) | Bottleneck Identified |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Health Check** | `/health` | 200 OK | 42.46 ms | 22.97 ms | 106.29 ms | 0.50 ms | Cold connection handshake |
| **System Status** | `/api/v1/system/status` | 200 OK | 4.95 ms | 3.81 ms | 6.31 ms | 1.05 ms | Optimal |
| **Jobs Categories** | `/api/v1/jobs/categories` | 200 OK | 65.29 ms | 3.80 ms | 254.62 ms | 0.85 ms | Static data serialized dynamically |
| **Jobs Search (Cold)** | `/api/v1/jobs/search` | 200 OK | **2,087.13 ms** | 5.27 ms (cached) | **10,364.32 ms** | 2.05 ms | Multi-provider external API fan-out |
| **Learning Categories** | `/api/v1/learning/categories`| 200 OK | 31.35 ms | 2.86 ms | 119.84 ms | 1.11 ms | Taxonomy re-parsing |
| **Learning Courses** | `/api/v1/learning/courses` | 200 OK | 12.48 ms | 3.72 ms | 27.72 ms | 2.02 ms | In-memory slice |
| **Interview Questions** | `/api/v1/interview/questions` | 200 OK | 33.80 ms | 26.83 ms | 55.00 ms | 5.23 ms | Table scan on unindexed `created_at` |
| **Interview Taxonomy** | `/api/v1/interview/questions/taxonomy` | 200 OK | 8.35 ms | 3.10 ms | 23.48 ms | 1.26 ms | Optimal |
| **Payment Config** | `/api/v1/payments/config` | 200 OK | 20.92 ms | 8.34 ms | 54.73 ms | 3.91 ms | DB query for default config row |

---

## 3. Database Index Inspection

An automated schema audit of `backend/career_iq.db` across all 76 database tables revealed **80 missing indexes** on columns that participate in `WHERE`, `JOIN`, or `ORDER BY` operations:

### Top Critical Missing Indexes:
1. `resume_analyses`: `user_id`, `resume_id`, `analysis_id`, `created_at` (Full table scan on every analysis report view)
2. `resumes`: `status`, `created_at`
3. `applications`: `resume_id`, `role`, `created_at`
4. `interviews`: `user_id`, `created_at`
5. `interview_sessions`: `status`, `created_at`
6. `decision_bottlenecks`: `status`, `created_at`
7. `saved_interview_questions`: `created_at`
8. `users`: `role`, `created_at`
9. `otp_codes`: `user_id`, `created_at`
10. `badges`: `user_id`

---

## 4. Interaction Latency Root Causes & Action Plan

| Interaction Type | Observed Problem | Root Cause | Target Fix |
| :--- | :--- | :--- | :--- |
| **Button Clicks** | Delayed visual feedback (>150ms) | `transition-all duration-150` on `active:scale-[0.98]` forces reflow | Change to GPU-composited `transition-transform duration-75 active:scale-[0.97]` |
| **Route Navigation** | Screen freezes 1-3s when clicking links | Absence of route-level `loading.tsx` skeletons; Next App Router waits for full chunk load | Deploy route-level `loading.tsx` with instant skeletons across all primary modules |
| **Dropdown Menus** | Delayed close, janky animation | `item.onClick()` invoked before closing state update; unmemoized handlers | Optimistically close dropdown prior to action execution; spring-based exit |
| **Tabs Switching** | Layout shift, animation stutter | `layoutId` Framer Motion projection across unmemoized component trees | Memoize tab items; lightweight sliding pill with hardware acceleration |
| **Search / Filter Inputs**| Freezes during rapid typing | Lack of client-side debouncing and request cancellation | Add 300ms debounce with `AbortController` cancellation for all search bars |
| **Database Queries** | Slow table lookups | Missing B-tree indexes on foreign keys and timestamps | Automated database index migration script in `backend/app/database.py` |
| **Database Locks** | Occasional SQLite lock timeouts | Standard rollback journal mode with single-threaded lock | Enable SQLite Write-Ahead Logging (WAL) and synchronous=NORMAL |
| **Next.js Bundles** | Heavy icon imports slow page load | Full package imports of `lucide-react` without modularization | Configure `optimizePackageImports` in `next.config.js` |
