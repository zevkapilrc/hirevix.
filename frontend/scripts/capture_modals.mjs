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
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    console.log('Navigating to /resume/report/sample...');
    await page.goto('http://127.0.0.1:3000/resume/report/sample', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2500);

    // 06: 28 ATS Checks Modal
    console.log('Opening 28 ATS Checks Modal...');
    const atsButton = page.locator('button:has-text("Deterministic Checks"), button:has-text("Inspect All 28")').first();
    await atsButton.waitFor({ state: 'visible', timeout: 5000 });
    await atsButton.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, '06-resume-report-28-ats-checks-modal-1440px.png') });
    console.log('Saved 06-resume-report-28-ats-checks-modal-1440px.png');

    // Close modal
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);

    // 07: Recruiter Simulation Modal
    console.log('Opening Recruiter Simulation Modal...');
    const recruiterBtn = page.locator('button:has-text("See like a recruiter")').first();
    await recruiterBtn.waitFor({ state: 'visible', timeout: 5000 });
    await recruiterBtn.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, '07-resume-report-recruiter-sim-modal-1440px.png') });
    console.log('Saved 07-resume-report-recruiter-sim-modal-1440px.png');

    // Close modal
    await page.keyboard.press('Escape');
    await page.waitForTimeout(600);

    // 08: Bullet Improvements Tab
    console.log('Opening Bullet Improvements tab...');
    const bulletsTab = page.locator('button:has-text("Bullet Improvements"), [role="tab"]:has-text("Bullet Improvements")').first();
    await bulletsTab.waitFor({ state: 'visible', timeout: 5000 });
    await bulletsTab.click();
    await page.waitForTimeout(1000);
    await page.evaluate(() => window.scrollTo(0, 320));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, '08-resume-report-bullet-improvements-1440px.png') });
    console.log('Saved 08-resume-report-bullet-improvements-1440px.png');

    await context.close();
    console.log('All 3 missing screenshots successfully captured!');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Error during modal capture:', err);
  process.exit(1);
});
