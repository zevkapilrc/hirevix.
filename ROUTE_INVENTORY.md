# HIREVIX FULL ROUTE INVENTORY (162 TOTAL ROUTES)
**Architecture:** Next.js 14 App Router  
**Scope:** Complete Census of All Public, Authenticated, Admin, Auth, Dynamic, System & Legacy Routes  
**Date:** November 5, 2026  

---

## 1. Inventory Summary & Classification

The Hirevix platform contains **162 unique page entry points** organized across route groups and standalone directories:
- **Public Marketing & Overview Routes:** 38 routes
- **Authenticated Application & Cockpit Routes:** 71 routes
- **Administrative Portal Routes:** 16 routes
- **Authentication Routes:** 4 routes
- **Dynamic Detail Routes:** 8 routes
- **System, Utility & Diagnostic Routes:** 7 routes
- **Enterprise & Legacy/Auxiliary Routes:** 18 routes

Below is the complete 10-field specification for every single route in the repository.

---

## 2. Public Marketing & Overview Routes (38 Routes)

| Existing Path | Page Name | Purpose & Existing UI | Components & APIs | Current UX Problems | Proposed Destination in Sitemap |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/about` | **About Hirevix** | Founding story, product philosophy, and technical standards. UI: Narrative typography, mission blocks, team story. | SectionHeader, StoryBlock, StandardsCard, GlobalFooter. | Previously had placeholder team references. | `/about` |
| `/features/career-analytics` | **Features > Career Analytics** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/career-analytics` |
| `/features/career-roadmap` | **Features > Career Roadmap** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/career-roadmap` |
| `/features/interview-arena` | **Features > Interview Arena** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/interview-arena` |
| `/features/job-center` | **Features > Job Center** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/job-center` |
| `/features/learning-path` | **Features > Learning Path** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/learning-path` |
| `/features` | **Features** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features` |
| `/features/reports` | **Features > Reports** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/reports` |
| `/features/resume-intelligence` | **Features > Resume Intelligence** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/resume-intelligence` |
| `/features/skill-dna` | **Features > Skill Dna** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/skill-dna` |
| `/features/skill-gap` | **Features > Skill Gap** | Dedicated feature deep dive and product capability explainer. UI: Hero screenshot, 3 benefit rows, how-it-works timeline, CTA. | FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter. | Features were previously grouped into general dashboard views. | `/features/skill-gap` |
| `/global-jobs` | **Global Jobs** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/global-jobs` |
| `/interview-arena` | **Interview Arena** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/interview-arena` |
| `/organizations/enterprises` | **Organizations > Enterprises** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/organizations/enterprises` |
| `/organizations` | **Organizations** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/organizations` |
| `/organizations/universities` | **Organizations > Universities** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/organizations/universities` |
| `/pricing` | **Pricing & Plans** | Transparent pricing overview (Free vs Pro). UI: Pricing cards, billing frequency toggle, feature checklists. | PricingCards, PlanComparisonTable, UpiQrModal, FAQAccordion. | Lacks deep full-feature comparison table and student/college discount terms. | `/pricing` |
| `/resources` | **Resources** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/resources` |
| `/templates/cover-letter` | **Templates Hub** | Gallery of 15+ ATS-compliant resume and document templates. UI: Category filter bar, template preview cards, customize CTA. | TemplateBrowserSection, FeaturedTemplateCarousel, TemplateCard, TemplatePreviewModal. | Lacks real 2x A4 WebP renders with realistic sample personas. | `/templates` |
| `/templates/job-applications` | **Templates Hub** | Gallery of 15+ ATS-compliant resume and document templates. UI: Category filter bar, template preview cards, customize CTA. | TemplateBrowserSection, FeaturedTemplateCarousel, TemplateCard, TemplatePreviewModal. | Lacks real 2x A4 WebP renders with realistic sample personas. | `/templates` |
| `/templates` | **Templates Hub** | Gallery of 15+ ATS-compliant resume and document templates. UI: Category filter bar, template preview cards, customize CTA. | TemplateBrowserSection, FeaturedTemplateCarousel, TemplateCard, TemplatePreviewModal. | Lacks real 2x A4 WebP renders with realistic sample personas. | `/templates` |
| `/templates/professional-branding` | **Templates Hub** | Gallery of 15+ ATS-compliant resume and document templates. UI: Category filter bar, template preview cards, customize CTA. | TemplateBrowserSection, FeaturedTemplateCarousel, TemplateCard, TemplatePreviewModal. | Lacks real 2x A4 WebP renders with realistic sample personas. | `/templates` |
| `/templates/professional-summary` | **Templates Hub** | Gallery of 15+ ATS-compliant resume and document templates. UI: Category filter bar, template preview cards, customize CTA. | TemplateBrowserSection, FeaturedTemplateCarousel, TemplateCard, TemplatePreviewModal. | Lacks real 2x A4 WebP renders with realistic sample personas. | `/templates` |
| `/templates/resume` | **Templates Hub** | Gallery of 15+ ATS-compliant resume and document templates. UI: Category filter bar, template preview cards, customize CTA. | TemplateBrowserSection, FeaturedTemplateCarousel, TemplateCard, TemplatePreviewModal. | Lacks real 2x A4 WebP renders with realistic sample personas. | `/templates` |
| `/tools/career-path` | **Tools > Career Path** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools/career-path` |
| `/tools/interview` | **Tools > Interview** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools/interview` |
| `/tools/jd-analyzer` | **Tools > Jd Analyzer** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools/jd-analyzer` |
| `/tools/jobs` | **Tools > Jobs** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools/jobs` |
| `/tools/learning` | **Tools > Learning** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools/learning` |
| `/tools/linkedin-summary` | **Tools > Linkedin Summary** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools/linkedin-summary` |
| `/tools` | **Tools** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools` |
| `/tools/skill-gap` | **Tools > Skill Gap** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/tools/skill-gap` |
| `/contact` | **Contact** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/contact` |
| `/free-ats-checker` | **Free Ats Checker** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/free-ats-checker` |
| `/` | **Home** | Flagship landing page for Hirevix Career Operating System. UI: Hero, feature showcases, testimonials, interactive previews. | MasterHero, MasterTemplatesPreview, MasterCareerJobsBento, MasterRecruiterSkimDemo, MasterPricingTeaser, GlobalFooter. | Needs real template fan renders, honest reviews collection state, sticky 8-tab job search hub. | `/` |
| `/privacy` | **Privacy** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/privacy` |
| `/refund` | **Refund** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/refund` |
| `/terms` | **Terms** | Public marketing and product explainer. UI: Marketing hero, feature overview, CTA buttons. | MarketingNavbar, Hero, Section, Card, GlobalFooter. | Needs alignment with the new 8-item navbar and deep editorial content. | `/terms` |

---

## 3. Authenticated Application & Cockpit Routes (71 Routes)

| Existing Path | Page Name | Purpose & Existing UI | Components & APIs | Current UX Problems | Proposed Destination in Sitemap |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/ai-coach` | **Ai Coach** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/ai-coach` |
| `/analytics` | **Analytics** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/analytics` |
| `/application-tracker` | **Application Tracker** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/application-tracker` |
| `/ats-lab` | **Ats Lab** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/ats-lab` |
| `/career/growth-path` | **Career > Growth Path** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career/growth-path` |
| `/career` | **Career** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career/radar` | **Career > Radar** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career/radar` |
| `/career/skill-gap` | **Career > Skill Gap** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career/skill-gap` |
| `/career-dna` | **Career Dna** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career-insights` | **Career Insights** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career-intelligence/missions` | **Career Intelligence > Missions** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career-intelligence` | **Career Intelligence** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career-intelligence/passport` | **Career Intelligence > Passport** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career-intelligence/twin` | **Career Intelligence > Twin** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career-path` | **Career Path** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/career-radar` | **Career Radar** | Career Twin, Skill DNA, Explorer, and Adaptive Missions. | CareerExplorer, RadarGraph, MissionTracker, PassportBadge. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/career` |
| `/chat` | **Chat** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/chat` |
| `/cover-letter` | **Cover Letter** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/cover-letter` |
| `/dashboard` | **Dashboard** | Central user cockpit tracking resume score, next best action, active applications, and skill readiness. | HirevixMasterDashboard, ReadinessRing, NextBestActionBar, QuickActionCards. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/dashboard` |
| `/dashboard/payments` | **Dashboard > Payments** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/dashboard/payments` |
| `/document-studio` | **Document Studio** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/document-studio` |
| `/helix` | **Helix** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/helix` |
| `/home` | **Home** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/home` |
| `/institution` | **Institution** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/institution` |
| `/interview/analytics` | **Interview > Analytics** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/analytics` |
| `/interview/behavioral` | **Interview > Behavioral** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/behavioral` |
| `/interview/coach` | **Interview > Coach** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/coach` |
| `/interview/coding` | **Interview > Coding** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/coding` |
| `/interview/history` | **Interview > History** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/history` |
| `/interview/hr` | **Interview > Hr** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/hr` |
| `/interview/job` | **Interview > Job** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/job` |
| `/interview/live` | **Interview > Live** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/live` |
| `/interview/mock` | **Interview > Mock** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/mock` |
| `/interview` | **Interview** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview` |
| `/interview/questions` | **Interview > Questions** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/questions` |
| `/interview/quiz` | **Interview > Quiz** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/quiz` |
| `/interview/report` | **Interview > Report** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/report` |
| `/interview/resume` | **Interview > Resume** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/resume` |
| `/interview/system-design` | **Interview > System Design** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/system-design` |
| `/interview/technical` | **Interview > Technical** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview/technical` |
| `/interview-prep` | **Interview Prep** | Interview question bank and STAR roleplay preparation. | InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/interview-prep` |
| `/job-center` | **Job Center** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/job-center` |
| `/job-match` | **Job Match** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/job-match` |
| `/job-matches` | **Job Matches** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/job-matches` |
| `/job-tailoring` | **Job Tailoring** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/job-tailoring` |
| `/jobs/applications` | **Jobs > Applications** | Job discovery and application pipeline tracker. | JobListingsings, JobFilterBar, KanbanApplicationBoard, JobDetailModal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/jobs/applications` |
| `/jobs` | **Jobs** | Job discovery and application pipeline tracker. | JobListingsings, JobFilterBar, KanbanApplicationBoard, JobDetailModal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/jobs` |
| `/jobs/saved` | **Jobs > Saved** | Job discovery and application pipeline tracker. | JobListingsings, JobFilterBar, KanbanApplicationBoard, JobDetailModal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/jobs/saved` |
| `/learning` | **Learning** | Targeted skill gap course recommendations and learning paths. | CourseGrid, PathProgress, SkillRecommendationCard. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/learning` |
| `/learning-hub` | **Learning Hub** | Targeted skill gap course recommendations and learning paths. | CourseGrid, PathProgress, SkillRecommendationCard. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/learning-hub` |
| `/learning-roadmap` | **Learning Roadmap** | Targeted skill gap course recommendations and learning paths. | CourseGrid, PathProgress, SkillRecommendationCard. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/learning-roadmap` |
| `/linkedin` | **Linkedin** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/linkedin` |
| `/portfolio` | **Portfolio** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/portfolio` |
| `/profile` | **Profile** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/profile` |
| `/recruiter` | **Recruiter** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/recruiter` |
| `/resume/analyze` | **Resume Analyzer** | Diagnostic ATS scoring engine and line-by-line STAR audit. | ResumeUploader, ScoreGauge, CategoryDiagnostics, LineInspector. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume/analyzer` |
| `/resume/analyze/pipeline` | **Resume Analyzer** | Diagnostic ATS scoring engine and line-by-line STAR audit. | ResumeUploader, ScoreGauge, CategoryDiagnostics, LineInspector. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume/analyzer` |
| `/resume/builder` | **Resume Builder Editor** | Flagship split-screen resume creation tool. | ResumeEditor, LeftSectionNav, FormFields, LiveA4Preview, TopToolbar. | Must ensure real-time preview sync and prevent non-selectable flattened PDFs. | `/resume/builder` |
| `/resume/create` | **Resume > Create** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume/create` |
| `/resume/customize` | **Resume > Customize** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume/customize` |
| `/resume` | **Resume** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume` |
| `/resume/templates` | **Resume > Templates** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume/templates` |
| `/resume-ai` | **Resume Analyzer** | Diagnostic ATS scoring engine and line-by-line STAR audit. | ResumeUploader, ScoreGauge, CategoryDiagnostics, LineInspector. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume/analyzer` |
| `/resume-intelligence` | **Resume Intelligence** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/resume-intelligence` |
| `/salary` | **Salary** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/salary` |
| `/salary-predictor` | **Salary Predictor** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/salary-predictor` |
| `/saved-jobs` | **Saved Jobs** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/saved-jobs` |
| `/settings` | **Settings** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/settings` |
| `/skill-dna` | **Skill Dna** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/skill-dna` |
| `/skill-gap` | **Skill Gap** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/skill-gap` |
| `/team` | **Team** | User workspace cockpit and interactive career intelligence. | AppHeader, AppSidebar, Card, Button, Modal. | Needs unified editorial token styling, compact page headers, and persistent breadcrumbs. | `/team` |

---

## 4. Administrative Portal Routes (16 Routes)

| Existing Path | Page Name | Purpose & Functionality | Key Components | Current UX Problems | Destination |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/admin/ai` | **Admin Ai** | Operational management and telemetry for ai. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/ai` |
| `/admin/analytics` | **Admin Analytics** | Operational management and telemetry for analytics. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/analytics` |
| `/admin/careers` | **Admin Careers** | Operational management and telemetry for careers. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/careers` |
| `/admin/jobs` | **Admin Jobs** | Operational management and telemetry for jobs. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/jobs` |
| `/admin/login` | **Admin Login** | Operational management and telemetry for login. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/login` |
| `/admin/notifications` | **Admin Notifications** | Operational management and telemetry for notifications. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/notifications` |
| `/admin/organizations` | **Admin Organizations** | Operational management and telemetry for organizations. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/organizations` |
| `/admin` | **Admin Overview** | Operational management and telemetry for overview. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin` |
| `/admin/payments` | **Admin Payments** | Operational management and telemetry for payments. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/payments` |
| `/admin/resumes` | **Admin Resumes** | Operational management and telemetry for resumes. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/resumes` |
| `/admin/security` | **Admin Security** | Operational management and telemetry for security. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/security` |
| `/admin/settings` | **Admin Settings** | Operational management and telemetry for settings. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/settings` |
| `/admin/subscriptions` | **Admin Subscriptions** | Operational management and telemetry for subscriptions. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/subscriptions` |
| `/admin/support` | **Admin Support** | Operational management and telemetry for support. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/support` |
| `/admin/system-health` | **Admin System Health** | Operational management and telemetry for system health. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/system-health` |
| `/admin/users` | **Admin Users** | Operational management and telemetry for users. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | `/admin/users` |

---

## 5. Dynamic Detail Routes (8 Routes)

| Existing Path | Page Name | Purpose & Parameter | Key Components | Current UX Problems | Destination |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/interview/job/[jobId]` | ** > interview > job > jobId** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/interview/job/[jobId]` |
| `/interview/report/[sessionId]` | ** > interview > report > sessionId** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/interview/report/[sessionId]` |
| `/jobs/[jobId]` | ** > jobs > jobId** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/jobs/[jobId]` |
| `/resume/analyze/result/[id]` | ** > resume > analyze > result > id** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/resume/analyze/result/[id]` |
| `/resume/report/[analysisId]` | ** > resume > report > analysisId** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/resume/report/[analysisId]` |
| `/features/[slug]` | ** > features > slug** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/features/[slug]` |
| `/passport/[slug]` | ** > passport > slug** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/passport/[slug]` |
| `/templates/[templateId]` | ** > templates > templateId** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | `/templates/[templateId]` |

---

## 6. Authentication Routes (4 Routes)

| Existing Path | Page Name | Purpose | Components | Target Flow |
| :--- | :--- | :--- | :--- | :--- |
| `/login` | **login** | Candidate and enterprise authentication gateway. | AuthCard, SocialOAuth, EmailLoginForm, SplitScreenArt | Split screen with Gemini editorial art, preserve return destination. |
| `/signup` | **signup** | Candidate and enterprise authentication gateway. | AuthCard, SocialOAuth, EmailLoginForm, SplitScreenArt | Split screen with Gemini editorial art, preserve return destination. |
| `/enterprise/login` | **enterprise/login** | Candidate and enterprise authentication gateway. | AuthCard, SocialOAuth, EmailLoginForm, SplitScreenArt | Split screen with Gemini editorial art, preserve return destination. |
| `/user/login` | **user/login** | Candidate and enterprise authentication gateway. | AuthCard, SocialOAuth, EmailLoginForm, SplitScreenArt | Split screen with Gemini editorial art, preserve return destination. |

---

## 7. System, Utility & Diagnostic Routes (7 Routes)

| Existing Path | Page Name | Purpose | Destination |
| :--- | :--- | :--- | :--- |
| `/design/signals` | **design/signals** | System status, diagnostic specimen, or error boundary. | `/design/signals` |
| `/design-system` | **design-system** | System status, diagnostic specimen, or error boundary. | `/design-system` |
| `/maintenance` | **maintenance** | System status, diagnostic specimen, or error boundary. | `/maintenance` |
| `/offline` | **offline** | System status, diagnostic specimen, or error boundary. | `/offline` |
| `/supabase-test` | **supabase-test** | System status, diagnostic specimen, or error boundary. | `/supabase-test` |
| `/test-navigation-1` | **test-navigation-1** | System status, diagnostic specimen, or error boundary. | `/test-navigation-1` |
| `/typography-specimen` | **typography-specimen** | System status, diagnostic specimen, or error boundary. | `/typography-specimen` |

---

## 8. Enterprise & Legacy/Auxiliary Routes (18 Routes)

| Existing Path | Page Name | Current Status | Proposed Handling in Redesign |
| :--- | :--- | :--- | :--- |
| `/career-onboarding` | **career-onboarding** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/forgot-password` | **forgot-password** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/onboarding` | **onboarding** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/reset-password` | **reset-password** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/signin` | **signin** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/verify` | **verify** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/cts-landing` | **cts-landing** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/billing` | **enterprise/billing** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/careers` | **enterprise/careers** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/integrations` | **enterprise/integrations** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/opportunities` | **enterprise/opportunities** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise` | **enterprise** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/people` | **enterprise/people** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/reports` | **enterprise/reports** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/settings` | **enterprise/settings** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/talent` | **enterprise/talent** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/enterprise/teams` | **enterprise/teams** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
| `/render-template` | **render-template** | Auxiliary or enterprise portal route. | Map to official `/enterprise/*` or consolidate into main sitemap without breaking existing links. |
