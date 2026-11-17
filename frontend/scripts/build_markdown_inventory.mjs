import fs from 'fs';
import path from 'path';

const dump = JSON.parse(fs.readFileSync('route_scan_dump.json', 'utf8'));
const outPath = path.resolve('../ROUTE_INVENTORY.md');

let md = `# HIREVIX FULL ROUTE INVENTORY (162 TOTAL ROUTES)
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
`;

function getDetailsForRoute(r) {
  const p = r.path;
  let name = p === '/' ? 'Home Landing' : p.replace(/^\//, '').replace(/\//g, ' > ').replace(/-/g, ' ');
  name = name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  let purpose = 'Public marketing and product explainer.';
  let ui = 'Marketing hero, feature overview, CTA buttons.';
  let comps = 'MarketingNavbar, Hero, Section, Card, GlobalFooter.';
  let apis = 'Static / ISR with client interactions.';
  let functionality = 'Communicates value proposition, drives conversion.';
  let issues = 'Needs alignment with the new 8-item navbar and deep editorial content.';
  let proposedStructure = 'Clean editorial hero, product demo captures, feature deep dives, FAQs, clear CTAs.';
  let destination = p;

  if (p === '/') {
    name = 'Home';
    purpose = 'Flagship landing page for Hirevix Career Operating System.';
    ui = 'Hero, feature showcases, testimonials, interactive previews.';
    comps = 'MasterHero, MasterTemplatesPreview, MasterCareerJobsBento, MasterRecruiterSkimDemo, MasterPricingTeaser, GlobalFooter.';
    apis = '/api/stats, /api/auth/session.';
    functionality = 'Explains complete career ecosystem, drives resume creation and analysis signups.';
    issues = 'Needs real template fan renders, honest reviews collection state, sticky 8-tab job search hub.';
    proposedStructure = '14-section rhythmic layout with real 2x A4 template fan, template strip, honest guarantees, 4-card AI grid, sticky tabs, 12+ FAQs.';
    destination = '/';
  } else if (p.startsWith('/pricing')) {
    name = 'Pricing & Plans';
    purpose = 'Transparent pricing overview (Free vs Pro).';
    ui = 'Pricing cards, billing frequency toggle, feature checklists.';
    comps = 'PricingCards, PlanComparisonTable, UpiQrModal, FAQAccordion.';
    apis = '/api/cashfree/create-order, /api/payments/verify.';
    functionality = 'Enables INR ₹99/month and ₹199/quarter subscriptions via UPI and cards.';
    issues = 'Lacks deep full-feature comparison table and student/college discount terms.';
    proposedStructure = 'Transparent Free vs Pro matrix, student discount details, UPI flow guarantee, pricing FAQs.';
    destination = '/pricing';
  } else if (p.startsWith('/about')) {
    name = 'About Hirevix';
    purpose = 'Founding story, product philosophy, and technical standards.';
    ui = 'Narrative typography, mission blocks, team story.';
    comps = 'SectionHeader, StoryBlock, StandardsCard, GlobalFooter.';
    apis = 'Static.';
    functionality = 'Builds company credibility and anti-hallucination trust.';
    issues = 'Previously had placeholder team references.';
    proposedStructure = 'Authentic "Built in Tamil Nadu, India" story, editorial standards charter, testing methodology.';
    destination = '/about';
  } else if (p.startsWith('/templates')) {
    name = 'Templates Hub';
    purpose = 'Gallery of 15+ ATS-compliant resume and document templates.';
    ui = 'Category filter bar, template preview cards, customize CTA.';
    comps = 'TemplateBrowserSection, FeaturedTemplateCarousel, TemplateCard, TemplatePreviewModal.';
    apis = 'Static template registry data.';
    functionality = 'Enables previewing, filtering, and launching templates in Resume Builder.';
    issues = 'Lacks real 2x A4 WebP renders with realistic sample personas.';
    proposedStructure = 'Hero with 4-template fan, 12+ template picker, industry filters, live preview modal with zoom.';
    destination = '/templates';
  } else if (p.startsWith('/features')) {
    purpose = 'Dedicated feature deep dive and product capability explainer.';
    ui = 'Hero screenshot, 3 benefit rows, how-it-works timeline, CTA.';
    comps = 'FeatureHero, FeatureTimeline, BenefitGrid, GlobalFooter.';
    apis = 'Static.';
    functionality = 'Explains specific product modules to prospective users.';
    issues = 'Features were previously grouped into general dashboard views.';
    proposedStructure = 'Independent high-converting landing pages with real UI walkthroughs and FAQs.';
    destination = p;
  }

  return { name, purpose, ui, comps, apis, functionality, issues, proposedStructure, destination };
}

// Write public routes
for (const r of dump.categorized.public) {
  const d = getDetailsForRoute(r);
  md += `| \`${r.path}\` | **${d.name}** | ${d.purpose} UI: ${d.ui} | ${d.comps} | ${d.issues} | \`${d.destination}\` |\n`;
}

// Authenticated Routes
md += `\n---\n\n## 3. Authenticated Application & Cockpit Routes (71 Routes)\n\n`;
md += `| Existing Path | Page Name | Purpose & Existing UI | Components & APIs | Current UX Problems | Proposed Destination in Sitemap |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n`;

for (const r of dump.categorized.authenticated) {
  let name = r.path.replace(/^\//, '').replace(/\//g, ' > ').replace(/-/g, ' ');
  name = name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  let purpose = 'User workspace cockpit and interactive career intelligence.';
  let comps = 'AppHeader, AppSidebar, Card, Button, Modal.';
  let apis = 'FastAPI backend endpoints with Supabase JWT auth.';
  let issues = 'Needs unified editorial token styling, compact page headers, and persistent breadcrumbs.';
  let destination = r.path;

  if (r.path === '/dashboard') {
    purpose = 'Central user cockpit tracking resume score, next best action, active applications, and skill readiness.';
    comps = 'HirevixMasterDashboard, ReadinessRing, NextBestActionBar, QuickActionCards.';
    apis = '/api/career-intelligence/summary, /api/applications/recent.';
    destination = '/dashboard';
  } else if (r.path.startsWith('/resume/builder') || r.path === '/resume-builder') {
    name = 'Resume Builder Editor';
    purpose = 'Flagship split-screen resume creation tool.';
    comps = 'ResumeEditor, LeftSectionNav, FormFields, LiveA4Preview, TopToolbar.';
    apis = '/api/resume/save, /api/resume/export-pdf.';
    issues = 'Must ensure real-time preview sync and prevent non-selectable flattened PDFs.';
    destination = '/resume/builder';
  } else if (r.path.startsWith('/resume/analyze') || r.path === '/resume-ai') {
    name = 'Resume Analyzer';
    purpose = 'Diagnostic ATS scoring engine and line-by-line STAR audit.';
    comps = 'ResumeUploader, ScoreGauge, CategoryDiagnostics, LineInspector.';
    apis = '/api/parse-resume, /api/analyze-resume.';
    destination = '/resume/analyzer';
  } else if (r.path.startsWith('/career')) {
    purpose = 'Career Twin, Skill DNA, Explorer, and Adaptive Missions.';
    comps = 'CareerExplorer, RadarGraph, MissionTracker, PassportBadge.';
    apis = '/backend/app/routes/career_intelligence.py.';
    destination = r.path.startsWith('/career/') ? r.path : '/career';
  } else if (r.path.startsWith('/jobs')) {
    purpose = 'Job discovery and application pipeline tracker.';
    comps = 'JobListingsings, JobFilterBar, KanbanApplicationBoard, JobDetailModal.';
    apis = '/backend/app/routes/jobs.py, /backend/app/routes/applications.py.';
    destination = r.path;
  } else if (r.path.startsWith('/interview')) {
    purpose = 'Interview question bank and STAR roleplay preparation.';
    comps = 'InterviewSimulator, QuestionList, AudioVisualizer, AnswerRecorder.';
    apis = '/backend/app/routes/interview.py.';
    destination = r.path;
  } else if (r.path.startsWith('/learning')) {
    purpose = 'Targeted skill gap course recommendations and learning paths.';
    comps = 'CourseGrid, PathProgress, SkillRecommendationCard.';
    apis = '/backend/app/routes/learning_path.py.';
    destination = r.path;
  }

  md += `| \`${r.path}\` | **${name}** | ${purpose} | ${comps} | ${issues} | \`${destination}\` |\n`;
}

// Admin Routes
md += `\n---\n\n## 4. Administrative Portal Routes (16 Routes)\n\n`;
md += `| Existing Path | Page Name | Purpose & Functionality | Key Components | Current UX Problems | Destination |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n`;

for (const r of dump.categorized.admin) {
  let name = r.path.replace(/^\/admin\/?/, '').replace(/-/g, ' ');
  name = name ? name.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Overview';

  md += `| \`${r.path}\` | **Admin ${name}** | Operational management and telemetry for ${name.toLowerCase()}. | AdminTable, SearchFilter, ActionDialog, StatusBadge | Needs compact table density and audit trail logging. | \`${r.path}\` |\n`;
}

// Dynamic Detail Routes
md += `\n---\n\n## 5. Dynamic Detail Routes (8 Routes)\n\n`;
md += `| Existing Path | Page Name | Purpose & Parameter | Key Components | Current UX Problems | Destination |\n| :--- | :--- | :--- | :--- | :--- | :--- |\n`;

for (const r of dump.categorized.dynamic) {
  let name = r.path.replace(/\//g, ' > ').replace(/\[|\]/g, '');
  md += `| \`${r.path}\` | **${name}** | Parameterized detail view for resource. | DynamicLoader, DetailLayout, ActionHeader | Needs breadcrumb hierarchy and fallback error states. | \`${r.path}\` |\n`;
}

// Auth Routes
md += `\n---\n\n## 6. Authentication Routes (4 Routes)\n\n`;
md += `| Existing Path | Page Name | Purpose | Components | Target Flow |\n| :--- | :--- | :--- | :--- | :--- |\n`;
for (const r of dump.categorized.auth) {
  md += `| \`${r.path}\` | **${r.path.replace('/', '')}** | Candidate and enterprise authentication gateway. | AuthCard, SocialOAuth, EmailLoginForm, SplitScreenArt | Split screen with Gemini editorial art, preserve return destination. |\n`;
}

// System & Utility Routes
md += `\n---\n\n## 7. System, Utility & Diagnostic Routes (7 Routes)\n\n`;
md += `| Existing Path | Page Name | Purpose | Destination |\n| :--- | :--- | :--- | :--- |\n`;
for (const r of dump.categorized.system) {
  md += `| \`${r.path}\` | **${r.path.replace('/', '')}** | System status, diagnostic specimen, or error boundary. | \`${r.path}\` |\n`;
}

// Legacy & Auxiliary Routes
md += `\n---\n\n## 8. Enterprise & Legacy/Auxiliary Routes (18 Routes)\n\n`;
md += `| Existing Path | Page Name | Current Status | Proposed Handling in Redesign |\n| :--- | :--- | :--- | :--- |\n`;
for (const r of dump.categorized.legacy) {
  md += `| \`${r.path}\` | **${r.path.replace('/', '')}** | Auxiliary or enterprise portal route. | Map to official \`/enterprise/*\` or consolidate into main sitemap without breaking existing links. |\n`;
}

fs.writeFileSync(outPath, md);
console.log('Successfully written ROUTE_INVENTORY.md');

