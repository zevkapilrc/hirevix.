import { chromium } from 'playwright';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/resume_intelligence_verification';

async function run() {
  console.log('Launching browser for report verification...');
  const browser = await chromium.launch({
    headless: true,
    channel: 'chrome',
    args: ['--no-sandbox', '--disable-gpu']
  });

  try {
    // 1. Desktop Context
    console.log('--- Desktop captures (1440x900) ---');
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 }
    });

    // 04: Executive Summary
    {
      const page = await desktopContext.newPage();
      console.log('Navigating to http://127.0.0.1:3000/resume/report/sample...');
      await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('text=ATS Readiness Score', { timeout: 15000 });
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '04-resume-report-executive-summary-1440px.png') });
      console.log('Saved 04-resume-report-executive-summary-1440px.png');
      await page.close();
    }

    // 05: Manuscript Split View
    {
      const page = await desktopContext.newPage();
      console.log('Capturing manuscript split view...');
      await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('text=ATS Readiness Score', { timeout: 15000 });
      await page.waitForTimeout(500);
      await page.evaluate(() => window.scrollTo(0, 560));
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '05-resume-report-manuscript-split-1440px.png') });
      console.log('Saved 05-resume-report-manuscript-split-1440px.png');
      await page.close();
    }

    // 07: Recruiter Simulation Modal
    {
      const page = await desktopContext.newPage();
      console.log('Capturing Recruiter Simulation modal...');
      await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('text=ATS Readiness Score', { timeout: 15000 });
      await page.waitForTimeout(500);
      const recruiterBtn = page.locator('button:has-text("See like a recruiter")').first();
      await recruiterBtn.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '07-resume-report-recruiter-sim-modal-1440px.png') });
      console.log('Saved 07-resume-report-recruiter-sim-modal-1440px.png');
      await page.close();
    }

    // 08: Bullet Improvements Tab
    {
      const page = await desktopContext.newPage();
      console.log('Capturing Bullet Improvements tab...');
      await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForSelector('text=ATS Readiness Score', { timeout: 15000 });
      await page.waitForTimeout(500);
      const bulletsTab = page.locator('button:has-text("Bullet Improvements"), [role="tab"]:has-text("Bullet Improvements")').first();
      await bulletsTab.click();
      await page.waitForTimeout(1000);
      await page.evaluate(() => window.scrollTo(0, 420));
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '08-resume-report-bullet-improvements-1440px.png') });
      console.log('Saved 08-resume-report-bullet-improvements-1440px.png');
      await page.close();
    }

    await desktopContext.close();

    // 2. Mobile Context (390x844)
    console.log('--- Mobile captures (390x844) ---');
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true
    });

    // 10: Mobile Report View
    {
      const mobilePage = await mobileContext.newPage();
      console.log('Capturing Mobile Report View...');
      await mobilePage.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
      await mobilePage.waitForSelector('text=ATS Readiness Score', { timeout: 15000 });
      await mobilePage.waitForTimeout(1000);
      await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, '10-resume-report-mobile-390px.png') });
      console.log('Saved 10-resume-report-mobile-390px.png');
      await mobilePage.close();
    }

    await mobileContext.close();
    console.log('All remaining screenshots successfully captured!');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Error in capture_report_screens:', err);
  process.exit(1);
});
