import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const ARTIFACTS_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/interview_hub_verification";

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

async function runVerification() {
  console.log("Launching browser for Interview Hub verification...");
  const browser = await chromium.launch({ headless: true, channel: "chrome" });

  // ── DESKTOP TESTS (1440px) ──────────────────────────────────
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await desktopContext.newPage();

  console.log("\n[1/6] Verifying /interview (Overview Hub)...");
  await page.goto("http://localhost:3000/interview", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  // Check Hero Headline & CTAs
  const heroHeading = await page.locator("h1").first().textContent();
  console.log("  Hero Headline:", heroHeading?.trim());
  if (!heroHeading?.includes("Prepare Smarter. Interview Better.")) {
    console.warn("  WARNING: Hero heading did not contain 'Prepare Smarter. Interview Better.'");
  }

  // Screenshot Hero
  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "01-interview-overview-hero-1440px.png"),
    fullPage: false,
  });

  // Screenshot 5-Dimensional Readiness Section
  const readinessHeading = page.locator("h3:has-text('Interview Readiness Assessment')").first();
  if (await readinessHeading.isVisible()) {
    await readinessHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "02-interview-readiness-breakdown-1440px.png"),
      fullPage: false,
    });
  }

  // Screenshot Preparation Overview Section (Section C)
  const prepHeading = page.locator("h3:has-text('Preparation Plan & Milestone Progress')").first();
  if (await prepHeading.isVisible()) {
    await prepHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "03-interview-prep-overview-1440px.png"),
      fullPage: false,
    });
  }

  // Screenshot Recent Activity (Section D)
  const activityHeading = page.locator("h3:has-text('Recent Activity & Practice Evidence')").first();
  if (await activityHeading.isVisible()) {
    await activityHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "04-interview-recent-activity-1440px.png"),
      fullPage: false,
    });
  }

  // Screenshot Recommendations (Section E)
  const recsHeading = page.locator("h3:has-text('Personalized Recommendations')").first();
  if (await recsHeading.isVisible()) {
    await recsHeading.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "05-interview-recommendations-1440px.png"),
      fullPage: false,
    });
  }

  console.log("\n[2/6] Verifying /interview/questions (Question Bank)...");
  await page.goto("http://localhost:3000/interview/questions", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "06-question-bank-library-1440px.png"),
    fullPage: false,
  });

  // Open first question card modal
  const firstCard = page.locator("div.cursor-pointer").first();
  if (await firstCard.isVisible()) {
    await firstCard.click();
    await page.waitForTimeout(800);
    await page.screenshot({
      path: path.join(ARTIFACTS_DIR, "07-question-bank-detail-modal-1440px.png"),
      fullPage: false,
    });
    // Close modal
    const closeBtn = page.locator("button:has-text('✕'), button:has(svg.lucide-x)").first();
    if (await closeBtn.isVisible()) await closeBtn.click();
  }

  console.log("\n[3/6] Verifying /interview/prep (Preparation Plan)...");
  await page.goto("http://localhost:3000/interview/prep", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "08-interview-prep-roadmap-1440px.png"),
    fullPage: false,
  });

  console.log("\n[4/6] Verifying /interview/mock (Mock Simulation)...");
  await page.goto("http://localhost:3000/interview/mock", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "09-mock-interview-setup-1440px.png"),
    fullPage: false,
  });

  console.log("\n[5/6] Verifying /interview/analytics (Performance Analytics)...");
  await page.goto("http://localhost:3000/interview/analytics", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  await page.screenshot({
    path: path.join(ARTIFACTS_DIR, "10-interview-analytics-dashboard-1440px.png"),
    fullPage: false,
  });

  // ── MOBILE TESTS (390px Viewport) ──────────────────────────
  console.log("\n[6/6] Verifying Mobile (390px Viewport & Horizontal Overflow)...");
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
  });
  const mobilePage = await mobileContext.newPage();

  await mobilePage.goto("http://localhost:3000/interview", { waitUntil: "domcontentloaded", timeout: 30000 });
  await mobilePage.waitForTimeout(2000);

  // Check horizontal overflow on mobile
  const overflow = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      hasOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });
  console.log(`  Mobile 390px ScrollWidth: ${overflow.scrollWidth}, ClientWidth: ${overflow.clientWidth}, Overflow: ${overflow.hasOverflow}`);

  await mobilePage.screenshot({
    path: path.join(ARTIFACTS_DIR, "11-interview-overview-mobile-390px.png"),
    fullPage: false,
  });

  await mobilePage.goto("http://localhost:3000/interview/mock", { waitUntil: "domcontentloaded", timeout: 30000 });
  await mobilePage.waitForTimeout(2000);

  await mobilePage.screenshot({
    path: path.join(ARTIFACTS_DIR, "12-mock-interview-mobile-390px.png"),
    fullPage: false,
  });

  await browser.close();
  console.log("\nAll Interview Hub verification screenshots captured successfully!");
}

runVerification().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
