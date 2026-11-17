# HIREVIX — CTA & ACTION DESTINATION MAP
**Product:** HIREVIX — Your AI Career Operating System  
**Standard:** Comprehensive Route & API Dispatch Trace for Every Action Element  
**Status:** Architecture Blueprint (Step 3)  
**Date:** November 2026  

---

## 1. Action Governance & Invariant Rules

To ensure zero dead ends, broken links, or orphaned user interactions:
1. **Zero Dead Links:** Every button, link, and card trigger must map to either an explicit Next.js route, a verified API mutation, or an accessible modal trigger.
2. **Intentional Transitions:** Public marketing CTAs guide users seamlessly into functional product workflows (`/resume/builder`, `/resume/analyzer`, `/jobs`).
3. **Session Preservation:** Unauthenticated users clicking high-intent actions (e.g. "Save Tailored Resume") are prompted to authenticate without losing active form state or document payload.
4. **Deterministic Dispatch:** Destructive actions (deleting a resume, rejecting a UPI payment) require explicit confirmation dialogs.

---

## 2. Comprehensive CTA Mapping Matrix

| Page / Component | UI Element Label | Element Type | Action / Dispatch Type | Exact Destination / API Endpoint | Auth Guard |
|---|---|---|---|---|---|
| **Global Navbar** | Hirevix Logo | Brand Link | Navigation | `/` | None |
| Global Navbar | Resume Dropdown | Nav Trigger | Navigation + Mega Menu | `/resume` | None |
| Global Navbar | Templates Dropdown | Nav Trigger | Navigation + Mega Menu | `/templates` | None |
| Global Navbar | Career Dropdown | Nav Trigger | Navigation + Mega Menu | `/career` | None |
| Global Navbar | Interview Dropdown | Nav Trigger | Navigation + Mega Menu | `/interview` | None |
| Global Navbar | Jobs Dropdown | Nav Trigger | Navigation + Mega Menu | `/jobs` | None |
| Global Navbar | Learning Dropdown | Nav Trigger | Navigation + Mega Menu | `/learning` | None |
| Global Navbar | Tools Dropdown | Nav Trigger | Navigation + Mega Menu | `/tools` | None |
| Global Navbar | Sign In | Text Link | Navigation | `/login` | Guest Only |
| Global Navbar | Get Started | Primary Button | Navigation | `/signup` (or `/resume/builder`) | Guest Only |
| Global Navbar | User Avatar | Menu Trigger | Dropdown Toggle | State Toggle (`accountMenuOpen`) | Required |
| **Home (`/`)** | Hero Primary CTA | Large Pill Button | Navigation | `/resume/builder` | None |
| Home (`/`) | Hero Secondary CTA | Ghost Pill Button | Smooth Scroll | `#features` (Section 8) | None |
| Home (`/`) | Template Showcase Card | Card Click | Navigation | `/resume/builder?template=[slug]` | None |
| Home (`/`) | ATS Checker Showcase | Button | Navigation | `/resume/analyzer` | None |
| Home (`/`) | Tailoring Showcase | Button | Navigation | `/resume/tailor` | None |
| Home (`/`) | Career Twin Showcase | Button | Navigation | `/career/twin` | None |
| Home (`/`) | Pricing Free Tier CTA | Outlined Button | Navigation | `/signup` | Guest Only |
| Home (`/`) | Pricing Pro Tier CTA | Purple Fill Button | Navigation | `/pricing` (or checkout modal) | None |
| Home (`/`) | Bottom Banner CTA | Large Fill Button | Navigation | `/resume/builder` | None |
| **Resume Overview (`/resume`)** | Build Resume Card | Action Card | Navigation | `/resume/builder` | None |
| Resume Overview | Analyze Resume Card | Action Card | Navigation | `/resume/analyzer` | None |
| Resume Overview | Tailor Resume Card | Action Card | Navigation | `/resume/tailor` | None |
| Resume Overview | View My Resumes | Secondary Button | Navigation | `/resume/my-resumes` | Required |
| **Resume Builder (`/resume/builder`)** | Back Button | Icon Button | Navigation | `/resume` (or `/resume/my-resumes`) | None |
| Resume Builder | Change Template | Toolbar Button | Modal Open | Opens `TemplatePickerModal` | None |
| Resume Builder | Autosave Engine | Background | Debounced API | `POST /api/v1/resumes/save` | None (Local fallback) |
| Resume Builder | AI Enhance Bullet | Contextual Action | AI API Call | `POST /api/v1/resume/suggest-star` | None |
| Resume Builder | Download PDF | Primary Button | PDF Generation | Headless Render → Binary Download | None |
| Resume Builder | Run ATS Audit | Secondary Button | Navigation | `/resume/analyzer` (State Piped) | None |
| **Resume Analyzer (`/resume/analyzer`)** | Dropzone Upload | File Input | File Parse API | `POST /api/v1/resume/parse-ats` | None |
| Resume Analyzer | Run Scan | Primary Button | Deterministic Scorer | `POST /api/v1/resume/score-deterministic` | None |
| Resume Analyzer | Fix Issues in Builder | Primary Button | Navigation + Pre-fill | `/resume/builder` | None |
| Resume Analyzer | Download Report | Secondary Button | Client PDF Export | Summary Diagnostic PDF | None |
| **Resume Tailoring (`/resume/tailor`)** | Select Resume | Dropdown | State Select | Loads resume payload | Required |
| Resume Tailoring | Analyze Job Match | Primary Button | API Analysis | `POST /api/v1/resume/extract-jd-keywords` | Required |
| Resume Tailoring | Accept Suggestion | Icon Button | Local State Merge | Updates tailored bullet in state | Required |
| Resume Tailoring | Reject Suggestion | Icon Button | Local State Discard | Keeps original bullet | Required |
| Resume Tailoring | Save Tailored Variant | Primary Button | API Mutation | `POST /api/v1/resumes/save-variant` | Required |
| Resume Tailoring | Track in Jobs | Secondary Button | Navigation + Param | `/jobs/tracker?role=[slug]` | Required |
| **Templates Gallery (`/templates`)** | Use Template | Card Primary Button | Navigation | `/resume/builder?template=[slug]` | None |
| Templates Gallery | Full Preview | Card Ghost Button | Modal Open | Opens `A4PreviewModal` | None |
| Templates Gallery | Category Tabs | Tab Pill | Local Filter | Updates URL query `?category=[cat]` | None |
| **Career Explorer (`/career/explorer`)** | Target Role Card | Card Click | Detail Drawer Open | Shows role telemetry | None |
| Career Explorer | Set as Target Goal | Primary Button | API Mutation | `POST /api/v1/career/set-target` | Required |
| Career Explorer | View Open Jobs | Secondary Button | Navigation | `/jobs?role=[slug]` | None |
| **Career Roadmap (`/career/roadmap`)** | Start Milestone Task | Action Button | Navigation | Deep-link to course or mission | Required |
| Career Roadmap | Mark Milestone Done | Checkbox Button | API Mutation | `POST /api/v1/career/roadmap/update` | Required |
| **Career Twin (`/career/twin`)** | Send Message | Form Submit | AI Streaming API | `POST /api/v1/career/twin/message` | Required |
| Career Twin | Preset Prompt Pill | Pill Button | Form Autofill | Inserts query into input | Required |
| **Skill Passport (`/career/skill-passport`)** | Add Skill Proof | Primary Button | Modal Open | Opens `AddSkillEvidenceModal` | Required |
| Skill Passport | Export to Resume | Secondary Button | API Mutation | Injects skills into `/resume/builder` | Required |
| **Career Missions (`/career/missions`)** | Start Mission | Action Button | Navigation | Directs to builder or course | Required |
| Career Missions | Claim XP | Success Button | API Mutation | `POST /api/v1/career/missions/claim` | Required |
| **Interview Hub (`/interview`)** | Browse Question Bank | Primary Button | Navigation | `/interview/questions` | None |
| Interview Hub | Launch Answer Studio | Secondary Button | Navigation | `/interview/preparation` | None |
| **Question Bank (`/interview/questions`)** | Question Card | Card Click | Drawer Open | Opens question analysis | None |
| Question Bank | Draft My Answer | Primary Button | Navigation | `/interview/preparation?qid=[id]` | Required |
| **Interview Studio (`/interview/preparation`)** | Evaluate STAR Answer | Action Button | AI Rubric API | `POST /api/v1/interview/answers/eval` | Required |
| Interview Studio | Save to Vault | Primary Button | API Mutation | `POST /api/v1/interview/answers/save` | Required |
| **Jobs Discovery (`/jobs`)** | Search Jobs | Search Submit | Filter Query API | `GET /api/v1/jobs/search?q=[query]` | None |
| Jobs Discovery | Job Card Click | Card Action | Navigation | `/jobs/[id]` | None |
| Jobs Discovery | Save Job | Bookmark Icon | API Mutation | `POST /api/v1/jobs/save` | Required |
| **Job Details (`/jobs/[id]`)** | Tailor Resume | Primary Button | Navigation | `/resume/tailor?jobId=[id]` | Required |
| Job Details | Apply Now | Secondary Button | External Link | Company verified application URL | None |
| Job Details | Prepare Interview | Text Link | Navigation | `/interview/preparation?role=[role]` | None |
| **Application Tracker (`/jobs/tracker`)** | Add Application | Primary Button | Modal Open | Opens `NewApplicationModal` | Required |
| Application Tracker | Drag Card Column | Drag-and-Drop | API Mutation | `POST /api/v1/jobs/update-status` | Required |
| Application Tracker | Open Tailored Resume | Link in Card | Navigation | `/resume/builder?id=[resumeId]` | Required |
| **Learning Hub (`/learning`)** | Browse Courses | Primary Button | Navigation | `/learning/courses` | None |
| Learning Hub | Start Path | Action Button | Navigation | `/learning/paths/[id]` | None |
| **Tools Directory (`/tools`)** | Open Tool | Action Button | Navigation | Designated tool path (`/tools/*`) | None |
| **Pricing (`/pricing`)** | Monthly/Annual Toggle | Segmented Toggle | State Switch | Updates price display in real-time | None |
| Pricing | Free Plan Sign Up | Neutral Button | Navigation | `/signup` | Guest Only |
| Pricing | Pro Upgrade Gateway | Purple Pill Button | Gateway Trigger | Opens Cashfree / Stripe modal | Required |
| Pricing | Pro Upgrade UPI QR | Alternative Button | Modal Open | Opens `UpiPaymentModal` (QR scan) | Required |
| Pricing | Submit UPI UTR Proof | Modal Submit | API Upload | `POST /api/v1/payments/upi-proof` | Required |
| **Admin Panel (`/admin`)** | Approve UPI Payment | Green Button | API Mutation | `POST /api/v1/admin/upi/verify` | Admin Only |
| Admin Panel | Reject UPI Payment | Red Button | Confirmation Dialog | `POST /api/v1/admin/upi/reject` | Admin Only |
| Admin Panel | Impersonate / Inspect | Table Action | Navigation | `/admin/users/[id]` | Admin Only |

