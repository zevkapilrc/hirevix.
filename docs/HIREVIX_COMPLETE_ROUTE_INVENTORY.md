# HIREVIX — COMPLETE ROUTE & PAGE INVENTORY

**Audited Environment:** Next.js 14.1.0 App Router

**Total Pages Audited:** 181

**Total Layout Boundaries Audited:** 6

**Audit Date:** November 6, 2026

---

## 1. Route Layouts Hierarchy

| Layout Route | Source File | Purpose & Scope |
|---|---|---|
| `/` | `frontend/app/layout.tsx` | Root / Subtree UI boundary |
| `/(app)` | `frontend/app/(app)/layout.tsx` | Root / Subtree UI boundary |
| `/(app)/career-intelligence` | `frontend/app/(app)/career-intelligence/layout.tsx` | Root / Subtree UI boundary |
| `/(marketing)/features` | `frontend/app/(marketing)/features/layout.tsx` | Root / Subtree UI boundary |
| `/admin` | `frontend/app/admin/layout.tsx` | Root / Subtree UI boundary |
| `/enterprise` | `frontend/app/enterprise/layout.tsx` | Root / Subtree UI boundary |

---

## 2. Page Inventory by Functional Domain

### Admin Portal (17 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/admin` | `frontend/app/admin/page.tsx` | `admin` |
| 02 | `/admin/ai` | `frontend/app/admin/ai/page.tsx` | `admin` |
| 03 | `/admin/analytics` | `frontend/app/admin/analytics/page.tsx` | `admin` |
| 04 | `/admin/careers` | `frontend/app/admin/careers/page.tsx` | `admin` |
| 05 | `/admin/jobs` | `frontend/app/admin/jobs/page.tsx` | `admin` |
| 06 | `/admin/login` | `frontend/app/admin/login/page.tsx` | `admin` |
| 07 | `/admin/notifications` | `frontend/app/admin/notifications/page.tsx` | `admin` |
| 08 | `/admin/organizations` | `frontend/app/admin/organizations/page.tsx` | `admin` |
| 09 | `/admin/payments` | `frontend/app/admin/payments/page.tsx` | `admin` |
| 10 | `/admin/resumes` | `frontend/app/admin/resumes/page.tsx` | `admin` |
| 11 | `/admin/security` | `frontend/app/admin/security/page.tsx` | `admin` |
| 12 | `/admin/settings` | `frontend/app/admin/settings/page.tsx` | `admin` |
| 13 | `/admin/subscriptions` | `frontend/app/admin/subscriptions/page.tsx` | `admin` |
| 14 | `/admin/support` | `frontend/app/admin/support/page.tsx` | `admin` |
| 15 | `/admin/system-health` | `frontend/app/admin/system-health/page.tsx` | `admin` |
| 16 | `/admin/upi-verification` | `frontend/app/admin/upi-verification/page.tsx` | `admin` |
| 17 | `/admin/users` | `frontend/app/admin/users/page.tsx` | `admin` |

### Authentication & Onboarding (9 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(auth)/career-onboarding` | `frontend/app/(auth)/career-onboarding/page.tsx` | `(auth)` |
| 02 | `/(auth)/forgot-password` | `frontend/app/(auth)/forgot-password/page.tsx` | `(auth)` |
| 03 | `/(auth)/login` | `frontend/app/(auth)/login/page.tsx` | `(auth)` |
| 04 | `/(auth)/onboarding` | `frontend/app/(auth)/onboarding/page.tsx` | `(auth)` |
| 05 | `/(auth)/reset-password` | `frontend/app/(auth)/reset-password/page.tsx` | `(auth)` |
| 06 | `/(auth)/signin` | `frontend/app/(auth)/signin/page.tsx` | `(auth)` |
| 07 | `/(auth)/signup` | `frontend/app/(auth)/signup/page.tsx` | `(auth)` |
| 08 | `/(auth)/verify` | `frontend/app/(auth)/verify/page.tsx` | `(auth)` |
| 09 | `/user/login` | `frontend/app/user/login/page.tsx` | `user` |

### Career Intelligence & Growth (26 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(app)/career` | `frontend/app/(app)/career/page.tsx` | `(app)` |
| 02 | `/(app)/career-dna` | `frontend/app/(app)/career-dna/page.tsx` | `(app)` |
| 03 | `/(app)/career-insights` | `frontend/app/(app)/career-insights/page.tsx` | `(app)` |
| 04 | `/(app)/career-intelligence` | `frontend/app/(app)/career-intelligence/page.tsx` | `(app)` |
| 05 | `/(app)/career-intelligence/missions` | `frontend/app/(app)/career-intelligence/missions/page.tsx` | `(app)` |
| 06 | `/(app)/career-intelligence/passport` | `frontend/app/(app)/career-intelligence/passport/page.tsx` | `(app)` |
| 07 | `/(app)/career-intelligence/twin` | `frontend/app/(app)/career-intelligence/twin/page.tsx` | `(app)` |
| 08 | `/(app)/career-path` | `frontend/app/(app)/career-path/page.tsx` | `(app)` |
| 09 | `/(app)/career-radar` | `frontend/app/(app)/career-radar/page.tsx` | `(app)` |
| 10 | `/(app)/career/explorer` | `frontend/app/(app)/career/explorer/page.tsx` | `(app)` |
| 11 | `/(app)/career/growth-path` | `frontend/app/(app)/career/growth-path/page.tsx` | `(app)` |
| 12 | `/(app)/career/missions` | `frontend/app/(app)/career/missions/page.tsx` | `(app)` |
| 13 | `/(app)/career/radar` | `frontend/app/(app)/career/radar/page.tsx` | `(app)` |
| 14 | `/(app)/career/roadmap` | `frontend/app/(app)/career/roadmap/page.tsx` | `(app)` |
| 15 | `/(app)/career/skill-gap` | `frontend/app/(app)/career/skill-gap/page.tsx` | `(app)` |
| 16 | `/(app)/career/skill-passport` | `frontend/app/(app)/career/skill-passport/page.tsx` | `(app)` |
| 17 | `/(app)/career/twin` | `frontend/app/(app)/career/twin/page.tsx` | `(app)` |
| 18 | `/(app)/skill-dna` | `frontend/app/(app)/skill-dna/page.tsx` | `(app)` |
| 19 | `/(app)/skill-gap` | `frontend/app/(app)/skill-gap/page.tsx` | `(app)` |
| 20 | `/(marketing)/features/career-analytics` | `frontend/app/(marketing)/features/career-analytics/page.tsx` | `(marketing)` |
| 21 | `/(marketing)/features/career-roadmap` | `frontend/app/(marketing)/features/career-roadmap/page.tsx` | `(marketing)` |
| 22 | `/(marketing)/features/skill-dna` | `frontend/app/(marketing)/features/skill-dna/page.tsx` | `(marketing)` |
| 23 | `/(marketing)/features/skill-gap` | `frontend/app/(marketing)/features/skill-gap/page.tsx` | `(marketing)` |
| 24 | `/(marketing)/tools/career` | `frontend/app/(marketing)/tools/career/page.tsx` | `(marketing)` |
| 25 | `/(marketing)/tools/career-path` | `frontend/app/(marketing)/tools/career-path/page.tsx` | `(marketing)` |
| 26 | `/(marketing)/tools/skill-gap` | `frontend/app/(marketing)/tools/skill-gap/page.tsx` | `(marketing)` |

### Core Workspace & Platform Services (27 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(app)/ai-coach` | `frontend/app/(app)/ai-coach/page.tsx` | `(app)` |
| 02 | `/(app)/analytics` | `frontend/app/(app)/analytics/page.tsx` | `(app)` |
| 03 | `/(app)/chat` | `frontend/app/(app)/chat/page.tsx` | `(app)` |
| 04 | `/(app)/cover-letter` | `frontend/app/(app)/cover-letter/page.tsx` | `(app)` |
| 05 | `/(app)/dashboard` | `frontend/app/(app)/dashboard/page.tsx` | `(app)` |
| 06 | `/(app)/dashboard/payments` | `frontend/app/(app)/dashboard/payments/page.tsx` | `(app)` |
| 07 | `/(app)/helix` | `frontend/app/(app)/helix/page.tsx` | `(app)` |
| 08 | `/(app)/home` | `frontend/app/(app)/home/page.tsx` | `(app)` |
| 09 | `/(app)/institution` | `frontend/app/(app)/institution/page.tsx` | `(app)` |
| 10 | `/(app)/linkedin` | `frontend/app/(app)/linkedin/page.tsx` | `(app)` |
| 11 | `/(app)/portfolio` | `frontend/app/(app)/portfolio/page.tsx` | `(app)` |
| 12 | `/(app)/profile` | `frontend/app/(app)/profile/page.tsx` | `(app)` |
| 13 | `/(app)/recruiter` | `frontend/app/(app)/recruiter/page.tsx` | `(app)` |
| 14 | `/(app)/salary` | `frontend/app/(app)/salary/page.tsx` | `(app)` |
| 15 | `/(app)/salary-predictor` | `frontend/app/(app)/salary-predictor/page.tsx` | `(app)` |
| 16 | `/(app)/settings` | `frontend/app/(app)/settings/page.tsx` | `(app)` |
| 17 | `/(app)/team` | `frontend/app/(app)/team/page.tsx` | `(app)` |
| 18 | `/cts-landing` | `frontend/app/cts-landing/page.tsx` | `cts-landing` |
| 19 | `/design-system` | `frontend/app/design-system/page.tsx` | `design-system` |
| 20 | `/design/signals` | `frontend/app/design/signals/page.tsx` | `design` |
| 21 | `/free-ats-checker` | `frontend/app/free-ats-checker/page.tsx` | `free-ats-checker` |
| 22 | `/maintenance` | `frontend/app/maintenance/page.tsx` | `maintenance` |
| 23 | `/offline` | `frontend/app/offline/page.tsx` | `offline` |
| 24 | `/render-template` | `frontend/app/render-template/page.tsx` | `render-template` |
| 25 | `/supabase-test` | `frontend/app/supabase-test/page.tsx` | `supabase-test` |
| 26 | `/test-navigation-1` | `frontend/app/test-navigation-1/page.tsx` | `test-navigation-1` |
| 27 | `/typography-specimen` | `frontend/app/typography-specimen/page.tsx` | `typography-specimen` |

### Enterprise Suite (12 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(marketing)/organizations/enterprises` | `frontend/app/(marketing)/organizations/enterprises/page.tsx` | `(marketing)` |
| 02 | `/enterprise` | `frontend/app/enterprise/page.tsx` | `enterprise` |
| 03 | `/enterprise/billing` | `frontend/app/enterprise/billing/page.tsx` | `enterprise` |
| 04 | `/enterprise/careers` | `frontend/app/enterprise/careers/page.tsx` | `enterprise` |
| 05 | `/enterprise/integrations` | `frontend/app/enterprise/integrations/page.tsx` | `enterprise` |
| 06 | `/enterprise/login` | `frontend/app/enterprise/login/page.tsx` | `enterprise` |
| 07 | `/enterprise/opportunities` | `frontend/app/enterprise/opportunities/page.tsx` | `enterprise` |
| 08 | `/enterprise/people` | `frontend/app/enterprise/people/page.tsx` | `enterprise` |
| 09 | `/enterprise/reports` | `frontend/app/enterprise/reports/page.tsx` | `enterprise` |
| 10 | `/enterprise/settings` | `frontend/app/enterprise/settings/page.tsx` | `enterprise` |
| 11 | `/enterprise/talent` | `frontend/app/enterprise/talent/page.tsx` | `enterprise` |
| 12 | `/enterprise/teams` | `frontend/app/enterprise/teams/page.tsx` | `enterprise` |

### Interview Preparation & Arena (22 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(app)/interview` | `frontend/app/(app)/interview/page.tsx` | `(app)` |
| 02 | `/(app)/interview-prep` | `frontend/app/(app)/interview-prep/page.tsx` | `(app)` |
| 03 | `/(app)/interview/analytics` | `frontend/app/(app)/interview/analytics/page.tsx` | `(app)` |
| 04 | `/(app)/interview/behavioral` | `frontend/app/(app)/interview/behavioral/page.tsx` | `(app)` |
| 05 | `/(app)/interview/coach` | `frontend/app/(app)/interview/coach/page.tsx` | `(app)` |
| 06 | `/(app)/interview/coding` | `frontend/app/(app)/interview/coding/page.tsx` | `(app)` |
| 07 | `/(app)/interview/history` | `frontend/app/(app)/interview/history/page.tsx` | `(app)` |
| 08 | `/(app)/interview/hr` | `frontend/app/(app)/interview/hr/page.tsx` | `(app)` |
| 09 | `/(app)/interview/job` | `frontend/app/(app)/interview/job/page.tsx` | `(app)` |
| 10 | `/(app)/interview/job/[jobId]` | `frontend/app/(app)/interview/job/[jobId]/page.tsx` | `(app)` |
| 11 | `/(app)/interview/live` | `frontend/app/(app)/interview/live/page.tsx` | `(app)` |
| 12 | `/(app)/interview/mock` | `frontend/app/(app)/interview/mock/page.tsx` | `(app)` |
| 13 | `/(app)/interview/prep` | `frontend/app/(app)/interview/prep/page.tsx` | `(app)` |
| 14 | `/(app)/interview/questions` | `frontend/app/(app)/interview/questions/page.tsx` | `(app)` |
| 15 | `/(app)/interview/quiz` | `frontend/app/(app)/interview/quiz/page.tsx` | `(app)` |
| 16 | `/(app)/interview/report` | `frontend/app/(app)/interview/report/page.tsx` | `(app)` |
| 17 | `/(app)/interview/report/[sessionId]` | `frontend/app/(app)/interview/report/[sessionId]/page.tsx` | `(app)` |
| 18 | `/(app)/interview/system-design` | `frontend/app/(app)/interview/system-design/page.tsx` | `(app)` |
| 19 | `/(app)/interview/technical` | `frontend/app/(app)/interview/technical/page.tsx` | `(app)` |
| 20 | `/(marketing)/features/interview-arena` | `frontend/app/(marketing)/features/interview-arena/page.tsx` | `(marketing)` |
| 21 | `/(marketing)/interview-arena` | `frontend/app/(marketing)/interview-arena/page.tsx` | `(marketing)` |
| 22 | `/(marketing)/tools/interview` | `frontend/app/(marketing)/tools/interview/page.tsx` | `(marketing)` |

### Jobs & Opportunity Discovery (14 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(app)/application-tracker` | `frontend/app/(app)/application-tracker/page.tsx` | `(app)` |
| 02 | `/(app)/job-center` | `frontend/app/(app)/job-center/page.tsx` | `(app)` |
| 03 | `/(app)/job-match` | `frontend/app/(app)/job-match/page.tsx` | `(app)` |
| 04 | `/(app)/job-matches` | `frontend/app/(app)/job-matches/page.tsx` | `(app)` |
| 05 | `/(app)/job-tailoring` | `frontend/app/(app)/job-tailoring/page.tsx` | `(app)` |
| 06 | `/(app)/jobs` | `frontend/app/(app)/jobs/page.tsx` | `(app)` |
| 07 | `/(app)/jobs/[jobId]` | `frontend/app/(app)/jobs/[jobId]/page.tsx` | `(app)` |
| 08 | `/(app)/jobs/applications` | `frontend/app/(app)/jobs/applications/page.tsx` | `(app)` |
| 09 | `/(app)/jobs/saved` | `frontend/app/(app)/jobs/saved/page.tsx` | `(app)` |
| 10 | `/(app)/jobs/tracker` | `frontend/app/(app)/jobs/tracker/page.tsx` | `(app)` |
| 11 | `/(app)/saved-jobs` | `frontend/app/(app)/saved-jobs/page.tsx` | `(app)` |
| 12 | `/(marketing)/features/job-center` | `frontend/app/(marketing)/features/job-center/page.tsx` | `(marketing)` |
| 13 | `/(marketing)/templates/job-applications` | `frontend/app/(marketing)/templates/job-applications/page.tsx` | `(marketing)` |
| 14 | `/(marketing)/tools/jobs` | `frontend/app/(marketing)/tools/jobs/page.tsx` | `(marketing)` |

### Learning & Skill Development (9 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(app)/learning` | `frontend/app/(app)/learning/page.tsx` | `(app)` |
| 02 | `/(app)/learning-hub` | `frontend/app/(app)/learning-hub/page.tsx` | `(app)` |
| 03 | `/(app)/learning-roadmap` | `frontend/app/(app)/learning-roadmap/page.tsx` | `(app)` |
| 04 | `/(app)/learning/categories` | `frontend/app/(app)/learning/categories/page.tsx` | `(app)` |
| 05 | `/(app)/learning/courses` | `frontend/app/(app)/learning/courses/page.tsx` | `(app)` |
| 06 | `/(app)/learning/my-learning` | `frontend/app/(app)/learning/my-learning/page.tsx` | `(app)` |
| 07 | `/(app)/learning/paths` | `frontend/app/(app)/learning/paths/page.tsx` | `(app)` |
| 08 | `/(marketing)/features/learning-path` | `frontend/app/(marketing)/features/learning-path/page.tsx` | `(marketing)` |
| 09 | `/(marketing)/tools/learning` | `frontend/app/(marketing)/tools/learning/page.tsx` | `(marketing)` |

### Public Website & Marketing (20 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/` | `frontend/app/page.tsx` | `` |
| 02 | `/(marketing)/about` | `frontend/app/(marketing)/about/page.tsx` | `(marketing)` |
| 03 | `/(marketing)/features` | `frontend/app/(marketing)/features/page.tsx` | `(marketing)` |
| 04 | `/(marketing)/features/[slug]` | `frontend/app/(marketing)/features/[slug]/page.tsx` | `(marketing)` |
| 05 | `/(marketing)/features/reports` | `frontend/app/(marketing)/features/reports/page.tsx` | `(marketing)` |
| 06 | `/(marketing)/global-jobs` | `frontend/app/(marketing)/global-jobs/page.tsx` | `(marketing)` |
| 07 | `/(marketing)/organizations` | `frontend/app/(marketing)/organizations/page.tsx` | `(marketing)` |
| 08 | `/(marketing)/organizations/universities` | `frontend/app/(marketing)/organizations/universities/page.tsx` | `(marketing)` |
| 09 | `/(marketing)/passport/[slug]` | `frontend/app/(marketing)/passport/[slug]/page.tsx` | `(marketing)` |
| 10 | `/(marketing)/pricing` | `frontend/app/(marketing)/pricing/page.tsx` | `(marketing)` |
| 11 | `/(marketing)/resources` | `frontend/app/(marketing)/resources/page.tsx` | `(marketing)` |
| 12 | `/(marketing)/templates` | `frontend/app/(marketing)/templates/page.tsx` | `(marketing)` |
| 13 | `/(marketing)/templates/[templateId]` | `frontend/app/(marketing)/templates/[templateId]/page.tsx` | `(marketing)` |
| 14 | `/(marketing)/templates/cover-letter` | `frontend/app/(marketing)/templates/cover-letter/page.tsx` | `(marketing)` |
| 15 | `/(marketing)/templates/professional-branding` | `frontend/app/(marketing)/templates/professional-branding/page.tsx` | `(marketing)` |
| 16 | `/(marketing)/templates/professional-summary` | `frontend/app/(marketing)/templates/professional-summary/page.tsx` | `(marketing)` |
| 17 | `/contact` | `frontend/app/contact/page.tsx` | `contact` |
| 18 | `/privacy` | `frontend/app/privacy/page.tsx` | `privacy` |
| 19 | `/refund` | `frontend/app/refund/page.tsx` | `refund` |
| 20 | `/terms` | `frontend/app/terms/page.tsx` | `terms` |

### Resume Studio & ATS Lab (20 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(app)/ats-lab` | `frontend/app/(app)/ats-lab/page.tsx` | `(app)` |
| 02 | `/(app)/document-studio` | `frontend/app/(app)/document-studio/page.tsx` | `(app)` |
| 03 | `/(app)/interview/resume` | `frontend/app/(app)/interview/resume/page.tsx` | `(app)` |
| 04 | `/(app)/resume` | `frontend/app/(app)/resume/page.tsx` | `(app)` |
| 05 | `/(app)/resume-ai` | `frontend/app/(app)/resume-ai/page.tsx` | `(app)` |
| 06 | `/(app)/resume-intelligence` | `frontend/app/(app)/resume-intelligence/page.tsx` | `(app)` |
| 07 | `/(app)/resume/analyze` | `frontend/app/(app)/resume/analyze/page.tsx` | `(app)` |
| 08 | `/(app)/resume/analyze/pipeline` | `frontend/app/(app)/resume/analyze/pipeline/page.tsx` | `(app)` |
| 09 | `/(app)/resume/analyze/result/[id]` | `frontend/app/(app)/resume/analyze/result/[id]/page.tsx` | `(app)` |
| 10 | `/(app)/resume/analyzer` | `frontend/app/(app)/resume/analyzer/page.tsx` | `(app)` |
| 11 | `/(app)/resume/builder` | `frontend/app/(app)/resume/builder/page.tsx` | `(app)` |
| 12 | `/(app)/resume/create` | `frontend/app/(app)/resume/create/page.tsx` | `(app)` |
| 13 | `/(app)/resume/customize` | `frontend/app/(app)/resume/customize/page.tsx` | `(app)` |
| 14 | `/(app)/resume/my-resumes` | `frontend/app/(app)/resume/my-resumes/page.tsx` | `(app)` |
| 15 | `/(app)/resume/report/[analysisId]` | `frontend/app/(app)/resume/report/[analysisId]/page.tsx` | `(app)` |
| 16 | `/(app)/resume/tailor` | `frontend/app/(app)/resume/tailor/page.tsx` | `(app)` |
| 17 | `/(app)/resume/templates` | `frontend/app/(app)/resume/templates/page.tsx` | `(app)` |
| 18 | `/(marketing)/features/resume-intelligence` | `frontend/app/(marketing)/features/resume-intelligence/page.tsx` | `(marketing)` |
| 19 | `/(marketing)/templates/resume` | `frontend/app/(marketing)/templates/resume/page.tsx` | `(marketing)` |
| 20 | `/(marketing)/tools/resume` | `frontend/app/(marketing)/tools/resume/page.tsx` | `(marketing)` |

### Specialized Career Tools (5 Pages)

| Index | Normalized Route | Component File Path | Route Group / Segment |
|---|---|---|---|
| 01 | `/(marketing)/tools` | `frontend/app/(marketing)/tools/page.tsx` | `(marketing)` |
| 02 | `/(marketing)/tools/jd-analyzer` | `frontend/app/(marketing)/tools/jd-analyzer/page.tsx` | `(marketing)` |
| 03 | `/(marketing)/tools/job` | `frontend/app/(marketing)/tools/job/page.tsx` | `(marketing)` |
| 04 | `/(marketing)/tools/linkedin-summary` | `frontend/app/(marketing)/tools/linkedin-summary/page.tsx` | `(marketing)` |
| 05 | `/(marketing)/tools/writing` | `frontend/app/(marketing)/tools/writing/page.tsx` | `(marketing)` |

