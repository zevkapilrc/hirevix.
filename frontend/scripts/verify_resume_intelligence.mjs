import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACT_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/resume_intelligence_verification";

async function run() {
  console.log("Starting Resume Intelligence Playwright Verification...");
  if (!fs.existsSync(ARTIFACT_DIR)) {
    fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({
    headless: true,
    channel: "chrome",
    args: ["--no-sandbox", "--disable-gpu"],
  });

  // ── DESKTOP CONTEXT (1440x900) ──
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await desktopContext.newPage();

  // 1. Desktop /resume/analyze General Mode
  console.log("1. Visiting /resume/analyze (General Mode)...");
  await page.goto("http://127.0.0.1:3000/resume/analyze", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "01-resume-upload-general-hero-1440px.png") });
  console.log("Saved 01-resume-upload-general-hero-1440px.png");

  // 2. Desktop /resume/analyze Job-Specific Matching Mode
  console.log("2. Switching to Target Job Matching Mode...");
  const jobMatchBtn = page.locator("button:has-text('Target Job Matching')").first();
  if (await jobMatchBtn.count() > 0) {
    await jobMatchBtn.click();
    await page.waitForTimeout(600);
    const roleInput = page.locator("input[placeholder*='Full Stack']").first();
    if (await roleInput.count() > 0) {
      await roleInput.fill("Senior Full Stack Engineer");
    }
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "02-resume-upload-target-job-mode-1440px.png") });
    console.log("Saved 02-resume-upload-target-job-mode-1440px.png");
  }

  // 3. Desktop /resume/upload Route Alias
  console.log("3. Visiting /resume/upload route alias...");
  await page.goto("http://127.0.0.1:3000/resume/upload", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "03-resume-upload-alias-1440px.png") });
  console.log("Saved 03-resume-upload-alias-1440px.png");

  // 4. Desktop /resume/report/sample Executive Summary & Categories
  console.log("4. Visiting /resume/report/sample (Executive Summary & Categories)...");
  await page.goto("http://127.0.0.1:3000/resume/report/sample", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "04-resume-report-executive-summary-1440px.png") });
  console.log("Saved 04-resume-report-executive-summary-1440px.png");

  // 5. Desktop /resume/report/sample 60/40 Annotated Manuscript Split View
  console.log("5. Scrolling to Annotated Manuscript split view...");
  await page.evaluate(() => window.scrollBy(0, 520));
  await page.waitForTimeout(800);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, "05-resume-report-manuscript-split-1440px.png") });
  console.log("Saved 05-resume-report-manuscript-split-1440px.png");

  // 6. Desktop /resume/report/sample 28 Deterministic Checks Modal
  console.log("6. Opening 28 Deterministic Checks Modal...");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const checksBtn = page.locator("button:has-text('Inspect All 28 Deterministic Checks')").first();
  if (await checksBtn.count() > 0) {
    await checksBtn.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "06-resume-report-28-ats-checks-modal-1440px.png") });
    console.log("Saved 06-resume-report-28-ats-checks-modal-1440px.png");

    // Close modal
    const closeBtn = page.locator("button:has-text('✕'), button[aria-label='Close'], button:has-text('Close')").first();
    if (await closeBtn.count() > 0) {
      await closeBtn.click().catch(() => {});
      await page.waitForTimeout(500);
    }
  }

  // 7. Desktop /resume/report/sample Recruiter Simulation Modal
  console.log("7. Opening Recruiter Simulation Modal...");
  await page.goto("http://127.0.0.1:3000/resume/report/sample", { waitUntil: "domcontentloaded", timeout: 25000 });
  await page.waitForTimeout(1500);
  const recruiterBtn = page.locator("button:has-text('Recruiter Simulation'), button:has-text('6-Second Skim')").first();
  if (await recruiterBtn.count() > 0) {
    await recruiterBtn.click();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "07-resume-report-recruiter-sim-modal-1440px.png") });
    console.log("Saved 07-resume-report-recruiter-sim-modal-1440px.png");
  }

  // 8. Desktop /resume/report/sample Bullet Improvements Tab
  console.log("8. Viewing Bullet Improvements Tab...");
  await page.goto("http://127.0.0.1:3000/resume/report/sample", { waitUntil: "domcontentloaded", timeout: 25000 });
  await page.waitForTimeout(1500);
  const bulletsTab = page.locator("button:has-text('Bullet Improvements'), [role='tab']:has-text('Bullet')").first();
  if (await bulletsTab.count() > 0) {
    await bulletsTab.click();
    await page.waitForTimeout(800);
    await page.evaluate(() => window.scrollBy(0, 380));
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(ARTIFACT_DIR, "08-resume-report-bullet-improvements-1440px.png") });
    console.log("Saved 08-resume-report-bullet-improvements-1440px.png");
  }

  await desktopContext.close();

  // ── MOBILE CONTEXT (390x844 - iPhone 14 / modern device) ──
  console.log("9. Testing Mobile Viewports (390x844)...");
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const mobilePage = await mobileContext.newPage();

  // 9. Mobile /resume/analyze
  console.log("9. Visiting /resume/analyze on Mobile...");
  await mobilePage.goto("http://127.0.0.1:3000/resume/analyze", { waitUntil: "domcontentloaded", timeout: 25000 });
  await mobilePage.waitForTimeout(1200);
  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, "09-resume-upload-mobile-390px.png") });
  console.log("Saved 09-resume-upload-mobile-390px.png");

  // 10. Mobile /resume/report/sample
  console.log("10. Visiting /resume/report/sample on Mobile...");
  await mobilePage.goto("http://127.0.0.1:3000/resume/report/sample", { waitUntil: "domcontentloaded", timeout: 25000 });
  await mobilePage.waitForTimeout(2000);
  await mobilePage.screenshot({ path: path.join(ARTIFACT_DIR, "10-resume-report-mobile-390px.png") });
  console.log("Saved 10-resume-report-mobile-390px.png");

  await mobileContext.close();
  await browser.close();
  console.log("All Resume Intelligence Visual Verification Screenshots Captured Successfully!");
}

run().catch((err) => {
  console.error("Verification execution error:", err);
  process.exit(1);
});
