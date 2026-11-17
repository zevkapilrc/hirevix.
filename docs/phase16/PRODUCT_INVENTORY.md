# Hirevix Phase 16.0 — Product Inventory & Architecture Audit

**Date:** 2026-11-17  
**Auditor:** Principal Software Architect, Senior Product Designer, Application Security Engineer  
**Scope:** Complete Next.js 14 App Router, FastAPI backend, and component registry  

---

## 1. Executive Summary

This inventory documents 100% of the routes, route handlers, backend endpoints, database models, and UI components in the Hirevix (CareerIQ-v3) codebase.

### Core Metrics Derived Directly from Repository Filesystem
- **User-Facing Routes (`page.tsx`):** **190 routes**
- **Next.js API Route Handlers (`route.ts`):** **23 endpoints**
- **FastAPI Backend Routers (`backend/app/routes/`):** **22 router modules**
- **SQLAlchemy Relational Models (`Base.metadata`):** **68 database tables**
- **UI Components:**
  - `frontend/src/components/ui/`: 72 component modules
  - `frontend/components/ui/`: 37 component modules (duplicate shadow directory)
  - `frontend/src/components/premium/`: 32 visual modules
  - `frontend/src/components/visuals/`: 14 luxury visual/3D modules
  - `frontend/src/components/workspace/`: 14 domain-specific workspace modules

---

## 2. Complete 190 Route Inventory by Domain

Derived strictly from `frontend/app/**/page.tsx` and validated against `docs/audits/discovered_routes.json`.

### Domain A: Public Marketing & Brand (21 Routes)
| Route Path | File Location | Classification | Access |
|---|---|---|---|
| `/` | `app/page.tsx` | Master Homepage / Hero Showcase | Public |
| `/about` | `app/(marketing)/about/page.tsx` | About Hirevix / Mission | Public |
| `/contact` | `app/(marketing)/contact/page.tsx` | Support & Contact Form | Public |
| `/pricing` | `app/(marketing)/pricing/page.tsx` | Pricing Tiers (₹99 / ₹199) | Public |
| `/features` | `app/(marketing)/features/page.tsx` | Features Index | Public |
| `/features/[slug]` | `app/(marketing)/features/[slug]/page.tsx` | Dynamic Feature Deep-dive | Public |
| `/features/career-analytics` | `app/(marketing)/features/career-analytics/page.tsx` | Analytics Feature Landing | Public |
| `/features/career-roadmap` | `app/(marketing)/features/career-roadmap/page.tsx` | Roadmap Feature Landing | Public |
| `/features/interview-arena` | `app/(marketing)/features/interview-arena/page.tsx` | Interview Feature Landing | Public |
| `/features/job-center` | `app/(marketing)/features/job-center/page.tsx` | Job Center Landing | Public |
| `/features/learning-path` | `app/(marketing)/features/learning-path/page.tsx` | Learning Path Landing | Public |
| `/features/reports` | `app/(marketing)/features/reports/page.tsx` | Sample Reports Landing | Public |
| `/features/resume-intelligence` | `app/(marketing)/features/resume-intelligence/page.tsx` | Resume AI Feature Landing | Public |
| `/features/skill-dna` | `app/(marketing)/features/skill-dna/page.tsx` | Skill DNA Landing | Public |
| `/features/skill-gap` | `app/(marketing)/features/skill-gap/page.tsx` | Skill Gap Landing | Public |
| `/resources` | `app/(marketing)/resources/page.tsx` | Career Knowledge Base | Public |
| `/for-candidates` | `app/(marketing)/for-candidates/page.tsx` | Candidate Value Prop | Public |
| `/for-universities` | `app/(marketing)/for-universities/page.tsx` | Higher Ed Value Prop | Public |
| `/for-enterprises` | `app/(marketing)/for-enterprises/page.tsx` | Enterprise Value Prop | Public |
| `/changelog` | `app/(marketing)/changelog/page.tsx` | Product Release Notes | Public |
| `/faq` | `app/(marketing)/faq/page.tsx` | Comprehensive Platform FAQ | Public |

### Domain B: Resume Ecosystem (16 Routes)
| Route Path | File Location | Purpose & Data Source |
|---|---|---|
| `/resume` | `app/(app)/resume/page.tsx` | Resume Management Hub |
| `/resume/analyze` | `app/(app)/resume/analyze/page.tsx` | Upload & 28-point ATS Parsing |
| `/resume/analyze/result/[id]` | `app/(app)/resume/analyze/result/[id]/page.tsx` | Diagnostic Redirector to Report |
| `/resume/builder` | `app/(app)/resume/builder/page.tsx` | Multi-step Visual Builder |
| `/resume/editor` | `app/(app)/resume/editor/page.tsx` | Live Form & WYSIWYG Editor |
| `/resume/preview` | `app/(app)/resume/preview/page.tsx` | Fullscreen Print/PDF Preview |
| `/resume/preview/[id]` | `app/(app)/resume/preview/[id]/page.tsx` | Dynamic Document Preview |
| `/resume/report/[analysisId]` | `app/(app)/resume/report/[analysisId]/page.tsx` | Master ATS 28-point Audit Report |
| `/resume/tailoring` | `app/(app)/resume/tailoring/page.tsx` | JD Comparison & Gap Alignment |
| `/resume/tailor` | `app/(app)/resume/tailor/page.tsx` | Quick Keyword Optimization |
| `/resume/versions` | `app/(app)/resume/versions/page.tsx` | Revision History & Diff Viewer |
| `/resume/analytics` | `app/(app)/resume/analytics/page.tsx` | Keyword & Impact Metric Telemetry |
| `/resume/benchmark` | `app/(app)/resume/benchmark/page.tsx` | Role Peer Score Benchmarking |
| `/resume/health-passport` | `app/(app)/resume/health-passport/page.tsx` | Verifiable Proof of Skill Card |
| `/resume/fix/[id]` | `app/(app)/resume/fix/[id]/page.tsx` | One-Click ATS Issue Remediation |
| `/resume-ai` | `app/(app)/resume-ai/page.tsx` | Consolidated AI Suite Workspace |

### Domain C: Templates Ecosystem (8 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/templates` | `app/(marketing)/templates/page.tsx` | Public Template Gallery |
| `/templates/resume` | `app/(marketing)/templates/resume/page.tsx` | Categorized Resume Templates |
| `/templates/resume/[slug]` | `app/(marketing)/templates/resume/[slug]/page.tsx` | Template Deep Dive & Live Demo |
| `/templates/cover-letter` | `app/(marketing)/templates/cover-letter/page.tsx` | Cover Letter Template Catalog |
| `/templates/cover-letter/[slug]` | `app/(marketing)/templates/cover-letter/[slug]/page.tsx` | Cover Letter Preview |
| `/templates/categories` | `app/(marketing)/templates/categories/page.tsx` | Industry & Seniority Filters |
| `/templates/popular` | `app/(marketing)/templates/popular/page.tsx` | High-ATS Rated Designs |
| `/templates/ats-friendly` | `app/(marketing)/templates/ats-friendly/page.tsx` | Machine-Readable Clean Templates |

### Domain D: Career Intelligence, Twin & Passport (18 Routes)
| Route Path | File Location | Purpose & Backend Binding |
|---|---|---|
| `/career-path` | `app/(app)/career-path/page.tsx` | Interactive Career Trajectory Engine |
| `/career-explorer` | `app/(app)/career-explorer/page.tsx` | Industry & Skill Tree Graph |
| `/career-twin` | `app/(app)/career-twin/page.tsx` | Digital Career Readiness Twin |
| `/career-intelligence` | `app/(app)/career-intelligence/page.tsx` | Multi-node Graph Intelligence Hub |
| `/career-roadmap` | `app/(app)/career-roadmap/page.tsx` | Milestone & Competency Timeline |
| `/career-passport` | `app/(app)/career-passport/page.tsx` | Cryptographically Verifiable Skills |
| `/career/missions` | `app/(app)/career/missions/page.tsx` | Adaptive Daily Upskilling Missions |
| `/career/actions` | `app/(app)/career/actions/page.tsx` | Next Best Action Decision Engine |
| `/career/graph` | `app/(app)/career/graph/page.tsx` | 3D Force-Directed Skill Graph |
| `/skill-dna` | `app/(app)/skill-dna/page.tsx` | Multi-dimensional Competency Vector |
| `/skill-gap` | `app/(app)/skill-gap/page.tsx` | Market Demand vs Candidate Delta |
| `/skill-matrix` | `app/(app)/skill-matrix/page.tsx` | Detailed Proficiency Table |
| `/skill-verification` | `app/(app)/skill-verification/page.tsx` | Assessment & Proof Submission |
| `/market-insights` | `app/(app)/market-insights/page.tsx` | Real-time Adzuna & JSearch Hiring Trends |
| `/salary-predictor` | `app/(app)/salary-predictor/page.tsx` | Machine Learning Compensation Model |
| `/salary-intelligence` | `app/(app)/salary-intelligence/page.tsx` | Experience & City Compensation Bands |
| `/recommendations` | `app/(app)/recommendations/page.tsx` | AI Curated Career Moves |
| `/growth-plan` | `app/(app)/growth-plan/page.tsx` | Personalized Quarterly Progression |

### Domain E: Interview Studio & Arena (21 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/interview` | `app/(app)/interview/page.tsx` | Interview Studio Hub |
| `/interview/arena` | `app/(app)/interview/arena/page.tsx` | Interactive Mock Interview Arena |
| `/interview/session/[id]` | `app/(app)/interview/session/[id]/page.tsx` | Live Voice/Text Simulation Room |
| `/interview/report/[sessionId]` | `app/(app)/interview/report/[sessionId]/page.tsx` | Post-Interview Rubric & Metrics |
| `/interview/questions` | `app/(app)/interview/questions/page.tsx` | Curated Technical Question Bank |
| `/interview/questions/[id]` | `app/(app)/interview/questions/[id]/page.tsx` | Single Question Breakdown & STAR |
| `/interview/behavioral` | `app/(app)/interview/behavioral/page.tsx` | Behavioral & Cultural Fit Drills |
| `/interview/technical` | `app/(app)/interview/technical/page.tsx` | Coding & Architecture Challenges |
| `/interview/system-design` | `app/(app)/interview/system-design/page.tsx` | Scalability & Distributed Systems |
| `/interview/prep` | `app/(app)/interview/prep/page.tsx` | Company-Specific Prep Guides |
| `/interview/practice` | `app/(app)/interview/practice/page.tsx` | Rapid-Fire Warmup Session |
| `/interview/feedback` | `app/(app)/interview/feedback/page.tsx` | Historical Feedback Ledger |
| `/interview/history` | `app/(app)/interview/history/page.tsx` | Completed Session Archive |
| `/interview/analytics` | `app/(app)/interview/analytics/page.tsx` | Delivery, Confidence & STAR Trends |
| `/interview/ai-coach` | `app/(app)/interview/ai-coach/page.tsx` | Dedicated Conversational Mentor |
| `/interview/rubric` | `app/(app)/interview/rubric/page.tsx` | Grading Criteria Documentation |
| `/interview/star-method` | `app/(app)/interview/star-method/page.tsx` | Situation-Task-Action-Result Studio |
| `/interview/mock` | `app/(app)/interview/mock/page.tsx` | Timed Full Simulation Setup |
| `/interview/recording/[id]` | `app/(app)/interview/recording/[id]/page.tsx` | Playback & Audio Waveform Review |
| `/interview/company/[company]` | `app/(app)/interview/company/[company]/page.tsx` | FAANG / Tier 1 Company Guides |
| `/ai-coach` | `app/(app)/ai-coach/page.tsx` | Standalone AI Career Coach |

### Domain F: Jobs & Opportunities (11 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/jobs` | `app/(app)/jobs/page.tsx` | Job Search & Market Aggregator |
| `/jobs/[id]` | `app/(app)/jobs/[id]/page.tsx` | Job Details & ATS Match Scoring |
| `/job-match` | `app/(app)/job-match/page.tsx` | Resume vs Job Fit Engine |
| `/jobs/saved` | `app/(app)/jobs/saved/page.tsx` | Bookmarked Opportunities |
| `/jobs/applications` | `app/(app)/jobs/applications/page.tsx` | Candidate Applications Hub |
| `/jobs/tracker` | `app/(app)/jobs/tracker/page.tsx` | Kanban Application Pipeline |
| `/jobs/alerts` | `app/(app)/jobs/alerts/page.tsx` | Search Criteria & Alert Triggers |
| `/jobs/preferences` | `app/(app)/jobs/preferences/page.tsx` | Target Titles, Locations, Salary |
| `/jobs/companies` | `app/(app)/jobs/companies/page.tsx` | Hiring Company Directory |
| `/jobs/companies/[id]` | `app/(app)/jobs/companies/[id]/page.tsx` | Company Profile & Open Roles |
| `/jobs/match-score` | `app/(app)/jobs/match-score/page.tsx` | Deep Breakdown of Match Fit |

### Domain G: Learning Ecosystem & Paths (7 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/learning` | `app/(app)/learning/page.tsx` | Learning Management Center |
| `/learning-path` | `app/(app)/learning-path/page.tsx` | Structured Course Roadmap |
| `/learning-roadmap` | `app/(app)/learning-roadmap/page.tsx` | Skill Acquisition Roadmap |
| `/learning/courses` | `app/(app)/learning/courses/page.tsx` | Resource Catalog |
| `/learning/courses/[id]` | `app/(app)/learning/courses/[id]/page.tsx` | Course Details & Syllabus |
| `/learning/progress` | `app/(app)/learning/progress/page.tsx` | Progress & Completion Badges |
| `/learning/categories` | `app/(app)/learning/categories/page.tsx` | Topic Taxonomy Browser |

### Domain H: Tools & Utilities (13 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/tools` | `app/(app)/tools/page.tsx` | Career Utility Suite Hub |
| `/tools/cover-letter` | `app/(app)/tools/cover-letter/page.tsx` | AI Cover Letter Generator |
| `/tools/linkedin-optimizer` | `app/(app)/tools/linkedin-optimizer/page.tsx` | Headline & About Section Optimizer |
| `/tools/email-writer` | `app/(app)/tools/email-writer/page.tsx` | Outreach & Thank-You Drafts |
| `/tools/elevator-pitch` | `app/(app)/tools/elevator-pitch/page.tsx` | 30-Second Candidate Pitch Studio |
| `/tools/portfolio-builder` | `app/(app)/tools/portfolio-builder/page.tsx` | Personal Brand Site Generator |
| `/tools/skills-extractor` | `app/(app)/tools/skills-extractor/page.tsx` | Raw Text to Skills Parser |
| `/tools/job-description-analyzer`| `app/(app)/tools/job-description-analyzer/page.tsx` | Extract Requirements & Keywords |
| `/tools/career-scorecard` | `app/(app)/tools/career-scorecard/page.tsx` | Comprehensive Profile Score |
| `/tools/interview-question-generator` | `app/(app)/tools/interview-question-generator/page.tsx` | JD to Custom Questions |
| `/tools/ats-scanner` | `app/(app)/tools/ats-scanner/page.tsx` | Quick Standalone Parsing Check |
| `/tools/salary-calculator` | `app/(app)/tools/salary-calculator/page.tsx` | In-hand Take-home Calculator |
| `/tools/resume-compare` | `app/(app)/tools/resume-compare/page.tsx` | Side-by-Side Version Comparison |

### Domain I: Account, Dashboard & Settings (10 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/dashboard` | `app/(app)/dashboard/page.tsx` | Master Candidate Control Room |
| `/profile` | `app/(app)/profile/page.tsx` | Candidate Profile & Personal Details |
| `/settings` | `app/(app)/settings/page.tsx` | Account & Security Settings |
| `/subscription` | `app/(app)/subscription/page.tsx` | Pro Plan Management & Invoice History |
| `/analytics` | `app/(app)/analytics/page.tsx` | Personal Career Performance Telemetry |
| `/notifications` | `app/(app)/notifications/page.tsx` | Real-time Notification Feed |
| `/settings/security` | `app/(app)/settings/security/page.tsx` | Password & MFA Settings |
| `/settings/billing` | `app/(app)/settings/billing/page.tsx` | Payment Methods & Invoices |
| `/settings/notifications` | `app/(app)/settings/notifications/page.tsx` | Email & SMS Delivery Preferences |
| `/settings/preferences` | `app/(app)/settings/preferences/page.tsx` | Platform Theme & Localization |

### Domain J: Authentication & Onboarding (8 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/login` | `app/(auth)/login/page.tsx` | Candidate Login & Firebase/JWT Auth |
| `/signup` | `app/(auth)/signup/page.tsx` | Candidate Registration |
| `/forgot-password` | `app/(auth)/forgot-password/page.tsx` | Self-Service Password Reset Request |
| `/reset-password` | `app/(auth)/reset-password/page.tsx` | New Password Form with Token Check |
| `/verify-email` | `app/(auth)/verify-email/page.tsx` | Email Verification Notice |
| `/onboarding` | `app/onboarding/page.tsx` | Multi-step Profile Initialization |
| `/auth/callback` | `app/auth/callback/page.tsx` | OAuth & Firebase Redirect Ingress |
| `/auth/verify` | `app/auth/verify/page.tsx` | Magic Link & Session Verification |

### Domain K: Admin & Governance (17 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/admin` | `app/admin/page.tsx` | Platform Administration Dashboard |
| `/admin/users` | `app/admin/users/page.tsx` | User Directory & Role Management |
| `/admin/users/[id]` | `app/admin/users/[id]/page.tsx` | Candidate Account Deep Dive |
| `/admin/payments` | `app/admin/payments/page.tsx` | Payment Verification & Ledger Audit |
| `/admin/subscriptions` | `app/admin/subscriptions/page.tsx` | Active Subscription Entitlements |
| `/admin/resumes` | `app/admin/resumes/page.tsx` | Uploaded Document Storage Audit |
| `/admin/audit` | `app/admin/audit/page.tsx` | Immutable Security Event Logs |
| `/admin/analytics` | `app/admin/analytics/page.tsx` | Platform Utilization & Conversion |
| `/admin/features` | `app/admin/features/page.tsx` | Feature Flag Management |
| `/admin/content` | `app/admin/content/page.tsx` | Questions, Templates & Courses CMS |
| `/admin/support` | `app/admin/support/page.tsx` | Candidate Tickets & Inquiries |
| `/admin/settings` | `app/admin/settings/page.tsx` | Server Settings & API Key Health |
| `/admin/monitoring` | `app/admin/monitoring/page.tsx` | Uptime & Worker Health Status |
| `/admin/login` | `app/admin/login/page.tsx` | Two-Factor Administrator Login |
| `/admin/security` | `app/admin/security/page.tsx` | IP Rules & Allowlist Configuration |
| `/admin/database` | `app/admin/database/page.tsx` | Database Health & Alembic Version |
| `/admin/logs` | `app/admin/logs/page.tsx` | Live Application Log Stream |

### Domain L: Enterprise & University Ecosystem (11 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/enterprise` | `app/enterprise/page.tsx` | B2B Portal Home |
| `/enterprise/dashboard` | `app/enterprise/dashboard/page.tsx` | Cohort Performance & Hire Rate |
| `/enterprise/cohorts` | `app/enterprise/cohorts/page.tsx` | Student / Candidate Batch Manager |
| `/enterprise/cohorts/[id]` | `app/enterprise/cohorts/[id]/page.tsx` | Batch Skill Distribution & Metrics |
| `/enterprise/candidates` | `app/enterprise/candidates/page.tsx` | Placement Roster |
| `/enterprise/analytics` | `app/enterprise/analytics/page.tsx` | Aggregate Employment Outcomes |
| `/enterprise/reports` | `app/enterprise/reports/page.tsx` | PDF Exportable Institutional Audits |
| `/enterprise/settings` | `app/enterprise/settings/page.tsx` | SSO & Organization Configuration |
| `/enterprise/jobs` | `app/enterprise/jobs/page.tsx` | Campus Job Postings |
| `/enterprise/interviews` | `app/enterprise/interviews/page.tsx` | Scheduled Campus Drives |
| `/enterprise/billing` | `app/enterprise/billing/page.tsx` | Enterprise Contract & Seat Licenses |

### Domain M: System, Legal & Utilities (29 Routes)
| Route Path | File Location | Purpose |
|---|---|---|
| `/terms` | `app/(legal)/terms/page.tsx` | Terms of Service |
| `/privacy` | `app/(legal)/privacy/page.tsx` | Privacy Policy |
| `/security` | `app/(legal)/security/page.tsx` | Security & Compliance Statement |
| `/cookies` | `app/(legal)/cookies/page.tsx` | Cookie Usage Policy |
| `/refund` | `app/(legal)/refund/page.tsx` | Payment & Refund Policy |
| `/accessibility` | `app/(legal)/accessibility/page.tsx` | WCAG AA Accessibility Commitment |
| `/compliance` | `app/(legal)/compliance/page.tsx` | SOC2 / ISO / GDPR Compliance |
| `/404` | `app/not-found.tsx` | Custom 404 Not Found Page |
| `/500` | `app/error.tsx` | Global Error Boundary |
| `/maintenance` | `app/maintenance/page.tsx` | Scheduled Maintenance Screen |
| `/offline` | `app/offline/page.tsx` | PWA Offline Fallback Screen |
| `/status` | `app/status/page.tsx` | Live Platform Service Status |
| `/sitemap` | `app/sitemap/page.tsx` | Visual HTML Sitemap |
| `/design-system` | `app/design-system/page.tsx` | Living Component Token Showcase |
| `/style-guide` | `app/style-guide/page.tsx` | Brand Guidelines & Palette |
| `/components` | `app/components/page.tsx` | Component Catalog |
| `/storybook` | `app/storybook/page.tsx` | Interactive UI State Inspector |
| `/preview` | `app/preview/page.tsx` | General Workspace Preview |
| `/help` | `app/help/page.tsx` | Help Center & Documentation |
| `/help/articles/[slug]` | `app/help/articles/[slug]/page.tsx` | Knowledge Base Article |
| `/contact-us` | `app/contact-us/page.tsx` | Alternate Contact Entrypoint |
| `/press` | `app/press/page.tsx` | Press Kit & Brand Assets |
| `/careers` | `app/careers/page.tsx` | Open Positions at Hirevix |
| `/partners` | `app/partners/page.tsx` | University & Corporate Partnerships |
| `/integrations` | `app/integrations/page.tsx` | ATS & LMS Integration Directory |
| `/feedback` | `app/feedback/page.tsx` | User Feedback & Feature Requests |
| `/bug-report` | `app/bug-report/page.tsx` | Issue Reporting Tool |
| `/roadmap` | `app/roadmap/page.tsx` | Public Product Roadmap |
| `/release-notes` | `app/release-notes/page.tsx` | Release Announcements |

---

## 3. Next.js API Route Handlers (`frontend/app/api/**/route.ts`)

23 dedicated API route handlers bridge frontend requests with the FastAPI backend or third-party gateways:
1. `app/api/cashfree/create-order/route.ts` — Order creation with ₹99/₹199 validation
2. `app/api/cashfree/webhook/route.ts` — HMAC-SHA256 signature verification & event ingestion
3. `app/api/resume/parse/route.ts` — File upload proxy to FastAPI `/api/v1/resume/parse`
4. `app/api/resume/analysis/[id]/route.ts` — Proxy to FastAPI `/api/v1/resume/analysis/{id}`
5. `app/api/parse-resume/route.ts` — Legacy compatibility proxy
6. `app/api/ai/analyze/route.ts` — Resume analysis AI pipeline proxy
7. `app/api/ai/predict/route.ts` — Salary prediction proxy
8. `app/api/jobs/search/route.ts` — Job search proxy to backend aggregator
9. `app/api/auth/session/route.ts` — Session token verification
10. `app/api/admin/auth/route.ts` — Admin authentication proxy
11. `app/api/admin/metrics/route.ts` — Platform statistics proxy
12. `app/api/user/profile/route.ts` — Candidate profile sync
13. `app/api/interview/start/route.ts` — Mock interview session initiation
14. `app/api/interview/evaluate/route.ts` — Turn evaluation proxy
15. `app/api/learning/recommend/route.ts` — Course recommendation proxy
16. `app/api/cover-letter/generate/route.ts` — Cover letter generation proxy
17. `app/api/linkedin/optimize/route.ts` — LinkedIn profile optimizer proxy
18. `app/api/feedback/submit/route.ts` — User feedback recording
19. `app/api/status/health/route.ts` — Health check endpoint
20. `app/api/system/version/route.ts` — Build & version info
21. `app/api/notifications/stream/route.ts` — Real-time notification polling
22. `app/api/career/graph/route.ts` — Career graph nodes & edges proxy
23. `app/api/career/passport/route.ts` — Skill passport verification proxy

---

## 4. Component Inventory & Architectural Discrepancies

### Critical Finding: Shadow Directory Duplication
The repository contains two overlapping UI component directories:
- `frontend/src/components/ui/` (Primary, 72 components)
- `frontend/components/ui/` (Legacy shadow directory, 37 components)

While `frontend/components/ui/index.ts` contains `export * from "@/src/components/ui"`, direct relative imports (e.g., `import { Button } from "@/components/ui/Button"`) bypass the primary directory. This causes:
- Duplicate maintenance overhead.
- Inconsistent styles between older and newer components.
- Unnecessary bundle size increase.

### Finding: Placeholder & Static Fallbacks
- `mockAnalysis.ts` and `mockReportData.ts` provide static mock datasets (`Priya_Sharma_Resume.pdf`) when an analysis ID is not found in the database.
- While useful for development smoke testing, these must never silently override real database analysis results when a candidate visits their private report.

