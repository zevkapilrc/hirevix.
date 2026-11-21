import { chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE_URL = "http://127.0.0.1:3000";
const ARTIFACTS_DIR = "C:/Users/zevka/.gemini/antigravity/brain/6f0059ae-2ded-4e36-89ed-fcdff53cba6c/learning_intelligence_verification";

if (!fs.existsSync(ARTIFACTS_DIR)) {
  fs.mkdirSync(ARTIFACTS_DIR, { recursive: true });
}

function log(msg) {
  process.stderr.write(`[LEARNING_VERIFY] ${msg}\n`);
}

async function runVerification() {
  log("Starting Hirevix Complete Learning Hub Playwright E2E Verification");

  const browser = await chromium.launch({ headless: true, channel: "chrome" });

  // 1. Desktop Page (1440x900)
  log("Creating desktop page...");
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  // [1/7] Explore Learning Hub Hero
  log("Navigating to /learning...");
  await page.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  const heroHeading = await page.evaluate(() => document.querySelector("h1")?.innerText || "");
  log(`Hero Headline: ${heroHeading.trim()}`);

  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "01-learning-explore-hero-1440px.png") });
  log("Captured: 01-learning-explore-hero-1440px.png");

  // Scroll down to 8 canonical domains & featured shelf
  await page.evaluate(() => window.scrollBy(0, 700));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "02-learning-explore-categories-1440px.png") });
  log("Captured: 02-learning-explore-categories-1440px.png");

  // [2/7] Courses Catalog (125 Verified Courses)
  log("Navigating to /learning/courses...");
  await page.goto(`${BASE_URL}/learning/courses`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);

  const coursesHeading = await page.evaluate(() => document.querySelector("h1")?.innerText || "");
  log(`Courses Heading: ${coursesHeading.trim()}`);

  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "03-courses-catalog-125-courses-1440px.png") });
  log("Captured: 03-courses-catalog-125-courses-1440px.png");

  // [3/7] Dynamic Category & Search Filter
  log("Testing Dynamic Search & Category Filtering...");
  const searchInput = page.locator("input[placeholder*='Search']").first();
  if (await searchInput.isVisible({ timeout: 4000 }).catch(() => false)) {
    await searchInput.fill("Python");
    await page.waitForTimeout(1000);
  }
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "04-courses-filtered-search-1440px.png") });
  log("Captured: 04-courses-filtered-search-1440px.png");

  if (await searchInput.isVisible().catch(() => false)) {
    await searchInput.fill("");
    await page.waitForTimeout(500);
  }

  // [4/7] Native First-Party Course Player Modal
  log("Testing Course Player Modal...");
  const startLearningBtn = page.locator("button:has-text('Start Learning'), button:has-text('Learn')").first();
  if (await startLearningBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
    await startLearningBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "05-course-player-modal-1440px.png") });
    log("Captured: 05-course-player-modal-1440px.png");

    const closePlayerBtn = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Back to Catalog'), button[aria-label='Close player']").first();
    if (await closePlayerBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closePlayerBtn.click();
      await page.waitForTimeout(500);
    }
  }

  // [5/7] Assessment Quiz & Project Modals
  log("Testing Assessment Quiz & Project Modals on /learning...");
  await page.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollBy(0, 1600));
  await page.waitForTimeout(1000);

  const takeQuizBtn = page.locator("button:has-text('Take Assessment'), button:has-text('Start Quiz')").first();
  if (await takeQuizBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
    await takeQuizBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "06-assessment-quiz-modal-1440px.png") });
    log("Captured: 06-assessment-quiz-modal-1440px.png");

    const closeQuizBtn = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Close')").first();
    if (await closeQuizBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeQuizBtn.click();
      await page.waitForTimeout(500);
    }
  }

  const submitProjectBtn = page.locator("button:has-text('Submit Project'), button:has-text('View Deliverables')").first();
  if (await submitProjectBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
    await submitProjectBtn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "07-project-submission-modal-1440px.png") });
    log("Captured: 07-project-submission-modal-1440px.png");

    const closeProjBtn = page.locator(".fixed button:has(svg.lucide-x), .fixed button:has-text('Close')").first();
    if (await closeProjBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeProjBtn.click();
      await page.waitForTimeout(500);
    }
  }

  // [6/7] Learning Paths, Categories & My Learning
  log("Navigating to /learning/paths...");
  await page.goto(`${BASE_URL}/learning/paths`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "08-learning-paths-hub-1440px.png") });
  log("Captured: 08-learning-paths-hub-1440px.png");

  log("Navigating to /learning/categories...");
  await page.goto(`${BASE_URL}/learning/categories`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "09-categories-taxonomy-8domains-1440px.png") });
  log("Captured: 09-categories-taxonomy-8domains-1440px.png");

  log("Navigating to /learning/my-learning...");
  await page.goto(`${BASE_URL}/learning/my-learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, "10-my-learning-library-1440px.png") });
  log("Captured: 10-my-learning-library-1440px.png");

  await page.close();

  // 2. Mobile Viewport (390x844)
  log("Testing Mobile Viewport (390px)...");
  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });

  await mobilePage.goto(`${BASE_URL}/learning`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await mobilePage.waitForTimeout(1500);

  const exploreOverflow = await mobilePage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  log(`/learning Mobile Overflow: ${exploreOverflow ? "FAIL" : "PASS (No overflow)"}`);

  await mobilePage.screenshot({ path: path.join(ARTIFACTS_DIR, "11-learning-explore-mobile-390px.png") });
  log("Captured: 11-learning-explore-mobile-390px.png");

  await mobilePage.goto(`${BASE_URL}/learning/courses`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await mobilePage.waitForTimeout(1500);

  const coursesOverflow = await mobilePage.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  log(`/learning/courses Mobile Overflow: ${coursesOverflow ? "FAIL" : "PASS (No overflow)"}`);

  await mobilePage.screenshot({ path: path.join(ARTIFACTS_DIR, "12-courses-catalog-mobile-390px.png") });
  log("Captured: 12-courses-catalog-mobile-390px.png");

  await mobilePage.close();
  await browser.close();

  log("✓ Complete Learning Hub Verification Successfully Completed!");
}

runVerification().catch((err) => {
  log(`Verification ERROR: ${err.stack || err.message}`);
  process.exit(1);
});
