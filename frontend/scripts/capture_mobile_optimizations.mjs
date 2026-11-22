import { chromium } from 'playwright';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/resume_intelligence_verification';

async function run() {
  console.log('Launching browser for mobile optimization verification...');
  const browser = await chromium.launch({
    headless: true,
    channel: 'chrome',
    args: ['--no-sandbox', '--disable-gpu']
  });

  try {
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true
    });

    // Page 1: Main flow & tabs
    {
      const page = await mobileContext.newPage();
      console.log('1. Navigating to http://127.0.0.1:3000/resume/report/sample on mobile (390x844)...');
      await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.waitForSelector('text=ATS Readiness Score', { timeout: 20000 });
      await page.waitForTimeout(1000);

      // 10: Top Hero, Buttons, Score & Categories
      console.log('Capturing 10-resume-report-mobile-390px-hero.png...');
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '10-resume-report-mobile-390px.png') });
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '10-resume-report-mobile-390px-hero.png') });
      console.log('Saved 10-resume-report-mobile-390px-hero.png');

      // 11: Scroll to Tabs & Actionable Fixes
      console.log('Capturing 11-resume-report-mobile-390px-tabs-and-fixes.png...');
      await page.evaluate(() => window.scrollTo(0, 680));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '11-resume-report-mobile-390px-tabs-and-fixes.png') });
      console.log('Saved 11-resume-report-mobile-390px-tabs-and-fixes.png');

      // 12: Toggle to Annotated Manuscript
      console.log('Toggling to Annotated Manuscript...');
      const manuscriptToggle = page.locator('button:has-text("Annotated Manuscript")').first();
      if (await manuscriptToggle.count() > 0) {
        await manuscriptToggle.click();
        await page.waitForTimeout(600);
        await page.screenshot({ path: path.join(ARTIFACT_DIR, '12-resume-report-mobile-390px-manuscript.png') });
        console.log('Saved 12-resume-report-mobile-390px-manuscript.png');
      }

      // 15: Deep scroll to show Mobile Floating Dock
      console.log('Capturing deep scroll with Mobile Floating Dock...');
      await page.evaluate(() => window.scrollTo(0, 1600));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '15-resume-report-mobile-390px-sticky-dock.png') });
      console.log('Saved 15-resume-report-mobile-390px-sticky-dock.png');

      await page.close();
    }

    // Page 2: 28 ATS Checks Modal
    {
      const page = await mobileContext.newPage();
      console.log('2. Opening 28 ATS Checks Modal on Mobile...');
      await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('text=ATS Readiness Score', { timeout: 15000 });
      await page.waitForTimeout(600);

      const atsButton = page.locator('button:has-text("Inspect All 28"), button:has-text("Deterministic Checks")').first();
      await atsButton.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '13-resume-report-mobile-390px-ats-modal.png') });
      console.log('Saved 13-resume-report-mobile-390px-ats-modal.png');
      await page.close();
    }

    // Page 3: Recruiter Simulation Modal
    {
      const page = await mobileContext.newPage();
      console.log('3. Opening Recruiter Sim Modal on Mobile...');
      await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('text=ATS Readiness Score', { timeout: 15000 });
      await page.waitForTimeout(600);

      const recruiterBtn = page.locator('button:has-text("See like a recruiter")').first();
      await recruiterBtn.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '14-resume-report-mobile-390px-recruiter-modal.png') });
      console.log('Saved 14-resume-report-mobile-390px-recruiter-modal.png');
      await page.close();
    }

    await mobileContext.close();
    console.log('All mobile optimization verification captures complete!');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Error during mobile capture:', err);
  process.exit(1);
});
