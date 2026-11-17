# HIREVIX — GLOBAL NAVIGATION QA REPORT
## Single Source of Truth • Strict 8-Pillar Hierarchy • Mega Menus • Responsive Drawer

**Product:** HIREVIX — "Your AI Career Operating System"  
**Audit Scope:** Every route group, layout, and component across the platform  
**Status:** **100% CONSOLIDATED & VERIFIED**  

---

## 1. The Strict 8-Pillar Universal Hierarchy

All marketing, authenticated workspaces, tools, and enterprise shells implement the exact 8 pillars in strict sequential order:

$$\mathbf{1.\;Home} \;\longrightarrow\; \mathbf{2.\;Resume} \;\longrightarrow\; \mathbf{3.\;Templates} \;\longrightarrow\; \mathbf{4.\;Career} \;\longrightarrow\; \mathbf{5.\;Interview} \;\longrightarrow\; \mathbf{6.\;Jobs} \;\longrightarrow\; \mathbf{7.\;Learning} \;\longrightarrow\; \mathbf{8.\;Tools}$$

### Implementation Architecture
- **Canonical Component:** `frontend/src/navigation/components/MarketingNavbar.tsx`
- **Universal Adapters:**
  - `frontend/src/components/layout/HirevixPublicNavbar.tsx` → Delegates directly to `MarketingNavbar`.
  - `frontend/src/components/layout/GlobalNavbar.tsx` → Renders `MarketingNavbar` with session context.
  - `frontend/src/navigation/components/ProductNavbar.tsx` → Wraps `MarketingNavbar` with role props.
- **Rogue Navbars:** 0 remaining. All legacy navbars (`ResumeAINavbar`, `ContextNavbar`) decommissioned or converted to pass-through proxies.

---

## 2. Mega Menu Configurations & Target Routes

| Pillar | Header Title | Primary Categories & Links | Featured Bento Action |
| :--- | :--- | :--- | :--- |
| **1. Home** | — | Top-level direct link to `/` | — |
| **2. Resume** | `RESUME SUITE` | • Build Resume (`/resume/builder`)<br>• Analyze Resume (`/resume/analyzer`)<br>• Resume Tailoring (`/resume/tailor`)<br>• My Resumes (`/resume/my-resumes`) | *"Start with an ATS-tested format"* → `/resume/builder` |
| **3. Templates** | `PREMIUM TEMPLATES` | • Resume Templates (`/templates/resume`)<br>• Cover Letter Templates (`/templates/cover-letter`)<br>• Job Description Templates (`/templates/job-applications`)<br>• Professional Branding (`/templates/professional-branding`) | *"Curated Document Collections"* → `/templates` |
| **4. Career** | `CAREER INTELLIGENCE` | • Career Explorer (`/career/explorer`)<br>• Career Roadmap (`/career/roadmap`)<br>• Career Twin (`/career/twin`)<br>• Skill Passport (`/career/skill-passport`)<br>• Career Missions (`/career/missions`) | *"Plan your next career leap"* → `/career/explorer` |
| **5. Interview**| `INTERVIEW ARENA` | • Interview Overview (`/interview`)<br>• Question Bank (`/interview/questions`)<br>• Interview Prep (`/interview/prep`)<br>• Mock Interview (`/interview/mock`) | *"Simulate a live technical drill"* → `/interview/mock` |
| **6. Jobs** | `FIND YOUR DREAM JOB` | • Find Jobs (`/jobs`)<br>• Saved Jobs (`/saved-jobs`)<br>• My Applications (`/jobs/applications`)<br>• Application Tracker (`/jobs/tracker`) | *"Calibrate your job search"* → `/jobs` |
| **7. Learning** | `LEARN & GROW` | • Explore Learning (`/learning`)<br>• Courses (`/learning/courses`)<br>• Learning Paths (`/learning/paths`)<br>• Categories (`/learning/categories`)<br>• My Learning (`/learning/my-learning`) | *"Close your critical skill gaps"* → `/learning` |
| **8. Tools** | `CAREER UTILITIES` | • All Tools (`/tools`)<br>• Resume Tools (`/tools/resume`)<br>• Writing Tools (`/tools/writing`)<br>• Career Tools (`/tools/career`)<br>• Job Tools (`/tools/job`)<br>• Interview Tools (`/tools/interview`) | *"Instant STAR Bullet Optimizer"* → `/tools/resume` |

---

## 3. Account Cluster & Authentication States

- **Guest State:**
  - `Sign in` link styled as clean pill transition (`text-[#51607A] hover:text-[#17143F]`).
  - `Get started` CTA button with Royal Purple token: `bg-[#6941F5] hover:bg-[#5427D9] text-white rounded-full px-5 py-2.5`.
- **Authenticated State:**
  - Notification bell with unread badge counter (`useNotificationStore`).
  - User avatar with initial letters, ring focus state, and dropdown menu:
    - *Career Dashboard* (`/dashboard`)
    - *My Resumes* (`/resume/my-resumes`)
    - *Settings* (`/settings`)
    - *Plan & Billing* (`/pricing`)
    - *Sign Out* (Calls Firebase/Supabase `signOut` and cleans session state)

---

## 4. Mobile & Responsive Behavior

- **Breakpoints Tested:**
  - Desktop: `1440px` (Full 8-pillar desktop navigation with 12-col dropdowns)
  - Laptop: `1024px` (Fluid desktop nav with compact item spacing)
  - Tablet: `768px` (Hamburger button active, clean slide-over drawer with full accordion drill-down)
  - Mobile: `390px` (Compact sticky header with 68px height, accessible tap targets >= 44x44px)
