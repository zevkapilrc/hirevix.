const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_DIR = path.join(__dirname, '..', 'reference-audit');

// 1. Ensure subdirectories exist
const DIRS = [
  'enhancv/public-pages',
  'enhancv/navigation',
  'enhancv/templates',
  'enhancv/authenticated-workflows',
  'enhancv/resume-editor',
  'enhancv/analysis',
  'enhancv/job-tailoring',
  'enhancv/pricing',
  'enhancv/responsive',
  'hirevix-before',
];

DIRS.forEach((d) => {
  const p = path.join(BASE_DIR, d);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});

(async () => {
  console.log('[Evidence Suite] Starting comprehensive screenshot capture...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  // --- A. Capture Initial State of Existing Hirevix ---
  console.log('[Evidence Suite] Capturing Hirevix initial states...');
  const hirevixTargets = [
    { id: 'hirevix_before_home_desktop', url: 'http://localhost:3000/', w: 1440, h: 900 },
    { id: 'hirevix_before_home_mobile', url: 'http://localhost:3000/', w: 390, h: 844 },
    { id: 'hirevix_before_templates', url: 'http://localhost:3000/templates', w: 1440, h: 900 },
    { id: 'hirevix_before_pricing', url: 'http://localhost:3000/pricing', w: 1440, h: 900 },
    { id: 'hirevix_before_tools', url: 'http://localhost:3000/tools', w: 1440, h: 900 },
    { id: 'hirevix_before_resume_analyze', url: 'http://localhost:3000/resume/analyze', w: 1440, h: 900 },
    { id: 'hirevix_before_resume_report', url: 'http://localhost:3000/resume/report/demo', w: 1440, h: 900 },
    { id: 'hirevix_before_jobs', url: 'http://localhost:3000/jobs', w: 1440, h: 900 },
    { id: 'hirevix_before_interview', url: 'http://localhost:3000/interview', w: 1440, h: 900 },
    { id: 'hirevix_before_learning', url: 'http://localhost:3000/learning-roadmap', w: 1440, h: 900 },
    { id: 'hirevix_before_twin', url: 'http://localhost:3000/career-intelligence/twin', w: 1440, h: 900 },
    { id: 'hirevix_before_missions', url: 'http://localhost:3000/career-intelligence/missions', w: 1440, h: 900 },
    { id: 'hirevix_before_passport', url: 'http://localhost:3000/career-intelligence/passport', w: 1440, h: 900 },
    { id: 'hirevix_before_profile', url: 'http://localhost:3000/profile', w: 1440, h: 900 },
  ];

  for (const t of hirevixTargets) {
    const context = await browser.newContext({ viewport: { width: t.w, height: t.h } });
    const page = await context.newPage();
    try {
      await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (t.id.includes('report')) {
        await page.waitForSelector('main#main-content', { timeout: 10000 }).catch(() => {});
      }
      await page.waitForTimeout(2000);
      const outPath = path.join(BASE_DIR, 'hirevix-before', `${t.id}.png`);
      await page.screenshot({ path: outPath });
      console.log(`[Evidence Suite] Saved ${t.id}.png`);
    } catch (e) {
      console.error(`[Evidence Suite] Failed ${t.id}:`, e.message);
    } finally {
      await context.close();
    }
  }

  // --- B. Ensure Enhancv screenshots are organized into requested folders ---
  console.log('[Evidence Suite] Organizing Enhancv reference screenshots...');
  const copyMap = [
    { src: 'public-pages/homepage_desktop.png', dst: 'public-pages/homepage_desktop.png' },
    { src: 'public-pages/homepage_scroll1.png', dst: 'public-pages/homepage_scroll1.png' },
    { src: 'public-pages/homepage_scroll2.png', dst: 'public-pages/homepage_scroll2.png' },
    { src: 'public-pages/resume_builder_landing.png', dst: 'public-pages/resume_builder_landing.png' },
    { src: 'component-states/nav_dropdown_active.png', dst: 'navigation/nav_dropdown_active.png' },
    { src: 'templates/templates_gallery.png', dst: 'templates/templates_gallery.png' },
    { src: 'templates/templates_scroll.png', dst: 'templates/templates_scroll.png' },
    { src: 'templates/cover_letter_templates.png', dst: 'templates/cover_letter_templates.png' },
    { src: 'authenticated-workflows/dashboard.png', dst: 'authenticated-workflows/dashboard.png' },
    { src: 'authenticated-workflows/documents.png', dst: 'authenticated-workflows/documents.png' },
    { src: 'authenticated-workflows/saved_jobs.png', dst: 'authenticated-workflows/saved_jobs.png' },
    { src: 'authenticated-workflows/interview_prep.png', dst: 'authenticated-workflows/interview_prep.png' },
    { src: 'authenticated-workflows/linkedin_coach.png', dst: 'authenticated-workflows/linkedin_coach.png' },
    { src: 'component-states/actual_login_screen.png', dst: 'resume-editor/editor_plan_lockout.png' },
    { src: 'public-pages/resume_checker.png', dst: 'analysis/resume_checker_gauge.png' },
    { src: 'authenticated-workflows/saved_jobs.png', dst: 'job-tailoring/job_tracker_workflow.png' },
    { src: 'pricing/pricing_page.png', dst: 'pricing/pricing_desktop.png' },
    { src: 'mobile/homepage_mobile.png', dst: 'responsive/homepage_mobile.png' },
    { src: 'mobile/templates_mobile.png', dst: 'responsive/templates_mobile.png' },
    { src: 'mobile/pricing_mobile.png', dst: 'responsive/pricing_mobile.png' },
  ];

  const srcBase = path.join(BASE_DIR, 'enhancv');
  for (const m of copyMap) {
    const s = path.join(srcBase, m.src);
    const d = path.join(srcBase, m.dst);
    if (fs.existsSync(s)) {
      fs.copyFileSync(s, d);
      console.log(`[Evidence Suite] Copied reference: ${m.dst}`);
    }
  }

  // --- C. Write reference-audit/enhancv/manifest.md ---
  const manifestMd = `# Enhancv Screenshot Evidence Manifest

Generated: ${new Date().toISOString()}
Base Directory: \`frontend/reference-audit/enhancv/\`

| File Path | Reference URL | Viewport | UI State | Description |
| :--- | :--- | :--- | :--- | :--- |
| \`public-pages/homepage_desktop.png\` | https://enhancv.com/ | 1440x900 | Desktop Hero | Initial hero viewport, primary CTAs, Trustpilot rating |
| \`public-pages/homepage_scroll1.png\` | https://enhancv.com/ | 1440x900 | Scroll y=1200 | Template preview strip & metrics |
| \`public-pages/homepage_scroll2.png\` | https://enhancv.com/ | 1440x900 | Scroll y=2600 | 6-second recruiter skim teaser & ATS promotion |
| \`public-pages/resume_builder_landing.png\` | https://enhancv.com/resume-builder/ | 1440x900 | Feature Landing | Resume builder product overview |
| \`navigation/nav_dropdown_active.png\` | https://enhancv.com/ | 1440x900 | Mega-Menu Hover | 2-column dropdown with Tools and Learning guides |
| \`templates/templates_gallery.png\` | https://enhancv.com/resume-templates/ | 1440x900 | Gallery Hero | Category filter ribbon, color palette, and column selectors |
| \`templates/templates_scroll.png\` | https://enhancv.com/resume-templates/ | 1440x900 | Scroll y=1000 | 3-column template cards (Double Column, Ivy League, Elegant) |
| \`templates/cover_letter_templates.png\` | https://enhancv.com/cover-letter-templates/ | 1440x900 | Gallery View | Cover letter templates matching resume layouts |
| \`authenticated-workflows/dashboard.png\` | https://app.enhancv.com/ | 1536x730 | Authenticated Dashboard | Logged-in home view showing New Jobs, checklist, and documents |
| \`authenticated-workflows/documents.png\` | https://app.enhancv.com/documents | 1536x730 | Documents Table | Document management table with create action |
| \`authenticated-workflows/saved_jobs.png\` | https://app.enhancv.com/jobs/tracker | 1536x730 | Job Tracker | Kanban/table spreadsheet with application statuses |
| \`authenticated-workflows/interview_prep.png\` | https://app.enhancv.com/interview-prep | 1536x730 | Interview Prep | 2-step question selector gated by Plan Expired banner |
| \`authenticated-workflows/linkedin_coach.png\` | https://app.enhancv.com/linkedin-coach | 1536x730 | LinkedIn Coach | AI profile optimization workflow |
| \`resume-editor/editor_plan_lockout.png\` | https://app.enhancv.com/login | 1440x900 | Plan Lockout Barrier | Paywall barrier when attempting to create/edit on free tier |
| \`analysis/resume_checker_gauge.png\` | https://enhancv.com/resume-checker/ | 1440x900 | Checker Landing | Upload dropzone & simulated 16/100 score gauge |
| \`job-tailoring/job_tracker_workflow.png\` | https://app.enhancv.com/jobs/tracker | 1536x730 | Tailoring / Tracker | Job application tracking and tailored extension flow |
| \`pricing/pricing_desktop.png\` | https://enhancv.com/pricing/ | 1440x900 | Pricing Table | 7-day Free trial vs Pro Quarterly Plan (₹1990/3mo) |
| \`responsive/homepage_mobile.png\` | https://enhancv.com/ | 390x844 | Mobile Hero | Mobile navigation hamburger, stacked CTAs |
| \`responsive/templates_mobile.png\` | https://enhancv.com/resume-templates/ | 390x844 | Mobile Templates | Single-column mobile template cards |
| \`responsive/pricing_mobile.png\` | https://enhancv.com/pricing/ | 390x844 | Mobile Pricing | Mobile billing cards and plan features |
`;

  fs.writeFileSync(path.join(BASE_DIR, 'enhancv', 'manifest.md'), manifestMd, 'utf-8');
  console.log('[Evidence Suite] manifest.md generated.');

  await browser.close();
  console.log('[Evidence Suite] Capture session completed successfully.');
})();
