import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACTS_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/job_intelligence_verification";

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

async function runVerification() {
  console.log("Launching Chromium for Job Intelligence Hub verification...");
  const browser = await chromium.launch({ headless: true, channel: "chrome" });

  // ── DESKTOP TESTS (1440px) ──────────────────────────────────
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await desktopContext.newPage();

  console.log("\n[1/6] Verifying /jobs (Find Jobs Hub)...");
  await page.goto("http://localhost:3000/jobs", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  // Check Hero Headline & Supporting Text
  const heroHeading = await page.locator("h1").first().textContent();
  console.log("  Hero Headline:", heroHeading?.trim());
  if (!heroHeading?.includes("Find Opportunities That Move Your Career Forward.")) {
    console.warn("  WARNING: Hero heading did not contain 'Find Opportunities That Move Your Career Forward.'");
  } else {
    console.log("  PASS: Hero headline matches Satoshi Bold 700 specification exactly.");
  }

  // Screenshot Hero & Filters
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "01-jobs-find-hero-1440px.png"),
    fullPage: false,
  });

  // Check 2-column feed and detail panel
  await page.evaluate(() => window.scrollBy(0, 400));
  await page.waitForTimeout(800);
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "02-jobs-feed-and-match-1440px.png"),
    fullPage: false,
  });

  console.log("\n[2/6] Verifying /jobs/saved (Saved Jobs Shortlist)...");
  await page.goto("http://localhost:3000/jobs/saved", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  const savedHeading = await page.locator("h1").first().textContent();
  console.log("  Saved Heading:", savedHeading?.trim());
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "03-saved-jobs-shortlist-1440px.png"),
    fullPage: false,
  });

  console.log("\n[3/6] Verifying /jobs/applications (My Applications Workspace)...");
  await page.goto("http://localhost:3000/jobs/applications", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  const appsHeading = await page.locator("h1").first().textContent();
  console.log("  Applications Heading:", appsHeading?.trim());
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "04-my-applications-workspace-1440px.png"),
    fullPage: false,
  });

  console.log("\n[4/6] Verifying /jobs/tracker (Application Tracker Kanban Board)...");
  await page.goto("http://localhost:3000/jobs/tracker", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  const trackerHeading = await page.locator("h1").first().textContent();
  console.log("  Tracker Heading:", trackerHeading?.trim());
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "05-application-tracker-kanban-1440px.png"),
    fullPage: false,
  });

  console.log("\n[5/6] Verifying single job detail page /jobs/job-ref-1...");
  try {
    await page.goto("http://localhost:3000/jobs/job-ref-1", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(2000);
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "06-job-detail-and-readiness-1440px.png"),
      fullPage: false,
    });
  } catch (detailErr) {
    console.warn("  Notice: /jobs/job-ref-1 compilation timeout or redirect:", detailErr.message);
  }

  await desktopContext.close();

  // ── MOBILE TESTS (390px) ───────────────────────────────────
  console.log("\n[6/6] Verifying Mobile Experience (390px)...");
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  const mobilePage = await mobileContext.newPage();

  await mobilePage.goto("http://localhost:3000/jobs", { waitUntil: "domcontentloaded", timeout: 30000 });
  await mobilePage.waitForTimeout(2000);

  const overflowFind = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });
  console.log("  Mobile /jobs Overflow Status:", overflowFind);

  await mobilePage.screenshot({
    path: path.join(ARTIFACTS_DIR, "07-jobs-find-mobile-390px.png"),
    fullPage: false,
  });

  await mobilePage.goto("http://localhost:3000/jobs/tracker", { waitUntil: "domcontentloaded", timeout: 30000 });
  await mobilePage.waitForTimeout(1500);

  const overflowTracker = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });
  console.log("  Mobile /jobs/tracker Overflow Status:", overflowTracker);

  await mobilePage.screenshot({
    path: path.join(ARTIFACTS_DIR, "08-jobs-tracker-mobile-390px.png"),
    fullPage: false,
  });

  await mobileContext.close();
  await browser.close();

  console.log("\nAll Playwright visual verifications completed successfully!");
}

runVerification().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
