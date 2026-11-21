import { chromium } from 'playwright';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/resume_intelligence_verification';

async function run() {
  console.log('Launching browser...');
  const browser = await chromium.launch({
    headless: true,
    channel: 'chrome',
    args: ['--no-sandbox', '--disable-gpu']
  });

  try {
    // 1. Desktop context
    console.log('--- Desktop captures (1440x900) ---');
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 }
    });
    const page = await desktopContext.newPage();

    // 03: Resume Upload Alias (/resume/upload)
    console.log('Navigating to http://127.0.0.1:3000/resume/upload...');
    await page.goto('http://127.0.0.1:3000/resume/upload', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, '03-resume-upload-alias-1440px.png') });
    console.log('Saved 03-resume-upload-alias-1440px.png');

    // 04: Resume Report Executive Summary (/resume/report/sample)
    console.log('Navigating to http://127.0.0.1:3000/resume/report/sample...');
    await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, '04-resume-report-executive-summary-1440px.png') });
    console.log('Saved 04-resume-report-executive-summary-1440px.png');

    // 05: Resume Report Manuscript Split View
    console.log('Scrolling to manuscript section...');
    await page.evaluate(() => {
      window.scrollTo(0, 520);
    });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, '05-resume-report-manuscript-split-1440px.png') });
    console.log('Saved 05-resume-report-manuscript-split-1440px.png');

    // 06: 28 ATS Checks Modal
    console.log('Opening 28 ATS Checks Modal...');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    const atsButton = page.locator('button:has-text("Inspect All 28 Deterministic Checks")').first();
    if (await atsButton.count() > 0) {
      await atsButton.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '06-resume-report-28-ats-checks-modal-1440px.png') });
      console.log('Saved 06-resume-report-28-ats-checks-modal-1440px.png');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(500);
    } else {
      console.log('Warning: ATS checks button not found');
    }

    // 07: Recruiter Simulation Modal
    console.log('Opening Recruiter Simulation Modal...');
    const recruiterBtn = page.locator('button:has-text("Recruiter Simulation"), button:has-text("Simulation"), button:has-text("6-Second")').first();
    if (await recruiterBtn.count() > 0) {
      await recruiterBtn.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '07-resume-report-recruiter-sim-modal-1440px.png') });
      console.log('Saved 07-resume-report-recruiter-sim-modal-1440px.png');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(500);
    } else {
      console.log('Warning: Recruiter sim button not found');
    }

    // 08: Bullet Improvements Tab
    console.log('Switching to Bullet Improvements tab...');
    const bulletsTab = page.locator('button:has-text("Bullets"), [role="tab"]:has-text("Bullet")').first();
    if (await bulletsTab.count() > 0) {
      await bulletsTab.click();
      await page.waitForTimeout(1000);
      await page.evaluate(() => window.scrollTo(0, 250));
      await page.screenshot({ path: path.join(ARTIFACT_DIR, '08-resume-report-bullet-improvements-1440px.png') });
      console.log('Saved 08-resume-report-bullet-improvements-1440px.png');
    } else {
      console.log('Warning: Bullets tab not found');
    }

    await desktopContext.close();

    // 2. Mobile context (390x844 - iPhone 14 / modern standard)
    console.log('--- Mobile captures (390x844) ---');
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true
    });
    const mobilePage = await mobileContext.newPage();

    // 09: Resume Upload Mobile
    console.log('Navigating to http://127.0.0.1:3000/resume/analyze on mobile...');
    await mobilePage.goto('http://127.0.0.1:3000/resume/analyze', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await mobilePage.waitForTimeout(1500);
    await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, '09-resume-upload-mobile-390px.png') });
    console.log('Saved 09-resume-upload-mobile-390px.png');

    // 10: Resume Report Mobile
    console.log('Navigating to http://127.0.0.1:3000/resume/report/sample on mobile...');
    await mobilePage.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await mobilePage.waitForTimeout(1500);
    await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, '10-resume-report-mobile-390px.png') });
    console.log('Saved 10-resume-report-mobile-390px.png');

    await mobileContext.close();
    console.log('All verification screenshots captured successfully!');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Capture failed:', err);
  process.exit(1);
});
