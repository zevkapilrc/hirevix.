# HIREVIX — FINAL COMPREHENSIVE SITEMAP
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** 8-Pillar Top-Level Navigation Hierarchy & 162-Route Reconciliation  
**Status:** Architecture Blueprint (Step 3)  
**Date:** November 2026  

---

## 1. Top-Level Information Architecture & Primary Navigation

The primary navigation of Hirevix is strictly organized into **eight top-level pillars**, followed by an authenticated user menu or guest CTA cluster on the right. No random re-ordering or extra top-level items are permitted.

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│  [ HIREVIX LOGO ]   1.Home   2.Resume   3.Templates   4.Career   5.Interview   6.Jobs   7.Learning   8.Tools   │  [Sign In] [Get Started]  │
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Primary Navigation Canonical Structure
1. **Home:** `/` — Editorial landing page, holistic career operating system overview.
2. **Resume:** `/resume` — Flagship resume suite landing page.
   - `/resume/builder` — Interactive split-screen resume creator & editor.
   - `/resume/analyzer` — 28-point deterministic ATS diagnostic & scoring engine.
   - `/resume/tailor` — Job description matching & evidence-backed bullet point optimization.
   - `/resume/my-resumes` — Document management, versioning, and export vault.
3. **Templates:** `/templates` — Visual gallery across 4 core document types.
   - `/templates/resume` — 15 production ATS-compliant resume designs.
   - `/templates/cover-letter` — Matching cover letter templates.
   - `/templates/job-description` — Industry-standard benchmark JD templates.
   - `/templates/professional-branding` — LinkedIn headline & bio layout templates.
   - Dynamic Detail: `/templates/[category]/[slug]` (e.g. `/templates/resume/modern`).
4. **Career:** `/career` — Career intelligence & progression hub.
   - `/career/explorer` — Role discovery, salary bands, and market skill taxonomy.
   - `/career/roadmap` — Milestone-based career transition and growth planner.
   - `/career/twin` — Context-aware AI career advisory persona.
   - `/career/skill-passport` — Verified skill credentials, STAR proofs, and project artifacts.
   - `/career/missions` — Actionable, milestone-driven career development tasks.
5. **Interview:** `/interview` — Comprehensive interview preparation suite.
   - `/interview/dashboard` — Preparation tracker, scheduled sessions, and readiness score.
   - `/interview/questions` — Categorized question bank (behavioral, technical, situational).
   - `/interview/preparation` — Role-specific STAR framework response builder.
   - `/interview/mock` — Guided mock interview simulation with feedback.
6. **Jobs:** `/jobs` — Opportunity discovery and pipeline management.
   - `/jobs` — Search, filter, and discover open roles.
   - `/jobs/[id]` — Detailed job description with instant "Tailor Resume" CTA.
   - `/jobs/saved` — Bookmarked opportunities.
   - `/jobs/applications` & `/jobs/tracker` — Visual Kanban application pipeline.
7. **Learning:** `/learning` — Targeted upskilling ecosystem.
   - `/learning` — Skill-focused course discovery and learning hub.
   - `/learning/courses` — Structured course catalog.
   - `/learning/paths` — Role-oriented curriculum tracks.
   - `/learning/categories` — Domain browsing (Engineering, Product, Data, AI).
   - `/learning/resources/[id]` — Deep-dive resource and syllabus details.
   - `/learning/my-learning` — Personal progress tracking and completed tracks.
8. **Tools:** `/tools` — Specialized career utility directory.
   - `/tools` — Central directory of standalone career utilities.
   - `/tools/resume` — Bullet rewriter, action verb generator, summary builder.
   - `/tools/writing` — Cold email writer, LinkedIn bio generator, recommendation drafter.
   - `/tools/career` — Career trajectory forecaster, skill gap calculator.
   - `/tools/job` — Salary negotiation script generator, job offer comparison matrix.
   - `/tools/interview` — STAR story generator, question predictor.

---

## 2. Supporting & Institutional Pages

- `/pricing` — Transparent Free vs. Pro subscription matrix, UPI QR & gateway checkout.
- `/about` — Product philosophy, engineering architecture, and founder's mission.
- `/organizations` — Universities, bootcamps, and institutional career placement solution.
- `/contact` — Support and partnership inquiry channels.
- `/help` — Documentation, FAQs, and platform troubleshooting guides.
- `/privacy` — Rigorous data privacy policy, zero-retention AI processing principles.
- `/terms` — Terms of Service and user conduct.
- `/refund` — Clear refund and subscription cancellation policies.

---

## 3. Authenticated Account Hub

- `/profile` — Personal information, career preferences, target roles.
- `/settings` — Account credentials, notification preferences, privacy toggles.
- `/billing` — Subscription tier status (`FREE`, `PRO_ACTIVE`, `PAYMENT_PENDING`), invoice history.
- `/dashboard` — Unified career command center connecting active resumes, jobs, and missions.

---

## 4. Admin Management Console (`/admin`)

- `/admin/overview` — System health, active users, parser volume, revenue telemetry.
- `/admin/users` & `/admin/users/[id]` — User inspection, activity logs, account tier controls.
- `/admin/subscriptions` — Active and expired Pro licenses.
- `/admin/payments` & `/admin/upi-verification` — Manual UTR review, screenshot proof validation, Pro activation.
- `/admin/ai-usage` — Token consumption metrics, prompt latency, rate-limit tracking.
- `/admin/job-monitoring` — Job crawler health and listing freshness audits.
- `/admin/content` — Learning module, question bank, and template catalog management.
- `/admin/audit-logs` — Immutable administrative event log.

---

## 5. Comprehensive 162-Route Mapping Matrix

Every existing Next.js App Router route in `frontend/app` is mapped to its exact destination in the final sitemap:

| Group | Route Count | Existing App Router Path | Canonical Destination in Sitemap | Navigation Placement |
|---|---|---|---|---|
| **Public Landing** | 1 | `/` | `/` | 1. Home |
| **Resume Suite** | 22 | `/resume`, `/builder`, `/resume/builder`, `/resume/create`, `/resume/editor/[id]`, `/resume/analyze`, `/resume/analyze/result/[id]`, `/ats-checker`, `/resume/tailor`, `/resume/tailor/[id]`, `/resume/match`, `/resume/history`, `/resume/export/[id]`, etc. | Canonicalized to `/resume`, `/resume/builder`, `/resume/analyzer`, `/resume/tailor`, `/resume/my-resumes` | 2. Resume (Mega Menu) |
| **Templates Gallery** | 18 | `/templates`, `/templates/resume`, `/templates/cover-letter`, `/templates/job-description`, `/templates/branding`, `/templates/[category]/[slug]`, etc. | Canonicalized to `/templates`, `/templates/resume`, `/templates/cover-letter`, `/templates/job-description`, `/templates/professional-branding` | 3. Templates (Mega Menu) |
| **Career Intelligence** | 16 | `/career`, `/career/explorer`, `/career/roadmap`, `/career/twin`, `/career/skill-passport`, `/career/missions`, `/career/skills`, `/career/trajectory` | Canonicalized to `/career`, `/career/explorer`, `/career/roadmap`, `/career/twin`, `/career/skill-passport`, `/career/missions` | 4. Career (Mega Menu) |
| **Interview Preparation** | 14 | `/interview`, `/interview/dashboard`, `/interview/questions`, `/interview/prep`, `/interview/mock`, `/interview/session/[id]`, `/interview/feedback` | Canonicalized to `/interview`, `/interview/dashboard`, `/interview/questions`, `/interview/preparation`, `/interview/mock` | 5. Interview (Mega Menu) |
| **Jobs & Tracker** | 19 | `/jobs`, `/jobs/[id]`, `/jobs/saved`, `/jobs/applications`, `/jobs/tracker`, `/jobs/kanban`, `/jobs/matches`, `/jobs/alerts` | Canonicalized to `/jobs`, `/jobs/[id]`, `/jobs/saved`, `/jobs/applications`, `/jobs/tracker` | 6. Jobs (Mega Menu) |
| **Learning Ecosystem** | 15 | `/learning`, `/learning/courses`, `/learning/paths`, `/learning/categories`, `/learning/resources/[id]`, `/learning/my-learning`, `/learning/progress` | Canonicalized to `/learning`, `/learning/courses`, `/learning/paths`, `/learning/categories`, `/learning/resources/[id]`, `/learning/my-learning` | 7. Learning (Mega Menu) |
| **Tools Directory** | 21 | `/tools`, `/tools/resume-builder`, `/tools/bullet-optimizer`, `/tools/salary-calculator`, `/tools/cover-letter-writer`, `/tools/interview-prep`, etc. | Canonicalized to `/tools`, `/tools/resume`, `/tools/writing`, `/tools/career`, `/tools/job`, `/tools/interview` | 8. Tools (Mega Menu) |
| **Supporting & Legal** | 12 | `/pricing`, `/about`, `/organizations`, `/contact`, `/help`, `/privacy`, `/terms`, `/refund`, `/faq` | Preserved as canonical top-level supporting routes | Footer & Secondary CTAs |
| **Auth & Account** | 10 | `/login`, `/signup`, `/forgot-password`, `/auth/callback`, `/profile`, `/settings`, `/billing` | Account Menu & Auth Modal Cluster | Right Header Action |
| **Admin Panel** | 14 | `/admin`, `/admin/users`, `/admin/subscriptions`, `/admin/payments`, `/admin/upi-verification`, `/admin/ai-usage`, etc. | `/admin/*` protected console | Admin Dedicated Layout |

