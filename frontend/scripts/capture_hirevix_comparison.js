const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE_DIR = path.join(__dirname, '..', 'reference-audit', 'hirevix-after');
if (!fs.existsSync(BASE_DIR)) {
  fs.mkdirSync(BASE_DIR, { recursive: true });
}

(async () => {
  console.log('[Comparison Capture] Starting capture of redesigned Hirevix application...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
  });

  const targets = [
    { id: 'hirevix_after_home_desktop', url: 'http://localhost:3000/', w: 1440, h: 900 },
    { id: 'hirevix_after_home_mobile', url: 'http://localhost:3000/', w: 390, h: 844 },
    { id: 'hirevix_after_templates_desktop', url: 'http://localhost:3000/templates', w: 1440, h: 900 },
    { id: 'hirevix_after_templates_mobile', url: 'http://localhost:3000/templates', w: 390, h: 844 },
    { id: 'hirevix_after_pricing_desktop', url: 'http://localhost:3000/pricing', w: 1440, h: 900 },
    { id: 'hirevix_after_pricing_mobile', url: 'http://localhost:3000/pricing', w: 390, h: 844 },
    { id: 'hirevix_after_tools', url: 'http://localhost:3000/tools', w: 1440, h: 900 },
    { id: 'hirevix_after_resume_analyze', url: 'http://localhost:3000/resume/analyze', w: 1440, h: 900 },
    { id: 'hirevix_after_resume_report', url: 'http://localhost:3000/resume/report/demo', w: 1440, h: 900 },
    { id: 'hirevix_after_resume_studio', url: 'http://localhost:3000/resume/create', w: 1440, h: 900 },
    { id: 'hirevix_after_jobs', url: 'http://localhost:3000/jobs', w: 1440, h: 900 },
    { id: 'hirevix_after_interview', url: 'http://localhost:3000/interview', w: 1440, h: 900 },
    { id: 'hirevix_after_learning', url: 'http://localhost:3000/learning-roadmap', w: 1440, h: 900 },
    { id: 'hirevix_after_twin', url: 'http://localhost:3000/career-intelligence/twin', w: 1440, h: 900 },
    { id: 'hirevix_after_missions', url: 'http://localhost:3000/career-intelligence/missions', w: 1440, h: 900 },
    { id: 'hirevix_after_passport', url: 'http://localhost:3000/career-intelligence/passport', w: 1440, h: 900 },
    { id: 'hirevix_after_profile', url: 'http://localhost:3000/profile', w: 1440, h: 900 },
  ];

  for (const t of targets) {
    const context = await browser.newContext({ viewport: { width: t.w, height: t.h } });
    const page = await context.newPage();
    try {
      console.log(`[Comparison Capture] Navigating to ${t.id} (${t.url})...`);
      await page.goto(t.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForTimeout(2500);
      const outPath = path.join(BASE_DIR, `${t.id}.png`);
      await page.screenshot({ path: outPath });
      console.log(`[Comparison Capture] Successfully saved ${t.id}.png`);
    } catch (e) {
      console.error(`[Comparison Capture] Failed ${t.id}:`, e.message);
    } finally {
      await context.close();
    }
  }

  await browser.close();
  console.log('[Comparison Capture] All post-redesign screens successfully captured.');
})();
