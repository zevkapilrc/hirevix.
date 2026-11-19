# HIREVIX — DASHBOARD INFORMATION ARCHITECTURE
## Structural Layout, Component Hierarchy, 12-Column Responsive Grid & Mental Model

**Module:** Personal Career Dashboard & User Account Center  
**Route:** `/dashboard`  
**Page Component:** `frontend/src/components/dashboard/HirevixMasterDashboard.tsx`  
**Layout Container:** `HirevixAppShell` (`frontend/src/components/layout/HirevixAppShell.tsx`)  
**Design Direction:** Distinctive Luxury SaaS / Advanced Career Workspace

---

## 1. MENTAL MODEL & USER EXPERIENCE GOALS

The Hirevix Career Dashboard is the central cockpit of the candidate's career trajectory. Rather than fragmenting the user journey across isolated tools, the dashboard organizes real-time progress across five pillars into a unified, coherent narrative:

```
DISCOVER  ───────►  ASSESS  ───────►  LEARN  ───────►  BUILD  ───────►  VALIDATE  ───────►  APPLY
(Career Path)     (Skills/Diagnostic)  (Learning Labs) (Resume Studio)  (Mock Interview)    (Job Pipeline)
```

### Core Architecture Pillars:
1. **Single Source of Truth:** Aggregates real backend database records across Career paths, Resume analyses, Interview mock records, Job applications, and Learning tracks.
2. **Action-Oriented Orientation:** Avoids decorative vanity charts; every metric is paired with a direct next best action.
3. **Progress Continuity:** Shows candidates exactly where they left off and what steps will yield the highest career dividend next.

---

## 2. 12-COLUMN DESKTOP GRID & WIREFRAME LAYOUT

```
┌─────────────────────────────────────────────────────────────────────────────────────────────────┐
│ MARKETING NAVBAR (Sticky 72px) [Logo] [Nav Links] [Notification Bell] [<UserAccountDropdown />]│
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ ACCOUNT HUB NAV [Dashboard] [My Progress] [Saved Items] [Profile] [Settings] [Billing]          │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ SECTION 1: HERO & QUICK ACTIONS (12 Cols)                                                       │
│ ┌─────────────────────────────────────────────────────────────┬───────────────────────────────┐ │
│ │ Welcome back, {User Name}                                   │ Profile Readiness Widget      │ │
│ │ Target Role: {Target Role} · {Plan} Plan                    │ Progress Bar · 65%            │ │
│ │ "Everything you're building, learning and working toward..."│ Next: Missing Field Prompt    │ │
│ └─────────────────────────────────────────────────────────────┴───────────────────────────────┘ │
│ Quick Actions Bar (6 Cols Grid):                                                                │
│ [Build Resume] [Analyze Resume] [Practice Interview] [Find Jobs] [Continue Learning] [Career]   │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ SECTION 2: FIVE CONNECTED MODULE SUMMARIES (5 Columns Grid / Responsive)                        │
│ ┌──────────────┬──────────────┬──────────────┬──────────────┬─────────────────────────────────┐ │
│ │ 1. Career    │ 2. Resume    │ 3. Interview │ 4. Jobs      │ 5. Learning                     │ │
│ │ Target Role  │ Latest ATS   │ Mock Count   │ Applications │ Completed Labs                  │ │
│ │ Readiness %  │ Breakdown    │ Avg Score    │ Active Stage │ Hours Invested                  │ │
│ │ [View Path]  │ [Analyze/Ed] │ [Practice]   │ [Tracker]    │ [Continue]                      │ │
│ └──────────────┴──────────────┴──────────────┴──────────────┴─────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ SECTION 3: SEVEN-STAGE CAREER JOURNEY (7 Steps Linear Stepper)                                  │
│ [1. Discover] → [2. Skills] → [3. Learn] → [4. Resume] → [5. Interview] → [6. Match] → [7. App]│
├─────────────────────────────────────────────────────────────────────────────────────────────────┤
│ 12-COLUMN MAIN BODY AREA:                                                                       │
│ ┌───────────────────────────────────────────────┬─────────────────────────────────────────────┐ │
│ │ LEFT COLUMN (7 COLS):                         │ RIGHT COLUMN (5 COLS):                      │ │
│ │ 1. Personalized Next Actions                  │ 1. Weekly Momentum Tracker                  │ │
│ │    - Dynamic contextual recommendations       │    - 7-day activity bar chart               │ │
│ │    - Priority badges, rationale, direct CTAs  │    - Daily streak counter (3 Days)          │ │
│ │                                               │    - Hours vs weekly goal bar               │ │
│ │ 2. Chronological Activity Timeline            │ 2. Saved & Upcoming Hub                     │ │
│ │    - Multi-module event feed                  │    - Saved jobs, courses, roles shortcuts   │ │
│ │    - Colored pillar badges, relative time     │ 3. Notification & Alert Summaries           │ │
│ │    - Direct links to report/session           │    - Recent alerts, read status             │ │
│ └───────────────────────────────────────────────┴─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. SECTION SPECIFICATIONS

### Section A: Welcome & Hero Bar
- **Page Title:** `"Your Career Dashboard"`
- **Heading:** `"Welcome back, {user_name}."` (falls back gracefully to Candidate without placeholder nonsense).
- **Subtext:** `"Everything you're building, learning and working toward — in one place."`
- **Readiness Widget:** Shows overall profile readiness percentage with an interactive direct link to `/profile`.

### Section B: 6 Quick Actions
Direct workspace access points:
1. `Build Resume` (`/resume/builder`): ATS-tested single/double-column editor.
2. `Analyze Resume` (`/resume/analyze`): 28-point diagnostic upload tool.
3. `Practice Interview` (`/interview`): AI technical and behavioral mock sessions.
4. `Find Jobs` (`/jobs`): Matched openings and internship board.
5. `Continue Learning` (`/learning`): Engineering curricula and interactive labs.
6. `Explore Career Path` (`/career-intelligence`): Roadmap milestones and salary benchmarks.

### Section C: Five Connected Module Summaries
1. **Career Intelligence:** Shows Target Role, Role Readiness Score (0-100%), and Active/Total Milestones.
2. **Resume Diagnostics:** Shows Latest ATS Compatibility Score, Format Score, and Impact/Keyword Breakdown.
3. **Interview Readiness:** Shows Completed Sessions count, Average Rating, and Detected Weakness count.
4. **Job Pipeline:** Shows Tracked Roles count, Active Interviews count, and Saved Postings count.
5. **Learning Progress:** Shows Completed Modules count, Hours Invested, and Active Enrolled Paths.

### Section D: Seven-Stage Career Journey
Visual step-by-step roadmap:
1. **Discover:** Define target role & aspirations.
2. **Skills:** Diagnostic gap assessment.
3. **Learn:** Skill acquisition & labs.
4. **Resume:** ATS optimization & bullets.
5. **Interview:** Mock technical & behavioral interviews.
6. **Opportunities:** Role & internship discovery.
7. **Applications:** Pipeline & offer follow-up.

### Section E: Personalized Next Actions
A contextual recommendation feed generated by evaluating the candidate's exact data state:
- If resume score < 70 → Suggest ATS optimization.
- If mock interview count == 0 → Suggest first behavioral mock.
- If high match jobs found → Suggest application review.

### Section F: Chronological Activity Timeline
Consolidates cross-pillar milestones in reverse chronological order:
- Timestamps, module color badges, descriptions, and direct inspection links.

### Section G: Weekly Momentum & Progress
- 7-day visual bar charts displaying activities per day.
- Consecutive streak counter (`Flame` badge).
- Progress towards user's weekly learning/practice target hours.

### Section H: Saved & Upcoming
Fast shortcuts to bookmarked opportunities, courses, and upcoming interview sessions.
