# HIREVIX — CACHING STRATEGY (PHASE 5)
**Date:** November 22, 2026  
**Auditor:** Google Antigravity Agent Mode  
**Architecture:** In-Memory Multi-Tier Caching + HTTP Browser Cache-Control

---

## 1. Caching Philosophy & Boundary Principles

Caching must never compromise user data security, RBAC boundaries, or transactional integrity:
- **Zero Caching of Sensitive Auth & Payments:** Authentication tokens, user passwords, Cashfree webhook signatures, and subscription entitlement decisions are strictly **NEVER CACHED**.
- **User-Scoped Caches:** Any personalized dataset (e.g. user learning progress, saved jobs, resume drafts) must include the authenticated user ID (`user:{uid}:...`) in the cache key.
- **Strict TTL Invalidation:** All in-memory caches have deterministic expiration lifetimes to prevent stale data.

---

## 2. Multi-Tier Caching Architecture

```
User Interaction
       │
       ▼
[Tier 1: Browser Cache] ──── Static assets, WOFF2 fonts, optimized WebP/AVIF images (TTL: 7 days)
       │
       ▼
[Tier 2: Next.js Client Cache] ── Route skeletons & prefetch cache (`prefetch={true}`, SWR / Query)
       │
       ▼
[Tier 3: Aggregator In-Memory Cache] ── Job searches & discovery categories (TTL: 300s)
       │
       ▼
[Tier 4: Database WAL Page Cache] ── SQLite / PostgreSQL 10,000 page buffer (`PRAGMA cache_size=10000`)
```

---

## 3. Cache Tier Specifications

| Cache Target | Storage Mechanism | TTL | Scope | Invalidation Trigger |
| :--- | :--- | :---: | :--- | :--- |
| **Job Discovery Categories** | In-Memory Object | Permanent | Public | Server restart |
| **Aggregated Job Searches** | In-Memory TTL Dict | 300 seconds | Query + Location + Filters | Auto-expiration (5 min) |
| **Learning Course Taxonomy** | Module Memory | Permanent | Public | Code deployment |
| **Interview Question Taxonomy**| In-Memory Cache | 3600 seconds | Public | Taxonomy update |
| **Local Fonts (Satoshi, General Sans)** | Browser Cache | 1 year | Public | Hash change |
| **Payment Configuration (QR/UPI)** | SQLAlchemy Session | None (DB indexed) | Dynamic | Admin settings update |
| **User Resume Analysis** | Database Table | Persistent | User-Scoped (`user_id`) | Document re-analysis |
